<template>
  <div class="config-details-drawer" :class="{ 'is-open': isOpen }">
    <!-- Backdrop -->
    <div v-if="isOpen" class="drawer-backdrop" @click="closeDrawer"></div>
    
    <!-- Drawer Content -->
    <div class="drawer-panel">
      <div class="drawer-header">
        <div>
          <p class="title is-5">
            <font-awesome-icon icon="info-circle" class="mr-2" />
            Configuration Details
          </p>
          <p class="subtitle is-7" v-if="item">{{ item?.code || item?.name || '—' }}</p>
        </div>
        <button class="delete is-large" @click="closeDrawer"></button>
      </div>

      <!-- Tabs Navigation -->
      <div class="tabs is-boxed drawer-tabs" v-if="item">
        <ul>
          <li :class="{ 'is-active': activeTab === 'details' }">
            <a @click="activeTab = 'details'">
              <font-awesome-icon icon="list" class="mr-1" />
              Details
            </a>
          </li>
          <li :class="{ 'is-active': activeTab === 'audit' }">
            <a @click="activeTab = 'audit'">
              <font-awesome-icon icon="history" class="mr-1" />
              Audit Trail
            </a>
          </li>
          <li :class="{ 'is-active': activeTab === 'versions' }">
            <a @click="activeTab = 'versions'">
              <font-awesome-icon icon="code-branch" class="mr-1" />
              Versions
            </a>
          </li>
        </ul>
      </div>

      <div class="drawer-body" v-if="item">
        <!-- Details Tab -->
        <div v-show="activeTab === 'details'" class="tab-content">
          <div class="content-section">
            <div class="box">
              <p class="heading">Configuration Information</p>
              
              <div class="info-grid">
                <div class="info-row">
                  <label>Code:</label>
                  <span class="value">{{ item?.code || '—' }}</span>
                </div>
                <div class="info-row">
                  <label>Description:</label>
                  <span class="value">{{ item?.description || '—' }}</span>
                </div>
                <div class="info-row">
                  <label>Status:</label>
                  <span class="value">
                    <span class="tag" :class="item?.status === 'Active' ? 'is-success' : 'is-warning'">
                      {{ item?.status || '—' }}
                    </span>
                  </span>
                </div>
                <div class="info-row">
                  <label>Created By:</label>
                  <span class="value">{{ item?.createdBy || '—' }}</span>
                </div>
                <div class="info-row">
                  <label>Created At:</label>
                  <span class="value">{{ formatDate(item?.createdAt) }}</span>
                </div>
                <div v-if="item?.lastModifiedBy" class="info-row">
                  <label>Last Modified By:</label>
                  <span class="value">{{ item?.lastModifiedBy }}</span>
                </div>
                <div v-if="item?.lastModifiedAt" class="info-row">
                  <label>Last Modified At:</label>
                  <span class="value">{{ formatDate(item?.lastModifiedAt) }}</span>
                </div>
                <div v-if="item?.versions" class="info-row">
                  <label>Total Versions:</label>
                  <span class="value">{{ item?.versions }}</span>
                </div>
              </div>
            </div>

            <!-- Action Buttons -->
            <div class="action-buttons mt-4">
              <button 
                v-if="canEdit"
                class="button is-info is-fullwidth mb-2"
                @click="editItem"
              >
                <font-awesome-icon icon="edit" class="mr-2" />
                Edit Configuration
              </button>
              <button 
                v-else
                class="button is-grey is-fullwidth mb-2 is-disabled"
                title="Access restricted – contact Administrator"
              >
                <font-awesome-icon icon="edit" class="mr-2" />
                Edit Configuration
              </button>

              <button 
                v-if="canEdit && item?.status === 'Active'"
                class="button is-danger is-fullwidth"
                @click="deleteItem"
              >
                <font-awesome-icon icon="trash" class="mr-2" />
                Delete Configuration
              </button>
              <button 
                v-else
                class="button is-grey is-fullwidth is-disabled"
                title="Only active configurations can be deleted"
              >
                <font-awesome-icon icon="trash" class="mr-2" />
                Delete Configuration
              </button>
            </div>
          </div>
        </div>

        <!-- Audit Trail Tab -->
        <div v-show="activeTab === 'audit'" class="tab-content">
          <div class="content-section">
            <p class="heading mb-3">
              <font-awesome-icon icon="clipboard-list" class="mr-2" />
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
                    <span class="ml-2 is-size-7">{{ log.field }}</span>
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
        </div>

        <!-- Versions Tab -->
        <div v-show="activeTab === 'versions'" class="tab-content">
          <div class="content-section">
            <p class="heading mb-3">
              <font-awesome-icon icon="code-branch" class="mr-2" />
              Version History
            </p>

            <div v-if="versions.length === 0" class="has-text-grey-light has-text-centered py-5">
              <p>
                <font-awesome-icon icon="inbox" class="mr-2" />
                No version history available
              </p>
            </div>

            <div v-else class="versions-list">
              <div v-for="(version, idx) in sortedVersions" :key="version.versionId" class="version-card">
                <!-- Version Header -->
                <div class="version-header" :class="version.isCurrent ? 'is-current' : ''">
                  <div class="version-badge">
                    <span class="tag is-info">{{ version.versionNumber }}</span>
                    <span v-if="version.isCurrent" class="tag is-success ml-2">Current</span>
                  </div>
                  <div class="version-meta">
                    <p class="is-size-7">
                      <strong>Created:</strong> {{ formatTimestamp(version.createdAt) }}
                    </p>
                    <p class="is-size-7">
                      <strong>By:</strong> {{ version.createdBy }}
                    </p>
                  </div>
                </div>

                <!-- Version Details -->
                <div class="version-body">
                  <p class="heading is-size-7">Changes in this version:</p>
                  <div v-for="change in version.changes" :key="`${change.field}`" class="change-item">
                    <p class="is-size-7">
                      <strong>{{ change.field }}:</strong>
                      <span v-if="change.oldValue" class="has-text-danger">{{ change.oldValue }}</span>
                      <font-awesome-icon icon="arrow-right" class="mx-2" />
                      <span class="has-text-success">{{ change.newValue }}</span>
                    </p>
                  </div>
                </div>

                <!-- Version Actions -->
                <div class="version-footer">
                  <button 
                    v-if="!version.isCurrent && canEdit"
                    class="button is-small is-warning is-light is-fullwidth"
                    @click="confirmRestore(version)"
                  >
                    <font-awesome-icon icon="undo" class="mr-1" />
                    Restore to {{ version.versionNumber }}
                  </button>
                  <button 
                    v-else-if="!version.isCurrent && !canEdit"
                    class="button is-small is-grey is-light is-fullwidth is-disabled"
                    title="Access restricted – contact Administrator"
                  >
                    <font-awesome-icon icon="undo" class="mr-1" />
                    Restore to {{ version.versionNumber }}
                  </button>
                  <button 
                    v-else
                    class="button is-small is-grey is-light is-fullwidth is-disabled"
                  >
                    <font-awesome-icon icon="check" class="mr-1" />
                    Current Version
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div class="drawer-footer">
        <button class="button is-light is-fullwidth" @click="closeDrawer">
          <font-awesome-icon icon="times" class="mr-1" />
          Close
        </button>
      </div>
    </div>

    <!-- Restore Confirmation Modal -->
    <div class="modal" :class="{ 'is-active': showRestoreConfirm }">
      <div class="modal-background" @click="showRestoreConfirm = false"></div>
      <div class="modal-card">
        <header class="modal-header has-background-warning">
          <p class="modal-card-title has-text-white">
            <font-awesome-icon icon="exclamation-triangle" class="mr-2" />
            Confirm Restore
          </p>
          <button class="delete" @click="showRestoreConfirm = false"></button>
        </header>
        <section class="modal-card-body">
          <p>
            You're restoring <strong>{{ selectedVersion?.versionNumber }}</strong> 
            (created on {{ formatDate(selectedVersion?.createdAt) }}).
          </p>
          <p class="mt-3">
            A new version will be created automatically to preserve the complete change lineage.
          </p>
        </section>
        <footer class="modal-card-foot">
          <button class="button" @click="showRestoreConfirm = false">Cancel</button>
          <button class="button is-warning" @click="performRestore">
            <font-awesome-icon icon="undo" class="mr-1" />
            Confirm Restore
          </button>
        </footer>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: 'ConfigurationDetailsDrawer',
  props: {
    isOpen: {
      type: Boolean,
      default: false
    },
    item: {
      type: Object,
      default: null
    },
    auditLogs: {
      type: Array,
      default: () => []
    },
    versions: {
      type: Array,
      default: () => []
    },
    canEdit: {
      type: Boolean,
      default: true
    }
  },
  data() {
    return {
      activeTab: 'details',
      showRestoreConfirm: false,
      selectedVersion: null
    }
  },
  computed: {
    sortedVersions() {
      if (!this.versions || this.versions.length === 0) return []
      return [...this.versions].sort((a, b) => {
        if (a.isCurrent) return -1
        if (b.isCurrent) return 1
        return b.versionNumber.localeCompare(a.versionNumber)
      })
    }
  },
  methods: {
    formatDate(date) {
      if (!date) return '—'
      return new Date(date).toLocaleString('en-US', { 
        year: 'numeric', 
        month: '2-digit', 
        day: '2-digit',
        hour: '2-digit',
        minute: '2-digit'
      })
    },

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
    },

    closeDrawer() {
      this.activeTab = 'details'
      this.$emit('close')
    },

    editItem() {
      this.$emit('edit', this.item)
    },

    deleteItem() {
      if (this.item && confirm(`Are you sure you want to delete ${this.item.code}?`)) {
        this.$emit('delete', this.item)
      }
    },

    confirmRestore(version) {
      this.selectedVersion = version
      this.showRestoreConfirm = true
    },

    performRestore() {
      if (this.selectedVersion) {
        this.$emit('restore', this.selectedVersion.versionId)
        this.showRestoreConfirm = false
      }
    }
  }
}
</script>

<style scoped lang="scss">
.config-details-drawer {
  position: fixed;
  top: 0;
  right: -700px;
  width: 700px;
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
  right: -700px;
  width: 700px;
  height: 100%;
  background: white;
  box-shadow: -2px 0 8px rgba(0, 0, 0, 0.2);
  display: flex;
  flex-direction: column;
  z-index: 1001;
  transition: right 0.3s ease;
}

.config-details-drawer.is-open .drawer-panel {
  right: 0;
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

.drawer-tabs {
  padding: 1rem 1.5rem 0 1.5rem;
  border-bottom: 1px solid #eee;
  margin: 0;
  
  ul {
    border-bottom: none;
  }
}

.drawer-body {
  flex: 1;
  overflow-y: auto;
  padding: 0;
}

.tab-content {
  padding: 1.5rem;
  animation: fadeIn 0.2s ease;
}

.content-section {
  width: 100%;
}

.drawer-footer {
  padding: 1rem 1.5rem;
  border-top: 1px solid #eee;
  background: #f9f9f9;
}

.info-grid {
  display: flex;
  flex-direction: column;
  gap: 1rem;
}

.info-row {
  display: grid;
  grid-template-columns: 150px 1fr;
  gap: 1rem;
  padding-bottom: 1rem;
  border-bottom: 1px solid #f0f0f0;

  &:last-child {
    border-bottom: none;
  }

  label {
    font-weight: 600;
    color: #363636;
  }

  .value {
    color: #555;
    word-break: break-word;
  }
}

.action-buttons {
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
}

.button.is-disabled {
  opacity: 0.6;
  cursor: not-allowed;
  pointer-events: none;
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

.versions-list {
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
}

.version-card {
  border: 1px solid #e8e8e8;
  border-radius: 4px;
  overflow: hidden;
  transition: box-shadow 0.3s ease;

  &:hover {
    box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
  }

  &.is-current {
    border-color: #48c774;
    background: #f0fff4;
  }
}

.version-header {
  padding: 1rem;
  background: #f9f9f9;
  border-bottom: 1px solid #e8e8e8;
  display: flex;
  justify-content: space-between;
  align-items: center;

  &.is-current {
    background: #f0fff4;
  }
}

.version-badge {
  display: flex;
  gap: 0.5rem;
  align-items: center;
}

.version-meta {
  text-align: right;
}

.version-body {
  padding: 1rem;
  background: white;
}

.change-item {
  padding: 0.5rem 0;
  border-bottom: 1px solid #f0f0f0;

  &:last-child {
    border-bottom: none;
  }
}

.version-footer {
  padding: 1rem;
  background: #f9f9f9;
  border-top: 1px solid #e8e8e8;
}

.modal-card-foot {
  padding: 1rem;
  border-top: 1px solid #ddd;
  display: flex;
  justify-content: flex-end;
  gap: 0.5rem;
}
</style>
