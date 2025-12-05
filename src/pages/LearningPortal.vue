<template>
  <div class="learning-portal">
    <!-- Header -->
    <nav class="breadcrumb mt-5" aria-label="breadcrumbs">
      <ul>
        <li><router-link to="/dashboard">Dashboard</router-link></li>
        <li class="is-active"><router-link to="/learning" aria-current="true">Learning Portal</router-link></li>
      </ul>
    </nav>

    <div class="columns is-multiline">
      <div class="column is-12">
        <h1 class="title">
          <font-awesome-icon icon="graduation-cap" class="mr-3" />
          Learning Management & Training Portal
        </h1>
        <p class="subtitle">Complete role-based training courses and certifications to master Kontext EDIC platform</p>
      </div>
    </div>

    <!-- User Stats Banner -->
    <section class="section pt-2 pb-0">
      <div class="container">
        <div class="columns is-multiline">
          <div class="column is-3">
            <div class="card stats-card gradient-blue-primary">
              <div class="card-content has-text-centered">
                <p class="heading has-text-white">Courses Completed</p>
                <p class="title has-text-white">{{ userStats.completedCourses }}</p>
                <p class="help has-text-white-ter">{{ userStats.inProgressCourses }} in progress</p>
              </div>
            </div>
          </div>
          <div class="column is-3">
            <div class="card stats-card gradient-blue-secondary">
              <div class="card-content has-text-centered">
                <p class="heading has-text-white">Certifications</p>
                <p class="title has-text-white">{{ userStats.certificates }}</p>
                <p class="help has-text-white-ter">Training credentials</p>
              </div>
            </div>
          </div>
          <div class="column is-3">
            <div class="card stats-card gradient-yellow">
              <div class="card-content has-text-centered">
                <p class="heading">Average Score</p>
                <p class="title">{{ userStats.averageQuizScore }}%</p>
                <p class="help">Quiz performance</p>
              </div>
            </div>
          </div>
          <div class="column is-3">
            <div class="card stats-card gradient-blue-tertiary">
              <div class="card-content has-text-centered">
                <p class="heading has-text-white">Compliance Status</p>
                <p class="title has-text-white" :class="complianceClass">{{ userStats.complianceStatus }}</p>
                <p class="help has-text-white-ter">Training requirements</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Tabs -->
    <section class="section">
      <div class="container">
        <div class="tabs is-fullwidth">
          <ul>
            <li :class="{ 'is-active': activeTab === 'all' }">
              <a @click="activeTab = 'all'">
                <span class="icon"><font-awesome-icon icon="book" /></span>
                <span>All Courses</span>
              </a>
            </li>
            <li :class="{ 'is-active': activeTab === 'progress' }">
              <a @click="activeTab = 'progress'">
                <span class="icon"><font-awesome-icon icon="tasks-alt" /></span>
                <span>My Progress</span>
              </a>
            </li>
            <li :class="{ 'is-active': activeTab === 'certificates' }">
              <a @click="activeTab = 'certificates'">
                <span class="icon"><font-awesome-icon icon="award" /></span>
                <span>Certificates</span>
              </a>
            </li>
            <li :class="{ 'is-active': activeTab === 'activity' }">
              <a @click="activeTab = 'activity'">
                <span class="icon"><font-awesome-icon icon="clock" /></span>
                <span>Activity</span>
              </a>
            </li>
          </ul>
        </div>
      </div>
    </section>

    <!-- Tab: All Courses -->
    <section v-show="activeTab === 'all'" class="section pt-0">
      <div class="container">
        <!-- Filter by Role -->
        <div class="field mb-5">
          <label class="label">Filter by Role</label>
          <div class="control">
            <div class="select">
              <select v-model="selectedRole">
                <option value="">All Roles</option>
                <option value="Operator">Operator</option>
                <option value="Supervisor">Supervisor</option>
                <option value="Admin">Administrator</option>
              </select>
            </div>
          </div>
        </div>

        <!-- Courses Grid -->
        <div class="columns is-multiline">
          <div v-for="course in filteredCourses" :key="course.id" class="column is-one-third-desktop is-half-tablet">
            <div class="card course-card">
              <div class="card-image course-thumbnail" :style="{ background: getCourseColor(course.id) }">
                <figure class="image is-4by3">
                  <div class="course-thumbnail-content">
                    <font-awesome-icon :icon="getCourseIcon(course.id)" size="3x" class="has-text-white" />
                    <p class="mt-3 has-text-white">{{ course.title }}</p>
                  </div>
                </figure>
              </div>
              <div class="card-content">
                <p class="heading is-6">{{ course.title }}</p>
                <p class="subtitle is-7 mb-3">{{ course.description }}</p>
                
                <div class="level is-mobile mb-3">
                  <div class="level-left">
                    <div class="level-item">
                      <span class="tag is-light">{{ course.level }}</span>
                    </div>
                  </div>
                  <div class="level-right">
                    <div class="level-item">
                      <small><font-awesome-icon icon="clock" class="mr-1" />{{ course.duration }}h</small>
                    </div>
                  </div>
                </div>

                <!-- Progress Bar if enrolled -->
                <div v-if="isEnrolled(course.id)" class="mb-3">
                  <progress class="progress is-success" :value="getEnrollmentProgress(course.id)" max="100"></progress>
                  <p class="help">{{ getEnrollmentProgress(course.id) }}% Complete</p>
                </div>

                <div class="field is-grouped">
                  <div class="control">
                    <button 
                      v-if="!isEnrolled(course.id)"
                      @click="enrollCourse(course.id)"
                      class="button is-success is-small is-fullwidth"
                    >
                      Enroll Now
                    </button>
                    <router-link 
                      v-else
                      :to="`/course/${course.id}`"
                      class="button is-info is-small is-fullwidth"
                    >
                      Continue Learning
                    </router-link>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Tab: My Progress -->
    <section v-show="activeTab === 'progress'" class="section pt-0">
      <div class="container">
        <div v-if="enrolledCourses.length > 0" class="columns is-multiline">
          <div class="column is-12">
            <h3 class="title is-4">In Progress Courses</h3>
          </div>
          <div v-for="course in enrolledCourses" :key="course.courseId" class="column is-12">
            <div class="card">
              <div class="card-content">
                <div class="level">
                  <div class="level-left">
                    <div class="level-item">
                      <div>
                        <p class="heading">{{ getCourseTitle(course.courseId) }}</p>
                        <p class="subheading">{{ course.status === 'completed' ? 'Completed' : 'In Progress' }}</p>
                      </div>
                    </div>
                  </div>
                  <div class="level-right">
                    <div class="level-item">
                      <div class="has-text-centered">
                        <p class="heading">{{ course.progress }}%</p>
                        <progress class="progress is-info" :value="course.progress" max="100"></progress>
                      </div>
                    </div>
                  </div>
                </div>
                <div class="mt-3">
                  <router-link 
                    :to="`/course/${course.courseId}`"
                    class="button is-small"
                  >
                    Continue
                  </router-link>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div v-else class="content has-text-centered">
          <p><font-awesome-icon icon="inbox" size="3x" class="mb-3" /></p>
          <p>You haven't enrolled in any courses yet. Start learning today!</p>
        </div>
      </div>
    </section>

    <!-- Tab: Certificates -->
    <section v-show="activeTab === 'certificates'" class="section pt-0">
      <div class="container">
        <div v-if="userCertificates.length > 0">
          <div class="columns is-multiline">
            <div v-for="cert in userCertificates" :key="cert.certificateId" class="column is-one-third-desktop is-half-tablet">
              <div class="card certificate-card">
                <div class="card-content has-text-centered">
                  <p class="heading mb-3">
                    <font-awesome-icon icon="award" size="2x" class="has-text-success" />
                  </p>
                  <p class="heading">{{ cert.courseName }}</p>
                  <p class="subheading is-7">Issued: {{ formatDate(cert.issuedDate) }}</p>
                  <p class="help is-7 mb-3">ID: {{ cert.certificateId }}</p>
                  <div class="field is-grouped is-grouped-multiline">
                    <div class="control">
                      <button @click="downloadCertificate(cert.certificateId)" class="button is-small is-success">
                        <span class="icon"><font-awesome-icon icon="download" /></span>
                        <span>Download PDF</span>
                      </button>
                    </div>
                    <div class="control">
                      <button @click="shareCertificate(cert.certificateId)" class="button is-small is-info">
                        <span class="icon"><font-awesome-icon icon="share-alt" /></span>
                        <span>Share</span>
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div v-else class="content has-text-centered">
          <p><font-awesome-icon icon="award" size="3x" class="mb-3" /></p>
          <p>No certificates yet. Complete a course to earn your first certificate!</p>
        </div>
      </div>
    </section>

    <!-- Tab: Activity -->
    <section v-show="activeTab === 'activity'" class="section pt-0">
      <div class="container">
        <div class="box">
          <h3 class="title is-5">Recent Training Activity</h3>
          <div class="timeline">
            <div v-for="activity in recentActivity" :key="activity.id" class="timeline-item">
              <div class="timeline-marker">
                <span class="icon">
                  <font-awesome-icon :icon="getActivityIcon(activity.action)" />
                </span>
              </div>
              <div class="timeline-content">
                <p class="heading is-7">{{ formatDate(activity.timestamp) }}</p>
                <p>{{ activity.details }}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>

<script>
import { mapState, mapGetters } from 'vuex'
import { mockAPI } from '@/services/mockAPI'

export default {
  name: 'LearningPortal',
  data() {
    return {
      activeTab: 'all',
      courses: [],
      enrolledCourses: [],
      userStats: {
        completedCourses: 0,
        inProgressCourses: 0,
        certificates: 0,
        averageQuizScore: 0,
        complianceStatus: 'On Track'
      },
      userCertificates: [],
      recentActivity: [],
      selectedRole: '',
      courseColors: [
        'linear-gradient(135deg, #082b3f 0%, #0a3a52 100%)',
        'linear-gradient(135deg, #0a3a52 0%, #1a5f7a 100%)',
        'linear-gradient(135deg, #1a5f7a 0%, #3273dc 100%)',
        'linear-gradient(135deg, #3273dc 0%, #5b9eff 100%)',
        'linear-gradient(135deg, #0a3a52 0%, #082b3f 100%)',
        'linear-gradient(135deg, #1a5f7a 0%, #0a3a52 100%)'
      ],
      courseIcons: ['book', 'envelope', 'tachometer-alt', 'project-diagram', 'cog', 'lock']
    }
  },

  computed: {
    ...mapState('lms', ['userEnrollments', 'userCertificates']),

    filteredCourses() {
      if (!this.selectedRole) return this.courses
      return this.courses.filter(course => 
        !course.targetRoles || course.targetRoles.includes(this.selectedRole)
      )
    },

    complianceClass() {
      if (this.userStats.complianceStatus === 'On Track') return 'has-text-success'
      if (this.userStats.complianceStatus === 'At Risk') return 'has-text-warning'
      return 'has-text-danger'
    }
  },

  mounted() {
    this.loadData()
  },

  methods: {
    async loadData() {
      try {
        // Load courses
        const coursesResponse = await mockAPI.getCourses()
        this.courses = coursesResponse.data

        // Get current user ID (from auth state)
        const userId = this.$store.state.user?.profile?.id || 'user-123'

        // Load enrollments
        const enrollmentsResponse = await mockAPI.getUserEnrollments(userId)
        this.enrolledCourses = enrollmentsResponse.data

        // Load certificates
        const certificatesResponse = await mockAPI.getUserCertificates(userId)
        this.userCertificates = certificatesResponse.data

        // Load analytics
        const analyticsResponse = await mockAPI.getTrainingAnalytics(userId)
        this.userStats = analyticsResponse.data
        this.recentActivity = analyticsResponse.data.recentActivity.map((activity, index) => ({
          ...activity,
          id: index,
          action: this.extractAction(activity.action)
        }))
      } catch (error) {
        console.error('Error loading learning portal data:', error)
        this.$store.dispatch('addNotification', {
          type: 'error',
          message: 'Failed to load learning portal data'
        })
      }
    },

    isEnrolled(courseId) {
      return this.enrolledCourses.some(e => e.courseId === courseId)
    },

    getEnrollmentProgress(courseId) {
      const enrollment = this.enrolledCourses.find(e => e.courseId === courseId)
      return enrollment?.progress || 0
    },

    getCourseTitle(courseId) {
      const course = this.courses.find(c => c.id === courseId)
      return course?.title || 'Unknown Course'
    },

    async enrollCourse(courseId) {
      try {
        const userId = this.$store.state.user?.profile?.id || 'user-123'
        const role = this.$store.state.user?.profile?.role || 'Operator'
        
        await this.$store.dispatch('lms/enrollCourse', {
          courseId,
          userId,
          roleContext: role
        })

        // Reload enrollments
        const response = await mockAPI.getUserEnrollments(userId)
        this.enrolledCourses = response.data

        this.$store.dispatch('addNotification', {
          type: 'success',
          message: 'Successfully enrolled in course!'
        })
      } catch (error) {
        console.error('Error enrolling in course:', error)
        this.$store.dispatch('addNotification', {
          type: 'error',
          message: 'Failed to enroll in course'
        })
      }
    },

    downloadCertificate(certificateId) {
      this.$store.dispatch('addNotification', {
        type: 'success',
        message: `Downloading certificate: ${certificateId}`
      })
      // In production, this would trigger actual PDF download
    },

    shareCertificate(certificateId) {
      this.$store.dispatch('addNotification', {
        type: 'info',
        message: 'Certificate link copied to clipboard'
      })
      // In production, this would generate shareable link
    },

    formatDate(date) {
      return new Date(date).toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'short',
        day: 'numeric'
      })
    },

    extractAction(actionString) {
      if (actionString.includes('Completed')) return 'check-circle'
      if (actionString.includes('Scored')) return 'star'
      if (actionString.includes('Enrolled')) return 'graduation-cap'
      return 'info-circle'
    },

    getActivityIcon(action) {
      const iconMap = {
        'check-circle': 'check-circle',
        'star': 'star',
        'graduation-cap': 'graduation-cap',
        'info-circle': 'info-circle'
      }
      return iconMap[action] || 'info-circle'
    },

    getCourseColor(courseId) {
      const courseIndex = this.courses.findIndex(c => c.id === courseId)
      return this.courseColors[courseIndex % this.courseColors.length]
    },

    getCourseIcon(courseId) {
      const courseIndex = this.courses.findIndex(c => c.id === courseId)
      return this.courseIcons[courseIndex % this.courseIcons.length]
    }
  }
}
</script>

<style scoped>
.learning-portal {
  background-color: #f5f5f5;
  min-height: 100vh;
  padding-bottom: 3rem;
}

.stats-card {
  transition: transform 0.2s, box-shadow 0.2s;
}

.stats-card:hover {
  transform: translateY(-5px);
  box-shadow: 0 5px 15px rgba(0, 0, 0, 0.1);
}

.gradient-blue-primary {
  background: linear-gradient(135deg, #082b3f 0%, #0a3a52 100%);
  color: white;
}

.gradient-blue-secondary {
  background: linear-gradient(135deg, #0a3a52 0%, #082b3f 100%);
  color: white;
}

.gradient-blue-tertiary {
  background: linear-gradient(135deg, #0a3a52 0%, #0a1821 100%);
  color: white;
}

.gradient-yellow {
  background: linear-gradient(135deg, #ffdd57 0%, #ffd93d 100%);
  color: #0a1821;
}

.course-card {
  transition: transform 0.2s, box-shadow 0.2s;
  height: 100%;
  display: flex;
  flex-direction: column;
}

.course-card:hover {
  transform: translateY(-5px);
  box-shadow: 0 5px 20px rgba(0, 0, 0, 0.15);
}

.course-card .card-content {
  flex-grow: 1;
  display: flex;
  flex-direction: column;
}

.course-thumbnail {
  background: linear-gradient(135deg, #082b3f 0%, #0a3a52 100%);
  min-height: 180px;
  display: flex;
  align-items: center;
  justify-content: center;
  border-bottom: 1px solid #f0f0f0;
}

.course-thumbnail-content {
  text-align: center;
  padding: 2rem;
  width: 100%;
}

.course-thumbnail-content p {
  font-weight: 600;
  font-size: 0.875rem;
  word-wrap: break-word;
}

.certificate-card {
  border: 2px solid #f0f0f0;
  transition: border-color 0.2s;
}

.certificate-card:hover {
  border-color: #3273dc;
}

.timeline {
  position: relative;
  padding: 2rem 0;
}

.timeline-item {
  display: flex;
  margin-bottom: 2rem;
  position: relative;
}

.timeline-item::before {
  content: '';
  position: absolute;
  left: 20px;
  top: 40px;
  bottom: -40px;
  width: 2px;
  background-color: #dbdbdb;
}

.timeline-item:last-child::before {
  display: none;
}

.timeline-marker {
  width: 40px;
  height: 40px;
  background-color: #f5f5f5;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  margin-right: 1.5rem;
  border: 2px solid #dbdbdb;
  flex-shrink: 0;
}

.timeline-item:nth-child(even) .timeline-marker {
  background-color: #3273dc;
  color: white;
  border-color: #3273dc;
}

.timeline-content {
  padding-top: 0.5rem;
}

.heading {
  color: #363636;
  font-weight: 600;
}

.subheading {
  color: #7a7a7a;
  font-size: 0.875rem;
}
</style>
