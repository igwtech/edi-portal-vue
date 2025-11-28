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
          SLA Monitoring & Proactive Operations Dashboard
        </h1>
        <!-- Real-Time Updates Notification -->
        <div v-if="realtimeUpdates.length > 0" class="notification is-info is-light mb-4">
          <button class="delete" @click="realtimeUpdates = []"></button>
          <strong>
            <font-awesome-icon icon="circle-notch" class="fa-spin mr-2" />
            {{ realtimeUpdates.length }} real-time update{{ realtimeUpdates.length !== 1 ? 's' : '' }} received
          </strong>
          <div class="mt-2 is-size-7">
            <div v-for="(update, idx) in realtimeUpdates.slice(-3)" :key="idx" class="mb-1">
              <span class="tag is-small mr-2" :class="{
                'is-danger': update.severity === 'Critical',
                'is-warning': update.severity === 'Warning',
                'is-info': update.severity === 'Info'
              }">{{ update.severity }}</span>
              <strong>{{ update.component }}</strong> - {{ update.type }} at {{ update.timestamp }}
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- Real-Time SLA Overview -->
    <section class="sla-overview mb-6">
      <div class="stats-grid">
        <div class="stat-card" style="background: linear-gradient(135deg, #082b3f 0%, #0a3a52 100%);">
          <div class="stat-header has-text-white">
            <font-awesome-icon icon="chart-line" />
            <span style="font-weight: bold;">SLA Compliance</span>
          </div>
          <div class="stat-value has-text-white" :class="complianceRate >= 95 ? 'success' : complianceRate >= 90 ? 'warning' : 'danger'" style="font-weight: bold;">
            {{ complianceRate }}%
          </div>
          <div style="color: #e8f4f8; font-weight: bold;">
            <font-awesome-icon icon="arrow-up" />
            +2.3% from last week
          </div>
        </div>

        <div class="stat-card" style="background: linear-gradient(135deg, #0a3a52 0%, #082b3f 100%);">
          <div class="stat-header has-text-white">
            <font-awesome-icon icon="clock" />
            <span style="font-weight: bold;">Avg Processing Time</span>
          </div>
          <div class="stat-value has-text-white" style="font-weight: bold;">{{ averageProcessingTime }}ms</div>
          <div style="color: #e8f4f8; font-weight: bold;">Target: {{ slaTargets.processingTime }}ms</div>
        </div>

        <div class="stat-card" :class="activeAlerts.length > 5 ? 'has-background-danger' : activeAlerts.length > 2 ? 'has-background-warning' : 'has-background-success'" style="background: linear-gradient(135deg, #ffdd57 0%, #ffd93d 100%); color: #0a1821;">
          <div class="stat-header" style="color: #0a1821; font-weight: bold;">
            <font-awesome-icon icon="exclamation-triangle" />
            <span>Active Alerts</span>
          </div>
          <div class="stat-value" style="color: #0a1821; font-weight: bold;">{{ activeAlerts.length }}</div>
          <div class="stat-breakdown" style="color: #0a1821; font-weight: bold;">
            <span class="critical">{{ criticalAlerts }} Critical</span>
            <span class="warning">{{ warningAlerts }} Warning</span>
          </div>
        </div>

        <div class="stat-card" style="background: linear-gradient(135deg, #082b3f 0%, #0a3a52 100%);">
          <div class="stat-header has-text-white">
            <font-awesome-icon icon="sync" />
            <span style="font-weight: bold;">Auto-Reprocessed</span>
          </div>
          <div class="stat-value has-text-white" style="font-weight: bold;">{{ autoReprocessedToday }}</div>
          <div style="color: #e8f4f8; font-weight: bold;">messages today</div>
        </div>

        <div class="stat-card" style="background: linear-gradient(135deg, #0a3a52 0%, #082b3f 100%);">
          <div class="stat-header has-text-white">
            <font-awesome-icon icon="check-circle" />
            <span style="font-weight: bold;">On-Time Delivery</span>
          </div>
          <div class="stat-value has-text-white" style="font-weight: bold;">{{ onTimeDeliveryRate }}%</div>
          <div style="color: #e8f4f8; font-weight: bold;">Target: 98%</div>
        </div>

        <div class="stat-card" :class="pendingBreaches > 0 ? 'has-background-danger' : 'has-background-success'" :style="pendingBreaches > 0 ? {background: 'linear-gradient(135deg, #ffdd57 0%, #ffd93d 100%)', color: '#0a1821'} : {background: 'linear-gradient(135deg, #082b3f 0%, #0a3a52 100%)', color: 'white'}">
          <div class="stat-header" :style="pendingBreaches > 0 ? {color: '#0a1821', fontWeight: 'bold'} : {color: 'white', fontWeight: 'bold'}">
            <font-awesome-icon icon="hourglass-half" />
            <span>Pending SLA Breach</span>
          </div>
          <div class="stat-value" :style="pendingBreaches > 0 ? {color: '#0a1821', fontWeight: 'bold'} : {color: 'white', fontWeight: 'bold'}">{{ pendingBreaches }}</div>
          <div :style="pendingBreaches > 0 ? {color: '#0a1821', fontWeight: 'bold'} : {color: '#e8f4f8', fontWeight: 'bold'}">transactions at risk</div>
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
      <div class="tabs-wrapper">
        <div class="tabs is-boxed">
          <ul>
          <li :class="{ 'is-active': activeTab === 'monitoring' }">
            <a @click="activeTab = 'monitoring'">
              <font-awesome-icon icon="chart-line" />
              <span>Real-Time Monitoring</span>
            </a>
          </li>
          <li :class="{ 'is-active': activeTab === 'messages' }">
            <a @click="activeTab = 'messages'">
              <font-awesome-icon icon="envelope" />
              <span>Message SLA</span>
            </a>
          </li>
          <li :class="{ 'is-active': activeTab === 'pollers' }">
            <a @click="activeTab = 'pollers'">
              <font-awesome-icon icon="heartbeat" />
              <span>Pollers & Connectors</span>
            </a>
          </li>
          <li :class="{ 'is-active': activeTab === 'alerts' }">
            <a @click="activeTab = 'alerts'">
              <font-awesome-icon icon="bell" />
              <span>Proactive Alerts</span>
            </a>
          </li>
          <li :class="{ 'is-active': activeTab === 'timeline' }">
            <a @click="activeTab = 'timeline'">
              <font-awesome-icon icon="history" />
              <span>Breach Timeline</span>
            </a>
          </li>
          <li :class="{ 'is-active': activeTab === 'analytics' }">
            <a @click="activeTab = 'analytics'">
              <font-awesome-icon icon="chart-bar" />
              <span>Analytics & Reports</span>
            </a>
          </li>
          <li :class="{ 'is-active': activeTab === 'escalation' }">
            <a @click="activeTab = 'escalation'">
              <font-awesome-icon icon="arrow-circle-up" />
              <span>Escalation Actions</span>
            </a>
          </li>
          <li :class="{ 'is-active': activeTab === 'configuration' }">
            <a @click="activeTab = 'configuration'">
              <font-awesome-icon icon="sliders-h" />
              <span>Configuration</span>
            </a>
          </li>
        </ul>
        </div>
      </div>

      <!-- Tab Action Buttons -->
      <div class="tab-actions">
        <button class="button is-small is-light" @click="showFilterModal = true" title="Open advanced filters">
          <font-awesome-icon icon="filter" class="mr-2" />
          <span>Advanced Filters</span>
        </button>
        <button class="button is-small is-light" @click="refreshData" title="Refresh dashboard data">
          <font-awesome-icon icon="sync-alt" class="mr-2" :class="{ 'fa-spin': isRefreshing }" />
          <span>Refresh</span>
        </button>
      </div>

      <!-- Real-Time Monitoring Tab -->
      <div v-show="activeTab === 'monitoring'" class="tab-content">
        <div class="real-time-monitoring">
          <!-- Transaction Flow Visualization -->
          <div class="card mb-5 has-background-gradient">
            <header class="card-header" style="background-color: #e8f4f8; border-bottom: 2px solid #082b3f;">
              <p class="card-header-title" style="color: #082b3f; font-weight: bold;">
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
                      <span class="label has-text-grey is-size-7">Messages</span>
                    </div>
                    <div class="metric">
                      <span class="value has-text-weight-bold">{{ stage.avgTime }}ms</span>
                      <span class="label has-text-grey is-size-7">Avg Time</span>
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
                        <small class="has-text-grey is-size-7">{{ formatDate(transaction.startTime) }}</small>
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
                <button @click="previousPage" :disabled="currentPage === 1" class="pagination-previous is-size-7">Previous</button>
                <button @click="nextPage" :disabled="currentPage === totalPages" class="pagination-next is-size-7">Next</button>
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
                    <p class="help is-size-7">Alert when transaction reaches this % of SLA time</p>
                  </div>
                  <div class="field">
                    <label class="label">Critical Threshold (%)</label>
                    <div class="control">
                      <input v-model.number="alertConfig.criticalThreshold" class="input" type="number" min="85" max="100">
                    </div>
                    <p class="help is-size-7">Critical alert when transaction reaches this % of SLA time</p>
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
            <header class="card-header" style="background-color: #f14668; border-bottom: 2px solid #f14668;">
              <p class="card-header-title" style="color: white; font-weight: bold;">
                <font-awesome-icon icon="bell" class="mr-2" />
                Active Proactive Alerts
              </p>
              <div class="card-header-icon">
                <button @click="acknowledgeAllAlerts" class="button is-small is-light is-size-7">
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
                            <p class="subtitle is-7 is-size-7">{{ alert.description }}</p>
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
                          <button @click="acknowledgeAlert(alert.id)" class="button is-small is-success is-size-7">
                            <font-awesome-icon icon="check" class="mr-1" />
                            Acknowledge
                          </button>
                          <button @click="escalateAlert(alert.id)" class="button is-small is-warning is-size-7">
                            <font-awesome-icon icon="level-up-alt" class="mr-1" />
                            Escalate
                          </button>
                          <button @click="viewAlertDetails(alert.id)" class="button is-small is-info is-size-7">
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
                            <span class="status is-size-7">{{ channel.status }}</span>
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
                    <p class="help is-size-7">Automatically retry failed transactions based on configured rules</p>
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
                      <span class="label is-size-7">Successful</span>
                    </div>
                    <div class="stat-item">
                      <span class="value warning">{{ reprocessStats.pending }}</span>
                      <span class="label is-size-7">Pending</span>
                    </div>
                    <div class="stat-item">
                      <span class="value danger">{{ reprocessStats.failed }}</span>
                      <span class="label is-size-7">Failed</span>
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
                <button @click="reprocessAllFailed" class="button is-warning is-small is-size-7">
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
                        <small class="has-text-grey is-size-7">{{ formatDate(transaction.failedAt) }}</small>
                      </td>
                      <td>{{ transaction.partner }}</td>
                      <td>
                        <span class="tag is-light">{{ transaction.messageType }}</span>
                      </td>
                      <td>
                        <span class="has-text-danger is-size-7">{{ transaction.failureReason }}</span>
                      </td>
                      <td>
                        <span class="tag" :class="getRetryAttemptsClass(transaction.retryAttempts, transaction.maxRetries)">
                          {{ transaction.retryAttempts }}/{{ transaction.maxRetries }}
                        </span>
                      </td>
                      <td>
                        <span v-if="transaction.nextRetryAt" class="has-text-info is-size-7">
                          {{ formatDate(transaction.nextRetryAt) }}
                        </span>
                        <span v-else class="has-text-grey is-size-7">No retry scheduled</span>
                      </td>
                      <td>
                        <div class="buttons are-small">
                          <button @click="reprocessTransaction(transaction.id)" 
                                  class="button is-warning is-small is-size-7" 
                                  :disabled="transaction.retryAttempts >= transaction.maxRetries">
                            <font-awesome-icon icon="sync" />
                          </button>
                          <button @click="escalateTransaction(transaction.id)" class="button is-danger is-small is-size-7">
                            <font-awesome-icon icon="level-up-alt" />
                          </button>
                          <button @click="viewTransactionDetails(transaction.id)" class="button is-info is-small is-size-7">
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

      <!-- Message SLA Tab -->
      <div v-show="activeTab === 'messages'" class="tab-content">
        <div class="message-sla-view">
          <!-- Message SLA Table -->
          <div class="card">
            <header class="card-header has-background-info">
              <p class="card-header-title has-text-white">
                <font-awesome-icon icon="envelope" class="mr-2" />
                Message Type SLA Performance
              </p>
            </header>
            <div class="card-content">
              <div class="table-container">
                <table class="table is-fullwidth is-striped is-hoverable">
                  <thead>
                    <tr class="is-selected">
                      <th>Message Type</th>
                      <th>Last Processed</th>
                      <th>Office Hours SLA</th>
                      <th>OOH SLA</th>
                      <th>Status</th>
                      <th>Action</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr v-for="msg in messageSLAData" :key="msg.id" @click="selectedMessage = msg" :class="{ 'is-selected': selectedMessage?.id === msg.id }">
                      <td><strong>{{ msg.type }}</strong></td>
                      <td>{{ msg.lastProcessed }}</td>
                      <td><span class="tag is-light">{{ msg.officeHoursSLA }}</span></td>
                      <td><span class="tag is-light">{{ msg.oohSLA }}</span></td>
                      <td>
                        <span class="badge" :class="getBadgeClass(msg.status)">
                          <font-awesome-icon :icon="getStatusIcon(msg.status)" class="mr-1" />
                          {{ msg.status }}
                        </span>
                      </td>
                      <td>
                        <button @click.stop="openMessageDrawer(msg)" class="button is-small is-info">
                          <font-awesome-icon icon="log" class="mr-1" />
                          View Logs
                        </button>
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- Pollers & Connectors Tab -->
      <div v-show="activeTab === 'pollers'" class="tab-content">
        <div class="pollers-view">
          <div class="message is-info mb-4">
            <div class="message-header">
              <p>Poller & Connector Health Status</p>
            </div>
            <div class="message-body is-size-7">
              Each poller monitors incoming messages. All must stay healthy to maintain SLA compliance. Click any poller to simulate failure for testing.
            </div>
          </div>

          <div class="columns is-multiline">
            <div class="column is-12">
              <div class="columns is-multiline">
                <div v-for="poller in pollersData" :key="poller.id" class="column is-6">
                  <div class="card" :class="{ 'has-background-danger-light': poller.status === 'Critical', 'has-background-warning-light': poller.status === 'Warning' }">
                    <header class="card-header">
                      <p class="card-header-title">
                        <font-awesome-icon :icon="poller.icon" class="mr-2" />
                        {{ poller.name }}
                      </p>
                      <div class="card-header-icon">
                        <span class="badge" :class="getBadgeClass(poller.status)">
                          <font-awesome-icon :icon="getStatusIcon(poller.status)" class="mr-1" />
                          {{ poller.status }}
                        </span>
                      </div>
                    </header>
                    <div class="card-content">
                      <div class="content is-size-7">
                        <p><strong>Protocol:</strong> {{ poller.protocol }}</p>
                        <p><strong>Path/Host:</strong> <code>{{ poller.path }}</code></p>
                        <p><strong>Last Ping:</strong> {{ poller.lastPing }}</p>
                        <p><strong>SLA Threshold:</strong> <span class="tag">{{ poller.slaThreshold }}</span></p>
                        <p><strong>Next Check:</strong> {{ poller.nextCheck }}</p>
                        <p class="has-text-grey is-size-8 mt-2">{{ poller.notes }}</p>
                      </div>
                      <div class="level mt-3 mb-0">
                        <div class="level-left">
                          <div class="level-item">
                            <button @click="simulatePollerFailure(poller.id)" class="button is-small is-warning">
                              <font-awesome-icon icon="exclamation" class="mr-1" />
                              Simulate Failure
                            </button>
                          </div>
                        </div>
                        <div class="level-right">
                          <div class="level-item">
                            <span class="tag" :class="poller.status === 'Healthy' ? 'is-success' : 'is-danger'">
                              {{ poller.uptime }}% Uptime
                            </span>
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

      <!-- SLA Breach Timeline Tab -->
      <div v-show="activeTab === 'timeline'" class="tab-content">
        <div class="timeline-view">
          <div class="card">
            <header class="card-header has-background-warning">
              <p class="card-header-title has-text-white">
                <font-awesome-icon icon="history" class="mr-2" />
                SLA Breach & Recovery Timeline
              </p>
            </header>
            <div class="card-content">
              <div class="timeline">
                <div v-for="event in breachTimeline" :key="event.id" class="timeline-item" :class="event.severity">
                  <div class="timeline-marker" :class="'is-' + (event.severity === 'Critical' ? 'danger' : 'warning')">
                    <font-awesome-icon :icon="event.severity === 'Critical' ? 'exclamation-circle' : 'clock'" />
                  </div>
                  <div class="timeline-content">
                    <p class="heading">{{ event.time }}</p>
                    <p>
                      <strong>{{ event.component }}</strong> - 
                      <span class="tag" :class="'is-' + (event.severity === 'Critical' ? 'danger' : 'warning')">
                        {{ event.severity }}
                      </span>
                    </p>
                    <p class="is-size-7">{{ event.description }}</p>
                    <p class="is-size-7 has-text-grey mt-2">Assigned to: <strong>{{ event.assignedTo }}</strong></p>
                    <div class="level mt-2 mb-0">
                      <div class="level-left">
                        <div class="level-item">
                          <span class="tag is-light" :class="'is-' + (event.status === 'Resolved' ? 'success' : 'info')">
                            {{ event.status }}
                          </span>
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

      <!-- Analytics & Reports Tab -->
      <div v-show="activeTab === 'analytics'" class="tab-content">
        <div class="analytics-view">
          <div class="columns is-multiline mb-4">
            <div class="column is-12">
              <div class="level">
                <div class="level-left">
                  <div class="level-item">
                    <h3 class="title is-5">Weekly SLA Analytics</h3>
                  </div>
                </div>
                <div class="level-right">
                  <div class="level-item">
                    <div class="buttons">
                      <button @click="exportReportPDF" class="button is-primary is-small is-size-7">
                        <font-awesome-icon icon="file-pdf" class="mr-2" />
                        Export PDF
                      </button>
                      <button @click="exportReportExcel" class="button is-info is-small is-size-7">
                        <font-awesome-icon icon="file-excel" class="mr-2" />
                        Export Excel
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <!-- Analytics Summary Cards -->
          <div class="columns is-multiline mb-4">
            <div class="column is-4">
              <div class="card">
                <div class="card-content">
                  <p class="heading is-size-7">Avg SLA Compliance</p>
                  <p class="title is-3 has-text-success">96.4%</p>
                  <p class="is-size-7 has-text-grey">↗ +2.1% from last week</p>
                </div>
              </div>
            </div>
            <div class="column is-4">
              <div class="card">
                <div class="card-content">
                  <p class="heading is-size-7">Total Breaches</p>
                  <p class="title is-3 has-text-warning">8</p>
                  <p class="is-size-7 has-text-grey">↘ -3 from last week</p>
                </div>
              </div>
            </div>
            <div class="column is-4">
              <div class="card">
                <div class="card-content">
                  <p class="heading is-size-7">Avg Resolution Time</p>
                  <p class="title is-3 has-text-info">12 min</p>
                  <p class="is-size-7 has-text-grey">↘ -2 min from last week</p>
                </div>
              </div>
            </div>
          </div>

          <!-- Analytics Table -->
          <div class="card">
            <header class="card-header has-background-info">
              <p class="card-header-title has-text-white">
                <font-awesome-icon icon="chart-bar" class="mr-2" />
                Component Performance Summary
              </p>
            </header>
            <div class="card-content">
              <div class="table-container">
                <table class="table is-fullwidth is-striped">
                  <thead>
                    <tr>
                      <th>Component</th>
                      <th>Avg Compliance</th>
                      <th>Breach Count</th>
                      <th>Avg Resolution</th>
                      <th>Trend</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr v-for="comp in analyticsData" :key="comp.id">
                      <td><strong>{{ comp.name }}</strong></td>
                      <td>
                        <span class="tag" :class="comp.compliance >= 95 ? 'is-success' : 'is-warning'">
                          {{ comp.compliance }}%
                        </span>
                      </td>
                      <td>{{ comp.breachCount }}</td>
                      <td>{{ comp.avgResolution }}</td>
                      <td>
                        <span class="icon has-text-success">
                          <font-awesome-icon :icon="comp.trend === 'up' ? 'arrow-up' : 'arrow-down'" />
                        </span>
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- Escalation Actions Tab -->
      <div v-show="activeTab === 'escalation'" class="tab-content">
        <div class="escalation-view">
          <div class="message is-success mb-4">
            <div class="message-header">
              <p>Escalation Rules & Automated Actions</p>
            </div>
            <div class="message-body is-size-7">
              These rules automatically trigger when SLA thresholds are breached. Actions include notifications, auto-retry, and escalation to operations teams.
            </div>
          </div>

          <div class="columns is-multiline">
            <div v-for="rule in escalationRules" :key="rule.id" class="column is-12">
              <div class="card" :class="{ 'has-border-danger': rule.severity === 'Critical' }">
                <header class="card-header" :class="{ 'has-background-danger': rule.severity === 'Critical', 'has-background-warning': rule.severity === 'Warning' }">
                  <p class="card-header-title has-text-white">
                    <font-awesome-icon :icon="rule.icon" class="mr-2" />
                    {{ rule.component }} - {{ rule.severity }}
                  </p>
                </header>
                <div class="card-content">
                  <div class="content is-size-7">
                    <p><strong>Trigger Condition:</strong> {{ rule.trigger }}</p>
                    <p><strong>Actions:</strong></p>
                    <ul>
                      <li v-for="(action, idx) in rule.actions" :key="idx" class="ml-3">
                        <font-awesome-icon icon="arrow-right" class="mr-2" />
                        {{ action }}
                      </li>
                    </ul>
                    <p><strong>Escalation Timeline:</strong></p>
                    <div class="level is-size-7">
                      <div class="level-left">
                        <div class="level-item">
                          <span class="badge is-info">Immediate: {{ rule.escalationLevels[0] }}</span>
                        </div>
                        <div class="level-item">
                          <span class="badge is-warning">+30 min: {{ rule.escalationLevels[1] }}</span>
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

        <div class="ingestion-channels">
          <!-- Channel Status Overview -->
          <div class="card">
            <header class="card-header">
              <p class="card-header-title">
                <font-awesome-icon icon="network-wired" class="mr-2" />
                Ingestion Channels Status
              </p>
              <div class="card-header-icon">
                <button class="button is-small is-light" @click="refreshChannelStatus">
                  <font-awesome-icon icon="sync" :class="{ 'fa-spin': isRefreshingChannels }" />
                </button>
              </div>
            </header>
            <div class="card-content">
              <div class="table-container channel-status-table">
                <table class="table is-fullwidth is-hoverable">
                  <thead>
                    <tr>
                      <th>Channel</th>
                      <th>Protocol</th>
                      <th>Description</th>
                      <th>Security</th>
                      <th>Status</th>
                      <th>Last Activity</th>
                      <th>Messages Today</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr v-for="channel in ingestionChannels" :key="channel.id">
                      <td>
                        <div class="media">
                          <div class="media-left">
                            <font-awesome-icon :icon="channel.icon" size="lg" class="has-text-primary" />
                          </div>
                          <div class="media-content">
                            <strong>{{ channel.name }}</strong>
                          </div>
                        </div>
                      </td>
                      <td>
                        <span class="tag is-light">{{ channel.protocol }}</span>
                      </td>
                      <td>{{ channel.description }}</td>
                      <td>
                        <span class="tag" :class="channel.secure ? 'is-success' : 'is-warning'">
                          <font-awesome-icon :icon="channel.secure ? 'lock' : 'unlock'" class="mr-1" />
                          {{ channel.secure ? 'Encrypted' : 'Plain' }}
                        </span>
                      </td>
                      <td>
                        <span class="badge" :class="getStatusClass(channel.status)">
                          <font-awesome-icon :icon="getStatusIcon(channel.status)" class="mr-1" />
                          {{ channel.status }}
                        </span>
                      </td>
                      <td>{{ channel.lastActivity }}</td>
                      <td>
                        <span class="has-text-weight-bold">{{ channel.messagesToday }}</span>
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- Right Sidebar Drawer for Message Logs -->
    <div class="sidebar-drawer" :class="{ 'is-active': selectedMessage }">
      <div class="drawer-overlay" @click="selectedMessage = null"></div>
      <div class="drawer-content">
        <div v-if="selectedMessage" class="drawer-panel">
          <!-- Drawer Header -->
          <div class="drawer-header">
            <h3 class="title is-5">
              <font-awesome-icon icon="log" class="mr-2" />
              Message Activity Logs
            </h3>
            <button class="delete" @click="selectedMessage = null"></button>
          </div>

          <!-- Message Details -->
          <div class="drawer-body">
            <div class="message-header-info">
              <div class="level mb-3">
                <div class="level-left">
                  <div class="level-item">
                    <p class="heading">Message Type</p>
                    <p class="title is-6">{{ selectedMessage.type }}</p>
                  </div>
                </div>
                <div class="level-right">
                  <div class="level-item">
                    <span class="badge" :class="getBadgeClass(selectedMessage.status)">
                      <font-awesome-icon :icon="getStatusIcon(selectedMessage.status)" class="mr-1" />
                      {{ selectedMessage.status }}
                    </span>
                  </div>
                </div>
              </div>

              <div class="box is-light">
                <div class="columns is-multiline is-size-7">
                  <div class="column is-6">
                    <p class="heading">Last Processed</p>
                    <p>{{ selectedMessage.lastProcessed }}</p>
                  </div>
                  <div class="column is-6">
                    <p class="heading">Office Hours SLA</p>
                    <p><span class="tag is-light">{{ selectedMessage.officeHoursSLA }}</span></p>
                  </div>
                  <div class="column is-6">
                    <p class="heading">OOH SLA</p>
                    <p><span class="tag is-light">{{ selectedMessage.oohSLA }}</span></p>
                  </div>
                  <div class="column is-6">
                    <p class="heading">Current Status</p>
                    <p>
                      <span class="badge" :class="getBadgeClass(selectedMessage.status)">
                        {{ selectedMessage.status }}
                      </span>
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <!-- Activity Timeline -->
            <div class="activity-timeline mt-4">
              <p class="heading mb-3">Activity History</p>
              <div class="timeline">
                <div class="timeline-item">
                  <div class="timeline-marker is-success">
                    <font-awesome-icon icon="download" />
                  </div>
                  <div class="timeline-content">
                    <p class="heading is-size-7">14:02:15</p>
                    <p class="is-size-7">Message ingested from partner system</p>
                  </div>
                </div>

                <div class="timeline-item">
                  <div class="timeline-marker is-success">
                    <font-awesome-icon icon="check-circle" />
                  </div>
                  <div class="timeline-content">
                    <p class="heading is-size-7">14:02:45</p>
                    <p class="is-size-7">Schema validation passed</p>
                  </div>
                </div>

                <div class="timeline-item">
                  <div class="timeline-marker is-success">
                    <font-awesome-icon icon="cogs" />
                  </div>
                  <div class="timeline-content">
                    <p class="heading is-size-7">14:03:20</p>
                    <p class="is-size-7">Business rules validation completed</p>
                  </div>
                </div>

                <div class="timeline-item">
                  <div class="timeline-marker is-info">
                    <font-awesome-icon icon="paper-plane" />
                  </div>
                  <div class="timeline-content">
                    <p class="heading is-size-7">14:03:55</p>
                    <p class="is-size-7">Message queued for delivery</p>
                    <p class="is-size-8 has-text-grey">Queue ID: Q-20241005-7829</p>
                  </div>
                </div>

                <div class="timeline-item">
                  <div class="timeline-marker is-warning">
                    <font-awesome-icon icon="hourglass-half" />
                  </div>
                  <div class="timeline-content">
                    <p class="heading is-size-7">Waiting for delivery confirmation</p>
                    <p class="is-size-8 has-text-grey">Target: 30 min SLA</p>
                  </div>
                </div>
              </div>
            </div>

            <!-- Error Logs (if any) -->
            <div class="error-section mt-4" v-if="selectedMessage.status === 'Red'">
              <p class="heading mb-3 has-text-danger">Error Details</p>
              <div class="box has-background-danger-light">
                <p class="is-size-7 has-text-danger">
                  <strong>Error Code:</strong> DELIVERY_TIMEOUT<br>
                  <strong>Details:</strong> No acknowledgment received from endpoint within SLA window<br>
                  <strong>Endpoint:</strong> partner.api.westports.io<br>
                  <strong>Last Attempt:</strong> 14:32:00
                </p>
              </div>
            </div>

            <!-- Actions -->
            <div class="drawer-actions mt-5">
              <button class="button is-fullwidth is-info mb-2">
                <font-awesome-icon icon="sync" class="mr-2" />
                Retry Delivery
              </button>
              <button class="button is-fullwidth is-light mb-2">
                <font-awesome-icon icon="download" class="mr-2" />
                Download Logs
              </button>
              <button class="button is-fullwidth is-warning">
                <font-awesome-icon icon="user-check" class="mr-2" />
                Assign to Team
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- Advanced Filter Modal -->
    <div class="modal" :class="{ 'is-active': showFilterModal }">
      <div class="modal-background" @click="showFilterModal = false"></div>
      <div class="modal-card">
        <header class="modal-card-head has-background-info">
          <p class="modal-card-title has-text-white">
            <font-awesome-icon icon="filter" class="mr-2" />
            Advanced Filters
          </p>
          <button class="delete" @click="showFilterModal = false"></button>
        </header>
        <section class="modal-card-body">
          <div class="block">
            <!-- Date Range Filter -->
            <div class="field">
              <label class="label">
                <font-awesome-icon icon="calendar" class="mr-2" />
                Date Range
              </label>
              <div class="control">
                <div class="columns">
                  <div class="column is-6">
                    <input 
                      v-model="advancedFilters.dateRange.start" 
                      type="date" 
                      class="input"
                      placeholder="Start Date"
                    />
                  </div>
                  <div class="column is-6">
                    <input 
                      v-model="advancedFilters.dateRange.end" 
                      type="date" 
                      class="input"
                      placeholder="End Date"
                    />
                  </div>
                </div>
              </div>
            </div>

            <!-- Severity Filter -->
            <div class="field">
              <label class="label">
                <font-awesome-icon icon="exclamation-circle" class="mr-2" />
                Severity Levels
              </label>
              <div class="control">
                <label class="checkbox mr-4">
                  <input v-model="advancedFilters.severities" type="checkbox" value="Critical" />
                  <span class="ml-2">Critical</span>
                </label>
                <label class="checkbox mr-4">
                  <input v-model="advancedFilters.severities" type="checkbox" value="Warning" />
                  <span class="ml-2">Warning</span>
                </label>
                <label class="checkbox">
                  <input v-model="advancedFilters.severities" type="checkbox" value="Info" />
                  <span class="ml-2">Info</span>
                </label>
              </div>
            </div>

            <!-- Component Filter -->
            <div class="field">
              <label class="label">
                <font-awesome-icon icon="cubes" class="mr-2" />
                Components
              </label>
              <div class="control">
                <div class="select is-fullwidth">
                  <select v-model="advancedFilters.component" multiple>
                    <option value="">-- Select Components --</option>
                    <option value="COPARN">COPARN</option>
                    <option value="COARRI">COARRI</option>
                    <option value="CODECO">CODECO</option>
                    <option value="Email Poller">Email Poller</option>
                    <option value="FTP Poller">FTP Poller</option>
                    <option value="GCS Poller">GCS Poller</option>
                  </select>
                </div>
              </div>
            </div>

            <!-- Status Filter -->
            <div class="field">
              <label class="label">
                <font-awesome-icon icon="check-circle" class="mr-2" />
                Status
              </label>
              <div class="control">
                <label class="checkbox mr-4">
                  <input v-model="advancedFilters.statuses" type="checkbox" value="Healthy" />
                  <span class="ml-2">Healthy</span>
                </label>
                <label class="checkbox mr-4">
                  <input v-model="advancedFilters.statuses" type="checkbox" value="Warning" />
                  <span class="ml-2">Warning</span>
                </label>
                <label class="checkbox">
                  <input v-model="advancedFilters.statuses" type="checkbox" value="Critical" />
                  <span class="ml-2">Critical</span>
                </label>
              </div>
            </div>

            <!-- SLA Compliance Filter -->
            <div class="field">
              <label class="label">
                <font-awesome-icon icon="percentage" class="mr-2" />
                SLA Compliance Range (%)
              </label>
              <div class="control">
                <div class="columns">
                  <div class="column is-6">
                    <input 
                      v-model.number="advancedFilters.complianceRange.min" 
                      type="number" 
                      class="input"
                      placeholder="Min %"
                      min="0"
                      max="100"
                    />
                  </div>
                  <div class="column is-6">
                    <input 
                      v-model.number="advancedFilters.complianceRange.max" 
                      type="number" 
                      class="input"
                      placeholder="Max %"
                      min="0"
                      max="100"
                    />
                  </div>
                </div>
              </div>
            </div>

            <!-- Search Text -->
            <div class="field">
              <label class="label">
                <font-awesome-icon icon="search" class="mr-2" />
                Search Keywords
              </label>
              <div class="control has-icons-left">
                <input 
                  v-model="advancedFilters.searchText" 
                  type="text" 
                  class="input"
                  placeholder="Search by message type, partner, or error..."
                />
                <span class="icon is-left">
                  <font-awesome-icon icon="search" />
                </span>
              </div>
            </div>
          </div>
        </section>
        <footer class="modal-card-foot">
          <button class="button" @click="clearAdvancedFilters">
            <font-awesome-icon icon="times" class="mr-2" />
            Clear Filters
          </button>
          <button class="button is-success" @click="applyAdvancedFilters">
            <font-awesome-icon icon="check" class="mr-2" />
            Apply Filters
          </button>
        </footer>
      </div>
    </div>

    <!-- WebSocket Connection Status Indicator -->
    <div v-if="isMounted" class="websocket-status" :class="{ 'is-connected': isWebSocketConnected, 'is-disconnected': !isWebSocketConnected }">
      <font-awesome-icon :icon="isWebSocketConnected ? 'circle' : 'circle-notch'" :class="{ 'fa-spin': !isWebSocketConnected }" />
      <span class="ml-2">{{ isWebSocketConnected ? 'Real-time monitoring active' : 'Connecting...' }}</span>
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
      isRefreshingChannels: false,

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
      ],

      // Ingestion Channels
      ingestionChannels: [
        { 
          id: 'ftp', 
          name: 'FTP', 
          icon: 'server', 
          protocol: 'FTP',
          status: 'Green', 
          description: 'File Transfer Protocol',
          secure: false,
          lastActivity: '2 minutes ago',
          messagesToday: 247
        },
        { 
          id: 'sftp', 
          name: 'SFTP', 
          icon: 'shield-alt', 
          protocol: 'SSH/SFTP',
          status: 'Green', 
          description: 'Secure File Transfer Protocol',
          secure: true,
          lastActivity: '5 minutes ago',
          messagesToday: 189
        },
        { 
          id: 'ftps', 
          name: 'FTPS', 
          icon: 'lock', 
          protocol: 'FTP/TLS',
          status: 'Green', 
          description: 'FTP over SSL/TLS',
          secure: true,
          lastActivity: '1 minute ago',
          messagesToday: 156
        },
        { 
          id: 'api', 
          name: 'REST API', 
          icon: 'code', 
          protocol: 'HTTPS',
          status: 'Green', 
          description: 'RESTful Web Services',
          secure: true,
          lastActivity: '30 seconds ago',
          messagesToday: 892
        },
        { 
          id: 'https', 
          name: 'HTTPS Upload', 
          icon: 'globe', 
          protocol: 'HTTPS',
          status: 'Green', 
          description: 'Secure Web Transfer',
          secure: true,
          lastActivity: '3 minutes ago',
          messagesToday: 67
        },
        { 
          id: 'email', 
          name: 'Email Gateway', 
          icon: 'envelope', 
          protocol: 'SMTP/POP3',
          status: 'Amber', 
          description: 'Email-based Message Exchange',
          secure: true,
          lastActivity: '15 minutes ago',
          messagesToday: 23
        },
        { 
          id: 'db', 
          name: 'Database Connect', 
          icon: 'database', 
          protocol: 'SQL/ODBC',
          status: 'Green', 
          description: 'Direct Database Connection',
          secure: true,
          lastActivity: '1 minute ago',
          messagesToday: 134
        },
        { 
          id: 'kafka', 
          name: 'Kafka Stream', 
          icon: 'stream', 
          protocol: 'Kafka',
          status: 'Green', 
          description: 'Apache Kafka Event Streaming',
          secure: true,
          lastActivity: 'Real-time',
          messagesToday: 1456
        },
        { 
          id: 'amqp', 
          name: 'Message Queue', 
          icon: 'exchange-alt', 
          protocol: 'AMQP',
          status: 'Green', 
          description: 'Advanced Message Queuing Protocol',
          secure: true,
          lastActivity: 'Real-time',
          messagesToday: 678
        }
      ],

      // Message SLA Data
      messageSLAData: [
        { id: 1, type: 'COPARN', lastProcessed: '14:02', officeHoursSLA: '30 min', oohSLA: '60 min', status: 'Green' },
        { id: 2, type: 'COARRI', lastProcessed: '12:45', officeHoursSLA: '60 min', oohSLA: '120 min', status: 'Red' },
        { id: 3, type: 'CODECO', lastProcessed: '13:58', officeHoursSLA: '60 min', oohSLA: '120 min', status: 'Green' },
        { id: 4, type: 'IFTMBC', lastProcessed: '14:10', officeHoursSLA: '30 min', oohSLA: '60 min', status: 'Green' },
        { id: 5, type: 'VERMAS', lastProcessed: '13:20', officeHoursSLA: '30 min', oohSLA: '60 min', status: 'Amber' }
      ],

      selectedMessage: null,

      // Pollers & Connectors Data
      pollersData: [
        {
          id: 1,
          name: 'Email Poller',
          icon: 'envelope',
          protocol: 'IMAP',
          path: 'outlook.office.com',
          lastPing: '13:25',
          slaThreshold: '30 min',
          nextCheck: '13:55',
          notes: 'Restart JAR if >30m',
          status: 'Warning',
          uptime: 98
        },
        {
          id: 2,
          name: 'FTP Poller',
          icon: 'server',
          protocol: 'FTP',
          path: '172.21.30.56:/COPARN',
          lastPing: '13:40',
          slaThreshold: '30 min',
          nextCheck: '14:10',
          notes: 'Monitoring COPARN messages',
          status: 'Healthy',
          uptime: 99
        },
        {
          id: 3,
          name: 'GCS Poller',
          icon: 'cloud',
          protocol: 'SFTP',
          path: '10.31.5.14:/gcstoopr',
          lastPing: '13:35',
          slaThreshold: '30 min',
          nextCheck: '14:05',
          notes: 'Ping 10.31.5.14',
          status: 'Warning',
          uptime: 97
        },
        {
          id: 4,
          name: 'HTTPS Poller',
          icon: 'globe',
          protocol: 'HTTPS',
          path: 'etrade.dagangnet.com.my',
          lastPing: '13:50',
          slaThreshold: '60 min',
          nextCheck: '14:50',
          notes: 'DagangNet API',
          status: 'Healthy',
          uptime: 99
        },
        {
          id: 5,
          name: 'EDI Network Adapter',
          icon: 'network-wired',
          protocol: 'EDI/VAN',
          path: 'edi.partner.net',
          lastPing: '13:55',
          slaThreshold: '30 min',
          nextCheck: '14:25',
          notes: 'VERMAS feed',
          status: 'Healthy',
          uptime: 100
        },
        {
          id: 6,
          name: 'Database Connector',
          icon: 'database',
          protocol: 'SQL',
          path: 'db-prod.internal',
          lastPing: '13:30',
          slaThreshold: '15 min',
          nextCheck: '13:45',
          notes: 'Primary transaction log',
          status: 'Healthy',
          uptime: 100
        }
      ],

      // Breach Timeline Data
      breachTimeline: [
        {
          id: 1,
          time: '13:55',
          component: 'COARRI',
          severity: 'Critical',
          description: 'Delay >120 mins - SLA Breach Alert',
          assignedTo: 'App Team',
          status: 'Resolved'
        },
        {
          id: 2,
          time: '14:05',
          component: 'GCS Poller',
          severity: 'Warning',
          description: 'Delay >30 mins - Latency Alert',
          assignedTo: 'Server Ops',
          status: 'Investigating'
        },
        {
          id: 3,
          time: '14:22',
          component: 'COARRI',
          severity: 'Critical',
          description: 'Auto retry initiated - Message recovered',
          assignedTo: 'System',
          status: 'Resolved'
        },
        {
          id: 4,
          time: '14:25',
          component: 'VERMAS',
          severity: 'Warning',
          description: 'Processing time approaching SLA threshold',
          assignedTo: 'Monitoring',
          status: 'Monitoring'
        }
      ],

      // Analytics Data
      analyticsData: [
        { id: 1, name: 'COPARN', compliance: 99.2, breachCount: 0, avgResolution: '3 min', trend: 'up' },
        { id: 2, name: 'COARRI', compliance: 93.5, breachCount: 3, avgResolution: '17 min', trend: 'down' },
        { id: 3, name: 'GCS Poller', compliance: 95.8, breachCount: 2, avgResolution: '12 min', trend: 'stable' },
        { id: 4, name: 'Email Poller', compliance: 94.3, breachCount: 4, avgResolution: '8 min', trend: 'down' },
        { id: 5, name: 'HTTPS Poller', compliance: 98.9, breachCount: 1, avgResolution: '5 min', trend: 'up' }
      ],

      // Escalation Rules Data
      escalationRules: [
        {
          id: 1,
          component: 'COARRI',
          severity: 'Critical',
          icon: 'envelope',
          trigger: 'If Delay > 60 mins (Office) or 120 mins (OOH)',
          actions: [
            'Notify AppSupport@westports.com.my',
            'Send Telegram alert to Ops group',
            'Create incident in Incident Register',
            'Auto-retry with exponential backoff'
          ],
          escalationLevels: ['App Team', 'IT Infrastructure (+30 mins if unresolved)']
        },
        {
          id: 2,
          component: 'Email Poller',
          severity: 'Critical',
          icon: 'envelope',
          trigger: 'If Health Check fails or Delay > 30 mins',
          actions: [
            'Restart mail poller JAR',
            'Verify mailbox message count',
            'Email alert to Ops',
            'Log to audit trail'
          ],
          escalationLevels: ['Server Ops', 'Infrastructure Team (+15 mins)']
        },
        {
          id: 3,
          component: 'FTP Poller',
          severity: 'Warning',
          icon: 'server',
          trigger: 'If Delay > 30 mins or Connection timeout',
          actions: [
            'Restart poller JAR',
            'Check FTP credentials',
            'Verify network connectivity',
            'Log connectivity issue'
          ],
          escalationLevels: ['Server Ops', 'Network Team (+20 mins)']
        },
        {
          id: 4,
          component: 'GCS Poller',
          severity: 'Warning',
          icon: 'cloud',
          trigger: 'If Ping fails or Delay > 30 mins',
          actions: [
            'Ping IP 10.31.5.14',
            'Restart GCS service',
            'Check network routes',
            'Verify SFTP access'
          ],
          escalationLevels: ['Network Team', 'Infrastructure (+25 mins)']
        }
      ],

      // Advanced Filter Modal State
      showFilterModal: false,
      advancedFilters: {
        dateRange: {
          start: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
          end: new Date().toISOString().split('T')[0]
        },
        severities: ['Critical', 'Warning'],
        component: [],
        statuses: ['Healthy', 'Warning', 'Critical'],
        complianceRange: {
          min: 0,
          max: 100
        },
        searchText: ''
      },

      // WebSocket & Real-time Update State
      isWebSocketConnected: false,
      isMounted: false,
      wsReconnectAttempts: 0,
      maxReconnectAttempts: 5,
      wsReconnectDelay: 3000,
      lastUpdateTime: null,
      realtimeUpdates: []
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
    },

    // Channel Status Methods
    getStatusClass(status) {
      switch (status) {
        case 'Green': return 'is-success'
        case 'Amber': return 'is-warning'
        case 'Red': return 'is-danger'
        default: return 'is-info'
      }
    },

    getStatusIcon(status) {
      switch (status) {
        case 'Green': return 'check-circle'
        case 'Amber': return 'exclamation-triangle'
        case 'Red': return 'times-circle'
        default: return 'question-circle'
      }
    },

    async refreshChannelStatus() {
      this.isRefreshingChannels = true
      try {
        // Simulate API call to refresh channel status
        await new Promise(resolve => setTimeout(resolve, 1500))
        
        // Update some channel data to show refresh effect
        this.ingestionChannels.forEach(channel => {
          if (Math.random() > 0.8) { // 20% chance to update
            channel.lastActivity = 'Just now'
            channel.messagesToday += Math.floor(Math.random() * 10)
          }
        })
        
        this.$store.dispatch('addNotification', {
          type: 'success',
          message: 'Channel status refreshed successfully'
        })
      } finally {
        this.isRefreshingChannels = false
      }
    },

    // Message SLA Methods
    openMessageDrawer(msg) {
      this.selectedMessage = msg
      // In a real app, this would open a drawer with detailed logs
      console.log('Opening logs for', msg.type)
    },

    // Poller Methods
    simulatePollerFailure(pollerId) {
      const poller = this.pollersData.find(p => p.id === pollerId)
      if (poller) {
        poller.status = 'Critical'
        this.$store.dispatch('addNotification', {
          type: 'warning',
          message: `Simulated failure for ${poller.name}`
        })
        // Auto-recover after 5 seconds
        setTimeout(() => {
          poller.status = 'Healthy'
        }, 5000)
      }
    },

    // Utilities
    getBadgeClass(status) {
      switch (status) {
        case 'Green':
        case 'Healthy':
          return 'is-success'
        case 'Amber':
        case 'Warning':
          return 'is-warning'
        case 'Red':
        case 'Critical':
          return 'is-danger'
        default:
          return 'is-info'
      }
    },

    // Export Methods
    exportReportPDF() {
      alert('📄 PDF Report generated and downloaded')
      // In a real app, this would generate and download a PDF
      console.log('Exporting PDF report...')
    },

    exportReportExcel() {
      alert('📊 Excel Report generated and downloaded')
      // In a real app, this would generate and download an Excel file
      console.log('Exporting Excel report...')
    },

    // Advanced Filter Methods
    applyAdvancedFilters() {
      console.log('Applying advanced filters:', this.advancedFilters)
      this.showFilterModal = false
      // In a real app, this would trigger an API call with the filters
      // Example: this.fetchFilteredData(this.advancedFilters)
      this.$emit('filters-applied', this.advancedFilters)
    },

    clearAdvancedFilters() {
      this.advancedFilters = {
        dateRange: {
          start: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
          end: new Date().toISOString().split('T')[0]
        },
        severities: ['Critical', 'Warning'],
        component: [],
        statuses: ['Healthy', 'Warning', 'Critical'],
        complianceRange: {
          min: 0,
          max: 100
        },
        searchText: ''
      }
    },

    // WebSocket Methods for Real-time Updates
    initWebSocket() {
      // Simulate WebSocket connection
      // In a real app, this would connect to an actual WebSocket server
      console.log('Initializing WebSocket connection...')
      
      // Simulate connection success after 500ms
      setTimeout(() => {
        this.isWebSocketConnected = true
        this.wsReconnectAttempts = 0
        console.log('✅ WebSocket connected')
        this.subscribeToRealTimeUpdates()
      }, 500)
    },

    subscribeToRealTimeUpdates() {
      // Subscribe to real-time update channels
      const channels = [
        'sla-breaches',
        'poller-status',
        'message-processing',
        'alerts',
        'compliance-metrics'
      ]
      
      console.log('📡 Subscribed to real-time channels:', channels)
      
      // Simulate receiving updates
      this.setupMockRealtimeUpdates()
    },

    setupMockRealtimeUpdates() {
      // Simulate receiving real-time updates every 5 seconds
      setInterval(() => {
        if (this.isWebSocketConnected) {
          const mockUpdate = {
            type: ['sla-breach', 'poller-status', 'message-processed', 'alert'][Math.floor(Math.random() * 4)],
            timestamp: new Date().toLocaleTimeString(),
            severity: ['Critical', 'Warning', 'Info'][Math.floor(Math.random() * 3)],
            component: ['COPARN', 'COARRI', 'Email Poller', 'GCS Poller', 'FTP Poller'][Math.floor(Math.random() * 5)]
          }
          
          this.realtimeUpdates.push(mockUpdate)
          this.lastUpdateTime = new Date()
          
          // Keep only last 50 updates
          if (this.realtimeUpdates.length > 50) {
            this.realtimeUpdates.shift()
          }
          
          console.log('📨 Received update:', mockUpdate)
        }
      }, 5000)
    },

    handleWebSocketError() {
      this.isWebSocketConnected = false
      
      if (this.wsReconnectAttempts < this.maxReconnectAttempts) {
        this.wsReconnectAttempts++
        console.warn(`⚠️ WebSocket disconnected. Reconnecting (attempt ${this.wsReconnectAttempts}/${this.maxReconnectAttempts})...`)
        
        setTimeout(() => {
          this.initWebSocket()
        }, this.wsReconnectDelay * this.wsReconnectAttempts)
      } else {
        console.error('❌ WebSocket connection failed after maximum attempts')
      }
    },

    getStatusIcon(status) {
      const icons = {
        'Green': 'check-circle',
        'Amber': 'exclamation-circle',
        'Red': 'times-circle'
      }
      return icons[status] || 'circle'
    }
  },

  mounted() {
    // Mark component as mounted
    this.isMounted = true
    
    // Start auto-refresh if enabled
    if (this.autoRefresh) {
      this.startAutoRefresh()
    }
    
    // Initialize WebSocket connection for real-time updates
    this.initWebSocket()
  },

  beforeUnmount() {
    // Clean up auto-refresh interval
    this.stopAutoRefresh()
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

.message.is-info {
  background-color: #082b3f !important;
  color: white !important;
}

.message.is-info .message-header {
  background-color: #082b3f !important;
  color: white !important;
}

.message.is-info .message-body {
  background-color: #0a3a52 !important;
  color: white !important;
}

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
  background: #082b3f;
  color: white;
}

.stat-card:hover {
  transform: translateY(-5px);
  box-shadow: 0 8px 20px rgba(0,0,0,0.2);
  background: linear-gradient(135deg, #0d3a52, #082b3f);
}

.stat-card.danger {
  background: linear-gradient(135deg, #fa709a 0%, #fee140 100%);
  color: white;
}

.stat-card.has-background-primary {
  background: #082b3f;
  color: white;
}

.stat-card.has-background-info {
  background: #082b3f;
  color: white;
}

.stat-card.has-background-success {
  background: #082b3f;
  color: white;
}

.stat-card.has-background-warning {
  background: linear-gradient(135deg, #fa709a 0%, #fee140 100%);
  color: white;
}

.stat-card.has-background-danger {
  background: linear-gradient(135deg, #fa709a 0%, #fee140 100%);
  color: white;
}

.stat-card.has-background-link {
  background: #082b3f;
  color: white;
}

.stat-header {
  display: flex;
  align-items: center;
  justify-content: center;
  margin-bottom: 1rem;
  font-weight: 600;
  color: white;
}

.stat-header svg {
  margin-right: 0.5rem;
  font-size: 1.2rem;
  color: white;
}

.stat-value {
  font-size: 2.5rem;
  font-weight: bold;
  margin-bottom: 0.5rem;
  text-shadow: 0 2px 4px rgba(0,0,0,0.3);
  color: white;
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
  color: #082b3f;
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
  background: linear-gradient(135deg, #082b3f, #0a3a52);
}

.stage-indicator.is-warning {
  background: linear-gradient(135deg, #ffdd57, #ffe08a);
}

.stage-indicator.is-danger {
  background: linear-gradient(135deg, #ff3860, #ff5470);
}

.stage-indicator.is-green {
  background: linear-gradient(135deg, #082b3f, #0a3a52);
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
  background: rgba(8, 43, 63, 0.1);
  color: #082b3f;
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
  background: linear-gradient(135deg, #082b3f, #0a3a52);
  color: white;
  transform: scale(1.1);
}

.step.is-active {
  background: linear-gradient(135deg, #082b3f, #0a3a52);
  color: white;
  animation: pulse 2s infinite;
}

@keyframes pulse {
  0% { box-shadow: 0 0 0 0 rgba(8, 43, 63, 0.7); }
  70% { box-shadow: 0 0 0 10px rgba(8, 43, 63, 0); }
  100% { box-shadow: 0 0 0 0 rgba(8, 43, 63, 0); }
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
  background: linear-gradient(135deg, #e8f4f8, #d4e8f0);
  color: #082b3f;
  border-left: 3px solid #082b3f;
}

.delivery-channel.pending {
  background: linear-gradient(135deg, #fff3cd, #ffeaa7);
  color: #947600;
  border-left: 3px solid #ffdd57;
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
  background-color: #082b3f !important;
  color: white !important;
  border-radius: 12px 12px 0 0;
}

.card-header-title {
  color: white;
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

.button.is-size-7 {
  font-size: 0.75rem;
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

.tabs-wrapper {
  display: block;
  margin-bottom: 1rem;
}

.tabs-wrapper .tabs {
  margin-bottom: 0;
}

.tabs ul {
  border-bottom: 2px solid #082b3f;
}

.tabs li a {
  display: flex;
  align-items: center;
  gap: 0.5rem;
}

.tabs li a svg {
  margin-right: 0.5rem;
}

.tabs li.is-active a {
  background: linear-gradient(135deg, #082b3f, #0a3a52);
  color: white !important;
  border-radius: 8px 8px 0 0;
  font-weight: bold;
}

.tab-actions {
  display: flex;
  gap: 0.75rem;
  margin-bottom: 1.5rem;
  flex-wrap: wrap;
}

.tab-actions .button {
  border-radius: 6px;
  font-size: 0.9rem;
  font-weight: 500;
  transition: all 0.3s ease;
}

.tab-actions .button:hover {
  transform: translateY(-2px);
  box-shadow: 0 4px 8px rgba(0, 0, 0, 0.15);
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

.pagination-previous.is-size-7,
.pagination-next.is-size-7,
.pagination-link.is-size-7 {
  font-size: 0.75rem;
}

/* Colorful label styling */
.label.has-text-primary {
  color: #082b3f !important;
  font-weight: 600;
}

.label.has-text-info {
  color: #082b3f !important;
  font-weight: 600;
}

.label.has-text-warning {
  color: #947600 !important;
  font-weight: 600;
}

.label.has-text-link {
  color: #082b3f !important;
  font-weight: 600;
}

/* Select dropdown styling */
.select.is-primary select {
  border-color: #082b3f;
}

.select.is-info select {
  border-color: #082b3f;
}

.select.is-warning select {
  border-color: #ffdd57;
}

.select.is-link select {
  border-color: #082b3f;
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

/* Right Sidebar Drawer Styles */
.sidebar-drawer {
  position: fixed;
  top: 0;
  right: 0;
  width: 100%;
  height: 100%;
  display: flex;
  align-items: flex-end;
  pointer-events: none;
  z-index: 1000;
  opacity: 0;
  visibility: hidden;
  transition: opacity 0.3s ease, visibility 0.3s ease;
}

.sidebar-drawer.is-active {
  pointer-events: auto;
  opacity: 1;
  visibility: visible;
}

.sidebar-drawer:not(.is-active) {
  pointer-events: none !important;
}

.sidebar-drawer.is-active .drawer-overlay {
  opacity: 1;
  pointer-events: auto;
}

.drawer-overlay {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background-color: rgba(0, 0, 0, 0.5);
  opacity: 0;
  transition: opacity 0.3s ease;
}

.drawer-content {
  position: relative;
  width: 100%;
  height: 100%;
  display: flex;
  align-items: flex-end;
  pointer-events: auto;
}

.drawer-panel {
  width: 100%;
  max-width: 450px;
  height: 90vh;
  background: white;
  box-shadow: -2px 0 8px rgba(0, 0, 0, 0.15);
  display: flex;
  flex-direction: column;
  animation: slideInRight 0.3s ease;
  margin-left: auto;
  border-radius: 8px 8px 0 0;
}

@keyframes slideInRight {
  from {
    transform: translateX(100%);
  }
  to {
    transform: translateX(0);
  }
}

.drawer-header {
  padding: 1.5rem;
  border-bottom: 1px solid #dbdbdb;
  display: flex;
  justify-content: space-between;
  align-items: center;
  background: linear-gradient(135deg, #f5f7fa 0%, #c3cfe2 100%);
}

.drawer-header .title {
  margin: 0;
}

.drawer-body {
  flex: 1;
  overflow-y: auto;
  padding: 1.5rem;
}

.drawer-actions {
  padding: 1.5rem;
  border-top: 1px solid #dbdbdb;
  background: #fafafa;
}

.activity-timeline {
  position: relative;
}

.activity-timeline .timeline {
  position: relative;
  padding: 0;
}

.timeline-item {
  display: flex;
  margin-bottom: 1.5rem;
  position: relative;
}

.timeline-item:not(:last-child)::before {
  content: '';
  position: absolute;
  left: 15px;
  top: 40px;
  width: 2px;
  height: 30px;
  background: #dbdbdb;
}

.timeline-marker {
  width: 32px;
  height: 32px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  color: white;
  margin-right: 1rem;
  flex-shrink: 0;
  font-size: 0.75rem;
}

.timeline-marker.is-success {
  background: #082b3f;
}

.timeline-marker.is-warning {
  background: #ffdd57;
  color: #363636;
}

.timeline-marker.is-info {
  background: #3298dc;
}

.timeline-content {
  flex: 1;
  padding-top: 0.25rem;
}

.error-section {
  border-left: 4px solid #ff3860;
}

.message-header-info .level {
  margin-bottom: 1rem;
}

.badge {
  display: inline-flex;
  align-items: center;
  padding: 0.5rem 0.75rem;
  border-radius: 4px;
  font-size: 0.85rem;
  font-weight: 600;
}

.badge.is-success {
  background: #082b3f;
  color: white;
}

.badge.is-warning {
  background: #ffdd57;
  color: #363636;
}

.badge.is-danger {
  background: #ff3860;
  color: white;
}

.badge.is-info {
  background: #3298dc;
  color: white;
}

/* Advanced Filter Modal Styles */
.modal.is-active {
  display: flex;
}

.modal-card {
  max-height: 90vh;
  overflow-y: auto;
}

.modal-card-head {
  border-bottom: 2px solid #e8e8e8;
  padding: 1.5rem;
}

.modal-card-head .modal-card-title {
  font-size: 1.25rem;
  font-weight: 600;
}

.modal-card-body {
  padding: 2rem;
}

.modal-card-body .field {
  margin-bottom: 2rem;
}

.modal-card-body .label {
  font-weight: 600;
  color: #363636;
  margin-bottom: 0.75rem;
  display: flex;
  align-items: center;
}

.modal-card-body .control {
  margin-top: 0.5rem;
}

.modal-card-body .select select {
  padding-right: 2.5em;
}

.modal-card-body .checkbox {
  display: inline-flex;
  align-items: center;
  margin-right: 1rem;
}

.modal-card-body .input[type="date"],
.modal-card-body .input[type="number"],
.modal-card-body .input[type="text"] {
  border-radius: 4px;
  border: 1px solid #dbdbdb;
  padding: 0.75rem;
}

.modal-card-foot {
  background: #f5f5f5;
  padding: 1.5rem;
  display: flex;
  justify-content: flex-end;
  gap: 1rem;
  border-top: 1px solid #dbdbdb;
}

.modal-card-foot .button {
  min-width: 150px;
}

/* WebSocket Status Indicator */
.websocket-status {
  position: fixed;
  bottom: 2rem;
  right: 2rem;
  display: flex;
  align-items: center;
  padding: 0.75rem 1.25rem;
  border-radius: 24px;
  font-size: 0.875rem;
  font-weight: 500;
  z-index: 100;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
  animation: slideUpIn 0.3s ease;
  transition: all 0.3s ease;
  pointer-events: auto;
}

.websocket-status.is-connected {
  background: #48c774;
  color: white;
}

.websocket-status.is-disconnected {
  background: #ff3860;
  color: white;
}

.websocket-status .svg-inline--fa {
  margin-right: 0.5rem;
  font-size: 1rem;
}

.websocket-status .fa-spin {
  animation: fa-spin 2s infinite linear;
}

@keyframes slideUpIn {
  from {
    transform: translateY(20px);
    opacity: 0;
  }
  to {
    transform: translateY(0);
    opacity: 1;
  }
}

@media (max-width: 768px) {
  .drawer-panel {
    max-width: 100%;
    border-radius: 16px 16px 0 0;
  }
  
  .websocket-status {
    bottom: 1rem;
    right: 1rem;
    font-size: 0.8rem;
    padding: 0.65rem 1rem;
  }
  
  .modal-card {
    max-width: 95vw;
  }
  
  .modal-card-body {
    padding: 1.5rem;
  }
}

/* Field and field group highlight styling */
.field-highlight {
  background-color: #e8f4f8;
  border-left: 4px solid #082b3f;
  padding: 0.75rem;
  border-radius: 4px;
  margin-bottom: 1rem;
}

.field-highlight.active {
  background-color: #d4e8f0;
  border-left-color: #0a3a52;
}

.has-highlight {
  background-color: #e8f4f8 !important;
  border-left: 3px solid #082b3f !important;
}

/* Message box styling for success states */
.message.is-success {
  background-color: #e8f4f8 !important;
  border-left: 4px solid #082b3f !important;
  color: #082b3f !important;
}

.message.is-success .message-header {
  background-color: #082b3f !important;
  color: white !important;
}

.message.is-success .message-body {
  background-color: #e8f4f8 !important;
  color: #082b3f !important;
}

/* Tag success styling */
.tag.is-success {
  background-color: #e8f4f8;
  color: #082b3f;
  font-weight: 600;
  border-radius: 20px;
}

/* Button styling overrides */
.button.is-primary,
.button.is-info {
  background-color: #082b3f !important;
  border-color: #082b3f !important;
  color: white !important;
  font-weight: 600;
}

.button.is-primary:hover,
.button.is-info:hover {
  background-color: #0a3a52 !important;
  border-color: #0a3a52 !important;
}

.button.is-primary .icon,
.button.is-info .icon {
  color: white !important;
}
</style>