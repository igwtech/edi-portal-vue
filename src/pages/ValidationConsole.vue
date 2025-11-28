<template>
  <div class="validation-console">
    <nav class="breadcrumb mt-5" aria-label="breadcrumbs">
      <ul>
        <li><router-link to="/dashboard">Dashboard</router-link></li>
        <li class="is-active"><router-link to="/validation" aria-current="true">Validation Console</router-link></li>
      </ul>
    </nav>

    <div class="columns is-multiline">
      <div class="column is-12">
        <h1 class="title">Validation & Governance Console</h1>
        <p class="subtitle">Technical schema validation, business rule enforcement, and governance workflow management</p>
      </div>
    </div>

    <!-- Real-time Validation Dashboard -->
    <div class="columns is-multiline mb-5">
      <div class="column is-3">
        <div class="card kpi-card gradient-blue-primary">
          <div class="card-content">
            <div class="media">
              <div class="media-left">
                <span class="icon is-large has-text-white">
                  <font-awesome-icon icon="check-circle" size="2x" />
                </span>
              </div>
              <div class="media-content">
                <p class="title is-3 has-text-white mb-0">{{ validationStats.passed }}</p>
                <p class="subtitle is-6 has-text-white-bis">Passed Validation</p>
              </div>
            </div>
            <small class="has-text-white-bis">{{ validationStats.passRate }}% success rate</small>
          </div>
        </div>
      </div>
      <div class="column is-3">
        <div class="card kpi-card gradient-blue-secondary">
          <div class="card-content">
            <div class="media">
              <div class="media-left">
                <span class="icon is-large has-text-white">
                  <font-awesome-icon icon="times-circle" size="2x" />
                </span>
              </div>
              <div class="media-content">
                <p class="title is-3 has-text-white mb-0">{{ validationStats.failed }}</p>
                <p class="subtitle is-6 has-text-white-bis">Validation Failures</p>
              </div>
            </div>
            <small class="has-text-white-bis">{{ validationStats.errorQueue }} in error queue</small>
          </div>
        </div>
      </div>
      <div class="column is-3">
        <div class="card kpi-card gradient-yellow">
          <div class="card-content">
            <div class="media">
              <div class="media-left">
                <span class="icon is-large has-text-dark-blue">
                  <font-awesome-icon icon="clock" size="2x" />
                </span>
              </div>
              <div class="media-content">
                <p class="title is-3 has-text-dark-blue mb-0">{{ validationStats.pending }}</p>
                <p class="subtitle is-6 has-text-dark-blue-bis">Pending Approval</p>
              </div>
            </div>
            <small class="has-text-dark-blue-bis">Governance workflow</small>
          </div>
        </div>
      </div>
      <div class="column is-3">
        <div class="card kpi-card gradient-blue-tertiary">
          <div class="card-content">
            <div class="media">
              <div class="media-left">
                <span class="icon is-large has-text-white">
                  <font-awesome-icon icon="tachometer-alt" size="2x" />
                </span>
              </div>
              <div class="media-content">
                <p class="title is-3 has-text-white mb-0">{{ validationStats.avgProcessingTime }}ms</p>
                <p class="subtitle is-6 has-text-white-bis">Avg Processing</p>
              </div>
            </div>
            <small class="has-text-white-bis">SLA: < 500ms</small>
          </div>
        </div>
      </div>
    </div>

    <!-- Validation Engines Status -->
    <div class="card mb-5">
      <header class="card-header" style="background: linear-gradient(135deg, #e8f4f8 0%, #d4e8f1 100%); border-bottom: 2px solid #082b3f;">
        <p class="card-header-title" style="color: #082b3f;">
          <font-awesome-icon icon="cogs" class="mr-2" />
          Validation Engines Status
        </p>
        <div class="card-header-icon">
          <button class="button is-small is-light" @click="refreshEngineStatus">
            <font-awesome-icon icon="sync" :class="{ 'fa-spin': isRefreshingEngines }" />
          </button>
        </div>
      </header>
      <div class="card-content">
        <div class="columns is-multiline">
          <div v-for="engine in validationEngines" :key="engine.id" class="column is-4">
            <div class="engine-status-card" :class="getStatusClass(engine.status)">
              <div class="level">
                <div class="level-left">
                  <div class="level-item">
                    <div>
                      <font-awesome-icon :icon="engine.icon" size="lg" class="mr-3" />
                      <strong>{{ engine.name }}</strong>
                      <br>
                      <small class="has-text-grey">{{ engine.description }}</small>
                    </div>
                  </div>
                </div>
                <div class="level-right">
                  <div class="level-item">
                    <span class="badge" :class="getStatusClass(engine.status)">
                      {{ engine.status }}
                    </span>
                  </div>
                </div>
              </div>
              <div class="engine-metrics mt-3">
                <div class="columns is-gapless">
                  <div class="column has-text-centered">
                    <p class="is-size-7 has-text-weight-bold">{{ engine.processed }}</p>
                    <p class="is-size-7 has-text-grey">Processed</p>
                  </div>
                  <div class="column has-text-centered">
                    <p class="is-size-7 has-text-weight-bold">{{ engine.errors }}</p>
                    <p class="is-size-7 has-text-grey">Errors</p>
                  </div>
                  <div class="column has-text-centered">
                    <p class="is-size-7 has-text-weight-bold">{{ engine.avgTime }}ms</p>
                    <p class="is-size-7 has-text-grey">Avg Time</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- Main Content Section with Tabs -->
    <section class="section pt-0">
      <div class="container">
        <!-- Tab Navigation -->
        <div class="card mb-5">
          <div class="card-content">
            <div class="tabs is-boxed">
              <ul>
                <li :class="{ 'is-active': activeMainTab === 'overview' }">
                  <a @click="activeMainTab = 'overview'">
                    <span class="icon is-small"><font-awesome-icon icon="chart-line" /></span>
                    <span>Overview</span>
                  </a>
                </li>
                <li :class="{ 'is-active': activeMainTab === 'rules' }">
                  <a @click="activeMainTab = 'rules'">
                    <span class="icon is-small"><font-awesome-icon icon="shield-alt" /></span>
                    <span>Validation Rules</span>
                  </a>
                </li>
                <li :class="{ 'is-active': activeMainTab === 'governance' }">
                  <a @click="activeMainTab = 'governance'">
                    <span class="icon is-small"><font-awesome-icon icon="clipboard-list" /></span>
                    <span>Governance</span>
                  </a>
                </li>
                <li :class="{ 'is-active': activeMainTab === 'errors' }">
                  <a @click="activeMainTab = 'errors'">
                    <span class="icon is-small"><font-awesome-icon icon="exclamation-triangle" /></span>
                    <span>Errors & Alerts</span>
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <!-- Overview Tab Content -->
        <div v-show="activeMainTab === 'overview'">
        <div class="card mb-5">
          <header class="card-header" style="background: linear-gradient(135deg, #e8f4f8 0%, #d4e8f1 100%); border-bottom: 2px solid #082b3f;">
            <p class="card-header-title" style="color: #082b3f;">
              <font-awesome-icon icon="check-double" class="mr-2" />
              Real-time Validation Processing
            </p>
            <div class="card-header-icon">
              <div class="field has-addons">
                <div class="control">
                  <div class="select is-small">
                    <select v-model="realTimeFilter">
                      <option value="all">All Messages</option>
                      <option value="processing">Currently Processing</option>
                      <option value="failed">Failed Validation</option>
                      <option value="approved">Awaiting Approval</option>
                    </select>
                  </div>
                </div>
                <div class="control">
                  <button class="button is-small is-light" @click="toggleAutoRefresh">
                    <font-awesome-icon :icon="autoRefresh ? 'pause' : 'play'" />
                    {{ autoRefresh ? 'Pause' : 'Auto' }}
                  </button>
                </div>
              </div>
            </div>
          </header>
          <div class="card-content">
            <div class="validation-pipeline">
              <div v-for="message in realTimeMessages" :key="message.id" class="pipeline-item">
                <div class="level">
                  <div class="level-left">
                    <div class="level-item">
                      <div class="pipeline-indicator">
                        <font-awesome-icon 
                          :icon="getValidationIcon(message.validationStage)" 
                          :class="getValidationIconClass(message.validationStage)"
                        />
                      </div>
                      <div class="pipeline-content ml-3">
                        <strong>{{ message.id }}</strong> - {{ message.partner }}
                        <br>
                        <small class="has-text-grey">{{ message.type }} | {{ message.validationStage }}</small>
                      </div>
                    </div>
                  </div>
                  <div class="level-right">
                    <div class="level-item">
                      <div class="validation-progress">
                        <div class="progress-stages">
                          <span v-for="stage in validationStages" :key="stage.id" 
                                class="stage-dot" 
                                :class="getStageStatus(message, stage.id)">
                          </span>
                        </div>
                        <div class="progress-time">
                          <small>{{ message.elapsedTime }}ms</small>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        </div>

        <!-- Validation Rules Tab Content -->
        <div v-show="activeMainTab === 'rules'">
          <validation-rules-editor />
        </div>

        <!-- Governance Tab Content -->
        <div v-show="activeMainTab === 'governance'">

        <!-- Governance Workflow -->
        <div class="card mb-5">
          <header class="card-header" style="background: linear-gradient(135deg, #e8f4f8 0%, #d4e8f1 100%); border-bottom: 2px solid #082b3f;">
            <p class="card-header-title" style="color: #082b3f;">
              <font-awesome-icon icon="clipboard-list" class="mr-2" />
              Governance Workflow & Approvals
            </p>
            <div class="card-header-icon">
              <span class="badge is-light">{{ pendingApprovals.length }} pending</span>
            </div>
          </header>
          <div class="card-content">
            <div class="governance-queue">
              <div v-for="approval in pendingApprovals" :key="approval.id" class="approval-item">
                <div class="card">
                  <div class="card-content">
                    <div class="level">
                      <div class="level-left">
                        <div class="level-item">
                          <div>
                            <strong>{{ approval.title }}</strong>
                            <br>
                            <small class="has-text-grey">{{ approval.description }}</small>
                            <br>
                            <span class="tag is-light is-small">{{ approval.type }}</span>
                            <span class="tag is-light is-small">Priority: {{ approval.priority }}</span>
                          </div>
                        </div>
                      </div>
                      <div class="level-right">
                        <div class="level-item">
                          <div class="has-text-right">
                            <small class="has-text-grey">
                              Submitted by {{ approval.submittedBy }}
                              <br>
                              {{ formatDate(approval.submittedDate) }}
                            </small>
                            <br>
                            <div class="buttons are-small mt-2">
                              <button class="button is-small" style="background: #082b3f; color: white; border-color: #082b3f;" @click="approveChange(approval.id)">
                                <font-awesome-icon icon="check" class="mr-1" />
                                Approve
                              </button>
                              <button class="button is-danger is-small" @click="rejectChange(approval.id)">
                                <font-awesome-icon icon="times" class="mr-1" />
                                Reject
                              </button>
                              <button class="button is-light is-small" @click="viewApprovalDetails(approval.id)">
                                <font-awesome-icon icon="eye" />
                              </button>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                    
                    <div v-if="approval.changes" class="changes-summary mt-3">
                      <div class="notification is-light is-small">
                        <strong>Proposed Changes:</strong>
                        <ul class="mt-2">
                          <li v-for="change in approval.changes" :key="change">
                            <small>{{ change }}</small>
                          </li>
                        </ul>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        </div>

        <!-- Errors & Alerts Tab Content -->
        <div v-show="activeMainTab === 'errors'">

        <!-- Error Handling & Notification Queue -->
        <div class="card mb-5">
          <header class="card-header" style="background: linear-gradient(135deg, #e8f4f8 0%, #d4e8f1 100%); border-bottom: 2px solid #082b3f;">
            <p class="card-header-title" style="color: #082b3f;">
              <font-awesome-icon icon="exclamation-triangle" class="mr-2" />
              Error Handling & Notification Queue
            </p>
            <div class="card-header-icon">
              <div class="field has-addons">
                <div class="control">
                  <button class="button is-small" style="background: #082b3f; color: white; border-color: #082b3f;" @click="retryAllErrors">
                    <font-awesome-icon icon="redo" class="mr-1" />
                    Retry All
                  </button>
                </div>
                <div class="control">
                  <button class="button is-small is-light" @click="clearResolvedErrors">
                    <font-awesome-icon icon="broom" class="mr-1" />
                    Clear Resolved
                  </button>
                </div>
              </div>
            </div>
          </header>
          <div class="card-content">
            <div class="tabs is-small">
              <ul>
                <li :class="{ 'is-active': errorTab === 'current' }">
                  <a @click="errorTab = 'current'">Current Errors ({{ currentErrors.length }})</a>
                </li>
                <li :class="{ 'is-active': errorTab === 'notifications' }">
                  <a @click="errorTab = 'notifications'">Notifications Sent</a>
                </li>
                <li :class="{ 'is-active': errorTab === 'sla' }">
                  <a @click="errorTab = 'sla'">SLA Monitoring</a>
                </li>
              </ul>
            </div>

            <!-- Current Errors -->
            <div v-show="errorTab === 'current'" class="tab-content">
              <div class="table-container">
                <table class="table is-fullwidth is-hoverable">
                  <thead>
                    <tr>
                      <th>Message ID</th>
                      <th>Partner</th>
                      <th>Error Type</th>
                      <th>Error Details</th>
                      <th>Failed At</th>
                      <th>Retry Count</th>
                      <th>SLA Status</th>
                      <th>Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr v-for="error in currentErrors" :key="error.id">
                      <td><strong>{{ error.messageId }}</strong></td>
                      <td>{{ error.partner }}</td>
                      <td>
                        <span class="tag" :class="getErrorTypeClass(error.errorType)">
                          {{ error.errorType }}
                        </span>
                      </td>
                      <td>
                        <small>{{ error.errorMessage }}</small>
                      </td>
                      <td>{{ formatTimestamp(error.failedAt) }}</td>
                      <td>{{ error.retryCount }}/{{ error.maxRetries }}</td>
                      <td>
                        <span class="badge" :class="getSLAStatusClass(error.slaStatus)">
                          {{ error.slaStatus }}
                        </span>
                      </td>
                      <td>
                        <div class="buttons are-small">
                          <button class="button is-light is-small" @click="retryMessage(error.messageId)">
                            <font-awesome-icon icon="redo" />
                          </button>
                          <button class="button is-light is-small" @click="viewErrorDetails(error.id)">
                            <font-awesome-icon icon="eye" />
                          </button>
                          <button class="button is-light is-small" @click="notifyPartner(error.partner, error.messageId)">
                            <font-awesome-icon icon="bell" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>

            <!-- Notifications Sent -->
            <div v-show="errorTab === 'notifications'" class="tab-content">
              <div class="notification-log">
                <div v-for="notification in notificationLog" :key="notification.id" class="notification-item">
                  <div class="level">
                    <div class="level-left">
                      <div class="level-item">
                        <font-awesome-icon :icon="getNotificationIcon(notification.type)" class="mr-2" />
                        <div>
                          <strong>{{ notification.recipient }}</strong>
                          <br>
                          <small class="has-text-grey">{{ notification.subject }}</small>
                        </div>
                      </div>
                    </div>
                    <div class="level-right">
                      <div class="level-item">
                        <div class="has-text-right">
                          <span class="badge is-small" :class="getNotificationStatusClass(notification.status)">
                            {{ notification.status }}
                          </span>
                          <br>
                          <small class="has-text-grey">{{ formatTimestamp(notification.sentAt) }}</small>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <!-- SLA Monitoring -->
            <div v-show="errorTab === 'sla'" class="tab-content">
              <div class="sla-dashboard">
                <div class="columns">
                  <div class="column is-6">
                    <div class="card">
                      <header class="card-header" style="background: linear-gradient(135deg, #e8f4f8 0%, #d4e8f1 100%); border-bottom: 2px solid #082b3f;">
                        <p class="card-header-title is-small" style="color: #082b3f;">SLA Performance</p>
                      </header>
                      <div class="card-content">
                        <div class="sla-metrics">
                          <div v-for="metric in slaMetrics" :key="metric.name" class="metric-row">
                            <div class="level">
                              <div class="level-left">
                                <div class="level-item">
                                  <span class="is-size-7">{{ metric.name }}</span>
                                </div>
                              </div>
                              <div class="level-right">
                                <div class="level-item">
                                  <span class="has-text-weight-bold" :class="getSLAMetricClass(metric.current, metric.target)">
                                    {{ metric.current }}{{ metric.unit }}
                                  </span>
                                  <small class="has-text-grey ml-2">/ {{ metric.target }}{{ metric.unit }}</small>
                                </div>
                              </div>
                            </div>
                            <progress class="progress is-small" :class="getSLAProgressClass(metric.current, metric.target)" 
                                      :value="metric.current" :max="metric.target">
                            </progress>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div class="column is-6">
                    <div class="card">
                      <header class="card-header" style="background: linear-gradient(135deg, #e8f4f8 0%, #d4e8f1 100%); border-bottom: 2px solid #082b3f;">
                        <p class="card-header-title is-small" style="color: #082b3f;">SLA Alerts</p>
                      </header>
                      <div class="card-content">
                        <div class="sla-alerts">
                          <div v-for="alert in slaAlerts" :key="alert.id" class="alert-item">
                            <div class="notification is-small" :class="getAlertClass(alert.severity)">
                              <div class="level">
                                <div class="level-left">
                                  <div class="level-item">
                                    <font-awesome-icon :icon="getAlertIcon(alert.severity)" class="mr-2" />
                                    <div>
                                      <strong>{{ alert.metric }}</strong>
                                      <br>
                                      <small>{{ alert.message }}</small>
                                    </div>
                                  </div>
                                </div>
                                <div class="level-right">
                                  <div class="level-item">
                                    <small>{{ formatTimestamp(alert.timestamp) }}</small>
                                  </div>
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <!-- Messages Table - continues in Overview tab -->
        <div class="card">
          <header class="card-header" style="background: linear-gradient(135deg, #e8f4f8 0%, #d4e8f1 100%); border-bottom: 2px solid #082b3f;">
            <p class="card-header-title" style="color: #082b3f;">
              <font-awesome-icon icon="check-circle" class="mr-2" />
              Validation Results ({{ filteredMessages.length }} messages)
            </p>
          </header>
          <div class="card-content">
            <div class="table-container">
              <table class="table is-fullwidth is-hoverable">
                <thead>
                  <tr>
                    <th>Message ID</th>
                    <th>Partner</th>
                    <th>Type</th>
                    <th>Status</th>
                    <th>Processing Time</th>
                    <th>Timestamp</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  <tr v-for="message in paginatedMessages" :key="message.id">
                    <td><strong>{{ message.id }}</strong></td>
                    <td>{{ message.partner }}</td>
                    <td>{{ message.type }}</td>
                    <td>
                      <span class="badge" :class="getStatusClass(message.status)">
                        {{ message.status }}
                      </span>
                    </td>
                    <td>{{ message.processingTime }}</td>
                    <td>{{ formatTime(message.timestamp) }}</td>
                    <td>
                      <div class="buttons are-small">
                        <button @click="viewDetails(message)" class="button is-light is-small">
                          <font-awesome-icon icon="eye" />
                        </button>
                        <button 
                          v-if="message.status === 'Failed'"
                          @click="reprocessMessage(message.id)"
                          class="button is-light is-small"
                        >
                          <font-awesome-icon icon="sync" />
                        </button>
                      </div>
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
            
            <!-- Pagination -->
            <nav class="pagination mt-4" role="navigation">
              <a 
                class="pagination-previous" 
                :disabled="currentPage === 1"
                @click="previousPage"
              >
                Previous
              </a>
              <a 
                class="pagination-next"
                :disabled="currentPage >= totalPages"
                @click="nextPage"
              >
                Next
              </a>
              <ul class="pagination-list">
                <li v-for="page in visiblePages" :key="page">
                  <a 
                    class="pagination-link"
                    :class="{ 'is-current': page === currentPage }"
                    @click="goToPage(page)"
                  >
                    {{ page }}
                  </a>
                </li>
              </ul>
            </nav>
          </div>
        </div>
        </div>
      </div>
    </section>

    <!-- Message Detail Modal -->
    <div v-if="selectedMessage" class="modal is-active">
      <div class="modal-background" @click="closeModal"></div>
      <div class="modal-card">
        <header class="modal-card-head">
          <p class="modal-card-title">
            Message Details - {{ selectedMessage.id }}
          </p>
          <button class="delete" @click="closeModal"></button>
        </header>
        <section class="modal-card-body">
          <div class="content">
            <div class="field">
              <label class="label">Partner:</label>
              <p>{{ selectedMessage.partner }}</p>
            </div>
            <div class="field">
              <label class="label">Message Type:</label>
              <p>{{ selectedMessage.type }}</p>
            </div>
            <div class="field">
              <label class="label">Status:</label>
              <span class="badge" :class="getStatusClass(selectedMessage.status)">
                {{ selectedMessage.status }}
              </span>
            </div>
            <div v-if="selectedMessage.errors" class="field">
              <label class="label">Validation Errors:</label>
              <div v-for="error in selectedMessage.errors" :key="error.field" class="notification is-light">
                <strong>{{ error.field }}:</strong> {{ error.message }}
              </div>
            </div>
            <div class="field">
              <label class="label">Processing Details:</label>
              <ul>
                <li><strong>Processing Time:</strong> {{ selectedMessage.processingTime }}</li>
                <li><strong>File Size:</strong> {{ selectedMessage.size }}</li>
                <li><strong>Channel:</strong> {{ selectedMessage.channel }}</li>
                <li><strong>Timestamp:</strong> {{ formatTime(selectedMessage.timestamp) }}</li>
              </ul>
            </div>
          </div>
        </section>
        <footer class="modal-card-foot">
          <button class="button is-primary" @click="closeModal">Close</button>
          <button 
            v-if="selectedMessage.status === 'Failed'" 
            @click="reprocessMessage(selectedMessage.id)"
            class="button is-light"
          >
            Reprocess
          </button>
        </footer>
      </div>
    </div>
  </div>
</template>

<script>
import { mapState } from 'vuex'
import ValidationRulesEditor from '../components/ValidationRulesEditor.vue'

export default {
  name: 'ValidationConsole',
  components: {
    ValidationRulesEditor
  },
  data() {
    return {
      // Filter and display state
      filters: {
        status: '',
        partner: '',
        type: ''
      },
      selectedMessage: null,
      currentPage: 1,
      itemsPerPage: 10,
      activeRuleTab: 'schema',
      activeMainTab: 'overview',
      errorTab: 'current',
      realTimeFilter: 'all',
      autoRefresh: true,
      isRefreshingEngines: false,

      // Validation statistics
      validationStats: {
        passed: 1847,
        failed: 23,
        pending: 7,
        passRate: 98.8,
        errorQueue: 23,
        avgProcessingTime: 245
      },

      // Validation engines
      validationEngines: [
        {
          id: 1,
          name: 'EDIFACT Schema Validator',
          icon: 'file-code',
          description: 'UN/EDIFACT MIG compliance validation',
          status: 'Green',
          processed: 1245,
          errors: 12,
          avgTime: 180
        },
        {
          id: 2,
          name: 'X12 Schema Validator',
          icon: 'file-alt',
          description: 'ANSI X12 standard validation',
          status: 'Green',
          processed: 678,
          errors: 5,
          avgTime: 210
        },
        {
          id: 3,
          name: 'Business Rules Engine',
          icon: 'cogs',
          description: 'Westport-specific business logic',
          status: 'Green',
          processed: 1923,
          errors: 8,
          avgTime: 95
        },
        {
          id: 4,
          name: 'SCN Existence Checker',
          icon: 'search',
          description: 'Service Contract Number validation',
          status: 'Amber',
          processed: 1923,
          errors: 15,
          avgTime: 320
        },
        {
          id: 5,
          name: 'Field Length Validator',
          icon: 'ruler',
          description: 'Maximum field length enforcement',
          status: 'Green',
          processed: 1923,
          errors: 3,
          avgTime: 45
        },
        {
          id: 6,
          name: 'Mandatory Segment Checker',
          icon: 'check-square',
          description: 'Required segment presence validation',
          status: 'Green',
          processed: 1923,
          errors: 7,
          avgTime: 65
        }
      ],

      // Validation stages
      validationStages: [
        { id: 1, name: 'Schema Check' },
        { id: 2, name: 'Business Rules' },
        { id: 3, name: 'Compliance' },
        { id: 4, name: 'Final Approval' }
      ],

      // Real-time processing messages
      realTimeMessages: [
        {
          id: 'MSG-20241005-001',
          partner: 'Maersk Line',
          type: 'COPARN',
          validationStage: 'Business Rules',
          currentStage: 2,
          elapsedTime: 187
        },
        {
          id: 'MSG-20241005-002',
          partner: 'CMA CGM',
          type: 'CODECO',
          validationStage: 'Schema Check',
          currentStage: 1,
          elapsedTime: 45
        },
        {
          id: 'MSG-20241005-003',
          partner: 'OOCL',
          type: 'BAPLIE',
          validationStage: 'Final Approval',
          currentStage: 4,
          elapsedTime: 312
        }
      ],

      // Schema validation rules
      schemaRules: [
        {
          id: 1,
          standard: 'UN/EDIFACT',
          version: 'D03B',
          schema: 'COPARN_MIG_v2.1',
          status: 'Active',
          messagesValidated: 1245,
          errorRate: 2.1
        },
        {
          id: 2,
          standard: 'UN/EDIFACT',
          version: 'D03B',
          schema: 'CODECO_MIG_v1.8',
          status: 'Active',
          messagesValidated: 876,
          errorRate: 1.8
        },
        {
          id: 3,
          standard: 'ANSI X12',
          version: '4010',
          schema: '856_Ship_Notice',
          status: 'Active',
          messagesValidated: 456,
          errorRate: 3.2
        },
        {
          id: 4,
          standard: 'XML',
          version: '1.0',
          schema: 'Container_Advice.xsd',
          status: 'Draft',
          messagesValidated: 0,
          errorRate: 0
        }
      ],

      // Business rule categories
      businessRuleCategories: [
        {
          name: 'Container Management',
          icon: 'shipping-fast',
          rules: [
            {
              id: 1,
              name: 'SCN Existence Check',
              description: 'Verify Service Contract Number exists in Westport systems',
              active: true
            },
            {
              id: 2,
              name: 'Container Type Validation',
              description: 'Validate container type codes against approved list',
              active: true
            },
            {
              id: 3,
              name: 'Weight Limit Check',
              description: 'Ensure container weights are within operational limits',
              active: true
            }
          ]
        },
        {
          name: 'Partner Compliance',
          icon: 'handshake',
          rules: [
            {
              id: 4,
              name: 'Partner Authorization',
              description: 'Verify partner is authorized for message type',
              active: true
            },
            {
              id: 5,
              name: 'Rate Agreement Check',
              description: 'Validate against active rate agreements',
              active: false
            }
          ]
        },
        {
          name: 'Data Quality',
          icon: 'check-double',
          rules: [
            {
              id: 6,
              name: 'Mandatory Field Check',
              description: 'Ensure all required fields are present',
              active: true
            },
            {
              id: 7,
              name: 'Field Length Validation',
              description: 'Validate field lengths against specifications',
              active: true
            },
            {
              id: 8,
              name: 'Date Format Validation',
              description: 'Ensure dates follow ISO 8601 format',
              active: true
            }
          ]
        }
      ],

      // Compliance checks
      complianceChecks: [
        {
          id: 1,
          standard: 'ISO 27001',
          requirement: 'Data Encryption',
          implementation: 'AES-256 encryption for all messages',
          status: 'Compliant',
          lastAudit: '2024-09-15T00:00:00Z'
        },
        {
          id: 2,
          standard: 'GDPR',
          requirement: 'Data Retention',
          implementation: 'Automated deletion after 7 years',
          status: 'Compliant',
          lastAudit: '2024-09-20T00:00:00Z'
        },
        {
          id: 3,
          standard: 'SOX',
          requirement: 'Audit Trail',
          implementation: 'Complete transaction logging',
          status: 'Compliant',
          lastAudit: '2024-09-10T00:00:00Z'
        },
        {
          id: 4,
          standard: 'PCI DSS',
          requirement: 'Payment Data Security',
          implementation: 'Tokenization and secure transmission',
          status: 'Review Required',
          lastAudit: '2024-08-30T00:00:00Z'
        }
      ],

      // Compliance metrics
      complianceMetrics: [
        { name: 'Audit Trail Coverage', value: 99.8, target: 100, unit: '%' },
        { name: 'Data Retention Compliance', value: 100, target: 100, unit: '%' },
        { name: 'Security Controls', value: 98.5, target: 100, unit: '%' },
        { name: 'Regulatory Reporting', value: 100, target: 100, unit: '%' }
      ],

      // Pending approvals
      pendingApprovals: [
        {
          id: 1,
          title: 'New SCN Validation Rule',
          description: 'Add validation for new Service Contract Number format',
          type: 'Business Rule',
          priority: 'High',
          submittedBy: 'John Smith',
          submittedDate: '2024-10-03T00:00:00Z',
          changes: [
            'Add regex pattern for new SCN format',
            'Update validation error messages',
            'Add backward compatibility for old format'
          ]
        },
        {
          id: 2,
          title: 'EDIFACT D04A Support',
          description: 'Enable support for EDIFACT D04A version',
          type: 'Schema Update',
          priority: 'Medium',
          submittedBy: 'Jane Doe',
          submittedDate: '2024-10-02T00:00:00Z',
          changes: [
            'Import D04A MIG definitions',
            'Update validation schemas',
            'Add version detection logic'
          ]
        }
      ],

      // Current errors
      currentErrors: [
        {
          id: 1,
          messageId: 'MSG-20241005-ERR-001',
          partner: 'Maersk Line',
          errorType: 'Schema Validation',
          errorMessage: 'Missing mandatory segment NAD+CZ',
          failedAt: '2024-10-05T09:15:00Z',
          retryCount: 2,
          maxRetries: 3,
          slaStatus: 'Within SLA'
        },
        {
          id: 2,
          messageId: 'MSG-20241005-ERR-002',
          partner: 'CMA CGM',
          errorType: 'Business Rule',
          errorMessage: 'SCN not found in system',
          failedAt: '2024-10-05T09:10:00Z',
          retryCount: 1,
          maxRetries: 3,
          slaStatus: 'At Risk'
        },
        {
          id: 3,
          messageId: 'MSG-20241005-ERR-003',
          partner: 'OOCL',
          errorType: 'Field Length',
          errorMessage: 'Container number exceeds 11 characters',
          failedAt: '2024-10-05T09:05:00Z',
          retryCount: 0,
          maxRetries: 3,
          slaStatus: 'Breached'
        }
      ],

      // Notification log
      notificationLog: [
        {
          id: 1,
          recipient: 'ops@maersk.com',
          subject: 'Validation Error: Missing Mandatory Segment',
          type: 'error',
          status: 'Delivered',
          sentAt: '2024-10-05T09:16:00Z'
        },
        {
          id: 2,
          recipient: 'admin@westport.com',
          subject: 'SLA Alert: Processing Time Exceeded',
          type: 'warning',
          status: 'Delivered',
          sentAt: '2024-10-05T09:12:00Z'
        },
        {
          id: 3,
          recipient: 'edi@cmacgm.com',
          subject: 'Business Rule Violation: Invalid SCN',
          type: 'error',
          status: 'Pending',
          sentAt: '2024-10-05T09:11:00Z'
        }
      ],

      // SLA metrics
      slaMetrics: [
        { name: 'Processing Time', current: 245, target: 500, unit: 'ms' },
        { name: 'Error Resolution', current: 15, target: 30, unit: 'min' },
        { name: 'Uptime', current: 99.9, target: 99.5, unit: '%' },
        { name: 'Throughput', current: 1850, target: 2000, unit: 'msg/hr' }
      ],

      // SLA alerts
      slaAlerts: [
        {
          id: 1,
          metric: 'Processing Time',
          message: 'Average processing time approaching SLA limit',
          severity: 'warning',
          timestamp: '2024-10-05T09:20:00Z'
        },
        {
          id: 2,
          metric: 'Error Queue',
          message: '3 messages exceeded maximum retry count',
          severity: 'critical',
          timestamp: '2024-10-05T09:18:00Z'
        }
      ]
    }
  },
  computed: {
    ...mapState('messages', ['messages']),
    ...mapState('partners', ['partners', 'messageTypes']),
    filteredMessages() {
      let filtered = [...this.messages]
      
      if (this.filters.status) {
        filtered = filtered.filter(m => m.status === this.filters.status)
      }
      if (this.filters.partner) {
        filtered = filtered.filter(m => m.partner === this.filters.partner)
      }
      if (this.filters.type) {
        filtered = filtered.filter(m => m.type === this.filters.type)
      }
      
      return filtered
    },
    paginatedMessages() {
      const start = (this.currentPage - 1) * this.itemsPerPage
      const end = start + this.itemsPerPage
      return this.filteredMessages.slice(start, end)
    },
    totalPages() {
      return Math.ceil(this.filteredMessages.length / this.itemsPerPage)
    },
    visiblePages() {
      const pages = []
      const start = Math.max(1, this.currentPage - 2)
      const end = Math.min(this.totalPages, this.currentPage + 2)
      
      for (let i = start; i <= end; i++) {
        pages.push(i)
      }
      return pages
    }
  },
  methods: {
    // Basic filtering and display
    applyFilters() {
      this.currentPage = 1
    },
    
    viewDetails(message) {
      this.selectedMessage = message
    },
    
    closeModal() {
      this.selectedMessage = null
    },
    
    async reprocessMessage(messageId) {
      await this.$store.dispatch('messages/reprocessMessage', messageId)
      this.$store.dispatch('addNotification', {
        type: 'info',
        message: 'Message queued for reprocessing'
      })
      this.closeModal()
    },

    // Refresh validation engines status
    refreshEngines() {
      this.isRefreshingEngines = true;
      // Simulate API call
      setTimeout(() => {
        this.isRefreshingEngines = false;
        this.$store.dispatch('showNotification', {
          type: 'success',
          message: 'Validation engines status updated'
        });
      }, 1500);
    },

    // Restart a specific validation engine
    restartEngine(engineId) {
      const engine = this.validationEngines.find(e => e.id === engineId);
      if (engine) {
        engine.status = 'Restarting';
        setTimeout(() => {
          engine.status = 'Green';
          this.$store.dispatch('showNotification', {
            type: 'success',
            message: `${engine.name} restarted successfully`
          });
        }, 3000);
      }
    },

    // Handle governance workflow actions
    approveWorkflowItem(id) {
      const item = this.pendingApprovals.find(p => p.id === id);
      if (item) {
        this.pendingApprovals = this.pendingApprovals.filter(p => p.id !== id);
        this.$store.dispatch('showNotification', {
          type: 'success',
          message: `Approved: ${item.title}`
        });
      }
    },

    rejectWorkflowItem(id) {
      const item = this.pendingApprovals.find(p => p.id === id);
      if (item) {
        this.pendingApprovals = this.pendingApprovals.filter(p => p.id !== id);
        this.$store.dispatch('showNotification', {
          type: 'warning',
          message: `Rejected: ${item.title}`
        });
      }
    },

    reviewWorkflowItem(id) {
      const item = this.pendingApprovals.find(p => p.id === id);
      if (item) {
        this.$store.dispatch('showNotification', {
          type: 'info',
          message: `Opening review for: ${item.title}`
        });
      }
    },

    // Error handling methods
    retryMessage(errorId) {
      const error = this.currentErrors.find(e => e.id === errorId);
      if (error) {
        if (error.retryCount < error.maxRetries) {
          error.retryCount++;
          this.$store.dispatch('showNotification', {
            type: 'info',
            message: `Retrying message ${error.messageId} (Attempt ${error.retryCount})`
          });
        } else {
          this.$store.dispatch('showNotification', {
            type: 'error',
            message: 'Maximum retry count reached'
          });
        }
      }
    },

    escalateError(errorId) {
      const error = this.currentErrors.find(e => e.id === errorId);
      if (error) {
        this.$store.dispatch('showNotification', {
          type: 'warning',
          message: `Error ${error.messageId} escalated to Level 2 support`
        });
      }
    },

    dismissError(errorId) {
      this.currentErrors = this.currentErrors.filter(e => e.id !== errorId);
      this.$store.dispatch('showNotification', {
        type: 'success',
        message: 'Error dismissed'
      });
    },

    // Notification management
    resendNotification(notificationId) {
      const notification = this.notificationLog.find(n => n.id === notificationId);
      if (notification) {
        notification.status = 'Sending';
        setTimeout(() => {
          notification.status = 'Delivered';
          notification.sentAt = new Date().toISOString();
        }, 1000);
      }
    },

    // SLA monitoring
    acknowledgeSlaAlert(alertId) {
      this.slaAlerts = this.slaAlerts.filter(a => a.id !== alertId);
      this.$store.dispatch('showNotification', {
        type: 'info',
        message: 'SLA alert acknowledged'
      });
    },

    // Rule management
    toggleBusinessRule(categoryName, ruleId) {
      const category = this.businessRuleCategories.find(c => c.name === categoryName);
      if (category) {
        const rule = category.rules.find(r => r.id === ruleId);
        if (rule) {
          rule.active = !rule.active;
          this.$store.dispatch('showNotification', {
            type: 'info',
            message: `Rule "${rule.name}" ${rule.active ? 'enabled' : 'disabled'}`
          });
        }
      }
    },

    editBusinessRule(categoryName, ruleId) {
      this.$store.dispatch('showNotification', {
        type: 'info',
        message: 'Opening rule editor...'
      });
    },

    // Schema management
    editSchema(ruleId) {
      const rule = this.schemaRules.find(r => r.id === ruleId);
      if (rule) {
        this.$store.dispatch('showNotification', {
          type: 'info',
          message: `Opening schema editor for ${rule.schema}`
        });
      }
    },

    deploySchema(ruleId) {
      const rule = this.schemaRules.find(r => r.id === ruleId);
      if (rule) {
        rule.status = 'Active';
        this.$store.dispatch('showNotification', {
          type: 'success',
          message: `Schema ${rule.schema} deployed successfully`
        });
      }
    },

    // Utility methods
    getStatusIcon(status) {
      switch (status) {
        case 'Green': return 'check-circle';
        case 'Amber': return 'exclamation-triangle';
        case 'Red': return 'times-circle';
        default: return 'question-circle';
      }
    },

    getStatusClass(status) {
      switch (status) {
        case 'Green': return 'has-text-success';
        case 'Amber': return 'has-text-warning';
        case 'Red': return 'has-text-danger';
        default: return 'has-text-grey';
      }
    },

    formatDate(dateString) {
      return new Date(dateString).toLocaleString();
    },

    formatDuration(seconds) {
      if (seconds < 60) return `${seconds}s`;
      if (seconds < 3600) return `${Math.floor(seconds / 60)}m ${seconds % 60}s`;
      return `${Math.floor(seconds / 3600)}h ${Math.floor((seconds % 3600) / 60)}m`;
    },

    getProgressPercentage(current, total) {
      return Math.min(100, Math.round((current / total) * 100));
    },

    getSlaStatusClass(status) {
      switch (status) {
        case 'Within SLA': return 'has-text-success';
        case 'At Risk': return 'has-text-warning';
        case 'Breached': return 'has-text-danger';
        default: return 'has-text-grey';
      }
    },

    getPriorityClass(priority) {
      switch (priority) {
        case 'High': return 'has-text-danger';
        case 'Medium': return 'has-text-warning';
        case 'Low': return 'has-text-info';
        default: return 'has-text-grey';
      }
    },

    getSeverityClass(severity) {
      switch (severity) {
        case 'critical': return 'has-text-danger';
        case 'warning': return 'has-text-warning';
        case 'info': return 'has-text-info';
        default: return 'has-text-grey';
      }
    },

    getValidationIcon(stage) {
      switch (stage) {
        case 'Schema Check': return 'file-code';
        case 'Business Rules': return 'cogs';
        case 'Compliance': return 'shield-alt';
        case 'Final Approval': return 'check-circle';
        default: return 'question-circle';
      }
    },

    getValidationIconClass(stage) {
      switch (stage) {
        case 'Schema Check': return 'has-text-info';
        case 'Business Rules': return 'has-text-warning';
        case 'Compliance': return 'has-text-primary';
        case 'Final Approval': return 'has-text-success';
        default: return 'has-text-grey';
      }
    },

    getNotificationIcon(type) {
      switch (type) {
        case 'error': return 'exclamation-triangle';
        case 'warning': return 'exclamation-circle';
        case 'info': return 'info-circle';
        case 'success': return 'check-circle';
        default: return 'bell';
      }
    },

    getAlertIcon(severity) {
      switch (severity) {
        case 'critical': return 'exclamation-triangle';
        case 'warning': return 'exclamation-circle';
        case 'info': return 'info-circle';
        default: return 'bell';
      }
    },
    
    getStatusClass(status) {
      switch (status) {
        case 'Validated': 
        case 'Green': return 'has-text-white' 
        case 'Failed': 
        case 'Red': return 'has-background-danger has-text-white'
        case 'Processing': 
        case 'Amber': return 'has-text-white'
        default: return 'has-background-light has-text-dark'
      }
    },
    
    formatTime(timestamp) {
      return new Date(timestamp).toLocaleString()
    },
    
    previousPage() {
      if (this.currentPage > 1) {
        this.currentPage--
      }
    },
    
    nextPage() {
      if (this.currentPage < this.totalPages) {
        this.currentPage++
      }
    },
    
    goToPage(page) {
      this.currentPage = page
    },

    // Missing helper methods for validation stages
    getStageStatus(message, stageId) {
      if (message.currentStage > stageId) {
        return 'is-success'
      } else if (message.currentStage === stageId) {
        return 'is-warning'
      } else {
        return 'is-light'
      }
    },

    // Refresh engine status
    refreshEngineStatus() {
      this.isRefreshingEngines = true
      setTimeout(() => {
        this.isRefreshingEngines = false
      }, 1500)
    },

    // Rule management methods
    openRuleEditor() {
      this.$store.dispatch('addNotification', {
        type: 'info',
        message: 'Opening rule editor...'
      })
    },

    editRule(ruleId) {
      const rule = this.schemaRules.find(r => r.id === ruleId)
      if (rule) {
        this.$store.dispatch('addNotification', {
          type: 'info',
          message: `Opening schema editor for ${rule.schema}`
        })
      }
    },

    testRule(ruleId) {
      const rule = this.schemaRules.find(r => r.id === ruleId)
      if (rule) {
        this.$store.dispatch('addNotification', {
          type: 'info',
          message: `Testing rule: ${rule.schema}`
        })
      }
    },

    editBusinessRule(ruleId) {
      this.$store.dispatch('addNotification', {
        type: 'info',
        message: 'Opening business rule editor...'
      })
    },

    toggleRule(ruleId) {
      for (let category of this.businessRuleCategories) {
        const rule = category.rules.find(r => r.id === ruleId)
        if (rule) {
          rule.active = !rule.active
          this.$store.dispatch('addNotification', {
            type: 'info',
            message: `Rule ${rule.active ? 'enabled' : 'disabled'}`
          })
          return
        }
      }
    },

    // Compliance methods
    auditCompliance(complianceId) {
      const compliance = this.complianceChecks.find(c => c.id === complianceId)
      if (compliance) {
        this.$store.dispatch('addNotification', {
          type: 'info',
          message: `Auditing ${compliance.standard}...`
        })
      }
    },

    viewComplianceDetails(complianceId) {
      const compliance = this.complianceChecks.find(c => c.id === complianceId)
      if (compliance) {
        this.$store.dispatch('addNotification', {
          type: 'info',
          message: `Viewing details for ${compliance.standard}`
        })
      }
    },

    getComplianceStatusClass(status) {
      switch (status) {
        case 'Compliant': return 'is-success'
        case 'Review Required': return 'is-danger'
        case 'Pending': return 'is-warning'
        default: return 'is-light'
      }
    },

    getMetricClass(value, target) {
      if (value >= target) return 'has-text-success'
      if (value >= target * 0.9) return 'has-text-warning'
      return 'has-text-danger'
    },

    getProgressClass(value, target) {
      if (value >= target) return 'is-success'
      if (value >= target * 0.9) return 'is-warning'
      return 'is-danger'
    },

    // Approval methods
    approveChange(approvalId) {
      const approval = this.pendingApprovals.find(p => p.id === approvalId)
      if (approval) {
        this.pendingApprovals = this.pendingApprovals.filter(p => p.id !== approvalId)
        this.$store.dispatch('addNotification', {
          type: 'success',
          message: `Approved: ${approval.title}`
        })
      }
    },

    rejectChange(approvalId) {
      const approval = this.pendingApprovals.find(p => p.id === approvalId)
      if (approval) {
        this.pendingApprovals = this.pendingApprovals.filter(p => p.id !== approvalId)
        this.$store.dispatch('addNotification', {
          type: 'warning',
          message: `Rejected: ${approval.title}`
        })
      }
    },

    viewApprovalDetails(approvalId) {
      const approval = this.pendingApprovals.find(p => p.id === approvalId)
      if (approval) {
        this.$store.dispatch('addNotification', {
          type: 'info',
          message: `Viewing details for: ${approval.title}`
        })
      }
    },

    // Error handling methods
    retryAllErrors() {
      this.$store.dispatch('addNotification', {
        type: 'info',
        message: `Retrying ${this.currentErrors.length} errors...`
      })
    },

    clearResolvedErrors() {
      const initialCount = this.currentErrors.length
      this.currentErrors = []
      this.$store.dispatch('addNotification', {
        type: 'success',
        message: `Cleared ${initialCount} resolved errors`
      })
    },

    viewErrorDetails(errorId) {
      const error = this.currentErrors.find(e => e.id === errorId)
      if (error) {
        this.$store.dispatch('addNotification', {
          type: 'info',
          message: `Viewing details for error: ${error.messageId}`
        })
      }
    },

    notifyPartner(partner, messageId) {
      this.$store.dispatch('addNotification', {
        type: 'info',
        message: `Sending notification to ${partner} about ${messageId}`
      })
    },

    getErrorTypeClass(errorType) {
      switch (errorType) {
        case 'Schema Validation': return 'is-info'
        case 'Business Rule': return 'is-warning'
        case 'Field Length': return 'is-danger'
        case 'Compliance': return 'is-dark'
        default: return 'is-light'
      }
    },

    getSLAStatusClass(status) {
      switch (status) {
        case 'Within SLA': return 'has-text-white' 
        case 'At Risk': return 'has-text-white'
        case 'Breached': return 'has-text-danger'
        default: return 'has-text-grey'
      }
    },

    // Notification methods
    getNotificationStatusClass(status) {
      switch (status) {
        case 'Delivered': return 'is-success'
        case 'Pending': return 'is-warning'
        case 'Failed': return 'is-danger'
        default: return 'is-light'
      }
    },

    // SLA metrics and alerts
    getSLAMetricClass(current, target) {
      if (current >= target) return 'has-text-success'
      if (current >= target * 0.8) return 'has-text-warning'
      return 'has-text-danger'
    },

    getSLAProgressClass(current, target) {
      if (current >= target) return 'is-success'
      if (current >= target * 0.8) return 'is-warning'
      return 'is-danger'
    },

    getAlertClass(severity) {
      switch (severity) {
        case 'critical': return 'is-danger'
        case 'warning': return 'is-warning'
        case 'info': return 'is-info'
        default: return 'is-light'
      }
    },

    // Format timestamp
    formatTimestamp(timestamp) {
      return new Date(timestamp).toLocaleString()
    }
  },
  
  mounted() {
    Promise.all([
      this.$store.dispatch('messages/fetchMessages'),
      this.$store.dispatch('partners/fetchPartners')
    ])
  }
}
</script>

<style scoped>
.button.is-success {
  background-color: #082b3f !important;
  border-color: #082b3f !important;
  color: white !important;
}

.button.is-success:hover {
  background-color: #0a3a52 !important;
  border-color: #0a3a52 !important;
}

.button.is-success .icon {
  color: white !important;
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

.gradient-yellow {
  background: linear-gradient(135deg, #ffdd57 0%, #ffd93d 100%);
  color: #0a1821;
}

/* Text color utilities */
.has-text-white-bis {
  color: rgba(255, 255, 255, 0.7);
}

.has-text-dark-blue {
  color: #0a1821;
}

.has-text-dark-blue-bis {
  color: rgba(10, 24, 33, 0.7);
}

.mb-0 {
  margin-bottom: 0;
}

.validation-console {
  padding: 1.5rem;
}

.stats-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 1rem;
  margin-bottom: 2rem;
}

.stat-card {
  background: white;
  border-radius: 8px;
  padding: 1.5rem;
  box-shadow: 0 2px 4px rgba(0,0,0,0.1);
}

.stat-value {
  font-size: 2rem;
  font-weight: bold;
  color: #363636;
}

.stat-label {
  color: #757575;
  font-size: 0.875rem;
  margin-top: 0.5rem;
}

.engines-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: 1rem;
  margin-bottom: 2rem;
}

.engine-card {
  background: white;
  border-radius: 8px;
  padding: 1.5rem;
  box-shadow: 0 2px 4px rgba(0,0,0,0.1);
  border-left: 4px solid transparent;
}

.engine-card.status-green {
  border-left-color: #082b3f;
}

.engine-card.status-amber {
  border-left-color: #ffdd57;
}

.engine-card.status-red {
  border-left-color: #ff3860;
}

.engine-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 1rem;
}

.engine-metrics {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 1rem;
  font-size: 0.875rem;
}

.metric-item {
  text-align: center;
}

.metric-value {
  font-weight: bold;
  display: block;
}

.validation-pipeline {
  background: white;
  border-radius: 8px;
  padding: 1.5rem;
  margin-bottom: 2rem;
  box-shadow: 0 2px 4px rgba(0,0,0,0.1);
}

.pipeline-stages {
  display: flex;
  justify-content: space-between;
  margin-bottom: 1.5rem;
}

.stage {
  display: flex;
  flex-direction: column;
  align-items: center;
  position: relative;
  flex: 1;
}

.stage:not(:last-child)::after {
  content: '';
  position: absolute;
  top: 20px;
  left: 50%;
  width: 100%;
  height: 2px;
  background: #dbdbdb;
  z-index: 1;
}

.stage-circle {
  width: 40px;
  height: 40px;
  border-radius: 50%;
  background: #dbdbdb;
  display: flex;
  align-items: center;
  justify-content: center;
  position: relative;
  z-index: 2;
}

.stage.active .stage-circle {
  background: #082b3f;
  color: white;
}

.stage.completed .stage-circle {
  background: #082b3f;
  color: white;
}

.real-time-messages {
  margin-top: 1rem;
}

.message-item {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 1rem;
  background: #f8f9fa;
  border-radius: 4px;
  margin-bottom: 0.5rem;
}

.rules-section {
  background: white;
  border-radius: 8px;
  padding: 1.5rem;
  margin-bottom: 2rem;
  box-shadow: 0 2px 4px rgba(0,0,0,0.1);
}

.rule-category {
  margin-bottom: 2rem;
}

.category-header {
  display: flex;
  align-items: center;
  margin-bottom: 1rem;
}

.category-icon {
  margin-right: 0.5rem;
  font-size: 1.25rem;
}

.rule-item {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 1rem;
  background: #f8f9fa;
  border-radius: 4px;
  margin-bottom: 0.5rem;
}

.rule-info {
  flex: 1;
}

.rule-name {
  font-weight: bold;
  margin-bottom: 0.25rem;
}

.rule-description {
  font-size: 0.875rem;
  color: #757575;
}

.governance-section {
  background: white;
  border-radius: 8px;
  padding: 1.5rem;
  margin-bottom: 2rem;
  box-shadow: 0 2px 4px rgba(0,0,0,0.1);
}

.approval-item {
  padding: 1.5rem;
  border: 1px solid #dbdbdb;
  border-radius: 4px;
  margin-bottom: 1rem;
}

.approval-header {
  display: flex;
  align-items: center;
  justify-content: between;
  margin-bottom: 1rem;
}

.approval-meta {
  font-size: 0.875rem;
  color: #757575;
  margin-bottom: 1rem;
}

.changes-list {
  background: #f8f9fa;
  padding: 1rem;
  border-radius: 4px;
  margin-bottom: 1rem;
}

.changes-list ul {
  margin: 0;
  padding-left: 1.5rem;
}

.approval-actions {
  display: flex;
  gap: 0.5rem;
}

.error-handling-section {
  background: white;
  border-radius: 8px;
  padding: 1.5rem;
  margin-bottom: 2rem;
  box-shadow: 0 2px 4px rgba(0,0,0,0.1);
}

.error-item {
  padding: 1rem;
  border: 1px solid #dbdbdb;
  border-radius: 4px;
  margin-bottom: 1rem;
}

.error-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 0.5rem;
}

.error-meta {
  font-size: 0.875rem;
  color: #757575;
  margin-bottom: 1rem;
}

.retry-info {
  display: flex;
  align-items: center;
  gap: 1rem;
  margin-bottom: 1rem;
}

.retry-progress {
  flex: 1;
}

.error-actions {
  display: flex;
  gap: 0.5rem;
}

.notification-item {
  padding: 1rem;
  border: 1px solid #dbdbdb;
  border-radius: 4px;
  margin-bottom: 1rem;
}

.notification-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 0.5rem;
}

.sla-metrics {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 1rem;
  margin-bottom: 2rem;
}

.sla-metric {
  background: white;
  border-radius: 8px;
  padding: 1.5rem;
  box-shadow: 0 2px 4px rgba(0,0,0,0.1);
  text-align: center;
}

.sla-value {
  font-size: 1.5rem;
  font-weight: bold;
  margin-bottom: 0.5rem;
}

.sla-target {
  font-size: 0.875rem;
  color: #757575;
}

.sla-alert {
  padding: 1rem;
  border-radius: 4px;
  margin-bottom: 1rem;
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.sla-alert.warning {
  background: #fff3cd;
  border: 1px solid #ffeaa7;
}

.sla-alert.critical {
  background: #f8d7da;
  border: 1px solid #f5c6cb;
}

.progress-bar {
  background: #dbdbdb;
  height: 8px;
  border-radius: 4px;
  overflow: hidden;
}

.progress-fill {
  height: 100%;
  transition: width 0.3s ease;
}

.progress-fill.success {
  background: #082b3f;
}

.progress-fill.warning {
  background: #ffdd57;
}

.progress-fill.danger {
  background: #ff3860;
}

.tabs-container {
  margin-bottom: 2rem;
}

.tab-content {
  padding-top: 1.5rem;
}

.loading-overlay {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(255, 255, 255, 0.8);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 10;
}

.schema-table {
  width: 100%;
}

.schema-table th,
.schema-table td {
  padding: 1rem;
  text-align: left;
  border-bottom: 1px solid #dbdbdb;
}

.schema-table th {
  background: #f8f9fa;
  font-weight: bold;
}

.compliance-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 1rem;
  margin-bottom: 2rem;
}

.compliance-card {
  background: white;
  border-radius: 8px;
  padding: 1.5rem;
  box-shadow: 0 2px 4px rgba(0,0,0,0.1);
}

.compliance-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 1rem;
}

.compliance-status.compliant {
  color: #082b3f;
}

.compliance-status.review-required {
  color: #ff3860;
}

.pagination-link:disabled,
.pagination-previous:disabled,
.pagination-next:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}

/* Badge styling for status indicators */
.badge {
  padding: 0.4rem 0.8rem;
  border-radius: 4px;
  font-size: 0.75rem;
  font-weight: bold;
  display: inline-block;
}

.badge.has-text-white {
  background: #082b3f;
  color: white;
}

/* Tab styling */
.tabs.is-boxed li.is-active a {
  background: linear-gradient(135deg, #082b3f 0%, #0a3a52 100%);
  color: white;
  border-color: #082b3f;
}

.tabs.is-boxed li a:hover {
  background: #f5f5f5;
  color: #082b3f;
}
</style>