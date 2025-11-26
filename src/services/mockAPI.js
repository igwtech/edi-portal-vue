import axios from 'axios'

// Create axios instance
const api = axios.create({
  baseURL: '/api', // This will be mocked
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json'
  }
})

// Request interceptor to add auth token
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('authToken')
    if (token) {
      config.headers.Authorization = `Bearer ${token}`
    }
    return config
  },
  (error) => {
    return Promise.reject(error)
  }
)

// Response interceptor for error handling
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem('authToken')
      window.location.href = '/login'
    }
    return Promise.reject(error)
  }
)

// Mock API responses for development
const mockData = {
  partners: [
    { 
      id: 1, 
      name: "Maersk", 
      status: "Active", 
      subscribed: ["COPARN", "CODECO"], 
      dateRegistered: "2024-01-15",
      contacts: [
        { name: "John Smith", email: "john.smith@maersk.com", role: "Technical Lead" }
      ]
    },
    { 
      id: 2, 
      name: "CMA CGM", 
      status: "Pending Approval", 
      subscribed: ["COARRI"], 
      dateRegistered: "2024-02-20",
      contacts: [
        { name: "Marie Dubois", email: "marie.dubois@cma-cgm.com", role: "Integration Manager" }
      ]
    }
  ],
  messages: [
    { 
      id: "MSG001", 
      partner: "Maersk", 
      type: "COPARN", 
      status: "Validated", 
      sla: "OK",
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
      sla: "At Risk",
      timestamp: "2024-10-05T11:15:00Z",
      channel: "API",
      size: "3.1KB",
      processingTime: "0.8s",
      errors: [
        { field: "containerNumber", message: "Invalid format" },
        { field: "vesselCode", message: "Missing required field" }
      ]
    }
  ]
}

// Mock API functions
export const mockAPI = {
  // Partners
  async getPartners() {
    return new Promise((resolve) => {
      setTimeout(() => resolve({ data: mockData.partners }), 500)
    })
  },
  
  async createPartner(partner) {
    return new Promise((resolve) => {
      setTimeout(() => {
        const newPartner = { 
          ...partner, 
          id: Date.now(), 
          dateRegistered: new Date().toISOString().split('T')[0] 
        }
        mockData.partners.push(newPartner)
        resolve({ data: newPartner })
      }, 500)
    })
  },
  
  async updatePartner(id, partner) {
    return new Promise((resolve) => {
      setTimeout(() => {
        const index = mockData.partners.findIndex(p => p.id === id)
        if (index !== -1) {
          mockData.partners[index] = { ...mockData.partners[index], ...partner }
        }
        resolve({ data: mockData.partners[index] })
      }, 500)
    })
  },
  
  // Messages
  async getMessages() {
    return new Promise((resolve) => {
      setTimeout(() => resolve({ data: mockData.messages }), 500)
    })
  },
  
  async uploadMessage(messageData) {
    return new Promise((resolve) => {
      setTimeout(() => {
        const newMessage = {
          ...messageData,
          id: 'MSG' + String(Date.now()).slice(-6).padStart(3, '0'),
          timestamp: new Date().toISOString(),
          status: 'Processing'
        }
        mockData.messages.unshift(newMessage)
        resolve({ data: newMessage })
      }, 1000)
    })
  },
  
  async validateMapping(mappingData) {
    return new Promise((resolve) => {
      setTimeout(() => {
        const isValid = Math.random() > 0.3
        resolve({
          data: {
            valid: isValid,
            warnings: isValid ? [] : ['Missing optional field: referenceNumber'],
            errors: isValid ? [] : ['Invalid date format in field: arrivalDate']
          }
        })
      }, 1500)
    })
  },
  
  // SLA
  async getSLAMetrics() {
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve({
          data: {
            totalProcessed: Math.floor(Math.random() * 2000) + 1000,
            totalFailed: Math.floor(Math.random() * 50) + 10,
            complianceRate: 95 + Math.random() * 5,
            averageProcessingTime: (Math.random() * 3 + 0.5).toFixed(1),
            alertsCount: Math.floor(Math.random() * 10)
          }
        })
      }, 500)
    })
  },
  
  // Authentication
  async login(credentials) {
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        if (credentials.username === 'admin' && credentials.password === 'password') {
          resolve({
            data: {
              token: 'mock-token-' + Date.now(),
              user: {
                firstName: 'John',
                lastName: 'Doe',
                username: 'admin',
                email: 'john.doe@westport.com',
                role: 'Administrator'
              }
            }
          })
        } else {
          reject(new Error('Invalid credentials'))
        }
      }, 1000)
    })
  }
}

// Export the axios instance for real API calls
export default api