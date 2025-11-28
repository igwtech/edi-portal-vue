import axios from 'axios'

const API_BASE = 'http://localhost:3001/api'

export default {
  namespaced: true,
  state: {
    registrationRequests: [],
    partners: [],
    messageTypes: [
      {
        code: 'COPARN',
        name: 'Container Announcement',
        description: 'Container discharge/loading lists and stowage plans'
      },
      {
        code: 'CODECO', 
        name: 'Container Gate Movement',
        description: 'Container gate-in/gate-out and equipment status'
      },
      {
        code: 'COARRI',
        name: 'Container Arrival Notice', 
        description: 'Vessel and container arrival notifications'
      },
      {
        code: 'CUSDEC',
        name: 'Customs Declaration',
        description: 'Customs clearance and declaration messages'
      },
      {
        code: 'IFTMBC',
        name: 'International Transport Multi-modal Booking Confirmation',
        description: 'Booking confirmations and transport arrangements'
      },
      {
        code: 'IFTMIN',
        name: 'International Transport Multi-modal Instruction',
        description: 'Transport instructions and routing information'
      },
      {
        code: 'BAPLIE',
        name: 'Container or Bulk Booking List',
        description: 'Vessel booking position and stowage plans'
      },
      {
        code: 'RECADV',
        name: 'Receiving Advice',
        description: 'Receiving and acceptance advice for goods'
      },
      {
        code: 'ORDERS',
        name: 'Purchase Order',
        description: 'Purchase order and order line items'
      },
      {
        code: 'DESADV',
        name: 'Despatch Advice',
        description: 'Despatch notice and goods shipment details'
      }
    ]
  },
  getters: {
    pendingPartners: state => state.partners.filter(p => p.status === 'Pending Approval'),
    activePartners: state => state.partners.filter(p => p.status === 'Active'),
    uatTestingPartners: state => state.partners.filter(p => p.status === 'UAT Testing'),
    registrationPartners: state => state.partners.filter(p => p.status === 'Registration'),
    totalSubscriptions: state => {
      return state.partners.reduce((total, partner) => {
        return total + (partner.subscriptions ? partner.subscriptions.length : 0)
      }, 0)
    }
  },
  mutations: {
    SET_REGISTRATIONS(state, registrations) {
      state.registrationRequests = registrations
    },
    
    ADD_REGISTRATION_REQUEST(state, request) {
      state.registrationRequests.push(request)
    },
    
    UPDATE_REGISTRATION_STATUS(state, { registrationId, status, approvedMessageTypes, adminNotes, approvedAt, rejectedAt }) {
      const request = state.registrationRequests.find(r => r.id === registrationId)
      if (request) {
        request.status = status
        request.adminNotes = adminNotes
        if (approvedAt) request.approvedAt = approvedAt
        if (rejectedAt) request.rejectedAt = rejectedAt
      }
    },

    SET_PARTNERS(state, partners) {
      state.partners = partners
    },
    ADD_PARTNER(state, partner) {
      state.partners.push({
        ...partner,
        id: Math.max(...state.partners.map(p => p.id)) + 1
      })
    },
    UPDATE_PARTNER(state, { id, updates }) {
      const index = state.partners.findIndex(p => p.id === id)
      if (index !== -1) {
        state.partners[index] = { ...state.partners[index], ...updates }
      }
    },
    DELETE_PARTNER(state, id) {
      state.partners = state.partners.filter(p => p.id !== id)
    },
    UPDATE_PARTNER_STATUS(state, { id, status }) {
      const partner = state.partners.find(p => p.id === id)
      if (partner) {
        partner.status = status
        partner.auditTrail.push({
          action: `Status changed to ${status}`,
          timestamp: new Date().toISOString(),
          user: 'System'
        })
      }
    },
    UPDATE_UAT_PROGRESS(state, { id, progress }) {
      const partner = state.partners.find(p => p.id === id)
      if (partner) {
        partner.uatProgress = progress
      }
    },
    UPDATE_GO_LIVE_STATUS(state, { id, status }) {
      const partner = state.partners.find(p => p.id === id)
      if (partner) {
        partner.goLiveStatus = status
        partner.auditTrail.push({
          action: `Go-Live status changed to ${status}`,
          timestamp: new Date().toISOString(),
          user: 'Admin'
        })
      }
    }
  },
  actions: {
    async fetchPartners({ commit }) {
      try {
        const response = await axios.get(`${API_BASE}/partners`)
        const partners = response.data
        commit('SET_PARTNERS', partners)
        return { success: true }
      } catch (error) {
        console.error('Error fetching partners:', error)
        return { success: false, error: error.message }
      }
    },
    
    async createPartner({ commit }, partnerData) {
      try {
        const response = await axios.post(`${API_BASE}/partners`, partnerData)
        const newPartner = response.data
        commit('ADD_PARTNER', newPartner)
        return { success: true, partner: newPartner }
      } catch (error) {
        console.error('Error creating partner:', error)
        return { success: false, error: error.message }
      }
    },
    
    async approvePartner({ commit }, partnerId) {
      try {
        const response = await axios.put(`${API_BASE}/partners/${partnerId}`, { status: 'Active' })
        commit('UPDATE_PARTNER', { id: partnerId, updates: response.data })
        return { success: true }
      } catch (error) {
        console.error('Error approving partner:', error)
        return { success: false, error: error.message }
      }
    },
    
    async approveGoLive({ commit }, partnerId) {
      try {
        const response = await axios.put(`${API_BASE}/partners/${partnerId}`, { 
          status: 'Active',
          goLiveStatus: 'Approved'
        })
        commit('UPDATE_PARTNER', { id: partnerId, updates: response.data })
        return { success: true }
      } catch (error) {
        console.error('Error approving go-live:', error)
        return { success: false, error: error.message }
      }
    },
    
    async updatePartnerStatus({ commit }, { id, status }) {
      try {
        const response = await axios.put(`${API_BASE}/partners/${id}`, { status })
        commit('UPDATE_PARTNER', { id, updates: response.data })
        return { success: true }
      } catch (error) {
        console.error('Error updating partner status:', error)
        return { success: false, error: error.message }
      }
    },
    
    async deletePartner({ commit }, partnerId) {
      try {
        await axios.delete(`${API_BASE}/partners/${partnerId}`)
        commit('DELETE_PARTNER', partnerId)
        return { success: true }
      } catch (error) {
        console.error('Error deleting partner:', error)
        return { success: false, error: error.message }
      }
    },

    async submitPartnerRegistration({ commit }, registrationData) {
      try {
        // Post to API
        const response = await axios.post(`${API_BASE}/registrations`, {
          companyName: registrationData.companyName,
          companyEmail: registrationData.companyEmail,
          companyPhone: registrationData.companyPhone,
          companyAddress: registrationData.companyAddress,
          contactFirstName: registrationData.contactFirstName,
          contactLastName: registrationData.contactLastName,
          contactEmail: registrationData.contactEmail,
          contactPhone: registrationData.contactPhone,
          jobTitle: registrationData.jobTitle,
          selectedMessageTypes: registrationData.selectedMessageTypes
        })
        
        const newRequest = response.data
        commit('ADD_REGISTRATION_REQUEST', newRequest)
        
        // Send notification email to admin
        await this.dispatch('partners/sendRegistrationNotification', {
          registration: newRequest,
          notificationType: 'new_registration'
        })
        
        return { success: true, registration: newRequest }
      } catch (error) {
        console.error('Error submitting registration:', error)
        return { success: false, error: error.message }
      }
    },

    async fetchRegistrationRequests({ commit }) {
      try {
        const response = await axios.get(`${API_BASE}/registrations`)
        const registrations = response.data
        // Set all registrations in state
        commit('SET_REGISTRATIONS', registrations)
        return { 
          success: true, 
          registrations: registrations
        }
      } catch (error) {
        console.error('Error fetching registration requests:', error)
        return { success: false, error: error.message }
      }
    },

    async approveRegistration({ commit }, { registrationId, approvedMessageTypes, adminNotes, adminEmail }) {
      try {
        // Update registration in API
        const response = await axios.put(`${API_BASE}/registrations/${registrationId}`, {
          status: 'Approved',
          adminNotes,
          approvedAt: new Date().toISOString()
        })
        
        const registration = response.data
        
        // Update registration status
        commit('UPDATE_REGISTRATION_STATUS', {
          registrationId,
          status: 'Approved',
          approvedMessageTypes,
          adminNotes,
          approvedAt: new Date().toISOString()
        })
        
        // Create new partner account from approved registration
        const newPartner = {
          name: registration.companyName,
          status: 'Active',
          contactName: `${registration.contactFirstName} ${registration.contactLastName}`,
          contactEmail: registration.contactEmail,
          accessRole: 'Standard',
          subscriptions: approvedMessageTypes.map(code => ({
            messageType: code,
            status: 'Active',
            dateSubscribed: new Date().toISOString()
          })),
          uatProgress: {
            completed: 0,
            required: approvedMessageTypes.length * 2,
            percentage: 0
          },
          goLiveStatus: 'Not Started',
          dateRegistered: new Date().toISOString(),
          auditTrail: [
            {
              action: 'Approved from registration request',
              timestamp: new Date().toISOString(),
              user: adminEmail
            }
          ]
        }
        
        // Save partner to API
        const partnerResponse = await axios.post(`${API_BASE}/partners`, newPartner)
        commit('ADD_PARTNER', partnerResponse.data)
        
        // Send approval email
        await this.dispatch('partners/sendRegistrationNotification', {
          registration: registration,
          approvedMessageTypes,
          adminNotes,
          notificationType: 'approval_confirmed'
        })
        
        return { success: true, partner: partnerResponse.data }
      } catch (error) {
        console.error('Error approving registration:', error)
        return { success: false, error: error.message }
      }
    },

    async rejectRegistration({ commit }, { registrationId, rejectionReason, adminEmail }) {
      try {
        // Update registration in API
        const response = await axios.put(`${API_BASE}/registrations/${registrationId}`, {
          status: 'Rejected',
          adminNotes: rejectionReason,
          rejectedAt: new Date().toISOString()
        })
        
        const registration = response.data
        
        commit('UPDATE_REGISTRATION_STATUS', {
          registrationId,
          status: 'Rejected',
          adminNotes: rejectionReason,
          rejectedAt: new Date().toISOString()
        })
        
        // Send rejection email
        await this.dispatch('partners/sendRegistrationNotification', {
          registration: registration,
          rejectionReason,
          notificationType: 'rejection_notice'
        })
        
        return { success: true }
      } catch (error) {
        console.error('Error rejecting registration:', error)
        return { success: false, error: error.message }
      }
    },

    async sendRegistrationNotification({ commit }, { registration, approvedMessageTypes, adminNotes, rejectionReason, notificationType }) {
      try {
        // Simulate email sending
        const notification = {
          id: Date.now(),
          type: notificationType,
          registrationId: registration.id,
          registrationName: registration.companyName,
          adminEmail: 'aaron@despq.com',
          contactEmail: registration.contactEmail,
          timestamp: new Date().toISOString(),
          status: 'sent'
        }

        // Log notification (in real system, would call email service)
        console.log('Registration notification sent:', {
          ...notification,
          approvedMessageTypes,
          adminNotes,
          rejectionReason
        })

        return { success: true, notification }
      } catch (error) {
        console.error('Error sending notification:', error)
        return { success: false, error: error.message }
      }
    }
  }
}