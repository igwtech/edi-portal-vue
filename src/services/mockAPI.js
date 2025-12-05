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
      dateRegistered: "2025-01-15",
      contacts: [
        { name: "John Smith", email: "john.smith@maersk.com", role: "Technical Lead" }
      ]
    },
    { 
      id: 2, 
      name: "CMA CGM", 
      status: "Pending Approval", 
      subscribed: ["COARRI"], 
      dateRegistered: "2025-02-20",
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
      timestamp: "2025-10-05T10:30:00Z",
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
      timestamp: "2025-10-05T11:15:00Z",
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
                email: 'john.doe@Wdlnds.com',
                role: 'Administrator'
              }
            }
          })
        } else {
          reject(new Error('Invalid credentials'))
        }
      }, 1000)
    })
  },

  // LMS - Learning Management System
  // Get all courses
  async getCourses() {
    const courses = [
      {
        id: 'course-001',
        title: 'Introduction to Kontext EDIC Platform',
        description: 'Get started with the Kontext EDIC 2.0 platform. Learn the fundamentals of EDI messaging and the Wdlnds portal.',
        targetRoles: ['Operator', 'Supervisor', 'Admin'],
        duration: 2, // hours
        level: 'Beginner',
        modules: [
          {
            id: 'module-001-01',
            title: 'Platform Overview',
            lessons: [
              { id: 'lesson-001-01-01', title: 'What is Kontext EDIC?', type: 'video', duration: 5 },
              { id: 'lesson-001-01-02', title: 'Key Features Tour', type: 'video', duration: 8 },
              { id: 'lesson-001-01-03', title: 'Dashboard Walkthrough', type: 'interactive', duration: 10 }
            ]
          },
          {
            id: 'module-001-02',
            title: 'Your First Steps',
            lessons: [
              { id: 'lesson-001-02-01', title: 'Logging In & Navigation', type: 'video', duration: 4 },
              { id: 'lesson-001-02-02', title: 'User Roles & Permissions', type: 'document', duration: 5 },
              { id: 'lesson-001-02-03', title: 'Quick Quiz', type: 'quiz', questions: 5 }
            ]
          }
        ]
      },
      {
        id: 'course-002',
        title: 'Managing EDI Messages (COPARN/COARRI/CODECO)',
        description: 'Master EDI message management. Learn how to upload, validate, and process COPARN, COARRI, and CODECO messages.',
        targetRoles: ['Operator', 'Supervisor'],
        duration: 3,
        level: 'Intermediate',
        modules: [
          {
            id: 'module-002-01',
            title: 'Message Types',
            lessons: [
              { id: 'lesson-002-01-01', title: 'COPARN (Cargo Manifest)', type: 'video', duration: 6 },
              { id: 'lesson-002-01-02', title: 'COARRI (Arrival Notification)', type: 'video', duration: 5 },
              { id: 'lesson-002-01-03', title: 'CODECO (Container Discharge)', type: 'video', duration: 6 }
            ]
          },
          {
            id: 'module-002-02',
            title: 'Message Processing',
            lessons: [
              { id: 'lesson-002-02-01', title: 'Upload & Ingestion', type: 'interactive', duration: 8 },
              { id: 'lesson-002-02-02', title: 'Validation & Error Handling', type: 'video', duration: 7 },
              { id: 'lesson-002-02-03', title: 'Hands-on Lab', type: 'lab', duration: 20 }
            ]
          }
        ]
      },
      {
        id: 'course-003',
        title: 'Using the Real-Time SLA Dashboard',
        description: 'Monitor SLA compliance and performance metrics. Learn how to configure alerts and manage proactive operations.',
        targetRoles: ['Supervisor', 'Admin'],
        duration: 2,
        level: 'Intermediate',
        modules: [
          {
            id: 'module-003-01',
            title: 'SLA Monitoring',
            lessons: [
              { id: 'lesson-003-01-01', title: 'Dashboard Overview', type: 'video', duration: 5 },
              { id: 'lesson-003-01-02', title: 'Reading Metrics', type: 'interactive', duration: 7 },
              { id: 'lesson-003-01-03', title: 'Alert Configuration', type: 'video', duration: 6 }
            ]
          },
          {
            id: 'module-003-02',
            title: 'Proactive Operations',
            lessons: [
              { id: 'lesson-003-02-01', title: 'Auto-Reprocessing', type: 'video', duration: 5 },
              { id: 'lesson-003-02-02', title: 'Escalation Workflows', type: 'document', duration: 4 },
              { id: 'lesson-003-02-03', title: 'Compliance Quiz', type: 'quiz', questions: 8 }
            ]
          }
        ]
      },
      {
        id: 'course-004',
        title: 'Dynamic Mapping Studio – No Code Mapping',
        description: 'Create and manage message mappings without coding. Learn visual mapping interfaces and transformation rules.',
        targetRoles: ['Admin', 'Supervisor'],
        duration: 4,
        level: 'Advanced',
        modules: [
          {
            id: 'module-004-01',
            title: 'Mapping Fundamentals',
            lessons: [
              { id: 'lesson-004-01-01', title: 'Mapping Concepts', type: 'video', duration: 8 },
              { id: 'lesson-004-01-02', title: 'Source vs Target Formats', type: 'document', duration: 6 },
              { id: 'lesson-004-01-03', title: 'Mapping Interface Tour', type: 'interactive', duration: 10 }
            ]
          },
          {
            id: 'module-004-02',
            title: 'Creating Mappings',
            lessons: [
              { id: 'lesson-004-02-01', title: 'Field Mapping', type: 'video', duration: 8 },
              { id: 'lesson-004-02-02', title: 'Transformation Rules', type: 'video', duration: 7 },
              { id: 'lesson-004-02-03', title: 'Testing & Validation', type: 'lab', duration: 25 }
            ]
          }
        ]
      },
      {
        id: 'course-005',
        title: 'Configuration Management & Version Control',
        description: 'Manage system configurations, versions, and rollback procedures. Ensure configuration governance.',
        targetRoles: ['Admin'],
        duration: 3,
        level: 'Advanced',
        modules: [
          {
            id: 'module-005-01',
            title: 'Configuration Basics',
            lessons: [
              { id: 'lesson-005-01-01', title: 'Configuration Types', type: 'document', duration: 5 },
              { id: 'lesson-005-01-02', title: 'Best Practices', type: 'video', duration: 6 }
            ]
          }
        ]
      },
      {
        id: 'course-006',
        title: 'Security, MFA & RBAC',
        description: 'Understand security features, multi-factor authentication, and role-based access control.',
        targetRoles: ['Admin'],
        duration: 2.5,
        level: 'Intermediate',
        modules: [
          {
            id: 'module-006-01',
            title: 'Security Fundamentals',
            lessons: [
              { id: 'lesson-006-01-01', title: 'MFA Setup', type: 'video', duration: 5 },
              { id: 'lesson-006-01-02', title: 'RBAC Overview', type: 'document', duration: 4 }
            ]
          }
        ]
      }
    ]
    return new Promise((resolve) => {
      setTimeout(() => resolve({ data: courses }), 500)
    })
  },

  // Get user enrollments
  async getUserEnrollments(userId) {
    const enrollments = [
      {
        courseId: 'course-001',
        userId,
        enrolledDate: '2025-09-15',
        status: 'completed',
        progress: 100,
        completedDate: '2025-10-01'
      },
      {
        courseId: 'course-002',
        userId,
        enrolledDate: '2025-10-01',
        status: 'in-progress',
        progress: 65,
        lastAccessedDate: '2025-10-05'
      },
      {
        courseId: 'course-003',
        userId,
        enrolledDate: '2025-09-20',
        status: 'in-progress',
        progress: 40,
        lastAccessedDate: '2025-10-04'
      }
    ]
    return new Promise((resolve) => {
      setTimeout(() => resolve({ data: enrollments }), 300)
    })
  },

  // Get user certificates
  async getUserCertificates(userId) {
    const certificates = [
      {
        id: 'cert-001',
        certificateId: 'CERT-1725268800000-abc123def456',
        courseId: 'course-001',
        courseName: 'Introduction to Kontext EDIC Platform',
        userId,
        issuedDate: '2025-10-01',
        expiryDate: '2025-10-01',
        status: 'valid'
      }
    ]
    return new Promise((resolve) => {
      setTimeout(() => resolve({ data: certificates }), 300)
    })
  },

  // Get training analytics
  async getTrainingAnalytics(userId) {
    const analytics = {
      totalCoursesEnrolled: 3,
      completedCourses: 1,
      inProgressCourses: 2,
      certificates: 1,
      hoursSpent: 5.5,
      averageScore: 87.5,
      complianceStatus: 'On Track',
      courseProgress: [
        { courseId: 'course-001', title: 'Introduction to Kontext EDIC Platform', progress: 100 },
        { courseId: 'course-002', title: 'Managing EDI Messages', progress: 65 },
        { courseId: 'course-003', title: 'Using the Real-Time SLA Dashboard', progress: 40 }
      ],
      recentActivity: [
        { date: '2025-10-05', action: 'Completed module: Your First Steps', courseId: 'course-002' },
        { date: '2025-10-04', action: 'Scored 92% on SLA Monitoring quiz', courseId: 'course-003' },
        { date: '2025-10-03', action: 'Enrolled in Configuration Management course', courseId: 'course-005' }
      ]
    }
    return new Promise((resolve) => {
      setTimeout(() => resolve({ data: analytics }), 400)
    })
  },

  // Get admin training statistics
  async getAdminTrainingStats(orgId) {
    const stats = {
      totalUsers: 150,
      enrolledInTraining: 145,
      completionRate: 78.5,
      averageScore: 82.3,
      complianceRate: 95.2,
      topCourses: [
        { courseId: 'course-001', title: 'Introduction to Kontext EDIC Platform', enrollments: 145 },
        { courseId: 'course-002', title: 'Managing EDI Messages', enrollments: 98 },
        { courseId: 'course-003', title: 'Using the Real-Time SLA Dashboard', enrollments: 75 }
      ],
      departmentBreakdown: [
        { department: 'Operations', totalUsers: 60, trained: 58, compliance: 96.7 },
        { department: 'Finance', totalUsers: 30, trained: 28, compliance: 93.3 },
        { department: 'IT', totalUsers: 40, trained: 40, compliance: 100 },
        { department: 'Management', totalUsers: 20, trained: 19, compliance: 95 }
      ]
    }
    return new Promise((resolve) => {
      setTimeout(() => resolve({ data: stats }), 400)
    })
  },

  // Get audit log
  async getTrainingAuditLog(filters) {
    const log = [
      { id: 'LOG-1', timestamp: '2025-10-05T10:30:00Z', userId: 'user-123', action: 'enroll', courseId: 'course-002', details: 'User enrolled in Managing EDI Messages' },
      { id: 'LOG-2', timestamp: '2025-10-05T09:15:00Z', userId: 'user-123', action: 'module_complete', courseId: 'course-002', moduleId: 'module-002-01', details: 'Module completed: Message Types' },
      { id: 'LOG-3', timestamp: '2025-10-04T14:45:00Z', userId: 'user-123', action: 'quiz_passed', courseId: 'course-003', quizId: 'quiz-001', score: 92, details: 'Quiz: SLA Monitoring - Score: 92%' },
      { id: 'LOG-4', timestamp: '2025-10-01T16:20:00Z', userId: 'user-123', action: 'course_completed', courseId: 'course-001', details: 'Course completed and certificate issued' }
    ]
    return new Promise((resolve) => {
      setTimeout(() => resolve({ data: log }), 300)
    })
  }
}

// Export the axios instance for real API calls
export default api