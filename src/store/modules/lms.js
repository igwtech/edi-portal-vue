// LMS Store Module - Learning Management System
// Manages courses, lessons, user progress, certifications, and training analytics

export default {
  namespaced: true,

  state: {
    // Course Catalog
    courses: [],
    currentCourse: null,
    
    // User Progress
    userEnrollments: [],
    userProgress: {},
    completedModules: [],
    
    // Certifications
    userCertificates: [],
    
    // Lessons & Content
    currentLesson: null,
    lessonContent: {},
    
    // Quizzes
    quizResults: [],
    currentQuizScore: 0,
    
    // Analytics
    userStats: {
      totalCoursesEnrolled: 0,
      completedCourses: 0,
      averageScore: 0,
      hoursSpent: 0,
      complianceStatus: 'On Track'
    },
    
    // Organization/Custom Content
    customCourses: [],
    
    // Audit Trail
    trainingAuditLog: []
  },

  getters: {
    // Get all available courses
    getAllCourses(state) {
      return state.courses
    },

    // Get user's enrolled courses
    getEnrolledCourses(state) {
      return state.userEnrollments
    },

    // Get completed courses
    getCompletedCourses(state) {
      return state.userEnrollments.filter(enrollment => enrollment.status === 'completed')
    },

    // Get in-progress courses
    getInProgressCourses(state) {
      return state.userEnrollments.filter(enrollment => enrollment.status === 'in-progress')
    },

    // Get user's certificates
    getUserCertificates(state) {
      return state.userCertificates
    },

    // Get course by ID
    getCourseById: (state) => (courseId) => {
      return state.courses.find(course => course.id === courseId)
    },

    // Get user's progress for a course
    getCourseProgress: (state) => (courseId) => {
      return state.userProgress[courseId] || { completed: 0, total: 0 }
    },

    // Get lesson by ID
    getLessonById: (state) => (lessonId) => {
      return state.lessonContent[lessonId] || null
    },

    // Get quiz results for user
    getQuizResults(state) {
      return state.quizResults
    },

    // Get user stats
    getUserStats(state) {
      return state.userStats
    },

    // Get custom courses
    getCustomCourses(state) {
      return state.customCourses
    },

    // Get audit log
    getAuditLog(state) {
      return state.trainingAuditLog
    },

    // Get courses by role
    getCoursesByRole: (state) => (role) => {
      return state.courses.filter(course => 
        !course.targetRoles || course.targetRoles.includes(role)
      )
    }
  },

  mutations: {
    // Set all courses
    SET_COURSES(state, courses) {
      state.courses = courses
    },

    // Add a course to the catalog
    ADD_COURSE(state, course) {
      state.courses.push(course)
    },

    // Set current course
    SET_CURRENT_COURSE(state, course) {
      state.currentCourse = course
    },

    // Enroll user in course
    ENROLL_IN_COURSE(state, { courseId, userId }) {
      const enrollment = {
        courseId,
        userId,
        enrolledDate: new Date(),
        status: 'in-progress',
        progress: 0,
        modules: []
      }
      state.userEnrollments.push(enrollment)
      state.userStats.totalCoursesEnrolled++
    },

    // Update course enrollment status
    UPDATE_ENROLLMENT_STATUS(state, { courseId, status, progress }) {
      const enrollment = state.userEnrollments.find(e => e.courseId === courseId)
      if (enrollment) {
        enrollment.status = status
        if (progress !== undefined) {
          enrollment.progress = progress
        }
        if (status === 'completed') {
          state.userStats.completedCourses++
        }
      }
    },

    // Update module completion
    MARK_MODULE_COMPLETE(state, { courseId, moduleId }) {
      const enrollment = state.userEnrollments.find(e => e.courseId === courseId)
      if (enrollment) {
        if (!enrollment.modules) enrollment.modules = []
        if (!enrollment.modules.includes(moduleId)) {
          enrollment.modules.push(moduleId)
        }
      }
      state.completedModules.push({ courseId, moduleId, completedDate: new Date() })
    },

    // Update user progress
    UPDATE_PROGRESS(state, { courseId, progress }) {
      state.userProgress[courseId] = progress
    },

    // Set current lesson
    SET_CURRENT_LESSON(state, lesson) {
      state.currentLesson = lesson
    },

    // Set lesson content
    SET_LESSON_CONTENT(state, { lessonId, content }) {
      state.lessonContent[lessonId] = content
    },

    // Save quiz result
    SAVE_QUIZ_RESULT(state, quizResult) {
      state.quizResults.push({
        ...quizResult,
        attemptDate: new Date()
      })
      state.currentQuizScore = quizResult.score
    },

    // Issue certificate
    ISSUE_CERTIFICATE(state, certificate) {
      state.userCertificates.push({
        ...certificate,
        issuedDate: new Date(),
        certificateId: `CERT-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`
      })
    },

    // Update user stats
    UPDATE_USER_STATS(state, stats) {
      state.userStats = { ...state.userStats, ...stats }
    },

    // Add audit log entry
    ADD_AUDIT_LOG(state, entry) {
      state.trainingAuditLog.push({
        ...entry,
        timestamp: new Date(),
        id: `LOG-${Date.now()}`
      })
    },

    // Add custom course
    ADD_CUSTOM_COURSE(state, course) {
      state.customCourses.push({
        ...course,
        createdDate: new Date(),
        isCustom: true
      })
    },

    // Update custom course
    UPDATE_CUSTOM_COURSE(state, course) {
      const index = state.customCourses.findIndex(c => c.id === course.id)
      if (index !== -1) {
        state.customCourses[index] = { ...state.customCourses[index], ...course }
      }
    }
  },

  actions: {
    // Load courses from API
    async loadCourses({ commit }) {
      // This will be called from mockAPI
      try {
        // Courses will be set via SET_COURSES mutation
        return true
      } catch (error) {
        console.error('Error loading courses:', error)
        throw error
      }
    },

    // Enroll user in a course
    async enrollCourse({ commit }, { courseId, userId, roleContext }) {
      commit('ENROLL_IN_COURSE', { courseId, userId })
      commit('ADD_AUDIT_LOG', {
        action: 'enroll',
        courseId,
        userId,
        details: `User enrolled in course (Role: ${roleContext})`
      })
      return true
    },

    // Complete a module
    async completeModule({ commit }, { courseId, moduleId, userId }) {
      commit('MARK_MODULE_COMPLETE', { courseId, moduleId })
      commit('ADD_AUDIT_LOG', {
        action: 'module_complete',
        courseId,
        moduleId,
        userId,
        details: 'Module completed successfully'
      })
    },

    // Submit quiz
    async submitQuiz({ commit }, quizData) {
      const { courseId, moduleId, quizId, userId, answers, score } = quizData
      
      commit('SAVE_QUIZ_RESULT', {
        courseId,
        moduleId,
        quizId,
        userId,
        answers,
        score,
        passed: score >= 70
      })

      // Check if should award certificate
      if (score >= 70) {
        commit('ADD_AUDIT_LOG', {
          action: 'quiz_passed',
          courseId,
          userId,
          details: `Quiz completed with score ${score}%`
        })
        return { passed: true, score }
      } else {
        commit('ADD_AUDIT_LOG', {
          action: 'quiz_failed',
          courseId,
          userId,
          details: `Quiz attempted with score ${score}%`
        })
        return { passed: false, score, retryAllowed: true }
      }
    },

    // Complete course and issue certificate
    async completeCourse({ commit, state }, { courseId, userId }) {
      const course = state.courses.find(c => c.id === courseId)
      
      commit('UPDATE_ENROLLMENT_STATUS', { 
        courseId, 
        status: 'completed', 
        progress: 100 
      })

      // Issue certificate
      commit('ISSUE_CERTIFICATE', {
        courseId,
        userId,
        courseName: course?.title,
        completionDate: new Date()
      })

      commit('ADD_AUDIT_LOG', {
        action: 'course_completed',
        courseId,
        userId,
        details: `Course "${course?.title}" completed and certificate issued`
      })

      return true
    },

    // Create custom course
    async createCustomCourse({ commit }, courseData) {
      const customCourse = {
        ...courseData,
        id: `CUSTOM-${Date.now()}`,
        isCustom: true
      }
      
      commit('ADD_CUSTOM_COURSE', customCourse)
      commit('ADD_AUDIT_LOG', {
        action: 'custom_course_created',
        courseId: customCourse.id,
        details: `Custom course "${courseData.title}" created`
      })

      return customCourse
    },

    // Get user training dashboard stats
    async getUserTrainingStats({ state }, userId) {
      return {
        ...state.userStats,
        enrolledCourses: state.userEnrollments.length,
        completedCourses: state.userEnrollments.filter(e => e.status === 'completed').length,
        inProgressCourses: state.userEnrollments.filter(e => e.status === 'in-progress').length,
        certificates: state.userCertificates.length,
        quizzesPassed: state.quizResults.filter(q => q.passed).length,
        averageQuizScore: state.quizResults.length > 0 
          ? (state.quizResults.reduce((sum, q) => sum + q.score, 0) / state.quizResults.length).toFixed(1)
          : 0
      }
    },

    // Export certificate
    async exportCertificate({ state }, certificateId) {
      const certificate = state.userCertificates.find(c => c.certificateId === certificateId)
      if (certificate) {
        return {
          ...certificate,
          exportFormat: 'PDF',
          downloadUrl: `/api/certificates/${certificateId}/download`
        }
      }
      return null
    },

    // Get audit log for compliance
    async getComplianceAuditLog({ state }, { startDate, endDate, courseId }) {
      let log = state.trainingAuditLog

      if (courseId) {
        log = log.filter(entry => entry.courseId === courseId)
      }

      if (startDate && endDate) {
        log = log.filter(entry => 
          entry.timestamp >= startDate && entry.timestamp <= endDate
        )
      }

      return log
    }
  }
}
