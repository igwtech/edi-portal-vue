<template>
  <div class="log-drawer" :class="{ 'is-open': isOpen }">
    <!-- Backdrop -->
    <div v-if="isOpen" class="drawer-backdrop" @click="$emit('close')"></div>
    
    <!-- Drawer Content -->
    <div class="drawer-panel">
      <div class="drawer-header">
        <div>
          <p class="title is-5">
            <font-awesome-icon icon="list" class="mr-2" />
            Message Details & Audit Trail
          </p>
          <p class="subtitle is-7">ID: {{ message?.id }}</p>
        </div>
        <button class="delete is-large" @click="$emit('close')"></button>
      </div>

      <div class="drawer-body">
        <!-- Message Overview -->
        <div class="box">
          <p class="heading">
            <font-awesome-icon icon="info-circle" class="mr-2" />
            Overview
          </p>
          <div class="message-grid">
            <div class="message-field">
              <strong>Type:</strong>
              <span class="tag is-light">{{ message?.messageType }}</span>
            </div>
            <div class="message-field">
              <strong>Partner:</strong>
              <span>{{ message?.partner }}</span>
            </div>
            <div class="message-field">
              <strong>Status:</strong>
              <span :class="`badge ${getStatusBadgeClass(message?.status)}`">
                {{ message?.status }}
              </span>
            </div>
            <div class="message-field">
              <strong>Attempts:</strong>
              <span class="tag is-light">{{ message?.attemptCount || 0 }}</span>
            </div>
            <div class="message-field">
              <strong>Created:</strong>
              <small>{{ formatTimestamp(message?.createdAt) }}</small>
            </div>
            <div class="message-field">
              <strong>SLA Status:</strong>
              <span :class="`badge ${getSLABadgeClass(message)}`">
                <font-awesome-icon :icon="getSLAIcon(message)" class="mr-1" />
                {{ getSLAStatus(message) }}
              </span>
            </div>
          </div>
        </div>

        <!-- Activity Logs -->
        <div class="box">
          <p class="heading">
            <font-awesome-icon icon="history" class="mr-2" />
            Activity Log (Attempt Timeline)
          </p>
          <div class="timeline">
            <div v-for="(log, index) in message?.logs || []" :key="index" class="timeline-item">
              <div class="timeline-marker" :class="getLogStatusClass(log.status)">
                <font-awesome-icon :icon="getLogIcon(log.status)" />
              </div>
              <div class="timeline-content">
                <p class="heading is-6">
                  Attempt {{ log.attemptNumber }}: {{ log.status }}
                  <span class="tag is-small is-light ml-2">{{ log.channel || 'API' }}</span>
                </p>
                <p class="subheading">{{ formatTimestamp(log.timestamp) }}</p>
                <p v-if="log.errorCode" class="error-trace">
                  <strong>Error:</strong> {{ log.errorCode }}
                </p>
                <p v-if="log.errorMessage" class="error-message">
                  {{ log.errorMessage }}
                </p>
                <p v-if="log.nextRetry" class="retry-schedule">
                  <font-awesome-icon icon="hourglass-half" class="mr-1" />
                  <strong>Scheduled Retry:</strong> {{ formatTimestamp(log.nextRetry) }}
                </p>
                <p v-if="log.userId" class="audit-user">
                  <font-awesome-icon icon="user" class="mr-1" />
                  <strong>User:</strong> {{ log.userId }}
                </p>
              </div>
            </div>
            <div v-if="(!message?.logs || message.logs.length === 0)" class="has-text-grey-light py-4">
              <p class="has-text-centered">
                <font-awesome-icon icon="inbox" class="mr-2" />
                No activity logs yet
              </p>
            </div>
          </div>
        </div>

        <!-- Error Trace Details -->
        <div v-if="message?.errorTrace" class="box has-background-danger-light">
          <p class="heading has-text-danger">
            <font-awesome-icon icon="exclamation-triangle" class="mr-2" />
            Error Trace
          </p>
          <div class="error-details">
            <pre>{{ message.errorTrace }}</pre>
          </div>
        </div>

        <!-- Audit Trail -->
        <div class="box">
          <p class="heading">
            <font-awesome-icon icon="shield-alt" class="mr-2" />
            Audit Trail (Manual Actions)
          </p>
          <div v-if="message?.auditTrail && message.auditTrail.length > 0" class="audit-list">
            <div v-for="(audit, index) in message.auditTrail" :key="index" class="audit-item">
              <div class="level mb-2">
                <div class="level-left">
                  <div class="level-item">
                    <span class="tag is-small" :class="getAuditActionClass(audit.action)">
                      <font-awesome-icon :icon="getAuditIcon(audit.action)" class="mr-1" />
                      {{ audit.action }}
                    </span>
                  </div>
                </div>
                <div class="level-right">
                  <div class="level-item">
                    <small class="has-text-grey">{{ formatTimestamp(audit.timestamp) }}</small>
                  </div>
                </div>
              </div>
              <div class="audit-details">
                <p><strong>User:</strong> {{ audit.user }}</p>
                <p v-if="audit.reason"><strong>Reason:</strong> {{ audit.reason }}</p>
              </div>
              <hr>
            </div>
          </div>
          <div v-else class="has-text-grey-light py-4">
            <p class="has-text-centered">
              <font-awesome-icon icon="inbox" class="mr-2" />
              No audit actions recorded
            </p>
          </div>
        </div>

        <!-- Retry Configuration -->
        <div class="box has-background-info-light">
          <p class="heading">
            <font-awesome-icon icon="cogs" class="mr-2" />
            Retry Configuration
          </p>
          <div class="config-grid">
            <div class="config-item">
              <small>Interval</small>
              <p class="is-size-5"><strong>{{ retryConfig.retryInterval }}s</strong></p>
            </div>
            <div class="config-item">
              <small>Max Attempts</small>
              <p class="is-size-5"><strong>{{ retryConfig.maxRetries }}</strong></p>
            </div>
            <div class="config-item">
              <small>SLA Threshold</small>
              <p class="is-size-5"><strong>{{ retryConfig.slaThreshold }}min</strong></p>
            </div>
          </div>
        </div>
      </div>

      <div class="drawer-footer">
        <button class="button is-light" @click="$emit('close')">
          <font-awesome-icon icon="times" class="mr-1" />
          Close
        </button>
        <button 
          class="button is-success" 
          @click="$emit('resend', message)"
          :disabled="message?.status === 'Processing'"
        >
          <font-awesome-icon icon="sync" class="mr-1" />
          Resend Now
        </button>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: 'LogDrawer',
  props: {
    isOpen: {
      type: Boolean,
      default: false
    },
    message: {
      type: Object,
      default: () => ({})
    },
    retryConfig: {
      type: Object,
      default: () => ({
        retryInterval: 300,
        maxRetries: 3,
        slaThreshold: 10
      })
    }
  },
  methods: {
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
    
    getLogStatusClass(status) {
      const classes = {
        'Success': 'is-success',
        'Failed': 'is-danger',
        'Retrying': 'is-warning',
        'Processing': 'is-info',
        'Queued': 'is-light'
      }
      return classes[status] || 'is-light'
    },
    
    getLogIcon(status) {
      const icons = {
        'Success': 'check-circle',
        'Failed': 'times-circle',
        'Retrying': 'hourglass-half',
        'Processing': 'cog',
        'Queued': 'clock'
      }
      return icons[status] || 'question-circle'
    },
    
    getSLAStatus(message) {
      if (!message || !message.createdAt) return 'Unknown'
      
      const createdTime = new Date(message.createdAt)
      const now = new Date()
      const minutesElapsed = (now - createdTime) / (1000 * 60)
      
      if (message.status === 'Success') return 'On-Time ✓'
      if (minutesElapsed > this.retryConfig.slaThreshold) return 'Breached ✗'
      if (minutesElapsed > this.retryConfig.slaThreshold * 0.8) return 'At Risk ⚠'
      
      return 'Healthy'
    },
    
    getSLABadgeClass(message) {
      const status = this.getSLAStatus(message)
      if (status.includes('Breached')) return 'is-danger'
      if (status.includes('Risk')) return 'is-warning'
      if (status.includes('On-Time')) return 'is-success'
      return 'is-info'
    },
    
    getSLAIcon(message) {
      const status = this.getSLAStatus(message)
      if (status.includes('Breached')) return 'times-circle'
      if (status.includes('Risk')) return 'exclamation-triangle'
      if (status.includes('On-Time')) return 'check-circle'
      return 'info-circle'
    },
    
    getAuditActionClass(action) {
      const classes = {
        'Manual Retry': 'is-info',
        'Auto Retry': 'is-warning',
        'Manual Resend': 'is-success',
        'Failed': 'is-danger'
      }
      return classes[action] || 'is-light'
    },
    
    getAuditIcon(action) {
      const icons = {
        'Manual Retry': 'sync',
        'Auto Retry': 'redo',
        'Manual Resend': 'paper-plane',
        'Failed': 'times-circle'
      }
      return icons[action] || 'info-circle'
    }
  }
}
</script>

<style scoped lang="scss">
.button.is-success {
  background-color: #082b3f !important;
  border-color: #082b3f !important;
  color: white !important;

  &:hover {
    background-color: #0a3a52 !important;
    border-color: #0a3a52 !important;
  }

  .icon {
    color: white !important;
  }
}

.log-drawer {
  position: fixed;
  top: 0;
  right: 0;
  width: 0;
  height: 100%;
  z-index: 1000;
  transition: width 0.3s ease;
  
  &.is-open {
    width: 500px;
  }
}

.box.has-background-info-light {
  background-color: #0a3a52 !important;
  color: white !important;
}

.drawer-backdrop {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background: rgba(0, 0, 0, 0.5);
  z-index: 999;
  animation: fadeIn 0.3s ease;
}

.drawer-panel {
  position: fixed;
  top: 0;
  right: -500px;
  width: 500px;
  height: 100%;
  background: white;
  box-shadow: -2px 0 8px rgba(0, 0, 0, 0.2);
  display: flex;
  flex-direction: column;
  z-index: 1001;
  animation: slideInRight 0.3s ease;
  transition: right 0.3s ease;
}

.log-drawer.is-open .drawer-panel {
  right: 0;
}

@keyframes slideInRight {
  from {
    transform: translateX(100%);
  }
  to {
    transform: translateX(0);
  }
}

@keyframes fadeIn {
  from {
    opacity: 0;
  }
  to {
    opacity: 1;
  }
}

.drawer-header {
  padding: 2rem;
  border-bottom: 1px solid #eee;
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  background: linear-gradient(135deg, #f5f7fa 0%, #c3cfe2 100%);
}

.drawer-body {
  flex: 1;
  overflow-y: auto;
  padding: 1.5rem;
}

.drawer-footer {
  padding: 1.5rem;
  border-top: 1px solid #eee;
  display: flex;
  gap: 1rem;
  background: #fafafa;
}

.message-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 1rem;
}

.message-field {
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
  
  strong {
    font-size: 0.875rem;
    color: #7a7a7a;
  }
}

.timeline {
  position: relative;
  padding: 1rem 0;
  
  &::before {
    content: '';
    position: absolute;
    left: 15px;
    top: 0;
    bottom: 0;
    width: 2px;
    background: #dbdbdb;
  }
}

.timeline-item {
  display: flex;
  gap: 1.5rem;
  margin-bottom: 1.5rem;
  position: relative;
}

.timeline-marker {
  width: 32px;
  height: 32px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  color: white;
  font-size: 0.75rem;
  flex-shrink: 0;
  margin-top: 0.25rem;
  z-index: 1;
  
  &.is-success {
    background-color: #48c774;
  }
  
  &.is-danger {
    background-color: #f14668;
  }
  
  &.is-warning {
    background-color: #ffdd57;
    color: rgba(0, 0, 0, 0.7);
  }
  
  &.is-info {
    background-color: #3273dc;
  }
  
  &.is-light {
    background-color: #f5f5f5;
    color: #363636;
  }
}

.timeline-content {
  flex: 1;
  padding: 1rem;
  background: #fafafa;
  border-radius: 4px;
  
  p {
    margin-bottom: 0.5rem;
    
    &:last-child {
      margin-bottom: 0;
    }
  }
}

.heading {
  text-transform: uppercase;
  font-size: 0.75rem;
  color: #7a7a7a;
  margin-bottom: 1rem;
}

.subheading {
  font-size: 0.875rem;
  color: #9a9a9a;
}

.error-trace {
  background: white;
  padding: 0.75rem;
  border-left: 3px solid #f14668;
  margin: 0.5rem 0;
  font-size: 0.875rem;
}

.error-message {
  background: white;
  padding: 0.75rem;
  border-left: 3px solid #ffdd57;
  margin: 0.5rem 0;
  font-size: 0.875rem;
  color: #363636;
}

.retry-schedule {
  background: #e8f5e9;
  padding: 0.75rem;
  border-left: 3px solid #48c774;
  margin: 0.5rem 0;
  font-size: 0.875rem;
}

.audit-user {
  background: #e3f2fd;
  padding: 0.75rem;
  border-left: 3px solid #3273dc;
  margin: 0.5rem 0;
  font-size: 0.875rem;
}

.error-details {
  background: white;
  border: 1px solid #f14668;
  border-radius: 4px;
  padding: 1rem;
  overflow-x: auto;
  
  pre {
    margin: 0;
    font-size: 0.75rem;
    line-height: 1.4;
    color: #363636;
    white-space: pre-wrap;
    word-break: break-word;
  }
}

.audit-list {
  display: flex;
  flex-direction: column;
  gap: 1rem;
}

.audit-item {
  padding: 1rem;
  background: #f5f5f5;
  border-radius: 4px;
}

.audit-details {
  font-size: 0.875rem;
  
  p {
    margin-bottom: 0.5rem;
    
    strong {
      color: #363636;
    }
  }
}

.config-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 1rem;
  margin-top: 1rem;
}

.config-item {
  text-align: center;
  padding: 1rem;
  background: white;
  border-radius: 4px;
  
  small {
    display: block;
    color: #7a7a7a;
    margin-bottom: 0.5rem;
  }
}

.badge {
  display: inline-flex;
  align-items: center;
  padding: 0.5rem 1rem;
  border-radius: 24px;
  font-size: 0.875rem;
  font-weight: 600;
  
  &.is-success {
    background-color: #e8f5e9;
    color: #2e7d32;
  }
  
  &.is-danger {
    background-color: #ffebee;
    color: #c62828;
  }
  
  &.is-warning {
    background-color: #fffaeb;
    color: #ff6f00;
  }
  
  &.is-info {
    background-color: #e3f2fd;
    color: #1565c0;
  }
  
  &.is-light {
    background-color: #f5f5f5;
    color: #363636;
  }
}

@media (max-width: 768px) {
  .drawer-panel {
    width: 100%;
  }
  
  .log-drawer.is-open {
    width: 100%;
  }
}
</style>
