import axios from 'axios'

const API_BASE = 'http://localhost:3001/api'

export default {
  namespaced: true,
  state: {
    messages: [
      { 
        id: "MSG001", 
        partner: "Maersk", 
        type: "COPARN", 
        status: "Validated", 
        sla: "Green",
        timestamp: "2024-10-05T10:30:00Z",
        channel: "FTP",
        size: "2.5KB",
        processingTime: "1.2s"
      },
      { 
        id: "MSG002", 
        partner: "CMA CGM", 
        type: "CODECO", 
        status: "Failed", 
        sla: "Red",
        timestamp: "2024-10-05T11:15:00Z",
        channel: "API",
        size: "3.1KB",
        processingTime: "0.8s",
        errors: [
          { field: "containerNumber", message: "Invalid format" },
          { field: "vesselCode", message: "Missing required field" }
        ]
      },
      { 
        id: "MSG003", 
        partner: "MSC", 
        type: "COARRI", 
        status: "Processing", 
        sla: "Amber",
        timestamp: "2024-10-05T11:45:00Z",
        channel: "Email",
        size: "1.8KB",
        processingTime: "2.1s"
      },
      { 
        id: "MSG004", 
        partner: "Hapag-Lloyd", 
        type: "COPARN", 
        status: "Validated", 
        sla: "Green",
        timestamp: "2024-10-05T12:00:00Z",
        channel: "FTP",
        size: "3.2KB",
        processingTime: "0.9s"
      },
      { 
        id: "MSG005", 
        partner: "COSCO", 
        type: "IFTMBC", 
        status: "Validated", 
        sla: "Green",
        timestamp: "2024-10-05T12:15:00Z",
        channel: "API",
        size: "2.8KB",
        processingTime: "1.5s"
      },
      { 
        id: "MSG006", 
        partner: "Yang Ming", 
        type: "COARRI", 
        status: "Failed", 
        sla: "Red",
        timestamp: "2024-10-05T12:30:00Z",
        channel: "DB",
        size: "4.1KB",
        processingTime: "3.2s",
        errors: [
          { field: "vesselArrivalDate", message: "Date format invalid" }
        ]
      },
      { 
        id: "MSG007", 
        partner: "ZIM", 
        type: "CODECO", 
        status: "Processing", 
        sla: "Amber",
        timestamp: "2024-10-05T12:45:00Z",
        channel: "FTP",
        size: "2.1KB",
        processingTime: "1.8s"
      },
      { 
        id: "MSG008", 
        partner: "Maersk", 
        type: "IFTMIN", 
        status: "Validated", 
        sla: "Green",
        timestamp: "2024-10-05T13:00:00Z",
        channel: "API",
        size: "1.9KB",
        processingTime: "0.7s"
      },
      { 
        id: "MSG009", 
        partner: "Evergreen", 
        type: "CODECO", 
        status: "Failed", 
        sla: "Red",
        timestamp: "2024-10-05T13:15:00Z",
        channel: "Email",
        size: "3.5KB",
        processingTime: "4.1s",
        errors: [
          { field: "containerType", message: "Invalid container type code" },
          { field: "terminalCode", message: "Unknown terminal identifier" }
        ]
      },
      { 
        id: "MSG010", 
        partner: "MSC", 
        type: "COPARN", 
        status: "Processing", 
        sla: "Amber",
        timestamp: "2024-10-05T13:30:00Z",
        channel: "FTP",
        size: "2.7KB",
        processingTime: "2.3s"
      },
      { 
        id: "MSG011", 
        partner: "COSCO", 
        type: "COARRI", 
        status: "Validated", 
        sla: "Green",
        timestamp: "2024-10-05T13:45:00Z",
        channel: "API",
        size: "3.0KB",
        processingTime: "1.1s"
      },
      { 
        id: "MSG012", 
        partner: "Hapag-Lloyd", 
        type: "IFTMBC", 
        status: "Failed", 
        sla: "Red",
        timestamp: "2024-10-05T14:00:00Z",
        channel: "DB",
        size: "4.8KB",
        processingTime: "5.2s",
        errors: [
          { field: "bookingReference", message: "Booking reference not found" }
        ]
      },
      { 
        id: "MSG013", 
        partner: "Yang Ming", 
        type: "COPARN", 
        status: "Validated", 
        sla: "Green",
        timestamp: "2024-10-05T14:15:00Z",
        channel: "FTP",
        size: "2.4KB",
        processingTime: "1.0s"
      },
      { 
        id: "MSG014", 
        partner: "ZIM", 
        type: "COARRI", 
        status: "Processing", 
        sla: "Amber",
        timestamp: "2024-10-05T14:30:00Z",
        channel: "Email",
        size: "3.3KB",
        processingTime: "2.8s"
      },
      { 
        id: "MSG015", 
        partner: "Maersk", 
        type: "CODECO", 
        status: "Validated", 
        sla: "Green",
        timestamp: "2024-10-05T14:45:00Z",
        channel: "API",
        size: "1.7KB",
        processingTime: "0.6s"
      }
    ],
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
      // Mock API call - replace with real API
      commit('SET_MESSAGES', state.messages)
    },
    async uploadMessage({ commit }, messageData) {
      // Mock API call - replace with real API
      commit('ADD_MESSAGE', messageData)
      return { success: true, id: 'MSG' + Date.now() }
    },
    async reprocessMessage({ commit, state }, messageId) {
      const message = state.messages.find(m => m.id === messageId)
      if (message) {
        const updatedMessage = { 
          ...message, 
          status: 'Processing',
          timestamp: new Date().toISOString()
        }
        commit('UPDATE_MESSAGE', updatedMessage)
        
        // Simulate processing delay
        setTimeout(() => {
          commit('UPDATE_MESSAGE', { 
            ...updatedMessage, 
            status: Math.random() > 0.5 ? 'Validated' : 'Failed'
          })
        }, 2000)
        
        return { success: true }
      }
      return { success: false }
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
    }
  }
}