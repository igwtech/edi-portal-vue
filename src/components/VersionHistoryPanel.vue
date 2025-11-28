<template>
  <div class="version-history" :class="{ 'is-open': isOpen }">
    <!-- Backdrop -->
    <div v-if="isOpen" class="history-backdrop" @click="$emit('close')"></div>
    
    <!-- Panel Content -->
    <div class="history-panel">
      <div class="panel-header">
        <div>
          <p class="title is-5">
            <font-awesome-icon icon="code-branch" class="mr-2" />
            Version History
          </p>
          <p class="subtitle is-7" v-if="currentItem">{{ currentItem.code || currentItem.name }}</p>
        </div>
        <button class="delete is-large" @click="$emit('close')"></button>
      </div>

      <div class="panel-body">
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
                v-if="!version.isCurrent"
                class="button is-small is-warning is-light is-fullwidth"
                @click="confirmRestore(version)"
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

      <div class="panel-footer">
        <button class="button is-light is-fullwidth" @click="$emit('close')">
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
  name: 'VersionHistoryPanel',
  props: {
    isOpen: {
      type: Boolean,
      default: false
    },
    versions: {
      type: Array,
      default: () => []
    },
    currentItem: {
      type: Object,
      default: null
    }
  },
  data() {
    return {
      showRestoreConfirm: false,
      selectedVersion: null
    }
  },
  computed: {
    sortedVersions() {
      return [...this.versions].sort((a, b) => {
        // Current version first, then by version number descending
        if (a.isCurrent) return -1
        if (b.isCurrent) return 1
        return b.versionNumber.localeCompare(a.versionNumber)
      })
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
        minute: '2-digit'
      })
    },
    
    formatDate(timestamp) {
      if (!timestamp) return '—'
      const date = new Date(timestamp)
      return date.toLocaleDateString('en-US', {
        year: 'numeric',
        month: '2-digit',
        day: '2-digit'
      })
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
.version-history {
  position: fixed;
  top: 0;
  left: -600px;
  width: 600px;
  height: 100%;
  z-index: 1000;
  transition: left 0.3s ease;
  
  &.is-open {
    left: 0;
  }
}

.history-backdrop {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background: rgba(0, 0, 0, 0.5);
  z-index: 999;
  animation: fadeIn 0.3s ease;
}

.history-panel {
  position: fixed;
  top: 0;
  left: -600px;
  width: 600px;
  height: 100%;
  background: white;
  box-shadow: 2px 0 8px rgba(0, 0, 0, 0.2);
  display: flex;
  flex-direction: column;
  z-index: 1001;
  transition: left 0.3s ease;
}

.version-history.is-open .history-panel {
  left: 0;
}

@keyframes slideInLeft {
  from {
    transform: translateX(-100%);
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

.panel-header {
  padding: 2rem;
  border-bottom: 1px solid #eee;
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  background: linear-gradient(135deg, #f5f7fa 0%, #c3cfe2 100%);
}

.panel-body {
  flex: 1;
  overflow-y: auto;
  padding: 1.5rem;
}

.panel-footer {
  padding: 1rem 1.5rem;
  border-top: 1px solid #eee;
  background: #f9f9f9;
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

.button.is-disabled {
  opacity: 0.5;
  cursor: not-allowed;
}
</style>
