<template>
  <div class="training-management">
    <!-- Header -->
    <nav class="breadcrumb mt-5" aria-label="breadcrumbs">
      <ul>
        <li><router-link to="/dashboard">Dashboard</router-link></li>
        <li class="is-active"><router-link to="/training-management" aria-current="true">Training Management</router-link></li>
      </ul>
    </nav>

    <div class="columns is-multiline">
      <div class="column is-12">
        <h1 class="title">
          <font-awesome-icon icon="chart-bar" class="mr-3" />
          Training Management & Analytics
        </h1>
        <p class="subtitle">Monitor training progress, compliance, and organizational learning metrics</p>
      </div>
    </div>

    <!-- KPI Cards -->
    <section class="section pt-2 pb-0">
      <div class="container">
        <div class="columns is-multiline">
          <div class="column is-3">
            <div class="card kpi-card gradient-blue-primary">
              <div class="card-content has-text-centered">
                <p class="heading has-text-white">Total Users</p>
                <p class="title has-text-white">{{ adminStats.totalUsers }}</p>
                <p class="help has-text-white-ter">Active personnel</p>
              </div>
            </div>
          </div>
          <div class="column is-3">
            <div class="card kpi-card gradient-blue-secondary">
              <div class="card-content has-text-centered">
                <p class="heading has-text-white">Training Enrollment</p>
                <p class="title has-text-white">{{ adminStats.enrolledInTraining }}</p>
                <p class="help has-text-white-ter">{{ ((adminStats.enrolledInTraining / adminStats.totalUsers) * 100).toFixed(1) }}% enrolled</p>
              </div>
            </div>
          </div>
          <div class="column is-3">
            <div class="card kpi-card gradient-yellow">
              <div class="card-content has-text-centered">
                <p class="heading">Completion Rate</p>
                <p class="title">{{ adminStats.completionRate }}%</p>
                <p class="help">Courses finished</p>
              </div>
            </div>
          </div>
          <div class="column is-3">
            <div class="card kpi-card gradient-blue-tertiary">
              <div class="card-content has-text-centered">
                <p class="heading has-text-white">Compliance Rate</p>
                <p class="title has-text-white">{{ adminStats.complianceRate }}%</p>
                <p class="help has-text-white-ter">Training requirements met</p>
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
            <li :class="{ 'is-active': activeTab === 'overview' }">
              <a @click="activeTab = 'overview'">
                <span class="icon"><font-awesome-icon icon="chart-pie" /></span>
                <span>Overview</span>
              </a>
            </li>
            <li :class="{ 'is-active': activeTab === 'departments' }">
              <a @click="activeTab = 'departments'">
                <span class="icon"><font-awesome-icon icon="sitemap" /></span>
                <span>Departments</span>
              </a>
            </li>
            <li :class="{ 'is-active': activeTab === 'courses' }">
              <a @click="activeTab = 'courses'">
                <span class="icon"><font-awesome-icon icon="book" /></span>
                <span>Course Analytics</span>
              </a>
            </li>
            <li :class="{ 'is-active': activeTab === 'compliance' }">
              <a @click="activeTab = 'compliance'">
                <span class="icon"><font-awesome-icon icon="check-circle" /></span>
                <span>Compliance</span>
              </a>
            </li>
            <li :class="{ 'is-active': activeTab === 'audit' }">
              <a @click="activeTab = 'audit'">
                <span class="icon"><font-awesome-icon icon="history" /></span>
                <span>Audit Log</span>
              </a>
            </li>
          </ul>
        </div>
      </div>
    </section>

    <!-- Overview Tab -->
    <section v-show="activeTab === 'overview'" class="section pt-0">
      <div class="container">
        <div class="columns is-multiline">
          <div class="column is-12">
            <h3 class="title is-4">Training Performance Overview</h3>
          </div>
          <div class="column is-6">
            <div class="card">
              <header class="card-header">
                <p class="card-header-title">Average Score Distribution</p>
              </header>
              <div class="card-content">
                <div class="box has-background-light">
                  <p class="heading">Average Quiz Score</p>
                  <p class="title is-3">{{ adminStats.averageScore }}%</p>
                </div>
                <div class="progress-bars">
                  <div class="progress-item mb-3">
                    <p class="is-size-7 mb-1">90-100%: Excellent</p>
                    <progress class="progress is-success" value="65" max="100"></progress>
                  </div>
                  <div class="progress-item mb-3">
                    <p class="is-size-7 mb-1">80-89%: Good</p>
                    <progress class="progress is-info" value="25" max="100"></progress>
                  </div>
                  <div class="progress-item mb-3">
                    <p class="is-size-7 mb-1">70-79%: Satisfactory</p>
                    <progress class="progress is-warning" value="8" max="100"></progress>
                  </div>
                  <div class="progress-item">
                    <p class="is-size-7 mb-1">Below 70%: Needs Improvement</p>
                    <progress class="progress is-danger" value="2" max="100"></progress>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div class="column is-6">
            <div class="card">
              <header class="card-header">
                <p class="card-header-title">Top Performing Courses</p>
              </header>
              <div class="card-content">
                <div v-for="(course, index) in adminStats.topCourses" :key="course.courseId" class="box mb-3">
                  <p class="heading is-6">{{ index + 1 }}. {{ course.title }}</p>
                  <div class="level is-mobile">
                    <div class="level-left">
                      <p class="level-item is-size-7">{{ course.enrollments }} enrollments</p>
                    </div>
                    <div class="level-right">
                      <progress class="progress is-success" :value="course.enrollments" max="150"></progress>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Departments Tab -->
    <section v-show="activeTab === 'departments'" class="section pt-0">
      <div class="container">
        <div class="card">
          <header class="card-header">
            <p class="card-header-title">Department Training Compliance</p>
          </header>
          <div class="card-content">
            <table class="table is-fullwidth is-hoverable">
              <thead>
                <tr>
                  <th>Department</th>
                  <th>Total Staff</th>
                  <th>Trained</th>
                  <th>Training Rate</th>
                  <th>Compliance</th>
                  <th>Action</th>
                </tr>
              </thead>
              <tbody>
                <tr v-for="dept in adminStats.departmentBreakdown" :key="dept.department">
                  <td>{{ dept.department }}</td>
                  <td>{{ dept.totalUsers }}</td>
                  <td>{{ dept.trained }}</td>
                  <td>
                    <progress class="progress is-info" :value="(dept.trained / dept.totalUsers) * 100" max="100"></progress>
                    {{ ((dept.trained / dept.totalUsers) * 100).toFixed(1) }}%
                  </td>
                  <td>
                    <span class="tag" :class="dept.compliance >= 95 ? 'is-success' : dept.compliance >= 80 ? 'is-warning' : 'is-danger'">
                      {{ dept.compliance }}%
                    </span>
                  </td>
                  <td>
                    <button @click="viewDepartmentDetails(dept.department)" class="button is-small is-light">
                      View
                    </button>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </section>

    <!-- Courses Tab -->
    <section v-show="activeTab === 'courses'" class="section pt-0">
      <div class="container">
        <div class="columns is-multiline">
          <div class="column is-12">
            <h3 class="title is-4">Course Enrollment & Performance</h3>
          </div>
          <div v-for="course in adminStats.topCourses" :key="course.courseId" class="column is-12">
            <div class="card">
              <div class="card-content">
                <div class="level">
                  <div class="level-left">
                    <div class="level-item">
                      <div>
                        <p class="heading">{{ course.title }}</p>
                        <p class="subheading">Course ID: {{ course.courseId }}</p>
                      </div>
                    </div>
                  </div>
                  <div class="level-right">
                    <div class="level-item has-text-right">
                      <div>
                        <p class="heading">{{ course.enrollments }} Enrollments</p>
                        <progress class="progress is-info" :value="course.enrollments" max="150"></progress>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Compliance Tab -->
    <section v-show="activeTab === 'compliance'" class="section pt-0">
      <div class="container">
        <div class="columns is-multiline">
          <div class="column is-12">
            <div class="card">
              <header class="card-header">
                <p class="card-header-title">Training Compliance Report</p>
              </header>
              <div class="card-content">
                <div class="box">
                  <p class="heading mb-2">Overall Compliance Status</p>
                  <div class="level">
                    <div class="level-left">
                      <div class="level-item">
                        <div>
                          <p class="title is-2 has-text-success">{{ adminStats.complianceRate }}%</p>
                          <p class="subtitle">Organization Compliant</p>
                        </div>
                      </div>
                    </div>
                    <div class="level-right">
                      <div class="level-item">
                        <div class="has-text-right">
                          <p class="heading">{{ adminStats.enrolledInTraining }}/{{ adminStats.totalUsers }} Users</p>
                          <p>{{ adminStats.totalUsers - adminStats.enrolledInTraining }} Users Pending</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                <div class="message is-info">
                  <div class="message-header">
                    <p>Compliance Requirements</p>
                  </div>
                  <div class="message-body">
                    <ul>
                      <li>✓ All users must enroll in role-based training</li>
                      <li>✓ Minimum 70% score on assessments</li>
                      <li>✓ Annual recertification required</li>
                      <li>✓ Complete audit trail maintained</li>
                    </ul>
                  </div>
                </div>

                <div class="mt-4">
                  <button @click="exportComplianceReport" class="button is-success">
                    <span class="icon"><font-awesome-icon icon="download" /></span>
                    <span>Export Compliance Report</span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Audit Tab -->
    <section v-show="activeTab === 'audit'" class="section pt-0">
      <div class="container">
        <div class="card">
          <header class="card-header">
            <p class="card-header-title">Training Audit Log</p>
          </header>
          <div class="card-content">
            <table class="table is-fullwidth is-striped is-hoverable">
              <thead>
                <tr>
                  <th>Timestamp</th>
                  <th>User</th>
                  <th>Action</th>
                  <th>Course/Details</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                <tr v-for="log in auditLog" :key="log.id">
                  <td class="is-size-7">{{ formatDate(log.timestamp) }}</td>
                  <td>{{ log.userId }}</td>
                  <td>
                    <span class="tag is-light">{{ log.action }}</span>
                  </td>
                  <td class="is-size-7">{{ log.details }}</td>
                  <td>
                    <span v-if="log.action.includes('passed')" class="tag is-success">Passed</span>
                    <span v-else-if="log.action.includes('failed')" class="tag is-danger">Failed</span>
                    <span v-else class="tag is-info">Recorded</span>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>

<script>
import { mockAPI } from '@/services/mockAPI'

export default {
  name: 'TrainingManagement',
  data() {
    return {
      activeTab: 'overview',
      adminStats: {
        totalUsers: 150,
        enrolledInTraining: 145,
        completionRate: 78.5,
        averageScore: 82.3,
        complianceRate: 95.2,
        topCourses: [],
        departmentBreakdown: []
      },
      auditLog: []
    }
  },

  mounted() {
    this.loadAdminStats()
  },

  methods: {
    async loadAdminStats() {
      try {
        const response = await mockAPI.getAdminTrainingStats('org-123')
        this.adminStats = response.data

        const auditResponse = await mockAPI.getTrainingAuditLog({})
        this.auditLog = auditResponse.data
      } catch (error) {
        console.error('Error loading admin stats:', error)
        this.$store.dispatch('addNotification', {
          type: 'error',
          message: 'Failed to load training management data'
        })
      }
    },

    viewDepartmentDetails(department) {
      this.$store.dispatch('addNotification', {
        type: 'info',
        message: `Loading details for ${department} department...`
      })
      // In production, navigate to department detail page
    },

    exportComplianceReport() {
      this.$store.dispatch('addNotification', {
        type: 'success',
        message: 'Compliance report downloaded as PDF'
      })
      // In production, trigger actual file download
    },

    formatDate(date) {
      return new Date(date).toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'short',
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
      })
    }
  }
}
</script>

<style scoped>
.training-management {
  background-color: #f5f5f5;
  min-height: 100vh;
  padding-bottom: 3rem;
}

.kpi-card {
  transition: transform 0.2s, box-shadow 0.2s;
}

.kpi-card:hover {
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

.progress-bars {
  margin-top: 1rem;
}

.progress-item {
  display: flex;
  align-items: center;
  gap: 1rem;
}

.progress-item p {
  min-width: 100px;
}

.subheading {
  color: #7a7a7a;
  font-size: 0.875rem;
  margin-top: 0.25rem;
}
</style>
