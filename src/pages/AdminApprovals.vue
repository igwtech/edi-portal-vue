<template>
  <div class="admin-approvals">
    <nav class="breadcrumb mt-5" aria-label="breadcrumbs">
      <ul>
        <li><router-link to="/dashboard">Dashboard</router-link></li>
        <li class="is-active"><router-link to="/admin-approvals" aria-current="true">Partner Approval Requests</router-link></li>
      </ul>
    </nav>

    <div class="columns is-multiline">
      <div class="column is-12">
        <div class="level">
          <div class="level-left">
            <div class="level-item">
              <h1 class="title">
                <font-awesome-icon icon="check-circle" class="mr-2" />
                Partner Registration Approval Requests
              </h1>
            </div>
          </div>
          <div class="level-right">
            <div class="level-item">
              <div class="buttons">
                <button class="button" style="background: linear-gradient(135deg, #082b3f 0%, #0a3a52 100%); color: white; border-color: #082b3f;" @click="refreshRequests" :disabled="isLoading">
                  <span class="icon">
                    <font-awesome-icon icon="sync" :spin="isLoading" />
                  </span>
                  <span>Refresh</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- Statistics Cards -->
    <div class="columns">
      <div class="column is-3">
        <div class="card gradient-blue-primary">
          <div class="card-content has-text-white">
            <div class="level">
              <div class="level-left">
                <div>
                  <p class="title is-4 has-text-white">{{ stats.pending }}</p>
                  <p class="subtitle is-6 has-text-white">Pending Approval</p>
                </div>
              </div>
              <div class="level-right">
                <span class="icon is-large">
                  <font-awesome-icon icon="clock" size="2x" />
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
      
      <div class="column is-3">
        <div class="card gradient-blue-secondary">
          <div class="card-content has-text-white">
            <div class="level">
              <div class="level-left">
                <div>
                  <p class="title is-4 has-text-white">{{ stats.approved }}</p>
                  <p class="subtitle is-6 has-text-white">Approved Today</p>
                </div>
              </div>
              <div class="level-right">
                <span class="icon is-large">
                  <font-awesome-icon icon="check" size="2x" />
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
      
      <div class="column is-3">
        <div class="card has-background-danger">
          <div class="card-content has-text-white">
            <div class="level">
              <div class="level-left">
                <div>
                  <p class="title is-4 has-text-white">{{ stats.rejected }}</p>
                  <p class="subtitle is-6 has-text-white">Rejected Today</p>
                </div>
              </div>
              <div class="level-right">
                <span class="icon is-large">
                  <font-awesome-icon icon="times" size="2x" />
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div class="column is-3">
        <div class="card gradient-blue-tertiary">
          <div class="card-content has-text-white">
            <div class="level">
              <div class="level-left">
                <div>
                  <p class="title is-4 has-text-white">{{ stats.total }}</p>
                  <p class="subtitle is-6 has-text-white">Total Requests</p>
                </div>
              </div>
              <div class="level-right">
                <span class="icon is-large">
                  <font-awesome-icon icon="file-alt" size="2x" />
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- Filter Tabs -->
    <div class="tabs mb-5">
      <ul>
        <li :class="{ 'is-active': activeTab === 'pending' }">
          <a @click="activeTab = 'pending'">
            <span class="icon is-small"><font-awesome-icon icon="hourglass-half" /></span>
            <span>Pending ({{ pendingRequests.length }})</span>
          </a>
        </li>
        <li :class="{ 'is-active': activeTab === 'approved' }">
          <a @click="activeTab = 'approved'">
            <span class="icon is-small"><font-awesome-icon icon="check-circle" /></span>
            <span>Approved ({{ approvedRequests.length }})</span>
          </a>
        </li>
        <li :class="{ 'is-active': activeTab === 'rejected' }">
          <a @click="activeTab = 'rejected'">
            <span class="icon is-small"><font-awesome-icon icon="times-circle" /></span>
            <span>Rejected ({{ rejectedRequests.length }})</span>
          </a>
        </li>
        <li :class="{ 'is-active': activeTab === 'all' }">
          <a @click="activeTab = 'all'">
            <span class="icon is-small"><font-awesome-icon icon="list" /></span>
            <span>All ({{ allRegistrations.length }})</span>
          </a>
        </li>
      </ul>
    </div>

    <!-- No Requests Message -->
    <div v-if="filteredRequests.length === 0" class="notification is-info">
      <p>
        <font-awesome-icon icon="info-circle" class="mr-2" />
        No registration requests found for this status.
      </p>
    </div>

    <!-- Requests List -->
    <div v-for="request in filteredRequests" :key="request.id" class="card mb-4">
      <header class="card-header" style="background: linear-gradient(135deg, #e8f4f8 0%, #d4e8f1 100%); border-bottom: 2px solid #082b3f;">
        <div class="card-header-title" style="color: #082b3f;">
          <div class="level is-fullwidth" style="margin: 0;">
            <div class="level-left">
              <div>
                <p class="title is-5" style="color: #082b3f;">{{ request.companyName }}</p>
                <p class="subtitle is-6" style="color: #0a3a52;">
                  <font-awesome-icon icon="user" class="mr-2" />
                  {{ request.contactFirstName }} {{ request.contactLastName }}
                </p>
              </div>
            </div>
            <div class="level-right">
              <span class="tag" :class="getStatusClass(request.status)">
                {{ request.status }}
              </span>
            </div>
          </div>
        </div>
      </header>

      <div class="card-content">
        <div class="columns">
          <!-- Company & Contact Information -->
          <div class="column is-4">
            <div class="box has-background-white-bis">
              <p class="heading mb-4">
                <font-awesome-icon icon="building" class="mr-2" />
                Company Information
              </p>
              
              <div v-if="editingId === request.id" class="content">
                <div class="field">
                  <label class="label is-small">Company Name</label>
                  <input v-model="getEditData(request.id).companyName" class="input is-small" type="text">
                </div>
                <div class="field">
                  <label class="label is-small">Email</label>
                  <input v-model="getEditData(request.id).companyEmail" class="input is-small" type="email">
                </div>
                <div class="field">
                  <label class="label is-small">Phone</label>
                  <input v-model="getEditData(request.id).companyPhone" class="input is-small" type="tel">
                </div>
                <div class="field">
                  <label class="label is-small">Address</label>
                  <textarea v-model="getEditData(request.id).companyAddress" class="textarea is-small"></textarea>
                </div>
              </div>
              <div v-else class="content is-small">
                <p class="mb-2">
                  <strong>{{ request.companyName }}</strong>
                </p>
                <p class="mb-1">
                  <strong>Email:</strong><br>
                  <a :href="`mailto:${request.companyEmail}`">{{ request.companyEmail }}</a>
                </p>
                <p class="mb-1">
                  <strong>Phone:</strong><br>
                  <a :href="`tel:${request.companyPhone}`">{{ request.companyPhone }}</a>
                </p>
                <p>
                  <strong>Address:</strong><br>
                  {{ request.companyAddress }}
                </p>
              </div>
            </div>

            <div class="box has-background-white-bis">
              <p class="heading mb-4">
                <font-awesome-icon icon="user" class="mr-2" />
                Primary Contact
              </p>
              
              <div v-if="editingId === request.id" class="content">
                <div class="field">
                  <label class="label is-small">First Name</label>
                  <input v-model="getEditData(request.id).contactFirstName" class="input is-small" type="text">
                </div>
                <div class="field">
                  <label class="label is-small">Last Name</label>
                  <input v-model="getEditData(request.id).contactLastName" class="input is-small" type="text">
                </div>
                <div class="field">
                  <label class="label is-small">Email</label>
                  <input v-model="getEditData(request.id).contactEmail" class="input is-small" type="email">
                </div>
                <div class="field">
                  <label class="label is-small">Phone</label>
                  <input v-model="getEditData(request.id).contactPhone" class="input is-small" type="tel">
                </div>
                <div class="field">
                  <label class="label is-small">Job Title</label>
                  <input v-model="getEditData(request.id).jobTitle" class="input is-small" type="text">
                </div>
              </div>
              <div v-else class="content is-small">
                <p class="mb-1">
                  <strong>{{ request.contactFirstName }} {{ request.contactLastName }}</strong>
                </p>
                <p class="mb-1">
                  <strong>Email:</strong><br>
                  <a :href="`mailto:${request.contactEmail}`">{{ request.contactEmail }}</a>
                </p>
                <p class="mb-1">
                  <strong>Phone:</strong><br>
                  <a :href="`tel:${request.contactPhone}`">{{ request.contactPhone }}</a>
                </p>
                <p>
                  <strong>Position:</strong><br>
                  {{ request.jobTitle }}
                </p>
              </div>
            </div>
          </div>

          <!-- Message Types & Approval Details -->
          <div class="column is-8">
            <div class="box has-background-white-bis mb-4">
              <p class="heading mb-4">
                <font-awesome-icon icon="exchange-alt" class="mr-2" />
                Requested Message Types
              </p>
              <div class="tags mb-4">
                <span 
                  v-for="msgType in request.selectedMessageTypes" 
                  :key="msgType"
                  class="tag is-info is-medium"
                >
                  {{ msgType }}
                </span>
              </div>

              <!-- Admin Message Type Approval Selection -->
              <div v-if="request.status === 'Pending Approval'" class="box has-background-white border-warning">
                <p class="heading has-text-warning mb-3">
                  <font-awesome-icon icon="edit" class="mr-2" />
                  Approve Message Types
                </p>
                <p class="help mb-3">Select which message types this partner is approved to use:</p>

                <div class="columns is-multiline">
                  <div v-for="messageType in messageTypes" :key="messageType.code" class="column is-6">
                    <label class="checkbox py-2 px-3 border-box">
                      <input 
                        type="checkbox"
                        :value="messageType.code"
                        v-model="getApprovalData(request.id).approvedMessageTypes"
                      >
                      <strong class="ml-2">{{ messageType.code }}</strong>
                      <br>
                      <small class="ml-4 has-text-grey">{{ messageType.name }}</small>
                    </label>
                  </div>
                </div>
              </div>

              <!-- Approved Message Types Display -->
              <div v-if="request.status === 'Approved'" class="box has-background-success-light mb-4">
                <p class="heading has-text-success mb-3">
                  <font-awesome-icon icon="check-circle" class="mr-2" />
                  Approved Message Types
                </p>
                <div class="tags">
                  <span 
                    v-for="msgType in (request.approvedMessageTypes || [])" 
                    :key="msgType"
                    class="tag is-success is-medium"
                  >
                    {{ msgType }}
                  </span>
                </div>
              </div>

              <!-- Admin Notes -->
              <div class="box has-background-white" style="border-left-color: #082b3f;">
                <p class="heading mb-2" style="color: #082b3f;">
                  <font-awesome-icon icon="sticky-note" class="mr-2" />
                  Admin Notes
                </p>
                <div v-if="editingId === request.id || request.status === 'Pending Approval'" class="field">
                  <div class="control">
                    <textarea 
                      v-model="getApprovalData(request.id).adminNotes"
                      class="textarea" 
                      placeholder="Add notes about this approval..."
                      rows="3"
                    ></textarea>
                  </div>
                </div>
                <div v-if="request.adminNotes && request.status !== 'Pending Approval'" class="content is-small">
                  {{ request.adminNotes }}
                </div>
                <div v-if="!request.adminNotes && request.status !== 'Pending Approval'" class="help">
                  No notes added
                </div>
              </div>
            </div>

            <!-- Submission Timeline -->
            <div class="box has-background-white-bis">
              <p class="heading mb-3">
                <font-awesome-icon icon="history" class="mr-2" />
                Timeline
              </p>
              <div class="content is-small">
                <div class="mb-2">
                  <strong>Submitted:</strong><br>
                  {{ formatDateTime(request.submittedAt) }}
                </div>
                <div v-if="request.approvedAt" class="mb-2">
                  <strong class="has-text-success">Approved:</strong><br>
                  {{ formatDateTime(request.approvedAt) }}
                </div>
                <div v-if="request.rejectedAt">
                  <strong class="has-text-danger">Rejected:</strong><br>
                  {{ formatDateTime(request.rejectedAt) }}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- Action Buttons -->
      <footer v-if="request.status === 'Pending Approval' || editingId === request.id" class="card-footer">
        <div class="card-footer-item">
          <button 
            class="button is-fullwidth"
            style="background: linear-gradient(135deg, #082b3f 0%, #0a3a52 100%); color: white; border-color: #082b3f; font-weight: 600;"
            @click="editingId === request.id ? saveEdits(request) : approveRequest(request)"
            :disabled="editingId !== request.id && getApprovalData(request.id).approvedMessageTypes.length === 0"
          >
            <span class="icon">
              <font-awesome-icon :icon="editingId === request.id ? 'save' : 'check'" />
            </span>
            <span>{{ editingId === request.id ? 'Save Changes' : 'Approve Registration' }}</span>
          </button>
        </div>
        <div v-if="editingId === request.id" class="card-footer-item">
          <button 
            class="button is-light is-fullwidth"
            @click="editingId = null"
          >
            <span class="icon">
              <font-awesome-icon icon="times" />
            </span>
            <span>Cancel</span>
          </button>
        </div>
        <div v-if="editingId !== request.id" class="card-footer-item">
          <button 
            class="button is-fullwidth"
            style="background: #f5f5f5; color: #082b3f; border-color: #ddd; font-weight: 600;"
            @click="editingId = request.id"
          >
            <span class="icon">
              <font-awesome-icon icon="pencil-alt" />
            </span>
            <span>Edit Details</span>
          </button>
        </div>
        <div v-if="editingId !== request.id" class="card-footer-item">
          <button 
            class="button is-danger is-fullwidth"
            @click="rejectRequest(request)"
          >
            <span class="icon">
              <font-awesome-icon icon="times" />
            </span>
            <span>Reject Registration</span>
          </button>
        </div>
      </footer>
    </div>

    <!-- Rejection Modal -->
    <div class="modal" :class="{ 'is-active': showRejectionModal }">
      <div class="modal-background" @click="showRejectionModal = false"></div>
      <div class="modal-card">
        <header class="modal-card-head" style="background: linear-gradient(135deg, #e8f4f8 0%, #d4e8f1 100%); border-bottom: 2px solid #082b3f;">
          <p class="modal-card-title" style="color: #082b3f; font-weight: bold;">Reject Registration Request</p>
          <button class="delete" @click="showRejectionModal = false"></button>
        </header>
        <section class="modal-card-body">
          <div v-if="selectedRequest" class="content">
            <p>Are you sure you want to reject the registration request from <strong>{{ selectedRequest.companyName }}</strong>?</p>
            
            <div class="field mt-4">
              <label class="label">Rejection Reason <span class="has-text-danger">*</span></label>
              <div class="control">
                <textarea 
                  v-model="rejectionReason"
                  class="textarea" 
                  placeholder="Please provide a reason for rejection..."
                  rows="4"
                  required
                ></textarea>
              </div>
              <p class="help">This reason will be sent to the applicant via email.</p>
            </div>
          </div>
        </section>
        <footer class="modal-card-foot">
          <button class="button" @click="showRejectionModal = false">Cancel</button>
          <button 
            class="button" 
            style="background: #082b3f; color: white; border-color: #082b3f;"
            @click="confirmReject"
            :disabled="!rejectionReason"
          >
            Confirm Rejection
          </button>
        </footer>
      </div>
    </div>

    <!-- Success Notification -->
    <div v-if="successMessage" class="notification is-success">
      <button class="delete" @click="successMessage = null"></button>
      <p>
        <font-awesome-icon icon="check-circle" class="mr-2" />
        {{ successMessage }}
      </p>
    </div>

    <!-- Error Notification -->
    <div v-if="errorMessage" class="notification is-danger">
      <button class="delete" @click="errorMessage = null"></button>
      <p>
        <font-awesome-icon icon="exclamation-triangle" class="mr-2" />
        {{ errorMessage }}
      </p>
    </div>
  </div>
</template>

<script>
export default {
  name: 'AdminApprovals',
  data() {
    return {
      activeTab: 'pending',
      allRegistrations: [],
      approvalData: {}, // Track approval selections for each request
      editData: {}, // Track edit data for each request
      editingId: null, // Currently editing request ID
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
        }
      ],
      showRejectionModal: false,
      selectedRequest: null,
      rejectionReason: '',
      isLoading: false,
      successMessage: null,
      errorMessage: null
    }
  },
  computed: {
    pendingRequests() {
      return this.allRegistrations.filter(r => r.status === 'Pending Approval')
    },
    approvedRequests() {
      return this.allRegistrations.filter(r => r.status === 'Approved')
    },
    rejectedRequests() {
      return this.allRegistrations.filter(r => r.status === 'Rejected')
    },
    filteredRequests() {
      switch (this.activeTab) {
        case 'pending':
          return this.pendingRequests
        case 'approved':
          return this.approvedRequests
        case 'rejected':
          return this.rejectedRequests
        case 'all':
          return this.allRegistrations
        default:
          return this.allRegistrations
      }
    },
    stats() {
      return {
        pending: this.pendingRequests.length,
        approved: this.approvedRequests.filter(r => this.isApprovedToday(r.approvedAt)).length,
        rejected: this.rejectedRequests.filter(r => this.isApprovedToday(r.rejectedAt)).length,
        total: this.allRegistrations.length
      }
    }
  },
  methods: {
    async loadRequests() {
      this.isLoading = true
      try {
        const result = await this.$store.dispatch('partners/fetchRegistrationRequests')
        if (result.success) {
          this.allRegistrations = result.registrations || []
          // Initialize approval data for each request
          this.allRegistrations.forEach(req => {
            if (!this.approvalData[req.id]) {
              this.approvalData[req.id] = {
                approvedMessageTypes: req.selectedMessageTypes ? [...req.selectedMessageTypes] : [],
                adminNotes: ''
              }
            }
          })
        }
      } catch (error) {
        this.errorMessage = 'Failed to load registration requests'
      } finally {
        this.isLoading = false
      }
    },

    refreshRequests() {
      this.loadRequests()
    },

    getApprovalData(requestId) {
      if (!this.approvalData[requestId]) {
        this.approvalData[requestId] = {
          approvedMessageTypes: [],
          adminNotes: ''
        }
      }
      return this.approvalData[requestId]
    },

    getEditData(requestId) {
      if (!this.editData[requestId]) {
        const request = this.allRegistrations.find(r => r.id === requestId)
        if (request) {
          this.editData[requestId] = {
            companyName: request.companyName,
            companyEmail: request.companyEmail,
            companyPhone: request.companyPhone,
            companyAddress: request.companyAddress,
            contactFirstName: request.contactFirstName,
            contactLastName: request.contactLastName,
            contactEmail: request.contactEmail,
            contactPhone: request.contactPhone,
            jobTitle: request.jobTitle
          }
        }
      }
      return this.editData[requestId] || {}
    },

    saveEdits(request) {
      const editData = this.getEditData(request.id)
      // Update the request with edited data
      Object.assign(request, editData)
      this.editingId = null
      this.successMessage = `${request.companyName} details updated successfully`
    },

    async approveRequest(request) {
      const approvalData = this.getApprovalData(request.id)
      
      if (approvalData.approvedMessageTypes.length === 0) {
        this.errorMessage = 'Please select at least one approved message type'
        return
      }

      try {
        const result = await this.$store.dispatch('partners/approveRegistration', {
          registrationId: request.id,
          approvedMessageTypes: approvalData.approvedMessageTypes,
          adminNotes: approvalData.adminNotes,
          adminEmail: this.$store.state.user.profile.email
        })

        if (result.success) {
          // Trigger notification for approval
          this.$store.dispatch('notifications/notifyApprovalConfirmed', {
            companyName: request.companyName,
            contactEmail: request.contactEmail,
            approvedMessageTypes: approvalData.approvedMessageTypes
          })

          this.successMessage = `Registration from ${request.companyName} has been approved. Confirmation email sent to ${request.contactEmail}`
          await this.loadRequests()
        }
      } catch (error) {
        this.errorMessage = 'Failed to approve registration: ' + error.message
      }
    },

    rejectRequest(request) {
      this.selectedRequest = request
      this.rejectionReason = ''
      this.showRejectionModal = true
    },

    async confirmReject() {
      if (!this.rejectionReason) {
        this.errorMessage = 'Please provide a rejection reason'
        return
      }

      try {
        const result = await this.$store.dispatch('partners/rejectRegistration', {
          registrationId: this.selectedRequest.id,
          rejectionReason: this.rejectionReason,
          adminEmail: this.$store.state.user.profile.email
        })

        if (result.success) {
          // Trigger notification for rejection
          this.$store.dispatch('notifications/notifyRejection', {
            companyName: this.selectedRequest.companyName,
            contactEmail: this.selectedRequest.contactEmail,
            rejectionReason: this.rejectionReason
          })

          this.successMessage = `Registration from ${this.selectedRequest.companyName} has been rejected. Notification sent to ${this.selectedRequest.contactEmail}`
          this.showRejectionModal = false
          await this.loadRequests()
        }
      } catch (error) {
        this.errorMessage = 'Failed to reject registration: ' + error.message
      }
    },

    getStatusClass(status) {
      switch (status) {
        case 'Pending Approval':
          return 'is-warning'
        case 'Approved':
          return 'is-success'
        case 'Rejected':
          return 'is-danger'
        default:
          return 'is-grey-light'
      }
    },

    isApprovedToday(dateString) {
      if (!dateString) return false
      const date = new Date(dateString)
      const today = new Date()
      return date.toDateString() === today.toDateString()
    },

    formatDateTime(dateString) {
      return new Date(dateString).toLocaleString()
    }
  },

  async mounted() {
    // Check if user is authenticated and has admin role
    if (!this.$store.state.isAuthenticated) {
      this.$router.push('/login')
      return
    }

    const userRole = this.$store.state.user?.profile?.role
    if (userRole !== 'Administrator') {
      this.errorMessage = 'You do not have permission to access this page'
      setTimeout(() => {
        this.$router.push('/dashboard')
      }, 2000)
      return
    }

    await this.loadRequests()
  }
}
</script>

<style scoped>
.admin-approvals {
  padding: 0 1rem;
}

.card {
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
}

/* Gradient KPI Card Classes */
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

.card-header {
  background-color: #fafafa;
  border-bottom: 2px solid #f5f5f5;
}

.box {
  border-left: 4px solid #082b3f;
  border-radius: 4px;
}

.box.has-background-white-bis {
  background-color: #f9fafb;
}

.box.has-background-white {
  border-left-color: #082b3f;
}

.tabs ul li a {
  color: #0a3954;
  border-bottom-color: #0a3954;
}

.tabs ul li.is-active a {
  border-bottom-color: #082b3f;
  color: #082b3f;
  font-weight: 600;
}

.checkbox {
  display: block;
  padding: 0.5rem;
  border-radius: 4px;
  transition: background-color 0.2s;
}

.checkbox:hover {
  background-color: #f5f5f5;
}

.checkbox input[type="checkbox"] {
  margin-right: 0.5rem;
}

.tags {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
}

.tag {
  padding: 0.5rem 0.75rem;
  border-radius: 4px;
}

.tag.is-info {
  background-color: #e8f4f8;
  color: #0a3954;
}

.button.is-success {
  background-color: #082b3f !important;
  border-color: #082b3f !important;
  color: white !important;
  font-weight: 600;
}

.button.is-success:hover {
  background-color: #0a3a52 !important;
  border-color: #0a3a52 !important;
}

.button.is-danger {
  background-color: #f14668;
  font-weight: 600;
}

.button.is-danger:hover {
  background-color: #e03c5c;
}

.button:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}

.card-footer {
  display: flex;
  border-top: 1px solid #f5f5f5;
}

.card-footer-item {
  flex: 1;
  padding: 0.75rem;
}

.card-footer-item:not(:last-child) {
  border-right: 1px solid #f5f5f5;
}

.card-footer-item:first-child {
  padding-left: 1rem;
}

.card-footer-item:last-child {
  padding-right: 1rem;
}

.level {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.level-left,
.level-right {
  display: flex;
  align-items: center;
}

.notification {
  position: sticky;
  top: 2rem;
  z-index: 10;
  margin-bottom: 2rem;
  border-radius: 4px;
}

@media screen and (max-width: 768px) {
  .columns.is-multiline .column.is-5,
  .columns.is-multiline .column.is-7 {
    flex-basis: 100%;
    max-width: 100%;
  }

  .card-footer {
    flex-direction: column;
  }

  .card-footer-item {
    border-right: none;
    border-bottom: 1px solid #f5f5f5;
  }

  .card-footer-item:last-child {
    border-bottom: none;
  }
}
</style>
