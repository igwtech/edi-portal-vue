import axios from 'axios'

const API_BASE = 'http://localhost:3001/api'

export default {
  namespaced: true,
  state: {
    messages: (() => {
      // Helper functions for mock data generation
      const partners = [
        // Major Container Lines (10)
        'Maersk', 'MSC', 'CMA CGM', 'COSCO', 'Evergreen', 'Hapag-Lloyd', 'ONE', 'ZIM', 'Yang Ming', 'Seatrade',
        // Secondary Carriers (8)
        'AEX Shipping', 'Gulf Bridge', 'Horizon Lines', 'IRISL Group', 'K Line', 'KMTC', 'OOCL', 'Matson Navigation',
        // Regional/Niche Carriers (7)
        'Arkas Line', 'Sjem', 'Star Shipping', 'Sasco Shipping', 'Torm', 'Transpetro', 'United Arab Shipping',
        // Port Operators (3)
        'DP World', 'Hutchison Ports', 'PSA Singapore',
        // Freight Forwarders (2)
        'DHL Supply Chain', 'Kuehne+Nagel'
      ]
      
      const messageTypes = ['COPARN', 'CODECO', 'COARRI', 'CUSDEC', 'IFTMBC', 'IFTMIN']
      const channels = ['FTP', 'API', 'Email', 'DB']
      const failures = [
        { field: 'containerNumber', message: 'Invalid format' },
        { field: 'vesselCode', message: 'Missing required field' },
        { field: 'vesselArrivalDate', message: 'Date format invalid' },
        { field: 'containerType', message: 'Invalid container type code' },
        { field: 'terminalCode', message: 'Unknown terminal identifier' },
        { field: 'bookingReference', message: 'Booking reference not found' },
        { field: 'customsDeclaration', message: 'Customs document missing' },
        { field: 'manifestNumber', message: 'Invalid manifest reference' },
        { field: 'portOfOrigin', message: 'Port code not recognized' },
        { field: 'portOfDestination', message: 'Invalid destination port' }
      ]
      
      const messages = []
      const baseDate = new Date('2025-11-21T00:00:00Z')
      
      // Generate 500+ messages across 7 days
      for (let i = 0; i < 510; i++) {
        const dayOffset = Math.floor(i / 73) // ~73 messages per day
        const hourOffset = Math.floor((i % 73) * 24 / 73)
        const minuteOffset = (i % 60) * 24
        
        const messageDate = new Date(baseDate)
        messageDate.setDate(messageDate.getDate() + dayOffset)
        messageDate.setHours(hourOffset, minuteOffset % 60, Math.floor(Math.random() * 60), 0)
        
        // Status distribution: 95% Validated, 3% Failed, 2% Processing
        const statusRoll = Math.random()
        const status = statusRoll < 0.95 ? 'Validated' : statusRoll < 0.98 ? 'Failed' : 'Processing'
        const sla = status === 'Failed' ? 'Red' : status === 'Processing' ? 'Amber' : 'Green'
        
        // Message type distribution: COPARN (40%), COARRI (25%), CODECO (20%), IFTMBC (10%), others (5%)
        const typeRoll = Math.random()
        let messageType
        if (typeRoll < 0.40) messageType = 'COPARN'
        else if (typeRoll < 0.65) messageType = 'COARRI'
        else if (typeRoll < 0.85) messageType = 'CODECO'
        else if (typeRoll < 0.95) messageType = 'IFTMBC'
        else messageType = messageTypes[Math.floor(Math.random() * messageTypes.length)]
        
        // Channel distribution: API (40%), FTP (35%), Email (15%), DB (10%)
        const channelRoll = Math.random()
        const channel = channelRoll < 0.40 ? 'API' : 
                       channelRoll < 0.75 ? 'FTP' :
                       channelRoll < 0.90 ? 'Email' : 'DB'
        
        // Processing time: 0.5-5.0 seconds with realistic distribution
        const processingSeconds = 0.5 + Math.random() * 4.5
        
        // Size: 1.5-5.0 KB
        const sizeKB = (1.5 + Math.random() * 3.5).toFixed(1)
        
        const message = {
          id: `MSG${String(i + 1).padStart(4, '0')}`,
          partner: partners[i % partners.length],
          type: messageType,
          status: status,
          sla: sla,
          timestamp: messageDate.toISOString(),
          channel: channel,
          size: `${sizeKB}KB`,
          processingTime: `${processingSeconds.toFixed(1)}s`
        }
        
        // Add errors for failed messages
        if (status === 'Failed') {
          const errorCount = 1 + Math.floor(Math.random() * 2)
          message.errors = []
          for (let j = 0; j < errorCount; j++) {
            message.errors.push(failures[Math.floor(Math.random() * failures.length)])
          }
        }
        
        messages.push(message)
      }
      
      return messages
    })(),
    channels: [
      { id: 'FTP', name: 'FTP Upload', icon: 'server', color: 'is-info' },
      { id: 'API', name: 'REST API', icon: 'code', color: 'is-success' },
      { id: 'Email', name: 'Email Attachment', icon: 'envelope', color: 'is-warning' },
      { id: 'DB', name: 'Database', icon: 'database', color: 'is-primary' }
    ],
    messageTypes: [],
    selectedMessageType: null,
    downloadableTemplates: []
  },
  getters: {
    validatedMessages: (state) => state.messages.filter(m => m.status === 'Validated'),
    failedMessages: (state) => state.messages.filter(m => m.status === 'Failed'),
    processingMessages: (state) => state.messages.filter(m => m.status === 'Processing'),
    messagesByPartner: (state) => (partner) => state.messages.filter(m => m.partner === partner),
    messagesByChannel: (state) => (channel) => state.messages.filter(m => m.channel === channel),
    getChannelInfo: (state) => (channelId) => state.channels.find(c => c.id === channelId),
    messageTypeByCode: state => code => state.messageTypes.find(m => m.code === code),
    activeMessageTypes: state => state.messageTypes.filter(m => m.status !== 'Deprecated'),
    templateByMessageCode: state => code => state.downloadableTemplates.find(t => t.messageCode === code)
  },
  mutations: {
    SET_MESSAGES(state, messages) {
      state.messages = messages
    },
    ADD_MESSAGE(state, message) {
      state.messages.unshift({
        ...message,
        id: 'MSG' + String(Date.now()).slice(-6).padStart(3, '0'),
        timestamp: new Date().toISOString(),
        status: 'Processing'
      })
    },
    UPDATE_MESSAGE(state, updatedMessage) {
      const index = state.messages.findIndex(m => m.id === updatedMessage.id)
      if (index !== -1) {
        state.messages.splice(index, 1, updatedMessage)
      }
    },
    DELETE_MESSAGE(state, messageId) {
      state.messages = state.messages.filter(m => m.id !== messageId)
    },
    SET_MESSAGE_TYPES(state, messageTypes) {
      state.messageTypes = messageTypes
    },
    SET_SELECTED_MESSAGE_TYPE(state, messageType) {
      state.selectedMessageType = messageType
    },
    SET_DOWNLOADABLE_TEMPLATES(state, templates) {
      state.downloadableTemplates = templates
    }
  },
  actions: {
    async fetchMessages({ commit, state }) {
      try {
        const response = await axios.get(`${API_BASE}/messages`)
        // Transform the API response to match the UI expectations
        const messages = response.data.map(msg => ({
          id: msg.id,
          partner: msg.partner || 'Unknown',
          messageType: msg.messageType || msg.type || 'Unknown',
          type: msg.messageType || msg.type || 'Unknown',
          status: msg.status === 'validated' ? 'Validated' : 
                  msg.status === 'failed' ? 'Failed' :
                  msg.status === 'processing' ? 'Processing' : msg.status,
          sla: msg.status === 'failed' ? 'Red' : 
               msg.status === 'processing' ? 'Amber' : 'Green',
          timestamp: msg.timestamp,
          channel: msg.channel || 'API',
          size: msg.size || '0 KB',
          processingTime: msg.processingTime ? `${msg.processingTime}ms` : '0ms',
          fileName: msg.fileName,
          attemptCount: msg.attemptCount || 0,
          createdAt: msg.createdAt || msg.timestamp,
          updatedAt: msg.updatedAt || msg.timestamp,
          nextRetryTime: msg.nextRetryTime,
          logs: msg.logs || [],
          auditTrail: msg.auditTrail || [],
          errorTrace: msg.errorTrace,
          errors: msg.validationErrors && msg.validationErrors.length > 0 ? 
                  msg.validationErrors.map(e => ({
                    field: e.failedFields ? e.failedFields.join(', ') : 'unknown',
                    message: `${e.ruleName} (${e.severity}): ${e.description}`
                  })) : [],
          rawData: msg.rawContent,
          transformedData: msg.transformedData
        }))
        commit('SET_MESSAGES', messages)
        return { success: true, count: messages.length }
      } catch (error) {
        console.error('Error fetching messages:', error)
        // Fallback to empty array if API fails
        commit('SET_MESSAGES', [])
        return { success: false, error: error.message }
      }
    },
    async uploadMessage({ commit, dispatch }, messageData) {
      try {
        const response = await axios.post(`${API_BASE}/ingest`, {
          content: messageData.content,
          partner: messageData.partner,
          channel: messageData.channel || 'API',
          fileName: messageData.fileName
        })
        
        // Fetch updated messages list
        await dispatch('fetchMessages')
        
        return { 
          success: response.data.success, 
          id: response.data.messageId,
          status: response.data.status,
          errors: response.data.validationErrors
        }
      } catch (error) {
        console.error('Error uploading message:', error)
        return { success: false, error: error.message }
      }
    },
    async reprocessMessage({ commit, dispatch, state }, messageId) {
      try {
        const message = state.messages.find(m => m.id === messageId)
        if (!message) {
          return { success: false, error: 'Message not found' }
        }

        // Update status to Processing
        const updateResponse = await axios.patch(`${API_BASE}/messages/${messageId}`, {
          status: 'Processing'
        })

        if (!updateResponse.data.success) {
          throw new Error('Failed to update message status')
        }

        // Refresh messages list
        await dispatch('fetchMessages')

        return { success: true, message: updateResponse.data.message }
      } catch (error) {
        console.error('Error reprocessing message:', error)
        return { success: false, error: error.message }
      }
    },
    async validateMapping({ commit }, mappingData) {
      // Mock validation - replace with real API
      const isValid = Math.random() > 0.3
      return {
        success: true,
        valid: isValid,
        warnings: isValid ? [] : ['Missing optional field: referenceNumber'],
        errors: isValid ? [] : ['Invalid date format in field: arrivalDate']
      }
    },
    async fetchMessageTypes({ commit }) {
      try {
        const response = await axios.get(`${API_BASE}/messageTypes`)
        commit('SET_MESSAGE_TYPES', response.data)
        return { success: true }
      } catch (error) {
        console.error('Error fetching message types:', error)
        return { success: false, error: error.message }
      }
    },
    async fetchMessageTypeByCode({ commit }, code) {
      try {
        const response = await axios.get(`${API_BASE}/messageTypes/${code}`)
        commit('SET_SELECTED_MESSAGE_TYPE', response.data)
        return { success: true, messageType: response.data }
      } catch (error) {
        console.error('Error fetching message type:', error)
        return { success: false, error: error.message }
      }
    },
    async fetchDownloadableTemplates({ commit }) {
      try {
        const response = await axios.get(`${API_BASE}/templates`)
        commit('SET_DOWNLOADABLE_TEMPLATES', response.data)
        return { success: true }
      } catch (error) {
        console.error('Error fetching templates:', error)
        return { success: false, error: error.message }
      }
    },
    async downloadTemplate({ }, { messageCode, format }) {
      try {
        const response = await axios.get(`${API_BASE}/templates/${messageCode}/download?format=${format}`, {
          responseType: 'blob'
        })
        
        // Create download link
        const url = window.URL.createObjectURL(new Blob([response.data]))
        const link = document.createElement('a')
        link.href = url
        
        // Determine filename
        let filename = `${messageCode}_mapping_template.`
        if (format === 'json') filename += 'json'
        else if (format === 'csv') filename += 'csv'
        else if (format === 'pdf') filename += 'pdf'
        else filename += 'xlsx'
        
        link.setAttribute('download', filename)
        document.body.appendChild(link)
        link.click()
        link.parentNode.removeChild(link)
        window.URL.revokeObjectURL(url)
        
        return { success: true }
      } catch (error) {
        console.error('Error downloading template:', error)
        return { success: false, error: error.message }
      }
    },
    async setFailureSimulation({ }, enabled) {
      try {
        const response = await axios.post(`${API_BASE}/failure-simulation`, {
          enabled
        })
        return { success: true, enabled: response.data.failureSimulationEnabled }
      } catch (error) {
        console.error('Error setting failure simulation:', error)
        return { success: false, error: error.message }
      }
    }
  }
}