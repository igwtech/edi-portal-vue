<template>
  <div class="sla-monitor">
    <nav class="breadcrumb mt-5" aria-label="breadcrumbs">
      <ul>
        <li><router-link to="/dashboard">Dashboard</router-link></li>
        <li class="is-active"><router-link to="/sla-monitor" aria-current="true">SLA Monitoring & Proactive Operations</router-link></li>
      </ul>
    </nav>

    <div class="columns is-multiline">
      <div class="column is-12">
        <h1 class="title">
          <font-awesome-icon icon="tachometer-alt" class="mr-3" />
          SLA Monitoring & Proactive Operations Dashboard
        </h1>
        <p class="subtitle">Real-time tracking, proactive alerts, and automated compliance enforcement</p>
      </div>
    </div>

    <!-- Real-Time SLA Overview -->
    <section class="sla-overview mb-6">
      <div class="stats-grid">
        <div class="stat-card has-background-primary">
          <div class="stat-header has-text-white">
            <font-awesome-icon icon="chart-line" />
            <span>SLA Compliance</span>
          </div>
          <div class="stat-value has-text-white" :class="complianceRate >= 95 ? 'success' : complianceRate >= 90 ? 'warning' : 'danger'">
            {{ complianceRate }}%
          </div>
          <div class="stat-change has-text-primary-light">
            <font-awesome-icon icon="arrow-up" />
            +2.3% from last week
          </div>
        </div>

        <div class="stat-card has-background-info">
          <div class="stat-header has-text-white">
            <font-awesome-icon icon="clock" />
            <span>Avg Processing Time</span>
          </div>
          <div class="stat-value has-text-white">{{ averageProcessingTime }}ms</div>
          <div class="stat-target has-text-info-light">Target: {{ slaTargets.processingTime }}ms</div>
        </div>

        <div class="stat-card" :class="activeAlerts.length > 5 ? 'has-background-danger' : activeAlerts.length > 2 ? 'has-background-warning' : 'has-background-success'">
          <div class="stat-header has-text-white">
            <font-awesome-icon icon="exclamation-triangle" />
            <span>Active Alerts</span>
          </div>
          <div class="stat-value has-text-white">{{ activeAlerts.length }}</div>
          <div class="stat-breakdown">
            <span class="critical has-text-danger-light">{{ criticalAlerts }} Critical</span>
            <span class="warning has-text-warning-light">{{ warningAlerts }} Warning</span>
          </div>
        </div>

        <div class="stat-card has-background-success">
          <div class="stat-header has-text-white">
            <font-awesome-icon icon="sync" />
            <span>Auto-Reprocessed</span>
          </div>
          <div class="stat-value has-text-white">{{ autoReprocessedToday }}</div>
          <div class="stat-label has-text-success-light">messages today</div>
        </div>

        <div class="stat-card has-background-link">
          <div class="stat-header has-text-white">
            <font-awesome-icon icon="check-circle" />
            <span>On-Time Delivery</span>
          </div>
          <div class="stat-value has-text-white">{{ onTimeDeliveryRate }}%</div>
          <div class="stat-target has-text-link-light">Target: 98%</div>
        </div>

        <div class="stat-card" :class="pendingBreaches > 0 ? 'has-background-danger' : 'has-background-success'">
          <div class="stat-header has-text-white">
            <font-awesome-icon icon="hourglass-half" />
            <span>Pending SLA Breach</span>
          </div>
          <div class="stat-value has-text-white">{{ pendingBreaches }}</div>
          <div class="stat-label" :class="pendingBreaches > 0 ? 'has-text-danger-light' : 'has-text-success-light'">transactions at risk</div>
        </div>
      </div>
    </section>

    <!-- Filter Controls -->
    <section class="filter-section mb-5">
      <div class="card has-background-white-bis">
        <div class="card-content">
          <div class="columns">
            <div class="column is-3">
              <div class="field">
                <label class="label has-text-primary">Partner Filter</label>
                <div class="control">
                  <div class="select is-fullwidth is-primary">
                    <select v-model="filters.partner">
                      <option value="">All Partners</option>
                      <option v-for="partner in partners" :key="partner" :value="partner">{{ partner }}</option>
                    </select>
                  </div>
                </div>
              </div>
            </div>
            <div class="column is-3">
              <div class="field">
                <label class="label has-text-info">Message Type</label>
                <div class="control">
                  <div class="select is-fullwidth is-info">
                    <select v-model="filters.messageType">
                      <option value="">All Types</option>
                      <option v-for="type in messageTypes" :key="type" :value="type">{{ type }}</option>
                    </select>
                  </div>
                </div>
              </div>
            </div>
            <div class="column is-3">
              <div class="field">
                <label class="label has-text-warning">SLA Status</label>
                <div class="control">
                  <div class="select is-fullwidth is-warning">
                    <select v-model="filters.slaStatus">
                      <option value="">All Status</option>
                      <option value="Green">Within SLA</option>
                      <option value="Amber">At Risk</option>
                      <option value="Red">Breached</option>
                    </select>
                  </div>
                </div>
              </div>
            </div>
            <div class="column is-3">
              <div class="field">
                <label class="label has-text-link">Time Range</label>
                <div class="control">
                  <div class="select is-fullwidth is-link">
                    <select v-model="filters.timeRange">
                      <option value="1h">Last Hour</option>
                      <option value="24h">Last 24 Hours</option>
                      <option value="7d">Last 7 Days</option>
                      <option value="30d">Last 30 Days</option>
                    </select>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div class="field">
            <div class="control">
              <button @click="applyFilters" class="button is-primary">
                <font-awesome-icon icon="filter" class="mr-2" />
                Apply Filters
              </button>
              <button @click="clearFilters" class="button is-light ml-2">
                <font-awesome-icon icon="times" class="mr-2" />
                Clear
              </button>
              <button @click="refreshData" class="button is-info ml-2" :class="{ 'is-loading': isRefreshing }">
                <font-awesome-icon icon="sync" class="mr-2" />
                Refresh
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Main Content Tabs -->
    <div class="tabs-container">
      <div class="tabs is-boxed">
        <ul>
          <li :class="{ 'is-active': activeTab === 'monitoring' }">
            <a @click="activeTab = 'monitoring'">
              <font-awesome-icon icon="chart-line" />
              <span>Real-Time Monitoring</span>
            </a>
          </li>
          <li :class="{ 'is-active': activeTab === 'alerts' }">
            <a @click="activeTab = 'alerts'">
              <font-awesome-icon icon="bell" />
              <span>Proactive Alerts</span>
            </a>
          </li>
          <li :class="{ 'is-active': activeTab === 'operations' }">
            <a @click="activeTab = 'operations'">
              <font-awesome-icon icon="cogs" />
              <span>Operations Dashboard</span>
            </a>
          </li>
          <li :class="{ 'is-active': activeTab === 'configuration' }">
            <a @click="activeTab = 'configuration'">
              <font-awesome-icon icon="sliders-h" />
              <span>SLA Configuration</span>
            </a>
          </li>
        </ul>
      </div>

      <!-- Real-Time Monitoring Tab -->
      <div v-show="activeTab === 'monitoring'" class="tab-content">
        <div class="real-time-monitoring">
          <!-- Transaction Flow Visualization -->
          <div class="card mb-5 has-background-gradient">
            <header class="card-header has-background-primary">
              <p class="card-header-title has-text-white">
                <font-awesome-icon icon="stream" class="mr-2" />
                Real-Time Transaction Flow
              </p>
              <div class="card-header-icon">
                <label class="checkbox has-text-white">
                  <input type="checkbox" v-model="autoRefresh" @change="toggleAutoRefresh">
                  Auto Refresh ({{ refreshInterval }}s)
                </label>
              </div>
            </header>
            <div class="card-content has-background-primary-light">
              <div class="transaction-flow">
                <div class="flow-stage" v-for="stage in transactionStages" :key="stage.id">
                  <div class="stage-header has-text-primary-dark">
                    <font-awesome-icon :icon="stage.icon" />
                    <span>{{ stage.name }}</span>
                  </div>
                  <div class="stage-metrics">
                    <div class="metric">
                      <span class="value has-text-weight-bold">{{ stage.count }}</span>
                      <span class="label has-text-grey">Messages</span>
                    </div>
                    <div class="metric">
                      <span class="value has-text-weight-bold">{{ stage.avgTime }}ms</span>
                      <span class="label has-text-grey">Avg Time</span>
                    </div>
                  </div>
                  <div class="stage-indicator" :class="'is-' + stage.status"></div>
                </div>
              </div>
            </div>
          </div>

          <!-- Active Transactions Table -->
          <div class="card">
            <header class="card-header has-background-info">
              <p class="card-header-title has-text-white">
                <font-awesome-icon icon="table" class="mr-2" />
                Active Transactions with SLA Timers
              </p>
              <div class="card-header-icon">
                <div class="field is-grouped">
                  <div class="control">
                    <label class="checkbox has-text-white">
                      <input type="checkbox" v-model="enableAutoReprocessing" @change="toggleAutoReprocessing">
                      Auto-Reprocessing
                    </label>
                  </div>
                </div>
              </div>
            </header>
            <div class="card-content">
              <div class="table-container">
                <table class="table is-fullwidth is-hoverable">
                  <thead>
                    <tr>
                      <th>Transaction ID</th>
                      <th>Partner</th>
                      <th>Message Type</th>
                      <th>SLA Timer</th>
                      <th>Progress</th>
                      <th>Status</th>
                      <th>Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr v-for="transaction in filteredTransactions" :key="transaction.id" 
                        :class="{ 'sla-at-risk': transaction.slaStatus === 'Amber', 'sla-breach': transaction.slaStatus === 'Red' }">
                      <td>
                        <strong>{{ transaction.id }}</strong>
                        <br>
                        <small class="has-text-grey">{{ formatDate(transaction.startTime) }}</small>
                      </td>
                      <td>{{ transaction.partner }}</td>
                      <td>
                        <span class="tag is-light">{{ transaction.messageType }}</span>
                      </td>
                      <td>
                        <div class="sla-timer">
                          <div class="timer-display" :class="getSlaTimerClass(transaction.slaStatus)">
                            {{ formatSlaTimer(transaction.slaTimer) }}
                          </div>
                          <div class="timer-progress">
                            <progress 
                              class="progress" 
                              :class="getSlaProgressClass(transaction.slaStatus)"
                              :value="transaction.slaProgress" 
                              max="100"
                            >{{ transaction.slaProgress }}%</progress>
                          </div>
                        </div>
                      </td>
                      <td>
                        <div class="transaction-progress">
                          <div class="progress-steps">
                            <span v-for="(step, index) in transaction.steps" :key="index"
                                  class="step" 
                                  :class="{ 'is-completed': step.completed, 'is-active': step.active }">
                              <font-awesome-icon :icon="step.icon" />
                            </span>
                          </div>
                          <small class="has-text-grey">{{ transaction.currentStep }}</small>
                        </div>
                      </td>
                      <td>
                        <span class="tag" :class="getStatusTagClass(transaction.status)">
                          {{ transaction.status }}
                        </span>
                      </td>
                      <td>
                        <div class="buttons are-small">
                          <button @click="viewTransactionDetails(transaction.id)" class="button is-light is-small" title="View Details">
                            <font-awesome-icon icon="eye" />
                          </button>
                          <button v-if="transaction.status === 'Failed'" 
                                  @click="reprocessTransaction(transaction.id)" 
                                  class="button is-warning is-small" 
                                  title="Reprocess">
                            <font-awesome-icon icon="sync" />
                          </button>
                          <button v-if="transaction.slaStatus === 'Red'" 
                                  @click="escalateTransaction(transaction.id)" 
                                  class="button is-danger is-small" 
                                  title="Escalate">
                            <font-awesome-icon icon="exclamation-triangle" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
              
              <!-- Pagination -->
              <nav class="pagination is-small" role="navigation">
                <button @click="previousPage" :disabled="currentPage === 1" class="pagination-previous">Previous</button>
                <button @click="nextPage" :disabled="currentPage === totalPages" class="pagination-next">Next</button>
                <ul class="pagination-list">
                  <li v-for="page in visiblePages" :key="page">
                    <button @click="goToPage(page)" 
                            class="pagination-link" 
                            :class="{ 'is-current': page === currentPage }">
                      {{ page }}
                    </button>
                  </li>
                </ul>
              </nav>
            </div>
          </div>
        </div>
      </div>

      <!-- Proactive Alerts Tab -->
      <div v-show="activeTab === 'alerts'" class="tab-content">
        <div class="proactive-alerts">
          <!-- Alert Configuration -->
          <div class="card mb-5 has-background-warning-light">
            <header class="card-header has-background-warning">
              <p class="card-header-title has-text-white">
                <font-awesome-icon icon="cogs" class="mr-2" />
                Alert Configuration & Delivery Channels
              </p>
            </header>
            <div class="card-content">
              <div class="columns">
                <div class="column is-6">
                  <h5 class="title is-5">SLA Breach Thresholds</h5>
                  <div class="field">
                    <label class="label">Warning Threshold (%)</label>
                    <div class="control">
                      <input v-model.number="alertConfig.warningThreshold" class="input" type="number" min="70" max="95">
                    </div>
                    <p class="help">Alert when transaction reaches this % of SLA time</p>
                  </div>
                  <div class="field">
                    <label class="label">Critical Threshold (%)</label>
                    <div class="control">
                      <input v-model.number="alertConfig.criticalThreshold" class="input" type="number" min="85" max="100">
                    </div>
                    <p class="help">Critical alert when transaction reaches this % of SLA time</p>
                  </div>
                </div>
                <div class="column is-6">
                  <h5 class="title is-5">Delivery Channels</h5>
                  <div class="field">
                    <div class="control">
                      <label class="checkbox">
                        <input type="checkbox" v-model="alertConfig.channels.email">
                        Email Notifications
                      </label>
                    </div>
                  </div>
                  <div class="field">
                    <div class="control">
                      <label class="checkbox">
                        <input type="checkbox" v-model="alertConfig.channels.whatsapp">
                        WhatsApp Alerts
                      </label>
                    </div>
                  </div>
                  <div class="field">
                    <div class="control">
                      <label class="checkbox">
                        <input type="checkbox" v-model="alertConfig.channels.telegram">
                        Telegram Notifications
                      </label>
                    </div>
                  </div>
                  <div class="field">
                    <div class="control">
                      <label class="checkbox">
                        <input type="checkbox" v-model="alertConfig.channels.sms">
                        SMS Alerts (Critical Only)
                      </label>
                    </div>
                  </div>
                </div>
              </div>
              <div class="field">
                <div class="control">
                  <button @click="updateAlertConfiguration" class="button is-primary">
                    <font-awesome-icon icon="save" class="mr-2" />
                    Save Configuration
                  </button>
                </div>
              </div>
            </div>
          </div>

          <!-- Active Alerts -->
          <div class="card">
            <header class="card-header has-background-danger">
              <p class="card-header-title has-text-white">
                <font-awesome-icon icon="bell" class="mr-2" />
                Active Proactive Alerts
              </p>
              <div class="card-header-icon">
                <button @click="acknowledgeAllAlerts" class="button is-small is-light">
                  <font-awesome-icon icon="check" class="mr-1" />
                  Acknowledge All
                </button>
              </div>
            </header>
            <div class="card-content">
              <div v-if="activeAlerts.length === 0" class="has-text-centered py-6">
                <font-awesome-icon icon="check-circle" size="3x" class="has-text-success mb-3" />
                <p class="title is-4">No Active Alerts</p>
                <p class="subtitle">All transactions are within SLA thresholds</p>
              </div>
              
              <div v-else>
                <div v-for="alert in activeAlerts" :key="alert.id" class="alert-item mb-4">
                  <div class="notification" :class="getAlertSeverityClass(alert.severity)">
                    <div class="columns">
                      <div class="column">
                        <div class="media">
                          <div class="media-left">
                            <font-awesome-icon :icon="getAlertIcon(alert.severity)" size="2x" />
                          </div>
                          <div class="media-content">
                            <h6 class="title is-6">{{ alert.title }}</h6>
                            <p class="subtitle is-7">{{ alert.description }}</p>
                            <div class="tags">
                              <span class="tag is-light">{{ alert.transactionId }}</span>
                              <span class="tag is-light">{{ alert.partner }}</span>
                              <span class="tag" :class="getSeverityTagClass(alert.severity)">{{ alert.severity }}</span>
                            </div>
                            <p class="is-size-7 has-text-grey">
                              <font-awesome-icon icon="clock" class="mr-1" />
                              {{ formatDate(alert.timestamp) }}
                            </p>
                          </div>
                        </div>
                      </div>
                      <div class="column is-narrow">
                        <div class="buttons">
                          <button @click="acknowledgeAlert(alert.id)" class="button is-small is-success">
                            <font-awesome-icon icon="check" class="mr-1" />
                            Acknowledge
                          </button>
                          <button @click="escalateAlert(alert.id)" class="button is-small is-warning">
                            <font-awesome-icon icon="level-up-alt" class="mr-1" />
                            Escalate
                          </button>
                          <button @click="viewAlertDetails(alert.id)" class="button is-small is-info">
                            <font-awesome-icon icon="eye" class="mr-1" />
                            Details
                          </button>
                        </div>
                      </div>
                    </div>
                    
                    <!-- Delivery Status -->
                    <div class="delivery-status mt-3">
                      <h6 class="subtitle is-6">Delivery Status:</h6>
                      <div class="columns is-gapless">
                        <div class="column" v-for="channel in alert.deliveryStatus" :key="channel.name">
                          <div class="delivery-channel" :class="channel.status">
                            <font-awesome-icon :icon="getChannelIcon(channel.name)" />
                            <span>{{ channel.name }}</span>
                            <span class="status">{{ channel.status }}</span>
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

      <!-- Operations Dashboard Tab -->
      <div v-show="activeTab === 'operations'" class="tab-content">
        <div class="operations-dashboard">
          <!-- Auto-Reprocessing Control -->
          <div class="card mb-5">
            <header class="card-header">
              <p class="card-header-title">
                <font-awesome-icon icon="sync" class="mr-2" />
                Auto-Reprocessing & One-Click Resubmission
              </p>
            </header>
            <div class="card-content">
              <div class="columns">
                <div class="column is-8">
                  <div class="field">
                    <div class="control">
                      <label class="checkbox">
                        <input type="checkbox" v-model="autoReprocessingEnabled" @change="toggleAutoReprocessing">
                        Enable Auto-Reprocessing for Failed Transactions
                      </label>
                    </div>
                    <p class="help">Automatically retry failed transactions based on configured rules</p>
                  </div>
                  
                  <div v-if="autoReprocessingEnabled" class="auto-reprocess-config">
                    <div class="columns">
                      <div class="column is-6">
                        <div class="field">
                          <label class="label">Max Retry Attempts</label>
                          <div class="control">
                            <input v-model.number="reprocessConfig.maxRetries" class="input" type="number" min="1" max="5">
                          </div>
                        </div>
                      </div>
                      <div class="column is-6">
                        <div class="field">
                          <label class="label">Retry Interval (minutes)</label>
                          <div class="control">
                            <input v-model.number="reprocessConfig.retryInterval" class="input" type="number" min="1" max="60">
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                <div class="column is-4">
                  <div class="auto-reprocess-stats">
                    <h6 class="title is-6">Today's Auto-Reprocessing</h6>
                    <div class="stat-item">
                      <span class="value success">{{ reprocessStats.successful }}</span>
                      <span class="label">Successful</span>
                    </div>
                    <div class="stat-item">
                      <span class="value warning">{{ reprocessStats.pending }}</span>
                      <span class="label">Pending</span>
                    </div>
                    <div class="stat-item">
                      <span class="value danger">{{ reprocessStats.failed }}</span>
                      <span class="label">Failed</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <!-- Failed/Delayed Transactions -->
          <div class="card mb-5">
            <header class="card-header">
              <p class="card-header-title">
                <font-awesome-icon icon="exclamation-triangle" class="mr-2" />
                Failed & Delayed Transactions
              </p>
              <div class="card-header-icon">
                <button @click="reprocessAllFailed" class="button is-warning is-small">
                  <font-awesome-icon icon="sync" class="mr-1" />
                  Reprocess All Failed
                </button>
              </div>
            </header>
            <div class="card-content">
              <div class="table-container">
                <table class="table is-fullwidth is-hoverable">
                  <thead>
                    <tr>
                      <th>Transaction ID</th>
                      <th>Partner</th>
                      <th>Type</th>
                      <th>Failure Reason</th>
                      <th>Attempts</th>
                      <th>Next Retry</th>
                      <th>Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr v-for="transaction in failedTransactions" :key="transaction.id">
                      <td>
                        <strong>{{ transaction.id }}</strong>
                        <br>
                        <small class="has-text-grey">{{ formatDate(transaction.failedAt) }}</small>
                      </td>
                      <td>{{ transaction.partner }}</td>
                      <td>
                        <span class="tag is-light">{{ transaction.messageType }}</span>
                      </td>
                      <td>
                        <span class="has-text-danger">{{ transaction.failureReason }}</span>
                      </td>
                      <td>
                        <span class="tag" :class="getRetryAttemptsClass(transaction.retryAttempts, transaction.maxRetries)">
                          {{ transaction.retryAttempts }}/{{ transaction.maxRetries }}
                        </span>
                      </td>
                      <td>
                        <span v-if="transaction.nextRetryAt" class="has-text-info">
                          {{ formatDate(transaction.nextRetryAt) }}
                        </span>
                        <span v-else class="has-text-grey">No retry scheduled</span>
                      </td>
                      <td>
                        <div class="buttons are-small">
                          <button @click="reprocessTransaction(transaction.id)" 
                                  class="button is-warning is-small" 
                                  :disabled="transaction.retryAttempts >= transaction.maxRetries">
                            <font-awesome-icon icon="sync" />
                          </button>
                          <button @click="escalateTransaction(transaction.id)" class="button is-danger is-small">
                            <font-awesome-icon icon="level-up-alt" />
                          </button>
                          <button @click="viewTransactionDetails(transaction.id)" class="button is-info is-small">
                            <font-awesome-icon icon="eye" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          </div>

          <!-- Audit Trail -->
          <div class="card">
            <header class="card-header">
              <p class="card-header-title">
                <font-awesome-icon icon="history" class="mr-2" />
                SLA Performance Audit Trail
              </p>
            </header>
            <div class="card-content">
              <div class="audit-trail">
                <div v-for="entry in auditTrail" :key="entry.id" class="audit-entry">
                  <div class="audit-timestamp">
                    <span class="time">{{ formatTime(entry.timestamp) }}</span>
                    <span class="date">{{ formatDate(entry.timestamp) }}</span>
                  </div>
                  <div class="audit-content">
                    <div class="audit-action" :class="getAuditActionClass(entry.action)">
                      <font-awesome-icon :icon="getAuditIcon(entry.action)" />
                      <span>{{ entry.action }}</span>
                    </div>
                    <div class="audit-details">
                      <strong>{{ entry.transactionId }}</strong> - {{ entry.description }}
                      <br>
                      <small class="has-text-grey">{{ entry.details }}</small>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- SLA Configuration Tab -->
      <div v-show="activeTab === 'configuration'" class="tab-content">
        <div class="sla-configuration">
          <!-- SLA Thresholds -->
          <div class="card mb-5">
            <header class="card-header">
              <p class="card-header-title">
                <font-awesome-icon icon="sliders-h" class="mr-2" />
                SLA Thresholds Configuration
              </p>
            </header>
            <div class="card-content">
              <div class="sla-thresholds">
                <div class="columns is-multiline">
                  <div class="column is-6" v-for="(config, messageType) in slaThresholds" :key="messageType">
                    <div class="threshold-config">
                      <h6 class="title is-6">{{ messageType }}</h6>
                      <div class="field">
                        <label class="label">Processing Time (seconds)</label>
                        <div class="field has-addons">
                          <div class="control is-expanded">
                            <input v-model.number="config.processingTime" class="input" type="number" min="1">
                          </div>
                          <div class="control">
                            <span class="button is-static">sec</span>
                          </div>
                        </div>
                      </div>
                      <div class="field">
                        <label class="label">Delivery Confirmation (minutes)</label>
                        <div class="field has-addons">
                          <div class="control is-expanded">
                            <input v-model.number="config.deliveryConfirmation" class="input" type="number" min="1">
                          </div>
                          <div class="control">
                            <span class="button is-static">min</span>
                          </div>
                        </div>
                      </div>
                      <div class="field">
                        <label class="label">Acknowledgement (minutes)</label>
                        <div class="field has-addons">
                          <div class="control is-expanded">
                            <input v-model.number="config.acknowledgement" class="input" type="number" min="1">
                          </div>
                          <div class="control">
                            <span class="button is-static">min</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                <div class="field">
                  <div class="control">
                    <button @click="updateSlaThresholds" class="button is-primary">
                      <font-awesome-icon icon="save" class="mr-2" />
                      Update SLA Thresholds
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <!-- Partner-Specific SLAs -->
          <div class="card">
            <header class="card-header">
              <p class="card-header-title">
                <font-awesome-icon icon="users" class="mr-2" />
                Partner-Specific SLA Overrides
              </p>
            </header>
            <div class="card-content">
              <div class="partner-slas">
                <div v-for="partner in partnersWithCustomSla" :key="partner.name" class="partner-sla mb-4">
                  <div class="partner-header">
                    <h6 class="title is-6">{{ partner.name }}</h6>
                    <span class="tag is-info">Custom SLA</span>
                  </div>
                  <div class="columns">
                    <div class="column is-4">
                      <div class="field">
                        <label class="label">Processing Multiplier</label>
                        <div class="control">
                          <input v-model.number="partner.processingMultiplier" class="input" type="number" step="0.1" min="0.5" max="2.0">
                        </div>
                        <p class="help">Multiplier applied to standard processing time</p>
                      </div>
                    </div>
                    <div class="column is-4">
                      <div class="field">
                        <label class="label">Priority Level</label>
                        <div class="control">
                          <div class="select is-fullwidth">
                            <select v-model="partner.priority">
                              <option value="high">High Priority</option>
                              <option value="normal">Normal Priority</option>
                              <option value="low">Low Priority</option>
                            </select>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div class="column is-4">
                      <div class="field">
                        <label class="label">Escalation Contact</label>
                        <div class="control">
                          <input v-model="partner.escalationContact" class="input" type="email" placeholder="email@partner.com">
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
</template>

<script>
import { mapState } from 'vuex'

export default {
  name: 'SLAMonitor',
  data() {
    return {
      // UI State
      activeTab: 'monitoring',
      isRefreshing: false,
      autoRefresh: true,
      refreshInterval: 30,
      autoReprocessingEnabled: false,
      enableAutoReprocessing: false,
      currentPage: 1,
      itemsPerPage: 20,

      // Filters
      filters: {
        partner: '',
        messageType: '',
        slaStatus: '',
        timeRange: '24h'
      },

      // SLA Metrics
      complianceRate: 97.8,
      averageProcessingTime: 245,
      onTimeDeliveryRate: 98.2,
      autoReprocessedToday: 12,
      pendingBreaches: 3,
      criticalAlerts: 2,
      warningAlerts: 5,

      // SLA Targets
      slaTargets: {
        processingTime: 500,
        deliveryConfirmation: 15,
        acknowledgement: 30
      },

      // Transaction Stages for Flow Visualization
      transactionStages: [
        {
          id: 1,
          name: 'Ingestion',
          icon: 'download',
          count: 1245,
          avgTime: 45,
          status: 'green'
        },
        {
          id: 2,
          name: 'Validation',
          icon: 'check-circle',
          count: 1198,
          avgTime: 180,
          status: 'green'
        },
        {
          id: 3,
          name: 'Processing',
          icon: 'cogs',
          count: 1156,
          avgTime: 320,
          status: 'amber'
        },
        {
          id: 4,
          name: 'Delivery',
          icon: 'paper-plane',
          count: 1089,
          avgTime: 125,
          status: 'green'
        },
        {
          id: 5,
          name: 'Confirmation',
          icon: 'check-double',
          count: 1067,
          avgTime: 200,
          status: 'green'
        }
      ],

      // Sample Transactions
      transactions: [
        {
          id: 'TXN-20241005-001',
          partner: 'Maersk Line',
          messageType: 'COPARN',
          startTime: '2024-10-05T10:45:00Z',
          slaTimer: 285,
          slaProgress: 57,
          slaStatus: 'Green',
          status: 'Processing',
          currentStep: 'Business Rules Validation',
          steps: [
            { icon: 'download', completed: true, active: false },
            { icon: 'check-circle', completed: true, active: false },
            { icon: 'cogs', completed: false, active: true },
            { icon: 'paper-plane', completed: false, active: false },
            { icon: 'check-double', completed: false, active: false }
          ]
        },
        {
          id: 'TXN-20241005-002',
          partner: 'CMA CGM',
          messageType: 'CODECO',
          startTime: '2024-10-05T10:30:00Z',
          slaTimer: 420,
          slaProgress: 84,
          slaStatus: 'Amber',
          status: 'Processing',
          currentStep: 'Final Delivery',
          steps: [
            { icon: 'download', completed: true, active: false },
            { icon: 'check-circle', completed: true, active: false },
            { icon: 'cogs', completed: true, active: false },
            { icon: 'paper-plane', completed: false, active: true },
            { icon: 'check-double', completed: false, active: false }
          ]
        },
        {
          id: 'TXN-20241005-003',
          partner: 'OOCL',
          messageType: 'BAPLIE',
          startTime: '2024-10-05T09:45:00Z',
          slaTimer: 525,
          slaProgress: 105,
          slaStatus: 'Red',
          status: 'Failed',
          currentStep: 'SLA Breach - Escalated',
          steps: [
            { icon: 'download', completed: true, active: false },
            { icon: 'check-circle', completed: true, active: false },
            { icon: 'cogs', completed: false, active: false },
            { icon: 'exclamation-triangle', completed: false, active: true },
            { icon: 'check-double', completed: false, active: false }
          ]
        }
      ],

      // Partners and Message Types for Filters
      partners: ['Maersk Line', 'CMA CGM', 'OOCL', 'MSC', 'Evergreen', 'Hapag-Lloyd'],
      messageTypes: ['COPARN', 'CODECO', 'BAPLIE', 'COPRAR', 'ORDERS', 'DESADV'],

      // Active Alerts
      activeAlerts: [
        {
          id: 1,
          title: 'SLA Breach Warning',
          description: 'Transaction approaching SLA limit (84% elapsed)',
          transactionId: 'TXN-20241005-002',
          partner: 'CMA CGM',
          severity: 'warning',
          timestamp: '2024-10-05T10:50:00Z',
          deliveryStatus: [
            { name: 'Email', status: 'delivered', icon: 'envelope' },
            { name: 'WhatsApp', status: 'delivered', icon: 'comment' },
            { name: 'Telegram', status: 'pending', icon: 'paper-plane' },
            { name: 'SMS', status: 'disabled', icon: 'mobile-alt' }
          ]
        },
        {
          id: 2,
          title: 'SLA Breach Critical',
          description: 'Transaction has exceeded SLA threshold',
          transactionId: 'TXN-20241005-003',
          partner: 'OOCL',
          severity: 'critical',
          timestamp: '2024-10-05T10:30:00Z',
          deliveryStatus: [
            { name: 'Email', status: 'delivered', icon: 'envelope' },
            { name: 'WhatsApp', status: 'delivered', icon: 'comment' },
            { name: 'Telegram', status: 'delivered', icon: 'paper-plane' },
            { name: 'SMS', status: 'delivered', icon: 'mobile-alt' }
          ]
        }
      ],

      // Alert Configuration
      alertConfig: {
        warningThreshold: 80,
        criticalThreshold: 95,
        channels: {
          email: true,
          whatsapp: true,
          telegram: false,
          sms: true
        }
      },

      // Failed Transactions
      failedTransactions: [
        {
          id: 'TXN-20241005-003',
          partner: 'OOCL',
          messageType: 'BAPLIE',
          failureReason: 'Connection timeout to partner endpoint',
          retryAttempts: 2,
          maxRetries: 3,
          failedAt: '2024-10-05T09:45:00Z',
          nextRetryAt: '2024-10-05T11:15:00Z'
        },
        {
          id: 'TXN-20241005-004',
          partner: 'MSC',
          messageType: 'COPARN',
          failureReason: 'Invalid authentication credentials',
          retryAttempts: 3,
          maxRetries: 3,
          failedAt: '2024-10-05T09:30:00Z',
          nextRetryAt: null
        }
      ],

      // Reprocessing Configuration
      reprocessConfig: {
        maxRetries: 3,
        retryInterval: 15
      },

      // Reprocessing Statistics
      reprocessStats: {
        successful: 28,
        pending: 3,
        failed: 2
      },

      // SLA Thresholds Configuration
      slaThresholds: {
        'COPARN': {
          processingTime: 300,
          deliveryConfirmation: 15,
          acknowledgement: 30
        },
        'CODECO': {
          processingTime: 180,
          deliveryConfirmation: 10,
          acknowledgement: 20
        },
        'BAPLIE': {
          processingTime: 600,
          deliveryConfirmation: 30,
          acknowledgement: 60
        },
        'COPRAR': {
          processingTime: 240,
          deliveryConfirmation: 15,
          acknowledgement: 30
        }
      },

      // Partners with Custom SLAs
      partnersWithCustomSla: [
        {
          name: 'Maersk Line',
          processingMultiplier: 0.8,
          priority: 'high',
          escalationContact: 'ops@maersk.com'
        },
        {
          name: 'CMA CGM',
          processingMultiplier: 1.2,
          priority: 'normal',
          escalationContact: 'support@cmacgm.com'
        }
      ],

      // Audit Trail
      auditTrail: [
        {
          id: 1,
          timestamp: '2024-10-05T10:50:00Z',
          action: 'SLA Alert Sent',
          transactionId: 'TXN-20241005-002',
          description: 'Warning alert sent to CMA CGM',
          details: 'Alert delivered via Email, WhatsApp'
        },
        {
          id: 2,
          timestamp: '2024-10-05T10:30:00Z',
          action: 'Auto-Reprocess',
          transactionId: 'TXN-20241005-005',
          description: 'Failed transaction auto-reprocessed',
          details: 'Retry attempt 2/3 successful'
        },
        {
          id: 3,
          timestamp: '2024-10-05T10:15:00Z',
          action: 'SLA Threshold Updated',
          transactionId: 'CONFIG',
          description: 'COPARN processing time updated',
          details: 'Changed from 250s to 300s'
        }
      ]
    }
  },
  computed: {
    ...mapState('partners', ['partners']),
    
    filteredTransactions() {
      let filtered = [...this.transactions]
      
      if (this.filters.partner) {
        filtered = filtered.filter(t => t.partner === this.filters.partner)
      }
      if (this.filters.messageType) {
        filtered = filtered.filter(t => t.messageType === this.filters.messageType)
      }
      if (this.filters.slaStatus) {
        filtered = filtered.filter(t => t.slaStatus === this.filters.slaStatus)
      }
      
      return filtered
    },

    totalPages() {
      return Math.ceil(this.filteredTransactions.length / this.itemsPerPage)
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
    // Filter and pagination methods
    applyFilters() {
      this.currentPage = 1
      // In real app, this would trigger API call with filters
    },

    clearFilters() {
      this.filters = {
        partner: '',
        messageType: '',
        slaStatus: '',
        timeRange: '24h'
      }
      this.applyFilters()
    },

    refreshData() {
      this.isRefreshing = true
      // Simulate API call
      setTimeout(() => {
        this.isRefreshing = false
        this.$store.dispatch('showNotification', {
          type: 'success',
          message: 'Data refreshed successfully'
        })
      }, 1500)
    },

    // Auto refresh functionality
    toggleAutoRefresh() {
      if (this.autoRefresh) {
        this.startAutoRefresh()
      } else {
        this.stopAutoRefresh()
      }
    },

    startAutoRefresh() {
      this.refreshInterval = setInterval(() => {
        this.refreshData()
      }, this.refreshInterval * 1000)
    },

    stopAutoRefresh() {
      if (this.refreshInterval) {
        clearInterval(this.refreshInterval)
      }
    },

    // Transaction operations
    viewTransactionDetails(transactionId) {
      this.$store.dispatch('showNotification', {
        type: 'info',
        message: `Opening details for ${transactionId}`
      })
    },

    reprocessTransaction(transactionId) {
      const transaction = [...this.transactions, ...this.failedTransactions]
        .find(t => t.id === transactionId)
      
      if (transaction) {
        this.$store.dispatch('showNotification', {
          type: 'info',
          message: `Reprocessing ${transactionId}...`
        })
        
        // Simulate reprocessing
        setTimeout(() => {
          this.$store.dispatch('showNotification', {
            type: 'success',
            message: `${transactionId} reprocessed successfully`
          })
        }, 2000)
      }
    },

    escalateTransaction(transactionId) {
      this.$store.dispatch('showNotification', {
        type: 'warning',
        message: `${transactionId} escalated to Level 2 support`
      })
    },

    reprocessAllFailed() {
      const failedCount = this.failedTransactions.length
      this.$store.dispatch('showNotification', {
        type: 'info',
        message: `Reprocessing ${failedCount} failed transactions...`
      })
    },

    // Auto-reprocessing management
    toggleAutoReprocessing() {
      this.$store.dispatch('showNotification', {
        type: 'info',
        message: `Auto-reprocessing ${this.autoReprocessingEnabled ? 'enabled' : 'disabled'}`
      })
    },

    // Alert management
    acknowledgeAlert(alertId) {
      this.activeAlerts = this.activeAlerts.filter(a => a.id !== alertId)
      this.$store.dispatch('showNotification', {
        type: 'success',
        message: 'Alert acknowledged'
      })
    },

    acknowledgeAllAlerts() {
      const alertCount = this.activeAlerts.length
      this.activeAlerts = []
      this.$store.dispatch('showNotification', {
        type: 'success',
        message: `${alertCount} alerts acknowledged`
      })
    },

    escalateAlert(alertId) {
      const alert = this.activeAlerts.find(a => a.id === alertId)
      if (alert) {
        this.$store.dispatch('showNotification', {
          type: 'warning',
          message: `Alert for ${alert.transactionId} escalated`
        })
      }
    },

    viewAlertDetails(alertId) {
      const alert = this.activeAlerts.find(a => a.id === alertId)
      if (alert) {
        this.$store.dispatch('showNotification', {
          type: 'info',
          message: `Opening details for alert ${alertId}`
        })
      }
    },

    // Configuration updates
    updateAlertConfiguration() {
      this.$store.dispatch('showNotification', {
        type: 'success',
        message: 'Alert configuration updated successfully'
      })
    },

    updateSlaThresholds() {
      this.$store.dispatch('showNotification', {
        type: 'success',
        message: 'SLA thresholds updated successfully'
      })
    },

    // Pagination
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

    // Utility methods for styling
    getSlaTimerClass(slaStatus) {
      switch (slaStatus) {
        case 'Green': return 'has-text-success'
        case 'Amber': return 'has-text-warning'
        case 'Red': return 'has-text-danger'
        default: return 'has-text-grey'
      }
    },

    getSlaProgressClass(slaStatus) {
      switch (slaStatus) {
        case 'Green': return 'is-success'
        case 'Amber': return 'is-warning'
        case 'Red': return 'is-danger'
        default: return 'is-light'
      }
    },

    getStatusClass(status) {
      switch (status) {
        case 'Completed': return 'has-background-success has-text-white'
        case 'Processing': return 'has-background-info has-text-white'
        case 'Failed': return 'has-background-danger has-text-white'
        case 'Pending': return 'has-background-warning has-text-dark'
        default: return 'has-background-light has-text-dark'
      }
    },

    getStatusTagClass(status) {
      switch (status) {
        case 'Completed': return 'is-success'
        case 'Processing': return 'is-info'
        case 'Failed': return 'is-danger'
        case 'Pending': return 'is-warning'
        default: return 'is-light'
      }
    },

    getAlertSeverityClass(severity) {
      switch (severity) {
        case 'critical': return 'is-danger'
        case 'warning': return 'is-warning'
        case 'info': return 'is-info'
        default: return 'is-light'
      }
    },

    getSeverityTagClass(severity) {
      switch (severity) {
        case 'critical': return 'is-danger'
        case 'warning': return 'is-warning'
        case 'info': return 'is-info'
        default: return 'is-light'
      }
    },

    getAlertIcon(severity) {
      switch (severity) {
        case 'critical': return 'exclamation-triangle'
        case 'warning': return 'exclamation-circle'
        case 'info': return 'info-circle'
        default: return 'bell'
      }
    },

    getChannelIcon(channel) {
      switch (channel.toLowerCase()) {
        case 'email': return 'envelope'
        case 'whatsapp': return 'comment'
        case 'telegram': return 'paper-plane'
        case 'sms': return 'mobile-alt'
        default: return 'bell'
      }
    },

    getRetryAttemptsClass(attempts, max) {
      const ratio = attempts / max
      if (ratio >= 1) return 'is-danger'
      if (ratio >= 0.7) return 'is-warning'
      return 'is-info'
    },

    getAuditActionClass(action) {
      switch (action) {
        case 'SLA Alert Sent': return 'warning'
        case 'Auto-Reprocess': return 'info'
        case 'SLA Threshold Updated': return 'success'
        case 'Transaction Escalated': return 'danger'
        default: return 'light'
      }
    },

    getAuditIcon(action) {
      switch (action) {
        case 'SLA Alert Sent': return 'bell'
        case 'Auto-Reprocess': return 'sync'
        case 'SLA Threshold Updated': return 'cog'
        case 'Transaction Escalated': return 'level-up-alt'
        default: return 'history'
      }
    },

    // Date/time formatting
    formatDate(dateString) {
      return new Date(dateString).toLocaleString()
    },

    formatTime(dateString) {
      return new Date(dateString).toLocaleTimeString()
    },

    formatSlaTimer(seconds) {
      const hours = Math.floor(seconds / 3600)
      const minutes = Math.floor((seconds % 3600) / 60)
      const secs = seconds % 60
      
      if (hours > 0) {
        return `${hours}h ${minutes}m ${secs}s`
      } else if (minutes > 0) {
        return `${minutes}m ${secs}s`
      } else {
        return `${secs}s`
      }
    }
  },

  mounted() {
    // Start auto-refresh if enabled
    if (this.autoRefresh) {
      this.startAutoRefresh()
    }
  },

  beforeUnmount() {
    // Clean up auto-refresh interval
    this.stopAutoRefresh()
  }
}
</script>

<style scoped>
.sla-monitor {
  padding: 1.5rem;
  background: linear-gradient(135deg, #f8f9fa 0%, #e9ecef 100%);
  min-height: 100vh;
}

.stats-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 1rem;
  margin-bottom: 2rem;
}

.stat-card {
  border-radius: 12px;
  padding: 1.5rem;
  box-shadow: 0 4px 12px rgba(0,0,0,0.15);
  text-align: center;
  transition: transform 0.3s ease, box-shadow 0.3s ease;
  background: linear-gradient(135deg, var(--bg-color-1) 0%, var(--bg-color-2) 100%);
}

.stat-card:hover {
  transform: translateY(-5px);
  box-shadow: 0 8px 20px rgba(0,0,0,0.2);
}

.stat-card.has-background-primary {
  --bg-color-1: #3273dc;
  --bg-color-2: #485fc7;
}

.stat-card.has-background-info {
  --bg-color-1: #3298dc;
  --bg-color-2: #209cee;
}

.stat-card.has-background-success {
  --bg-color-1: #48c774;
  --bg-color-2: #23d160;
}

.stat-card.has-background-warning {
  --bg-color-1: #ffdd57;
  --bg-color-2: #ffe08a;
}

.stat-card.has-background-danger {
  --bg-color-1: #ff3860;
  --bg-color-2: #ff5470;
}

.stat-card.has-background-link {
  --bg-color-1: #485fc7;
  --bg-color-2: #3273dc;
}

.stat-header {
  display: flex;
  align-items: center;
  justify-content: center;
  margin-bottom: 1rem;
  font-weight: 600;
}

.stat-header svg {
  margin-right: 0.5rem;
  font-size: 1.2rem;
}

.stat-value {
  font-size: 2.5rem;
  font-weight: bold;
  margin-bottom: 0.5rem;
  text-shadow: 0 2px 4px rgba(0,0,0,0.3);
}

.transaction-flow {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 2rem 0;
  background: linear-gradient(90deg, #f8f9fa 0%, #e9ecef 50%, #f8f9fa 100%);
  border-radius: 8px;
}

.flow-stage {
  text-align: center;
  flex: 1;
  position: relative;
  padding: 1rem;
}

.flow-stage:not(:last-child)::after {
  content: '→';
  position: absolute;
  top: 50%;
  right: -15px;
  font-size: 1.5rem;
  color: #3273dc;
  z-index: 1;
  transform: translateY(-50%);
}

.stage-header {
  display: flex;
  align-items: center;
  justify-content: center;
  margin-bottom: 1rem;
  font-weight: bold;
  font-size: 1.1rem;
}

.stage-header svg {
  margin-right: 0.5rem;
  font-size: 1.3rem;
}

.stage-indicator {
  width: 16px;
  height: 16px;
  border-radius: 50%;
  margin: 0 auto;
  box-shadow: 0 2px 4px rgba(0,0,0,0.2);
}

.stage-indicator.is-success {
  background: linear-gradient(135deg, #48c774, #23d160);
}

.stage-indicator.is-warning {
  background: linear-gradient(135deg, #ffdd57, #ffe08a);
}

.stage-indicator.is-danger {
  background: linear-gradient(135deg, #ff3860, #ff5470);
}

.stage-indicator.is-green {
  background: linear-gradient(135deg, #48c774, #23d160);
}

.stage-indicator.is-amber {
  background: linear-gradient(135deg, #ffdd57, #ffe08a);
}

.stage-indicator.is-red {
  background: linear-gradient(135deg, #ff3860, #ff5470);
}

.sla-timer {
  text-align: center;
}

.timer-display {
  font-weight: bold;
  margin-bottom: 0.5rem;
  padding: 0.5rem;
  border-radius: 4px;
}

.timer-display.has-text-success {
  background: rgba(72, 199, 116, 0.1);
  color: #23d160;
}

.timer-display.has-text-warning {
  background: rgba(255, 221, 87, 0.1);
  color: #947600;
}

.timer-display.has-text-danger {
  background: rgba(255, 56, 96, 0.1);
  color: #cc0f35;
}

.progress-steps {
  display: flex;
  justify-content: center;
  margin-bottom: 0.5rem;
}

.step {
  width: 28px;
  height: 28px;
  border-radius: 50%;
  background: #dbdbdb;
  display: flex;
  align-items: center;
  justify-content: center;
  margin: 0 3px;
  color: #757575;
  transition: all 0.3s ease;
  box-shadow: 0 2px 4px rgba(0,0,0,0.1);
}

.step.is-completed {
  background: linear-gradient(135deg, #48c774, #23d160);
  color: white;
  transform: scale(1.1);
}

.step.is-active {
  background: linear-gradient(135deg, #3273dc, #485fc7);
  color: white;
  animation: pulse 2s infinite;
}

@keyframes pulse {
  0% { box-shadow: 0 0 0 0 rgba(50, 115, 220, 0.7); }
  70% { box-shadow: 0 0 0 10px rgba(50, 115, 220, 0); }
  100% { box-shadow: 0 0 0 0 rgba(50, 115, 220, 0); }
}

.sla-at-risk {
  background: linear-gradient(90deg, rgba(255, 221, 87, 0.1) 0%, rgba(255, 221, 87, 0.05) 100%) !important;
  border-left: 4px solid #ffdd57 !important;
}

.sla-breach {
  background: linear-gradient(90deg, rgba(255, 56, 96, 0.1) 0%, rgba(255, 56, 96, 0.05) 100%) !important;
  border-left: 4px solid #ff3860 !important;
}

.delivery-channel {
  display: flex;
  align-items: center;
  padding: 0.75rem;
  border-radius: 6px;
  margin-bottom: 0.5rem;
  transition: all 0.3s ease;
}

.delivery-channel:hover {
  transform: translateX(5px);
}

.delivery-channel svg {
  margin-right: 0.5rem;
}

.delivery-channel.delivered {
  background: linear-gradient(135deg, #d4edda, #c3e6cb);
  color: #155724;
  border-left: 3px solid #28a745;
}

.delivery-channel.pending {
  background: linear-gradient(135deg, #fff3cd, #ffeaa7);
  color: #856404;
  border-left: 3px solid #ffc107;
}

.delivery-channel.disabled {
  background: linear-gradient(135deg, #f8f9fa, #e9ecef);
  color: #6c757d;
  border-left: 3px solid #dee2e6;
}

.card {
  box-shadow: 0 4px 12px rgba(0,0,0,0.1);
  border-radius: 12px;
  overflow: hidden;
  transition: box-shadow 0.3s ease;
}

.card:hover {
  box-shadow: 0 8px 20px rgba(0,0,0,0.15);
}

.card-header {
  border-radius: 12px 12px 0 0;
}

.has-background-gradient {
  background: linear-gradient(135deg, #f8f9fa 0%, #e9ecef 100%);
}

.tag {
  border-radius: 20px;
  font-weight: 600;
  box-shadow: 0 2px 4px rgba(0,0,0,0.1);
}

.button {
  border-radius: 6px;
  font-weight: 600;
  transition: all 0.3s ease;
}

.button:hover {
  transform: translateY(-2px);
  box-shadow: 0 4px 8px rgba(0,0,0,0.15);
}

.filter-section {
  border-radius: 12px;
  box-shadow: 0 4px 12px rgba(0,0,0,0.1);
}

.tabs-container {
  margin-bottom: 2rem;
}

.tabs ul {
  border-bottom: 2px solid #3273dc;
}

.tabs li.is-active a {
  background: linear-gradient(135deg, #3273dc, #485fc7);
  color: white !important;
  border-radius: 8px 8px 0 0;
}

.tab-content {
  padding-top: 1.5rem;
}

.pagination-link:disabled,
.pagination-previous:disabled,
.pagination-next:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}

/* Colorful label styling */
.label.has-text-primary {
  color: #3273dc !important;
  font-weight: 600;
}

.label.has-text-info {
  color: #3298dc !important;
  font-weight: 600;
}

.label.has-text-warning {
  color: #947600 !important;
  font-weight: 600;
}

.label.has-text-link {
  color: #485fc7 !important;
  font-weight: 600;
}

/* Select dropdown styling */
.select.is-primary select {
  border-color: #3273dc;
}

.select.is-info select {
  border-color: #3298dc;
}

.select.is-warning select {
  border-color: #ffdd57;
}

.select.is-link select {
  border-color: #485fc7;
}

/* Enhanced metric styling */
.metric .value {
  display: block;
  font-weight: bold;
  font-size: 1.5rem;
  color: #363636;
}

.metric .label {
  font-size: 0.75rem;
  color: #757575;
  text-transform: uppercase;
  letter-spacing: 0.5px;
}
</style>