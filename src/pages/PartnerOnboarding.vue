<template>
  <div class="partner-portal">
    <nav class="breadcrumb mt-5" aria-label="breadcrumbs">
      <ul>
        <li><router-link to="/dashboard">Dashboard</router-link></li>
        <li class="is-active"><router-link to="/partners" aria-current="true">DespaQ Partner Portal</router-link></li>
      </ul>
    </nav>

    <div class="columns is-multiline">
      <div class="column is-12">
        <div class="level">
          <div class="level-left">
            <div class="level-item">
              <h1 class="title">DespaQ Partner Portal</h1>
            </div>
          </div>
          <div class="level-right">
            <div class="level-item">
              <div class="buttons">
                <button class="button is-light" @click="showRegistrationModal = true" title="New Partner Registration">
                  <span class="icon">
                    <font-awesome-icon icon="user-plus" />
                  </span>
                </button>
                <button class="button is-light" @click="downloadTemplates" title="Download Templates">
                  <span class="icon">
                    <font-awesome-icon icon="download" />
                  </span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- Portal Statistics -->
    <div class="columns">
      <div class="column is-3">
        <div class="card has-background-primary">
          <div class="card-content has-text-white">
            <div class="level">
              <div class="level-left">
                <div>
                  <p class="title is-4 has-text-white">{{ portalStats.totalPartners }}</p>
                  <p class="subtitle is-6 has-text-white">Total Partners</p>
                </div>
              </div>
              <div class="level-right">
                <span class="icon is-large">
                  <font-awesome-icon icon="users" size="2x" />
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
      
      <div class="column is-3">
        <div class="card has-background-warning">
          <div class="card-content has-text-dark">
            <div class="level">
              <div class="level-left">
                <div>
                  <p class="title is-4 has-text-dark">{{ portalStats.pendingUAT }}</p>
                  <p class="subtitle is-6 has-text-dark">Pending UAT</p>
                </div>
              </div>
              <div class="level-right">
                <span class="icon is-large">
                  <font-awesome-icon icon="flask" size="2x" />
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
      
      <div class="column is-3">
        <div class="card has-background-success">
          <div class="card-content has-text-white">
            <div class="level">
              <div class="level-left">
                <div>
                  <p class="title is-4 has-text-white">{{ portalStats.livePartners }}</p>
                  <p class="subtitle is-6 has-text-white">Live Partners</p>
                </div>
              </div>
              <div class="level-right">
                <span class="icon is-large">
                  <font-awesome-icon icon="check-circle" size="2x" />
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
      
      <div class="column is-3">
        <div class="card has-background-info">
          <div class="card-content has-text-white">
            <div class="level">
              <div class="level-left">
                <div>
                  <p class="title is-4 has-text-white">{{ portalStats.activeSubscriptions }}</p>
                  <p class="subtitle is-6 has-text-white">Active Subscriptions</p>
                </div>
              </div>
              <div class="level-right">
                <span class="icon is-large">
                  <font-awesome-icon icon="exchange-alt" size="2x" />
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- Partner Journey Progress -->
    <div class="card mb-5">
      <header class="card-header">
        <p class="card-header-title">
          <font-awesome-icon icon="route" class="mr-2" />
          Partner Onboarding Journey
        </p>
      </header>
      <div class="card-content">
        <div class="steps">
          <div class="step-item is-completed">
            <div class="step-marker">
              <span class="icon">
                <font-awesome-icon icon="user-plus" />
              </span>
            </div>
            <div class="step-details">
              <p class="step-title">Registration</p>
              <p class="has-text-grey">Secure registration with role-based access</p>
            </div>
          </div>
          
          <div class="step-item is-completed">
            <div class="step-marker">
              <span class="icon">
                <font-awesome-icon icon="cog" />
              </span>
            </div>
            <div class="step-details">
              <p class="step-title">Profile Setup</p>
              <p class="has-text-grey">Create profile and subscribe to message types</p>
            </div>
          </div>
          
          <div class="step-item is-active">
            <div class="step-marker">
              <span class="icon">
                <font-awesome-icon icon="vial" />
              </span>
            </div>
            <div class="step-details">
              <p class="step-title">UAT Testing</p>
              <p class="has-text-grey">Complete UAT with 2+ test transactions per message type</p>
            </div>
          </div>
          
          <div class="step-item">
            <div class="step-marker">
              <span class="icon">
                <font-awesome-icon icon="check-double" />
              </span>
            </div>
            <div class="step-details">
              <p class="step-title">Go-Live Approval</p>
              <p class="has-text-grey">Submit go-live request through approval workflow</p>
            </div>
          </div>
          
          <div class="step-item">
            <div class="step-marker">
              <span class="icon">
                <font-awesome-icon icon="rocket" />
              </span>
            </div>
            <div class="step-details">
              <p class="step-title">Production Ready</p>
              <p class="has-text-grey">Activated in production with full compliance</p>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- Pending Registration Approvals Section -->
    <div v-if="pendingRegistrations.length > 0" class="card mb-5">
      <header class="card-header has-background-warning-light">
        <p class="card-header-title">
          <font-awesome-icon icon="hourglass-half" class="mr-2 has-text-warning" />
          Pending Partner Registration Approvals ({{ pendingRegistrations.length }})
        </p>
      </header>
      <div class="card-content">
        <div v-for="registration in pendingRegistrations" :key="registration.id" class="box mb-4 registration-card" @click="openRegistrationDetails(registration)" style="cursor: pointer;">
          <div class="columns is-multiline">
            <!-- Company Details -->
            <div class="column is-4">
              <div class="box has-background-white-bis">
                <p class="heading">Company Information</p>
                <p class="title is-5">{{ registration.companyName }}</p>
                <p><strong>Email:</strong> {{ registration.companyEmail }}</p>
                <p><strong>Phone:</strong> {{ registration.companyPhone }}</p>
                <p><small class="has-text-grey">{{ registration.companyAddress }}</small></p>
              </div>
            </div>

            <!-- Contact Details -->
            <div class="column is-4">
              <div class="box has-background-white-bis">
                <p class="heading">Contact Person</p>
                <p class="title is-5">{{ registration.contactFirstName }} {{ registration.contactLastName }}</p>
                <p><strong>Title:</strong> {{ registration.jobTitle }}</p>
                <p><strong>Email:</strong> {{ registration.contactEmail }}</p>
                <p><strong>Phone:</strong> {{ registration.contactPhone }}</p>
              </div>
            </div>

            <!-- Message Types & Actions -->
            <div class="column is-4">
              <div class="box has-background-white-bis">
                <p class="heading">Requested Message Types</p>
                <div class="tags">
                  <span 
                    v-for="msgType in registration.selectedMessageTypes" 
                    :key="msgType"
                    class="tag is-info"
                  >
                    {{ msgType }}
                  </span>
                </div>
                <p class="mt-4"><small class="has-text-grey">Submitted: {{ formatDate(registration.submittedAt) }}</small></p>
                <div class="buttons is-vertical is-fullwidth mt-3">
                  <button 
                    @click.stop="selectForApproval(registration)" 
                    class="button is-success is-small"
                  >
                    <span class="icon"><font-awesome-icon icon="check" /></span>
                    <span>Approve</span>
                  </button>
                  <button 
                    @click.stop="selectForRejection(registration)" 
                    class="button is-danger is-small"
                  >
                    <span class="icon"><font-awesome-icon icon="times" /></span>
                    <span>Reject</span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- Partners Management -->
    <div class="columns">
      <!-- Partner List -->
      <div class="column is-8">
        <div class="card">
          <header class="card-header">
            <p class="card-header-title">
              <font-awesome-icon icon="users" class="mr-2" />
              Partner Management
            </p>
            <div class="card-header-icon">
              <div class="field has-addons">
                <div class="control">
                  <div class="select is-small">
                    <select v-model="statusFilter">
                      <option value="">All Status</option>
                      <option value="Registration">Registration</option>
                      <option value="Profile Setup">Profile Setup</option>
                      <option value="UAT Testing">UAT Testing</option>
                      <option value="Pending Approval">Pending Approval</option>
                      <option value="Active">Active</option>
                    </select>
                  </div>
                </div>
              </div>
            </div>
          </header>
          <div class="card-content">
            <div class="table-container">
              <table class="table is-fullwidth is-hoverable">
                <thead>
                  <tr>
                    <th>Partner</th>
                    <th>Status</th>
                    <th>Subscriptions</th>
                    <th>UAT Progress</th>
                    <th>Go-Live Status</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  <tr v-for="partner in filteredPartners" :key="partner.id">
                    <td>
                      <div>
                        <strong>{{ partner.name }}</strong>
                        <br>
                        <small class="has-text-grey">{{ partner.contactEmail }}</small>
                      </div>
                    </td>
                    <td>
                      <span class="tag" :class="getStatusClass(partner.status)">
                        {{ partner.status }}
                      </span>
                    </td>
                    <td>
                      <div class="tags">
                        <span 
                          v-for="subscription in partner.subscriptions" 
                          :key="subscription.messageType"
                          class="tag is-small"
                          :class="getSubscriptionClass(subscription.status)"
                        >
                          {{ subscription.messageType }}
                        </span>
                      </div>
                    </td>
                    <td>
                      <div class="progress-wrapper">
                        <progress 
                          class="progress is-small"
                          :class="getUATProgressClass(partner.uatProgress.percentage)"
                          :value="partner.uatProgress.percentage" 
                          max="100"
                        >
                          {{ partner.uatProgress.percentage }}%
                        </progress>
                        <small>{{ partner.uatProgress.completed }}/{{ partner.uatProgress.required }} tests</small>
                      </div>
                    </td>
                    <td>
                      <span 
                        class="tag is-small"
                        :class="getGoLiveClass(partner.goLiveStatus)"
                      >
                        {{ partner.goLiveStatus }}
                      </span>
                    </td>
                    <td>
                      <div class="dropdown is-hoverable">
                        <div class="dropdown-trigger">
                          <button class="button is-small" aria-haspopup="true">
                            <span class="icon">
                              <font-awesome-icon icon="ellipsis-v" />
                            </span>
                          </button>
                        </div>
                        <div class="dropdown-menu">
                          <div class="dropdown-content">
                            <a @click="viewPartnerDetails(partner)" class="dropdown-item">
                              <font-awesome-icon icon="eye" class="mr-2" />View Details
                            </a>
                            <a @click="manageSubscriptions(partner)" class="dropdown-item">
                              <font-awesome-icon icon="cog" class="mr-2" />Manage Subscriptions
                            </a>
                            <a @click="viewUATResults(partner)" class="dropdown-item">
                              <font-awesome-icon icon="vial" class="mr-2" />UAT Results
                            </a>
                            <a 
                              v-if="partner.status === 'Pending Approval'"
                              @click="approveGoLive(partner)" 
                              class="dropdown-item"
                            >
                              <font-awesome-icon icon="check" class="mr-2" />Approve Go-Live
                            </a>
                            <hr class="dropdown-divider">
                            <a @click="sendNotification(partner)" class="dropdown-item">
                              <font-awesome-icon icon="bell" class="mr-2" />Send Notification
                            </a>
                          </div>
                        </div>
                      </div>
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>

      <!-- Quick Actions & Notifications -->
      <div class="column is-4">
        <!-- Quick Actions -->
        <div class="card mb-4">
          <header class="card-header">
            <p class="card-header-title">
              <font-awesome-icon icon="bolt" class="mr-2" />
              Quick Actions
            </p>
          </header>
          <div class="card-content">
            <div class="buttons is-vertical is-fullwidth">
              <button class="button is-light" @click="bulkApproveUAT">
                <span class="icon">
                  <font-awesome-icon icon="check-double" />
                </span>
                <span>Bulk Approve UAT</span>
              </button>
              
              <button class="button is-light" @click="generateComplianceReport">
                <span class="icon">
                  <font-awesome-icon icon="chart-line" />
                </span>
                <span>Compliance Report</span>
              </button>
              
              <button class="button is-light" @click="reviewPendingApprovals">
                <span class="icon">
                  <font-awesome-icon icon="clock" />
                </span>
                <span>Pending Approvals ({{ pendingApprovalsCount }})</span>
              </button>
            </div>
          </div>
        </div>

        <!-- Recent Notifications -->
        <div class="card">
          <header class="card-header">
            <p class="card-header-title">
              <font-awesome-icon icon="bell" class="mr-2" />
              Recent Notifications
            </p>
          </header>
          <div class="card-content">
            <div class="notification-list">
              <div 
                v-for="notification in recentNotifications" 
                :key="notification.id"
                class="notification-item mb-3 p-3"
                :class="getNotificationClass(notification.type)"
              >
                <div class="level is-mobile">
                  <div class="level-left">
                    <div>
                      <p class="is-size-7 has-text-weight-semibold">{{ notification.title }}</p>
                      <p class="is-size-7">{{ notification.message }}</p>
                      <p class="is-size-7 has-text-grey">{{ formatDateTime(notification.timestamp) }}</p>
                    </div>
                  </div>
                  <div class="level-right">
                    <span class="icon is-small">
                      <i :class="getNotificationIcon(notification.type)"></i>
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- Partner Registration Modal -->
    <div class="modal" :class="{ 'is-active': showRegistrationModal }">
      <div class="modal-background" @click="showRegistrationModal = false"></div>
      <div class="modal-card">
        <header class="modal-card-head">
          <p class="modal-card-title">New Partner Registration</p>
          <button class="delete" @click="showRegistrationModal = false"></button>
        </header>
        <section class="modal-card-body">
          <form @submit.prevent="submitRegistration">
            <div class="field">
              <label class="label">Company Name</label>
              <div class="control">
                <input v-model="newPartner.name" class="input" type="text" placeholder="Enter company name" required>
              </div>
            </div>

            <div class="field">
              <label class="label">Primary Contact</label>
              <div class="control">
                <input v-model="newPartner.contactName" class="input" type="text" placeholder="Contact person name" required>
              </div>
            </div>

            <div class="field">
              <label class="label">Contact Email</label>
              <div class="control">
                <input v-model="newPartner.contactEmail" class="input" type="email" placeholder="contact@company.com" required>
              </div>
            </div>

            <div class="field">
              <label class="label">Message Type Subscriptions</label>
              <div class="control">
                <div class="columns is-multiline">
                  <div v-for="messageType in availableMessageTypes" :key="messageType.code" class="column is-half">
                    <label class="checkbox">
                      <input 
                        type="checkbox" 
                        :value="messageType.code"
                        v-model="newPartner.subscriptions"
                      >
                      <strong>{{ messageType.code }}</strong> - {{ messageType.name }}
                      <br>
                      <small class="has-text-grey">{{ messageType.description }}</small>
                    </label>
                  </div>
                </div>
              </div>
            </div>

            <div class="field">
              <label class="label">Role-Based Access</label>
              <div class="control">
                <div class="select is-fullwidth">
                  <select v-model="newPartner.accessRole" required>
                    <option value="">Select access level</option>
                    <option value="Standard">Standard User</option>
                    <option value="Admin">Administrator</option>
                    <option value="ReadOnly">Read Only</option>
                  </select>
                </div>
              </div>
            </div>
          </form>
        </section>
        <footer class="modal-card-foot">
          <button class="button is-primary" @click="submitRegistration" :disabled="isSubmitting">
            <span v-if="isSubmitting" class="icon">
              <font-awesome-icon icon="spinner" spin />
            </span>
            {{ isSubmitting ? 'Registering...' : 'Register Partner' }}
          </button>
          <button class="button" @click="showRegistrationModal = false">Cancel</button>
        </footer>
      </div>
    </div>

    <!-- Registration Details Modal -->
    <div class="modal" :class="{ 'is-active': showDetailsModal }">
      <div class="modal-background" @click="showDetailsModal = false"></div>
      <div class="modal-card" style="width: 700px; max-width: 90vw;">
        <header class="modal-card-head has-background-info-light">
          <p class="modal-card-title has-text-info-dark">
            <font-awesome-icon icon="file-alt" class="mr-2" />
            Registration Details
          </p>
          <button class="delete" @click="showDetailsModal = false"></button>
        </header>
        <section class="modal-card-body" v-if="detailsRegistration">
          <div class="tabs">
            <ul>
              <li :class="{ 'is-active': detailsTab === 'company' }">
                <a @click="detailsTab = 'company'">Company Info</a>
              </li>
              <li :class="{ 'is-active': detailsTab === 'contact' }">
                <a @click="detailsTab = 'contact'">Contact Person</a>
              </li>
              <li :class="{ 'is-active': detailsTab === 'messages' }">
                <a @click="detailsTab = 'messages'">Message Types</a>
              </li>
            </ul>
          </div>

          <!-- Company Tab -->
          <div v-if="detailsTab === 'company'" class="tab-content mt-4">
            <div class="field">
              <label class="label">Company Name</label>
              <div class="control">
                <input 
                  v-model="editedDetails.companyName" 
                  class="input" 
                  type="text"
                  placeholder="Company name"
                >
              </div>
            </div>

            <div class="field">
              <label class="label">Company Email</label>
              <div class="control">
                <input 
                  v-model="editedDetails.companyEmail" 
                  class="input" 
                  type="email"
                  placeholder="company@example.com"
                >
              </div>
            </div>

            <div class="field">
              <label class="label">Company Phone</label>
              <div class="control">
                <input 
                  v-model="editedDetails.companyPhone" 
                  class="input" 
                  type="tel"
                  placeholder="+1-800-000-0000"
                >
              </div>
            </div>

            <div class="field">
              <label class="label">Company Address</label>
              <div class="control">
                <textarea 
                  v-model="editedDetails.companyAddress" 
                  class="textarea"
                  placeholder="Full company address"
                ></textarea>
              </div>
            </div>
          </div>

          <!-- Contact Tab -->
          <div v-if="detailsTab === 'contact'" class="tab-content mt-4">
            <div class="field">
              <label class="label">First Name</label>
              <div class="control">
                <input 
                  v-model="editedDetails.contactFirstName" 
                  class="input" 
                  type="text"
                  placeholder="First name"
                >
              </div>
            </div>

            <div class="field">
              <label class="label">Last Name</label>
              <div class="control">
                <input 
                  v-model="editedDetails.contactLastName" 
                  class="input" 
                  type="text"
                  placeholder="Last name"
                >
              </div>
            </div>

            <div class="field">
              <label class="label">Job Title</label>
              <div class="control">
                <input 
                  v-model="editedDetails.jobTitle" 
                  class="input" 
                  type="text"
                  placeholder="e.g., EDI Manager"
                >
              </div>
            </div>

            <div class="field">
              <label class="label">Contact Email</label>
              <div class="control">
                <input 
                  v-model="editedDetails.contactEmail" 
                  class="input" 
                  type="email"
                  placeholder="contact@company.com"
                >
              </div>
            </div>

            <div class="field">
              <label class="label">Contact Phone</label>
              <div class="control">
                <input 
                  v-model="editedDetails.contactPhone" 
                  class="input" 
                  type="tel"
                  placeholder="+1-800-000-0000"
                >
              </div>
            </div>
          </div>

          <!-- Message Types Tab -->
          <div v-if="detailsTab === 'messages'" class="tab-content mt-4">
            <p class="mb-4">Requested Message Types:</p>
            <div class="columns is-multiline">
              <div v-for="msgType in editedDetails.selectedMessageTypes" :key="msgType" class="column is-6">
                <div class="box has-background-info-light">
                  <p class="has-text-weight-bold">{{ msgType }}</p>
                </div>
              </div>
            </div>
            <div class="message is-info mt-4">
              <div class="message-body">
                <strong>Note:</strong> You will be able to approve/reject these message types when you approve the registration below.
              </div>
            </div>
          </div>
        </section>
        <footer class="modal-card-foot">
          <button class="button is-success" @click="selectForApproval(detailsRegistration)">
            <span class="icon"><font-awesome-icon icon="check" /></span>
            <span>Approve Registration</span>
          </button>
          <button class="button is-danger" @click="selectForRejection(detailsRegistration)">
            <span class="icon"><font-awesome-icon icon="times" /></span>
            <span>Reject Registration</span>
          </button>
          <button class="button" @click="showDetailsModal = false">Close</button>
        </footer>
      </div>
    </div>

    <!-- Approval Modal -->
    <div class="modal" :class="{ 'is-active': showApprovalModal }">
      <div class="modal-background" @click="showApprovalModal = false"></div>
      <div class="modal-card">
        <header class="modal-card-head has-background-success-light">
          <p class="modal-card-title has-text-success-dark">
            <font-awesome-icon icon="check" class="mr-2" />
            Approve Registration
          </p>
          <button class="delete" @click="showApprovalModal = false"></button>
        </header>
        <section class="modal-card-body" v-if="selectedRegistration">
          <div class="box">
            <p class="heading">{{ selectedRegistration.companyName }}</p>
            <p class="subtitle is-6">{{ selectedRegistration.contactEmail }}</p>
          </div>

          <div class="field">
            <label class="label">Approve Message Types</label>
            <div class="control">
              <div class="columns is-multiline">
                <div v-for="msgType in selectedRegistration.selectedMessageTypes" :key="msgType" class="column is-half">
                  <label class="checkbox">
                    <input 
                      type="checkbox" 
                      :value="msgType"
                      v-model="approvalMessageTypes"
                    >
                    {{ msgType }}
                  </label>
                </div>
              </div>
            </div>
          </div>

          <div class="field">
            <label class="label">Approval Notes (Optional)</label>
            <div class="control">
              <textarea 
                v-model="approvalNotes" 
                class="textarea" 
                placeholder="Add any approval notes or conditions..."
              ></textarea>
            </div>
          </div>
        </section>
        <footer class="modal-card-foot">
          <button class="button is-success" @click="confirmApproval">
            <span class="icon"><font-awesome-icon icon="check" /></span>
            <span>Approve Registration</span>
          </button>
          <button class="button" @click="showApprovalModal = false">Cancel</button>
        </footer>
      </div>
    </div>

    <!-- Rejection Modal -->
    <div class="modal" :class="{ 'is-active': showRejectionModal }">
      <div class="modal-background" @click="showRejectionModal = false"></div>
      <div class="modal-card">
        <header class="modal-card-head has-background-danger-light">
          <p class="modal-card-title has-text-danger">
            <font-awesome-icon icon="times" class="mr-2" />
            Reject Registration
          </p>
          <button class="delete" @click="showRejectionModal = false"></button>
        </header>
        <section class="modal-card-body" v-if="selectedRegistration">
          <div class="box">
            <p class="heading">{{ selectedRegistration.companyName }}</p>
            <p class="subtitle is-6">{{ selectedRegistration.contactEmail }}</p>
          </div>

          <div class="field">
            <label class="label">Rejection Reason (Required)</label>
            <div class="control">
              <textarea 
                v-model="rejectionReason" 
                class="textarea" 
                placeholder="Please provide a detailed reason for rejection..."
                required
              ></textarea>
            </div>
          </div>
        </section>
        <footer class="modal-card-foot">
          <button class="button is-danger" @click="confirmRejection">
            <span class="icon"><font-awesome-icon icon="times" /></span>
            <span>Reject Registration</span>
          </button>
          <button class="button" @click="showRejectionModal = false">Cancel</button>
        </footer>
      </div>
    </div>
  </div>
</template>

<script>
import { mapState, mapGetters } from 'vuex'

export default {
  name: 'PartnerPortal',
  data() {
    return {
      showRegistrationModal: false,
      showApprovalModal: false,
      showRejectionModal: false,
      showDetailsModal: false,
      detailsTab: 'company',
      selectedRegistration: null,
      detailsRegistration: null,
      editedDetails: {},
      approvalMessageTypes: [],
      approvalNotes: '',
      rejectionReason: '',
      statusFilter: '',
      isSubmitting: false,
      newPartner: {
        name: '',
        contactName: '',
        contactEmail: '',
        subscriptions: [],
        accessRole: '',
        status: 'Registration'
      },
      availableMessageTypes: [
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
      recentNotifications: [
        {
          id: 1,
          type: 'success',
          title: 'UAT Completed',
          message: 'Maersk Line completed all UAT tests successfully',
          timestamp: new Date(Date.now() - 1000 * 60 * 30)
        },
        {
          id: 2,
          type: 'warning',
          title: 'Go-Live Pending',
          message: 'COSCO Shipping awaiting final approval',
          timestamp: new Date(Date.now() - 1000 * 60 * 60 * 2)
        },
        {
          id: 3,
          type: 'info',
          title: 'New Registration',
          message: 'Evergreen Marine submitted registration',
          timestamp: new Date(Date.now() - 1000 * 60 * 60 * 4)
        },
        {
          id: 4,
          type: 'error',
          title: 'UAT Failed',
          message: 'CMA CGM failed CODECO validation test',
          timestamp: new Date(Date.now() - 1000 * 60 * 60 * 6)
        }
      ]
    }
  },
  computed: {
    ...mapState('partners', ['partners']),
    ...mapGetters('partners', ['activePartners']),
    
    pendingRegistrations() {
      return this.$store.state.partners.registrationRequests?.filter(r => r.status === 'Pending Approval') || []
    },
    
    filteredPartners() {
      if (!this.statusFilter) return this.partners
      return this.partners.filter(partner => partner.status === this.statusFilter)
    },
    
    portalStats() {
      const stats = {
        totalPartners: this.partners.length,
        pendingUAT: 0,
        livePartners: 0,
        activeSubscriptions: 0
      }
      
      this.partners.forEach(partner => {
        if (partner.status === 'UAT Testing') stats.pendingUAT++
        if (partner.status === 'Active') stats.livePartners++
        stats.activeSubscriptions += partner.subscriptions?.length || 0
      })
      
      return stats
    },
    
    pendingApprovalsCount() {
      return this.partners.filter(p => p.status === 'Pending Approval').length
    }
  },
  methods: {
    async submitRegistration() {
      this.isSubmitting = true
      try {
        // Create partner with enhanced data structure
        const partnerData = {
          ...this.newPartner,
          subscriptions: this.newPartner.subscriptions.map(code => ({
            messageType: code,
            status: 'Subscribed',
            dateSubscribed: new Date().toISOString()
          })),
          uatProgress: {
            completed: 0,
            required: this.newPartner.subscriptions.length * 2, // 2 tests per message type
            percentage: 0
          },
          goLiveStatus: 'Not Started',
          dateRegistered: new Date().toISOString(),
          auditTrail: [{
            action: 'Registration Submitted',
            timestamp: new Date().toISOString(),
            user: 'System'
          }]
        }
        
        const result = await this.$store.dispatch('partners/createPartner', partnerData)
        
        if (result.success) {
          this.resetForm()
          this.showRegistrationModal = false
          
          // Send registration notification
          await this.sendAutomatedNotification({
            type: 'registration_submitted',
            partner: partnerData,
            message: 'Partner registration submitted successfully'
          })
          
          this.$store.dispatch('addNotification', {
            type: 'success',
            message: 'Partner registered successfully. Welcome email sent to contact.'
          })
        }
      } catch (error) {
        this.$store.dispatch('addNotification', {
          type: 'error',
          message: 'Failed to register partner: ' + error.message
        })
      } finally {
        this.isSubmitting = false
      }
    },
    
    resetForm() {
      this.newPartner = {
        name: '',
        contactName: '',
        contactEmail: '',
        subscriptions: [],
        accessRole: '',
        status: 'Registration'
      }
    },
    
    // Partner Management Actions
    viewPartnerDetails(partner) {
      console.log('View partner details:', partner)
      // In real implementation, would open detailed view modal
    },
    
    manageSubscriptions(partner) {
      console.log('Manage subscriptions for:', partner.name)
      // In real implementation, would open subscription management modal
    },
    
    viewUATResults(partner) {
      console.log('View UAT results for:', partner.name)
      // In real implementation, would show UAT test results
    },
    
    async approveGoLive(partner) {
      try {
        const result = await this.$store.dispatch('partners/approveGoLive', partner.id)
        if (result.success) {
          await this.sendAutomatedNotification({
            type: 'go_live_approved',
            partner: partner,
            message: 'Go-live request has been approved'
          })
          
          this.$store.dispatch('addNotification', {
            type: 'success',
            message: `${partner.name} has been approved for go-live`
          })
        }
      } catch (error) {
        this.$store.dispatch('addNotification', {
          type: 'error',
          message: 'Failed to approve go-live request'
        })
      }
    },
    
    // Quick Actions
    downloadTemplates() {
      // Simulate template download
      const templates = [
        'COPARN_Template_v2.1.xlsx',
        'CODECO_Template_v2.1.xlsx', 
        'COARRI_Template_v2.1.xlsx',
        'CUSDEC_Template_v2.1.xlsx',
        'Business_Rules_Guide.pdf',
        'Mapping_Engine_Documentation.pdf'
      ]
      
      this.$store.dispatch('addNotification', {
        type: 'info',
        message: `Downloaded ${templates.length} templates and documentation files`
      })
    },
    
    async bulkApproveUAT() {
      const pendingUAT = this.partners.filter(p => p.status === 'UAT Testing' && p.uatProgress.percentage >= 100)
      
      for (const partner of pendingUAT) {
        await this.$store.dispatch('partners/updatePartnerStatus', {
          id: partner.id,
          status: 'Pending Approval'
        })
      }
      
      this.$store.dispatch('addNotification', {
        type: 'success',
        message: `Bulk approved ${pendingUAT.length} partners for go-live`
      })
    },
    
    generateComplianceReport() {
      this.$store.dispatch('addNotification', {
        type: 'info',
        message: 'Compliance report generated and sent to your email'
      })
    },
    
    reviewPendingApprovals() {
      const pending = this.partners.filter(p => p.status === 'Pending Approval')
      console.log('Pending approvals:', pending)
      // In real implementation, would open approval review interface
    },

    // Registration Approval Methods
    openRegistrationDetails(registration) {
      this.detailsRegistration = registration
      this.editedDetails = {
        companyName: registration.companyName,
        companyEmail: registration.companyEmail,
        companyPhone: registration.companyPhone,
        companyAddress: registration.companyAddress,
        contactFirstName: registration.contactFirstName,
        contactLastName: registration.contactLastName,
        jobTitle: registration.jobTitle,
        contactEmail: registration.contactEmail,
        contactPhone: registration.contactPhone,
        selectedMessageTypes: registration.selectedMessageTypes
      }
      this.detailsTab = 'company'
      this.showDetailsModal = true
    },

    selectForApproval(registration) {
      this.selectedRegistration = registration
      this.approvalMessageTypes = [...registration.selectedMessageTypes]
      this.showApprovalModal = true
      this.showDetailsModal = false
    },

    selectForRejection(registration) {
      this.selectedRegistration = registration
      this.rejectionReason = ''
      this.showRejectionModal = true
      this.showDetailsModal = false
    },

    async confirmApproval() {
      if (this.approvalMessageTypes.length === 0) {
        alert('Please select at least one message type to approve')
        return
      }

      try {
        // Update registration status to approved
        const result = await this.$store.dispatch('partners/approveRegistration', {
          registrationId: this.selectedRegistration.id,
          approvedMessageTypes: this.approvalMessageTypes,
          adminNotes: this.approvalNotes
        })

        if (result.success) {
          // Create partner account from approved registration
          const newPartner = {
            name: this.selectedRegistration.companyName,
            contactName: `${this.selectedRegistration.contactFirstName} ${this.selectedRegistration.contactLastName}`,
            contactEmail: this.selectedRegistration.contactEmail,
            contactPhone: this.selectedRegistration.contactPhone,
            subscriptions: this.approvalMessageTypes.map(code => ({
              messageType: code,
              status: 'Active',
              dateSubscribed: new Date().toISOString()
            })),
            status: 'Active',
            dateRegistered: new Date().toISOString(),
            uatProgress: { completed: 0, required: this.approvalMessageTypes.length * 2, percentage: 0 },
            goLiveStatus: 'Not Started',
            auditTrail: [{
              action: 'Registration Approved',
              timestamp: new Date().toISOString(),
              user: this.$store.state.user.profile?.email || 'Admin'
            }]
          }

          await this.$store.dispatch('partners/createPartner', newPartner)

          // Send approval notification to notifications store
          console.log('📬 Dispatching approval notification for:', this.selectedRegistration.companyName)
          await this.$store.dispatch('notifications/notifyApprovalConfirmed', {
            companyName: this.selectedRegistration.companyName,
            contactEmail: this.selectedRegistration.contactEmail,
            approvedMessageTypes: this.approvalMessageTypes
          })
          console.log('✅ Approval notification dispatched')

          this.showApprovalModal = false
          this.selectedRegistration = null
          this.approvalNotes = ''
          
          // Reload pending registrations
          await this.$store.dispatch('partners/fetchRegistrationRequests')
        }
      } catch (error) {
        console.error('Approval error:', error)
      }
    },

    async confirmRejection() {
      if (!this.rejectionReason) {
        alert('Please provide a rejection reason')
        return
      }

      try {
        const result = await this.$store.dispatch('partners/rejectRegistration', {
          registrationId: this.selectedRegistration.id,
          rejectionReason: this.rejectionReason
        })

        if (result.success) {
          // Send rejection notification to notifications store
          console.log('📬 Dispatching rejection notification for:', this.selectedRegistration.companyName)
          await this.$store.dispatch('notifications/notifyRejection', {
            companyName: this.selectedRegistration.companyName,
            contactEmail: this.selectedRegistration.contactEmail,
            rejectionReason: this.rejectionReason
          })
          console.log('✅ Rejection notification dispatched')

          this.showRejectionModal = false
          this.selectedRegistration = null
          this.rejectionReason = ''

          // Reload pending registrations
          await this.$store.dispatch('partners/fetchRegistrationRequests')
        }
      } catch (error) {
        console.error('Rejection error:', error)
      }
    },
    
    // Notification System
    async sendNotification(partner) {
      try {
        await this.sendAutomatedNotification({
          type: 'manual',
          partner: partner,
          message: 'Manual notification sent by administrator'
        })
        
        this.$store.dispatch('addNotification', {
          type: 'success',
          message: `Notification sent to ${partner.name}`
        })
      } catch (error) {
        this.$store.dispatch('addNotification', {
          type: 'error',
          message: 'Failed to send notification'
        })
      }
    },
    
    async sendAutomatedNotification({ type, partner, message }) {
      // Simulate automated notification system
      const notification = {
        id: Date.now(),
        type: type,
        partnerId: partner.id,
        partnerName: partner.name,
        message: message,
        timestamp: new Date().toISOString(),
        sent: true
      }
      
      // In real implementation, would integrate with email/SMS service
      console.log('Automated notification sent:', notification)
      
      return { success: true, notification }
    },
    
    // Styling Methods
    getStatusClass(status) {
      switch (status) {
        case 'Active': return 'has-background-success-light has-text-success-dark'
        case 'UAT Testing': return 'has-background-info-light has-text-info-dark'
        case 'Pending Approval': return 'has-background-warning-light has-text-warning-dark'
        case 'Profile Setup': return 'has-background-grey-lighter has-text-grey-dark'
        case 'Registration': return 'has-background-grey-lighter has-text-grey-dark'
        default: return 'has-background-light has-text-dark'
      }
    },
    
    getSubscriptionClass(status) {
      switch (status) {
        case 'Active': return 'is-light'
        case 'Subscribed': return 'is-light'
        case 'Pending': return 'is-light'
        default: return 'is-light'
      }
    },
    
    getUATProgressClass(percentage) {
      if (percentage >= 100) return 'is-success'
      if (percentage >= 70) return 'is-info'
      if (percentage > 0) return 'is-grey-light'
      return 'is-light'
    },
    
    getGoLiveClass(status) {
      switch (status) {
        case 'Approved': return 'has-background-success-light has-text-success-dark'
        case 'Pending': return 'has-background-warning-light has-text-warning-dark'
        case 'Rejected': return 'has-background-danger-light has-text-danger-dark'
        case 'Not Started': return 'has-background-light has-text-dark'
        default: return 'has-background-light has-text-dark'
      }
    },
    
    getNotificationClass(type) {
      switch (type) {
        case 'success': return 'has-background-white-bis'
        case 'warning': return 'has-background-white-bis'
        case 'error': return 'has-background-white-bis'
        case 'info': return 'has-background-white-bis'
        default: return 'has-background-light'
      }
    },
    
    getNotificationIcon(type) {
      switch (type) {
        case 'success': return 'fas fa-check-circle has-text-success'
        case 'warning': return 'fas fa-exclamation-triangle has-text-warning'
        case 'error': return 'fas fa-times-circle has-text-danger'
        case 'info': return 'fas fa-info-circle has-text-info'
        default: return 'fas fa-bell has-text-grey'
      }
    },
    
    // Utility Methods
    formatDate(dateString) {
      return new Date(dateString).toLocaleDateString()
    },
    
    formatDateTime(dateString) {
      return new Date(dateString).toLocaleString()
    }
  },
  
  async mounted() {
    await this.$store.dispatch('partners/fetchPartners')
    await this.$store.dispatch('partners/fetchRegistrationRequests')
    
    // Add notifications for each pending registration
    const pendingRegs = this.pendingRegistrations
    console.log('📋 Found', pendingRegs.length, 'pending registrations')
    
    for (const registration of pendingRegs) {
      console.log('📬 Creating notification for pending registration:', registration.companyName)
      await this.$store.dispatch('notifications/notifyNewRegistration', {
        companyName: registration.companyName,
        contactEmail: registration.contactEmail,
        submittedAt: registration.submittedAt
      })
    }
    
    if (pendingRegs.length > 0) {
      console.log('✅ All pending registration notifications created')
    }
  }
}
</script>

<style scoped>
.partner-portal {
  padding: 0 1rem;
}

/* Card Colors - Match Dashboard Theme */
.card.has-background-primary {
  background-color: #0a1821 !important;
}

.card.has-background-success {
  background-color: #0a3954 !important;
}

.card.has-background-danger {
  background-color: #dc3545 !important;
}

.card.has-background-warning {
  background-color: #ffc107 !important;
}

.card.has-background-info {
  background-color: #17a2b8 !important;
}

/* Progress Steps */
.steps {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin: 2rem 0;
}

.step-item {
  display: flex;
  flex-direction: column;
  align-items: center;
  flex: 1;
  position: relative;
}

.step-item:not(:last-child)::after {
  content: '';
  position: absolute;
  top: 25px;
  left: 60%;
  width: 80%;
  height: 2px;
  background-color: #dbdbdb;
  z-index: 1;
}

.step-item.is-completed::after,
.step-item.is-active::after {
  background-color: #485fc7;
}

.step-marker {
  width: 50px;
  height: 50px;
  border-radius: 50%;
  background-color: #dbdbdb;
  display: flex;
  align-items: center;
  justify-content: center;
  margin-bottom: 0.5rem;
  position: relative;
  z-index: 2;
}

.step-item.is-completed .step-marker {
  background-color: #48c774;
  color: white;
}

.step-item.is-active .step-marker {
  background-color: #485fc7;
  color: white;
}

.step-details {
  text-align: center;
  max-width: 120px;
}

.step-title {
  font-weight: 600;
  font-size: 0.9rem;
  margin-bottom: 0.25rem;
}

/* Progress Wrapper */
.progress-wrapper {
  min-width: 120px;
}

.progress-wrapper .progress {
  margin-bottom: 0.25rem;
}

/* Notification Items */
.notification-item {
  border-left: 4px solid #e8e8e8;
  border-radius: 4px;
  background-color: #fafafa;
}

.notification-item.has-background-white-bis {
  border-left-color: #e8e8e8;
}

/* Registration Card */
.registration-card {
  transition: box-shadow 0.2s ease, transform 0.2s ease;
}

.registration-card:hover {
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
  transform: translateY(-2px);
}

/* Tab Content */
.tab-content {
  animation: fadeIn 0.3s ease-in;
}

@keyframes fadeIn {
  from {
    opacity: 0;
    transform: translateY(-10px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

/* Table Improvements */
.table td {
  vertical-align: middle;
}

/* Checkbox Styling */
.checkbox {
  display: block;
  margin-bottom: 0.75rem;
  padding: 0.5rem;
  border: 1px solid #e0e0e0;
  border-radius: 4px;
  background-color: #fafafa;
  transition: background-color 0.2s;
}

.checkbox:hover {
  background-color: #f0f0f0;
}

.checkbox input[type="checkbox"] {
  margin-right: 0.5rem;
}

/* Tags and Badges */
.tags {
  display: flex;
  flex-wrap: wrap;
  gap: 0.25rem;
}

/* Modal Improvements */
.modal-card {
  width: 600px;
  max-width: 90vw;
}

/* Responsive Design */
@media screen and (max-width: 768px) {
  .steps {
    flex-direction: column;
    gap: 1rem;
  }
  
  .step-item::after {
    display: none;
  }
  
  .level {
    display: block !important;
  }
  
  .level-left,
  .level-right {
    margin-bottom: 1rem;
  }
}

/* Button Group Spacing */
.buttons.is-vertical .button {
  margin-bottom: 0.5rem;
}

/* Card Header Improvements */
.card-header-icon .field {
  margin-bottom: 0;
}

/* Dropdown Improvements */
.dropdown-content {
  min-width: 200px;
}

.dropdown-item {
  display: flex;
  align-items: center;
  padding: 0.5rem 1rem;
}

.dropdown-item:hover {
  background-color: #f5f5f5;
}
</style>