<template>
  <div class="live-monitoring">
    <nav class="breadcrumb mt-5" aria-label="breadcrumbs">
      <ul>
        <li><router-link to="/dashboard">Dashboard</router-link></li>
        <li class="is-active"><router-link to="/live-monitoring" aria-current="true">Live Message Monitoring</router-link></li>
      </ul>
    </nav>

    <div class="columns is-multiline">
      <div class="column is-12">
        <h1 class="title">
          <font-awesome-icon icon="broadcast-tower" class="mr-3" />
          Live Message Monitoring Dashboard
        </h1>
        <p class="subtitle">Real-time visibility with filters by partner/type/status/time. Multi-threaded concurrent processing.</p>
      </div>
    </div>

    <!-- Control Panel -->
    <div class="columns is-multiline mb-5">
      <div class="column is-12">
        <div class="card has-background-white-bis">
          <div class="card-content">
            <div class="columns">
              <!-- Filters -->
              <div class="column is-9">
                <div class="columns is-multiline">
                  <div class="column is-3">
                    <div class="field">
                      <label class="label has-text-primary">Partner</label>
                      <div class="control">
                        <div class="select is-fullwidth is-primary">
                          <select v-model="filters.partner">
                            <option value="">All Partners</option>
                            <option value="MAERSK">MAERSK</option>
                            <option value="CMA-CGM">CMA-CGM</option>
                            <option value="MSC">MSC</option>
                            <option value="HAPAG">HAPAG-Lloyd</option>
                          </select>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div class="column is-3">
                    <div class="field">
                      <label class="label has-text-primary">Message Type</label>
                      <div class="control">
                        <div class="select is-fullwidth is-primary">
                          <select v-model="filters.messageType">
                            <option value="">All Types</option>
                            <option value="COPARN">COPARN</option>
                            <option value="COARRI">COARRI</option>
                            <option value="CODECO">CODECO</option>
                          </select>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div class="column is-3">
                    <div class="field">
                      <label class="label has-text-primary">Status</label>
                      <div class="control">
                        <div class="select is-fullwidth is-primary">
                          <select v-model="filters.status">
                            <option value="">All Statuses</option>
                            <option value="Success">Success</option>
                            <option value="Failed">Failed</option>
                            <option value="Retrying">Retrying</option>
                            <option value="Processing">Processing</option>
                            <option value="Queued">Queued</option>
                          </select>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div class="column is-3">
                    <div class="field">
                      <label class="label has-text-primary">Time Range</label>
                      <div class="control">
                        <div class="select is-fullwidth is-primary">
                          <select v-model="filters.timeRange">
                            <option value="1h">Last Hour</option>
                            <option value="24h">Last 24 Hours</option>
                            <option value="7d">Last 7 Days</option>
                            <option value="all">All Time</option>
                          </select>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              
              <!-- Control Buttons -->
              <div class="column is-3">
                <div class="buttons are-small">
                  <button class="button is-info is-light" @click="seedMessages" :disabled="isSeeding">
                    <font-awesome-icon icon="database" class="mr-1" />
                    {{ isSeeding ? 'Seeding...' : 'Seed 20 Jobs' }}
                  </button>
                  <button class="button is-warning is-light" @click="showRetryConfig = true">
                    <font-awesome-icon icon="cogs" class="mr-1" />
                    Config
                  </button>
                </div>
              </div>
            </div>

            <!-- Failure Simulation Toggle -->
            <div class="columns mt-3">
              <div class="column is-12">
                <div class="level">
                  <div class="level-left">
                    <div class="level-item">
                      <label class="checkbox">
                        <input type="checkbox" v-model="failureSimulation.enabled" @change="toggleFailureSimulation">
                        <strong class="ml-2" :class="failureSimulation.enabled ? 'has-text-danger' : 'has-text-success'">
                          <font-awesome-icon :icon="failureSimulation.enabled ? 'times-circle' : 'check-circle'" class="mr-1" />
                          Failure Simulation: {{ failureSimulation.enabled ? 'ON (SFTP will fail)' : 'OFF' }}
                        </strong>
                      </label>
                    </div>
                  </div>
                  <div class="level-right">
                    <div class="level-item">
                      <span class="tag is-light">
                        <font-awesome-icon icon="exchange-alt" class="mr-1" />
                        Max Concurrency: {{ maxConcurrency }}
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

    <!-- Live Counters by Type -->
    <div class="columns is-multiline mb-5">
      <div class="column is-4">
        <div class="stat-card has-background-primary">
          <div class="stat-header has-text-white">
            <font-awesome-icon icon="file-invoice" />
            <span>COPARN Messages</span>
          </div>
          <div class="stat-value has-text-white">{{ countByType('COPARN') }}</div>
          <div class="stat-breakdown has-text-primary-light">
            <span>✓ {{ countByTypeAndStatus('COPARN', 'Success') }}</span>
            <span>⏳ {{ countByTypeAndStatus('COPARN', 'Retrying') }}</span>
            <span>✗ {{ countByTypeAndStatus('COPARN', 'Failed') }}</span>
          </div>
        </div>
      </div>
      <div class="column is-4">
        <div class="stat-card has-background-info">
          <div class="stat-header has-text-white">
            <font-awesome-icon icon="ship" />
            <span>COARRI Messages</span>
          </div>
          <div class="stat-value has-text-white">{{ countByType('COARRI') }}</div>
          <div class="stat-breakdown has-text-info-light">
            <span>✓ {{ countByTypeAndStatus('COARRI', 'Success') }}</span>
            <span>⏳ {{ countByTypeAndStatus('COARRI', 'Retrying') }}</span>
            <span>✗ {{ countByTypeAndStatus('COARRI', 'Failed') }}</span>
          </div>
        </div>
      </div>
      <div class="column is-4">
        <div class="stat-card has-background-warning">
          <div class="stat-header has-text-white">
            <font-awesome-icon icon="boxes" />
            <span>CODECO Messages</span>
          </div>
          <div class="stat-value has-text-white">{{ countByType('CODECO') }}</div>
          <div class="stat-breakdown has-text-warning-light">
            <span>✓ {{ countByTypeAndStatus('CODECO', 'Success') }}</span>
            <span>⏳ {{ countByTypeAndStatus('CODECO', 'Retrying') }}</span>
            <span>✗ {{ countByTypeAndStatus('CODECO', 'Failed') }}</span>
          </div>
        </div>
      </div>
    </div>

    <!-- Message Groups by Type -->
    <div class="columns is-multiline">
      <div class="column is-12">
        <div v-for="messageType in ['COPARN', 'COARRI', 'CODECO']" :key="messageType" class="mb-6">
          <div class="card">
            <header class="card-header" :class="getTypeColor(messageType)">
              <p class="card-header-title has-text-white">
                <font-awesome-icon :icon="getTypeIcon(messageType)" class="mr-2" />
                {{ messageType }} Messages ({{ countByType(messageType) }})
              </p>
              <div class="card-header-icon has-text-white">
                <font-awesome-icon icon="circle" :class="getTypeStatusClass(messageType)" />
              </div>
            </header>
            <div class="card-content">
              <div class="table-container">
                <table class="table is-fullwidth is-hoverable is-striped">
                  <thead>
                    <tr>
                      <th style="width: 5%;">ID</th>
                      <th style="width: 12%;">Partner</th>
                      <th style="width: 10%;">Status</th>
                      <th style="width: 10%;">Attempts</th>
                      <th style="width: 15%;">Next Retry</th>
                      <th style="width: 18%;">Timestamp</th>
                      <th style="width: 20%;">Actions</th>
                      <th style="width: 10%;">Audit</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr v-for="message in getMessagesByType(messageType)" :key="message.id" :class="getMessageRowClass(message)">
                      <td>
                        <span class="tag is-light">{{ message.id.substring(0, 8) }}</span>
                      </td>
                      <td>
                        <strong>{{ message.partner }}</strong>
                      </td>
                      <td>
                        <span class="badge" :class="getStatusBadgeClass(message.status)">
                          <font-awesome-icon :icon="getStatusIcon(message.status)" class="mr-1" />
                          {{ message.status }}
                        </span>
                      </td>
                      <td>
                        <span class="tag is-small" :class="message.attemptCount > 2 ? 'is-warning' : 'is-light'">
                          {{ message.attemptCount }}
                        </span>
                      </td>
                      <td>
                        <span v-if="message.status === 'Retrying'" class="has-text-warning">
                          <font-awesome-icon icon="hourglass-half" class="mr-1" />
                          {{ formatRetryTime(message.nextRetryTime) }}
                        </span>
                        <span v-else class="has-text-grey">—</span>
                      </td>
                      <td>
                        <small>{{ formatTimestamp(message.createdAt) }}</small>
                      </td>
                      <td>
                        <div class="buttons are-small">
                          <button class="button is-info is-light" @click="showLogDrawer(message)">
                            <font-awesome-icon icon="list" />
                          </button>
                          <button class="button is-success is-light" @click="resendMessage(message)" :disabled="message.status === 'Processing'">
                            <font-awesome-icon icon="sync" />
                          </button>
                        </div>
                      </td>
                      <td>
                        <small class="has-text-grey">{{ message.auditTrail && message.auditTrail.length > 0 ? message.auditTrail[0].user : 'system' }}</small>
                      </td>
                    </tr>
                    <tr v-if="getMessagesByType(messageType).length === 0">
                      <td colspan="8" class="has-text-centered has-text-grey py-5">
                        <font-awesome-icon icon="inbox" class="mr-2" />
                        No messages found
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

    <!-- Log Drawer -->
    <log-drawer 
      :isOpen="showLogs"
      :message="selectedLogMessage"
      :retryConfig="retryConfig"
      @close="showLogs = false"
      @resend="resendMessage"
    />

    <!-- Retry Configuration Modal -->
    <div class="modal" :class="{ 'is-active': showRetryConfig }">
      <div class="modal-background" @click="showRetryConfig = false"></div>
      <div class="modal-card">
        <header class="modal-header has-background-primary">
          <p class="modal-card-title has-text-white">
            <font-awesome-icon icon="cogs" class="mr-2" />
            Retry Configuration
          </p>
          <button class="delete" @click="showRetryConfig = false"></button>
        </header>
        <section class="modal-card-body">
          <div class="field">
            <label class="label">Retry Interval (seconds)</label>
            <div class="control">
              <input class="input" type="number" v-model.number="retryConfig.retryInterval" min="10" max="3600">
            </div>
            <p class="help">Default: 300 seconds (5 minutes)</p>
          </div>

          <div class="field">
            <label class="label">Maximum Retry Attempts</label>
            <div class="control">
              <input class="input" type="number" v-model.number="retryConfig.maxRetries" min="1" max="10">
            </div>
            <p class="help">Default: 3 attempts</p>
          </div>

          <div class="field">
            <label class="label">SLA Threshold (minutes)</label>
            <div class="control">
              <input class="input" type="number" v-model.number="retryConfig.slaThreshold" min="1" max="1440">
            </div>
            <p class="help">Alert when message exceeds this time</p>
          </div>

          <div class="field">
            <label class="label">Alert Recipients (email)</label>
            <div class="control">
              <input class="input" type="email" v-model="retryConfig.alertEmails" placeholder="user@example.com">
            </div>
            <p class="help">Comma-separated email addresses</p>
          </div>
        </section>
        <footer class="modal-card-foot">
          <button class="button" @click="showRetryConfig = false">Cancel</button>
          <button class="button is-primary" @click="saveRetryConfig">
            <font-awesome-icon icon="save" class="mr-1" />
            Save Configuration
          </button>
        </footer>
      </div>
    </div>
  </div>
</template>

<script>
import { mapState, mapGetters } from 'vuex'
import LogDrawer from '../components/LogDrawer.vue'

export default {
  name: 'LiveMonitoring',
  components: {
    LogDrawer
  },
  data() {
    return {
      filters: {
        partner: '',
        messageType: '',
        status: '',
        timeRange: '24h'
      },
      failureSimulation: {
        enabled: false
      },
      maxConcurrency: 4,
      isSeeding: false,
      showLogs: false,
      selectedLogMessage: null,
      showRetryConfig: false,
      retryConfig: {
        retryInterval: 300, // 5 minutes in seconds
        maxRetries: 3,
        slaThreshold: 10, // 10 minutes for demo
        alertEmails: 'aaron@KontextSystems.com'
      },
      autoRefreshInterval: null
    }
  },
  computed: {
    ...mapState('messages', ['messages']),
    filteredMessages() {
      return this.messages.filter(message => {
        if (this.filters.partner && message.partner !== this.filters.partner) return false
        if (this.filters.messageType && message.messageType !== this.filters.messageType) return false
        if (this.filters.status && message.status !== this.filters.status) return false
        return true
      })
    }
  },
  methods: {
    getMessagesByType(type) {
      return this.filteredMessages.filter(msg => msg.messageType === type)
    },
    
    countByType(type) {
      return this.messages.filter(msg => msg.messageType === type).length
    },
    
    countByTypeAndStatus(type, status) {
      return this.messages.filter(msg => msg.messageType === type && msg.status === status).length
    },
    
    getTypeColor(type) {
      const colors = {
        'COPARN': 'has-background-primary',
        'COARRI': 'has-background-info',
        'CODECO': 'has-background-warning'
      }
      return colors[type] || 'has-background-light'
    },
    
    getTypeIcon(type) {
      const icons = {
        'COPARN': 'file-invoice',
        'COARRI': 'ship',
        'CODECO': 'boxes'
      }
      return icons[type] || 'file'
    },
    
    getTypeStatusClass(type) {
      // Return animation class based on activity
      return 'is-live-pulse'
    },
    
    getStatusIcon(status) {
      const icons = {
        'Success': 'check-circle',
        'Failed': 'times-circle',
        'Retrying': 'hourglass-half',
        'Processing': 'cog',
        'Queued': 'clock'
      }
      return icons[status] || 'question-circle'
    },
    
    getStatusBadgeClass(status) {
      const classes = {
        'Success': 'is-success',
        'Failed': 'is-danger',
        'Retrying': 'is-warning',
        'Processing': 'is-info',
        'Queued': 'is-light'
      }
      return classes[status] || 'is-light'
    },
    
    getMessageRowClass(message) {
      if (message.status === 'Failed') return 'has-background-danger-light'
      if (message.status === 'Retrying') return 'has-background-warning-light'
      if (message.status === 'Processing') return 'has-background-info-light'
      return ''
    },
    
    formatTimestamp(timestamp) {
      if (!timestamp) return '—'
      return new Date(timestamp).toLocaleString('en-US', { 
        month: '2-digit', 
        day: '2-digit', 
        hour: '2-digit', 
        minute: '2-digit', 
        second: '2-digit',
        hour12: true 
      })
    },
    
    formatRetryTime(nextRetryTime) {
      if (!nextRetryTime) return '—'
      const now = new Date()
      const retryTime = new Date(nextRetryTime)
      const seconds = Math.floor((retryTime - now) / 1000)
      
      if (seconds <= 0) return 'Now'
      
      const mins = Math.floor(seconds / 60)
      const secs = seconds % 60
      return `${mins}:${secs.toString().padStart(2, '0')}`
    },
    
    toggleFailureSimulation() {
      this.$store.dispatch('messages/setFailureSimulation', this.failureSimulation.enabled)
      this.$store.dispatch('addNotification', {
        type: 'warning',
        message: `Failure Simulation: ${this.failureSimulation.enabled ? 'ENABLED - New jobs will fail' : 'DISABLED - Jobs will succeed'}`
      })
      console.log(`[DEMO] Failure Simulation ${this.failureSimulation.enabled ? 'ENABLED' : 'DISABLED'}`)
    },
    
    async seedMessages() {
      this.isSeeding = true
      try {
        console.log('[DEBUG] Starting seed messages request...')
        const response = await fetch('http://localhost:3001/api/seed-messages', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            count: 20,
            failureSimulationEnabled: this.failureSimulation.enabled
          })
        })
        
        console.log('[DEBUG] Seed response status:', response.status)
        
        if (!response.ok) {
          const errorText = await response.text()
          console.error('[DEBUG] Response error:', errorText)
          throw new Error(`Server error: ${response.status} - ${errorText}`)
        }
        
        const result = await response.json()
        console.log('[DEBUG] Seed result:', result)
        
        // Refresh messages
        console.log('[DEBUG] Fetching messages from store...')
        await this.$store.dispatch('messages/fetchMessages')
        console.log('[DEBUG] Messages fetched:', this.$store.state.messages.messages.length)
        
        this.$store.dispatch('addNotification', {
          type: 'success',
          message: `${result.seedCount} demo messages generated successfully`
        })
        
        console.log(`[DEMO] Seeded ${result.seedCount} messages:`, result.messages)
      } catch (error) {
        console.error('[ERROR] Seed error:', error)
        this.$store.dispatch('addNotification', {
          type: 'danger',
          message: `Seed failed: ${error.message}`
        })
      } finally {
        this.isSeeding = false
      }
    },
    
    showLogDrawer(message) {
      this.selectedLogMessage = message
      this.showLogs = true
    },
    
    async resendMessage(message) {
      try {
        const response = await fetch(`http://localhost:3001/api/messages/${message.id}/resend`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            userId: 'aaron@KontextSystems.com',
            reason: 'Manual resend from Live Monitoring dashboard'
          })
        })
        
        if (!response.ok) throw new Error('Resend failed')
        
        const result = await response.json()
        
        // Refresh messages
        await this.$store.dispatch('messages/fetchMessages')
        
        this.$store.dispatch('addNotification', {
          type: 'success',
          message: `Message queued for processing`
        })
        
        console.log('[DEMO] Message reprocessed:', result)
      } catch (error) {
        console.error('Resend error:', error)
        this.$store.dispatch('addNotification', {
          type: 'danger',
          message: `Resend failed: ${error.message}`
        })
      }
    },
    
    saveRetryConfig() {
      localStorage.setItem('retryConfig', JSON.stringify(this.retryConfig))
      this.showRetryConfig = false
      
      this.$store.dispatch('addNotification', {
        type: 'success',
        message: `Retry configuration saved. New interval: ${this.retryConfig.retryInterval}s`
      })
      
      console.log('[DEMO] Retry config updated:', this.retryConfig)
    }
  },
  
  mounted() {
    // Load retry config from localStorage
    const saved = localStorage.getItem('retryConfig')
    if (saved) {
      this.retryConfig = { ...this.retryConfig, ...JSON.parse(saved) }
    }
    
    // Fetch messages on mount
    this.$store.dispatch('messages/fetchMessages')
    
    // Setup auto-refresh (every 2 seconds for live updates)
    this.autoRefreshInterval = setInterval(() => {
      this.$store.dispatch('messages/fetchMessages')
    }, 2000)
  },
  
  beforeUnmount() {
    if (this.autoRefreshInterval) {
      clearInterval(this.autoRefreshInterval)
    }
  }
}
</script>

<style scoped lang="scss">
.live-monitoring {
  padding: 2rem 1rem;
  background: linear-gradient(135deg, #f5f7fa 0%, #c3cfe2 100%);
  min-height: 100vh;
}

.stat-card {
  padding: 2rem;
  border-radius: 8px;
  border-left: 4px solid white;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
  transition: transform 0.2s, box-shadow 0.2s;
  
  &:hover {
    transform: translateY(-2px);
    box-shadow: 0 4px 16px rgba(0, 0, 0, 0.15);
  }
}

.stat-header {
  font-size: 0.875rem;
  font-weight: 600;
  margin-bottom: 0.5rem;
  display: flex;
  align-items: center;
  gap: 0.5rem;
}

.stat-value {
  font-size: 2.5rem;
  font-weight: 700;
  margin: 0.5rem 0;
  font-family: 'Courier New', monospace;
}

.stat-breakdown {
  font-size: 0.75rem;
  display: flex;
  gap: 1rem;
  margin-top: 0.5rem;
  
  span {
    display: flex;
    align-items: center;
    gap: 0.25rem;
  }
}

.badge {
  padding: 0.5rem 1rem;
  border-radius: 24px;
  display: inline-flex;
  align-items: center;
  font-weight: 600;
  font-size: 0.875rem;
  
  &.is-success {
    background-color: #48c774;
    color: white;
  }
  
  &.is-danger {
    background-color: #f14668;
    color: white;
  }
  
  &.is-warning {
    background-color: #ffdd57;
    color: rgba(0, 0, 0, 0.7);
  }
  
  &.is-info {
    background-color: #3273dc;
    color: white;
  }
  
  &.is-light {
    background-color: #f5f5f5;
    color: #363636;
  }
}

.card {
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
  border-radius: 8px;
  overflow: hidden;
}

.card-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 1.5rem;
  
  &.has-background-primary {
    background: linear-gradient(135deg, #0d47a1 0%, #1565c0 100%);
  }
  
  &.has-background-info {
    background: linear-gradient(135deg, #0047ab 0%, #1976d2 100%);
  }
  
  &.has-background-warning {
    background: linear-gradient(135deg, #ff9800 0%, #ffa500 100%);
  }
}

.is-live-pulse {
  animation: pulse 2s infinite;
  
  @keyframes pulse {
    0%, 100% { opacity: 1; }
    50% { opacity: 0.5; }
  }
}

.table {
  background-color: white;
  
  td, th {
    vertical-align: middle;
  }
  
  tbody tr {
    transition: background-color 0.2s;
    
    &:hover {
      background-color: #fafafa;
    }
    
    &.has-background-danger-light {
      background-color: #ffe5e5 !important;
    }
    
    &.has-background-warning-light {
      background-color: #fffaeb !important;
    }
    
    &.has-background-info-light {
      background-color: #e5f1ff !important;
    }
  }
}

.modal-card-body {
  padding: 2rem;
  background: white;
}

.modal-header {
  background: linear-gradient(135deg, #0d47a1 0%, #1565c0 100%);
  padding: 1.5rem;
  display: flex;
  justify-content: space-between;
  align-items: center;
}
</style>
