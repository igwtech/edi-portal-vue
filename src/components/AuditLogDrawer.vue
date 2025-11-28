<template>
  <div class="audit-drawer" :class="{ 'is-open': isOpen }">
    <!-- Backdrop -->
    <div v-if="isOpen" class="drawer-backdrop" @click="$emit('close')"></div>
    
    <!-- Drawer Content -->
    <div class="drawer-panel">
      <div class="drawer-header">
        <div>
          <p class="title is-5">
            <font-awesome-icon icon="clipboard-list" class="mr-2" />
            Audit Trail
          </p>
          <p class="subtitle is-7" v-if="item">{{ item.code || item.name }}</p>
        </div>
        <button class="delete is-large" @click="$emit('close')"></button>
      </div>

      <div class="drawer-body">
        <!-- Audit Logs Timeline -->
        <div class="box">
          <p class="heading">
            <font-awesome-icon icon="history" class="mr-2" />
            Activity Log
          </p>
          
          <div class="timeline">
            <div v-for="(log, index) in auditLogs" :key="index" class="timeline-item">
              <div class="timeline-marker" :class="getActionClass(log.action)">
                <font-awesome-icon :icon="getActionIcon(log.action)" />
              </div>
              <div class="timeline-content">
                <p class="heading is-6">
                  <span class="tag" :class="getActionTagClass(log.action)">{{ log.action }}</span>
                  <span class="ml-2">{{ log.field }}</span>
                </p>
                <p class="subheading is-size-7">{{ formatTimestamp(log.timestamp) }}</p>
                
                <div v-if="log.oldValue !== undefined || log.newValue !== undefined" class="mt-2">
                  <div class="field">
                    <label class="label is-size-7">Old Value</label>
                    <div class="control">
                      <textarea 
                        class="textarea is-size-7" 
                        readonly 
                        rows="2"
                        :value="log.oldValue || '—'"
                      ></textarea>
                    </div>
                  </div>
                  <div class="field">
                    <label class="label is-size-7">New Value</label>
                    <div class="control">
                      <textarea 
                        class="textarea is-size-7" 
                        readonly 
                        rows="2"
                        :value="log.newValue || '—'"
                      ></textarea>
                    </div>
                  </div>
                </div>

                <div class="mt-2 is-size-7 has-text-grey">
                  <p>
                    <strong>User:</strong> 
                    <font-awesome-icon icon="user" class="mr-1" />
                    {{ log.user }}
                  </p>
                </div>
              </div>
            </div>

            <div v-if="auditLogs.length === 0" class="has-text-grey-light py-4">
              <p class="has-text-centered">
                <font-awesome-icon icon="inbox" class="mr-2" />
                No audit logs yet
              </p>
            </div>
          </div>
        </div>

        <!-- Version History Summary -->
        <div class="box mt-4">
          <p class="heading">
            <font-awesome-icon icon="code-branch" class="mr-2" />
            Version History
          </p>
          <div class="tags">
            <span v-for="(version, idx) in getVersionsSummary" :key="idx" class="tag">
              {{ version }}
            </span>
          </div>
        </div>

        <!-- Statistics -->
        <div class="box mt-4">
          <p class="heading">
            <font-awesome-icon icon="chart-pie" class="mr-2" />
            Summary
          </p>
          <div class="columns is-multiline">
            <div class="column is-6">
              <div class="has-text-centered">
                <p class="heading">{{ totalCreates }}</p>
                <p class="is-size-7">Creates</p>
              </div>
            </div>
            <div class="column is-6">
              <div class="has-text-centered">
                <p class="heading">{{ totalUpdates }}</p>
                <p class="is-size-7">Updates</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div class="drawer-footer">
        <button class="button is-light is-fullwidth" @click="$emit('close')">
          <font-awesome-icon icon="times" class="mr-1" />
          Close
        </button>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: 'AuditLogDrawer',
  props: {
    isOpen: {
      type: Boolean,
      default: false
    },
    auditLogs: {
      type: Array,
      default: () => []
    },
    item: {
      type: Object,
      default: null
    }
  },
  computed: {
    totalCreates() {
      return this.auditLogs.filter(log => log.action === 'CREATE').length
    },
    totalUpdates() {
      return this.auditLogs.filter(log => log.action === 'UPDATE').length
    },
    getVersionsSummary() {
      const versions = new Set()
      this.auditLogs.forEach(log => {
        if (log.version) versions.add(log.version)
      })
      return Array.from(versions).sort()
    }
  },
  methods: {
    formatTimestamp(timestamp) {
      if (!timestamp) return '—'
      const date = new Date(timestamp)
      return date.toLocaleString('en-US', {
        year: 'numeric',
        month: '2-digit',
        day: '2-digit',
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit'
      })
    },
    
    getActionIcon(action) {
      const icons = {
        'CREATE': 'plus-circle',
        'UPDATE': 'edit',
        'DELETE': 'trash',
        'RESTORE': 'undo',
        'ROLLBACK': 'redo'
      }
      return icons[action] || 'info-circle'
    },
    
    getActionClass(action) {
      const classes = {
        'CREATE': 'is-success',
        'UPDATE': 'is-info',
        'DELETE': 'is-danger',
        'RESTORE': 'is-warning',
        'ROLLBACK': 'is-warning'
      }
      return classes[action] || 'is-grey'
    },
    
    getActionTagClass(action) {
      const classes = {
        'CREATE': 'is-success',
        'UPDATE': 'is-info',
        'DELETE': 'is-danger',
        'RESTORE': 'is-warning',
        'ROLLBACK': 'is-warning'
      }
      return classes[action] || 'is-light'
    }
  }
}
</script>

<style scoped lang="scss">
.audit-drawer {
  position: fixed;
  top: 0;
  right: -600px;
  width: 600px;
  height: 100%;
  z-index: 1000;
  transition: right 0.3s ease;
  
  &.is-open {
    right: 0;
  }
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
  right: -600px;
  width: 600px;
  height: 100%;
  background: white;
  box-shadow: -2px 0 8px rgba(0, 0, 0, 0.2);
  display: flex;
  flex-direction: column;
  z-index: 1001;
  transition: right 0.3s ease;
}

.audit-drawer.is-open .drawer-panel {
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
  padding: 1rem 1.5rem;
  border-top: 1px solid #eee;
  background: #f9f9f9;
}

.timeline {
  position: relative;
  padding-left: 2rem;

  &::before {
    content: '';
    position: absolute;
    left: 0.5rem;
    top: 0;
    bottom: 0;
    width: 2px;
    background: #ddd;
  }
}

.timeline-item {
  position: relative;
  margin-bottom: 2rem;

  &:last-child .timeline-marker::after {
    display: none;
  }
}

.timeline-marker {
  position: absolute;
  left: -1.25rem;
  top: 0;
  width: 2rem;
  height: 2rem;
  border-radius: 50%;
  background: white;
  border: 2px solid #ddd;
  display: flex;
  align-items: center;
  justify-content: center;
  color: white;
  font-size: 0.85rem;

  &.is-success {
    background: #48c774;
    border-color: #48c774;
  }

  &.is-info {
    background: #3273dc;
    border-color: #3273dc;
  }

  &.is-danger {
    background: #f14668;
    border-color: #f14668;
  }

  &.is-warning {
    background: #ffdd57;
    border-color: #ffdd57;
    color: #333;
  }
}

.timeline-content {
  background: #f9f9f9;
  padding: 1rem;
  border-radius: 4px;
  border-left: 3px solid #ddd;

  &:hover {
    background: #f5f5f5;
  }
}

.field {
  margin-bottom: 1rem;

  &:last-child {
    margin-bottom: 0;
  }
}

.textarea[readonly] {
  background-color: #fafafa;
}

.tags {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
}
</style>
