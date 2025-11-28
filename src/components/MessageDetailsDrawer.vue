<template>
  <div v-if="isOpen" class="message-details-drawer-overlay" @click.self="closeDrawer">
    <div class="message-details-drawer">
      <!-- Header -->
      <div class="drawer-header">
        <h2 class="title is-4">
          <font-awesome-icon icon="envelope" class="mr-2" />
          Message Details: {{ message.id }}
        </h2>
        <button class="delete" @click="closeDrawer"></button>
      </div>

      <!-- Content -->
      <div class="drawer-content">
        <!-- Message Overview -->
        <div class="section">
          <h3 class="subtitle is-5">
            <font-awesome-icon icon="info-circle" class="mr-2" />
            Overview
          </h3>
          <div class="columns is-multiline">
            <div class="column is-6">
              <div class="field">
                <label class="label">Message ID</label>
                <p class="control"><input class="input" :value="message.id" readonly></p>
              </div>
            </div>
            <div class="column is-6">
              <div class="field">
                <label class="label">Message Type</label>
                <p class="control">
                  <span class="tag is-info">{{ message.type }}</span>
                </p>
              </div>
            </div>
            <div class="column is-6">
              <div class="field">
                <label class="label">Partner</label>
                <p class="control"><input class="input" :value="message.partner" readonly></p>
              </div>
            </div>
            <div class="column is-6">
              <div class="field">
                <label class="label">Channel</label>
                <p class="control">
                  <span class="tag is-light">{{ message.channel }}</span>
                </p>
              </div>
            </div>
            <div class="column is-6">
              <div class="field">
                <label class="label">Status</label>
                <p class="control">
                  <span class="badge" :class="getStatusClass(message.status)">
                    <font-awesome-icon :icon="getStatusIcon(message.status)" class="mr-1" />
                    {{ message.status }}
                  </span>
                </p>
              </div>
            </div>
            <div class="column is-6">
              <div class="field">
                <label class="label">Timestamp</label>
                <p class="control"><input class="input" :value="formatDateTime(message.timestamp)" readonly></p>
              </div>
            </div>
            <div class="column is-6">
              <div class="field">
                <label class="label">Processing Time</label>
                <p class="control"><input class="input" :value="message.processingTime" readonly></p>
              </div>
            </div>
            <div class="column is-6">
              <div class="field">
                <label class="label">Message Size</label>
                <p class="control"><input class="input" :value="message.size" readonly></p>
              </div>
            </div>
          </div>
        </div>

        <!-- Validation Errors (if failed) -->
        <div v-if="message.status === 'Failed' && message.errors && message.errors.length > 0" class="section">
          <h3 class="subtitle is-5">
            <font-awesome-icon icon="exclamation-triangle" class="mr-2 has-text-danger" />
            Validation Errors
          </h3>
          <div v-for="(error, idx) in message.errors" :key="idx" class="box has-background-danger-light">
            <div class="field">
              <label class="label has-text-danger">
                <font-awesome-icon icon="times-circle" class="mr-1" />
                {{ error.message }}
              </label>
              <p class="help has-text-grey-dark">Field: <strong>{{ error.field }}</strong></p>
            </div>
          </div>
        </div>

        <!-- Transformed Data -->
        <div v-if="message.transformedData" class="section">
          <h3 class="subtitle is-5">
            <font-awesome-icon icon="code" class="mr-2" />
            Transformed Data
          </h3>
          <div class="box has-background-light">
            <pre class="is-size-7"><code>{{ formatJSON(message.transformedData) }}</code></pre>
          </div>
        </div>

        <!-- Edit and Reprocess Section (if failed) -->
        <div v-if="message.status === 'Failed'" class="section">
          <h3 class="subtitle is-5">
            <font-awesome-icon icon="edit" class="mr-2" />
            Edit and Reprocess
          </h3>
          <div class="message is-warning">
            <div class="message-body">
              <font-awesome-icon icon="info-circle" class="mr-1" />
              You can edit the fields that failed validation below and reprocess the message.
            </div>
          </div>

          <!-- Edit Fields -->
          <div v-if="message.errors && message.errors.length > 0" class="mt-4">
            <div v-for="(error, idx) in message.errors" :key="idx" class="field mb-4">
              <label class="label">
                <font-awesome-icon icon="pencil-alt" class="mr-1 has-text-warning" />
                {{ error.field }}
                <span class="tag is-small is-warning ml-2">Failed Validation</span>
              </label>
              <div class="control">
                <textarea 
                  v-model="editData[error.field]"
                  class="textarea is-small"
                  :placeholder="`Original value for ${error.field}`"
                  rows="3"
                ></textarea>
              </div>
              <p class="help has-text-grey">{{ error.message }}</p>
            </div>
          </div>

          <!-- Reprocess Button -->
          <div class="field is-grouped mt-5">
            <div class="control">
              <button 
                @click="reprocessWithEdits"
                :disabled="isReprocessing"
                class="button is-success is-loading"
                :class="{ 'is-loading': isReprocessing }"
              >
                <span class="icon"><font-awesome-icon icon="sync" /></span>
                <span>Reprocess Message</span>
              </button>
            </div>
            <div class="control">
              <button @click="closeDrawer" class="button is-light">Cancel</button>
            </div>
          </div>
        </div>

        <!-- Raw Content -->
        <div class="section">
          <h3 class="subtitle is-5">
            <font-awesome-icon icon="file-alt" class="mr-2" />
            Raw Content
          </h3>
          <div class="box has-background-light">
            <pre class="is-size-7"><code>{{ message.rawData }}</code></pre>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: 'MessageDetailsDrawer',
  props: {
    isOpen: {
      type: Boolean,
      default: false
    },
    message: {
      type: Object,
      default: () => ({})
    }
  },
  data() {
    return {
      editData: {},
      isReprocessing: false
    }
  },
  watch: {
    message(newMessage) {
      // Initialize edit data when message changes
      if (newMessage && newMessage.errors) {
        this.editData = {}
        newMessage.errors.forEach(error => {
          this.editData[error.field] = ''
        })
      }
    }
  },
  methods: {
    closeDrawer() {
      this.$emit('close')
    },
    getStatusClass(status) {
      const classes = {
        'Validated': 'is-success',
        'Failed': 'is-danger',
        'Processing': 'is-warning'
      }
      return classes[status] || 'is-info'
    },
    getStatusIcon(status) {
      const icons = {
        'Validated': 'check-circle',
        'Failed': 'times-circle',
        'Processing': 'hourglass-half'
      }
      return icons[status] || 'info-circle'
    },
    formatDateTime(timestamp) {
      if (!timestamp) return 'N/A'
      const date = new Date(timestamp)
      return date.toLocaleString()
    },
    formatJSON(obj) {
      try {
        return JSON.stringify(obj, null, 2)
      } catch (e) {
        return 'Unable to format JSON'
      }
    },
    async reprocessWithEdits() {
      this.isReprocessing = true
      try {
        // Build request payload
        const payload = {
          content: this.message.rawData,
          partner: this.message.partner,
          channel: this.message.channel,
          fileName: this.message.fileName,
          editedFields: this.editData
        }

        console.log('Reprocessing message:', this.message.id)

        // Call the API to reprocess
        const response = await fetch('/api/ingest', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(payload)
        })

        console.log('Ingest response status:', response.status)
        const result = await response.json()
        console.log('Ingest result:', result)

        // Update message status to Processed
        const updateResponse = await fetch(`/api/messages/${this.message.id}`, {
          method: 'PATCH',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ 
            status: 'Processed',
            lastReprocessedAt: new Date().toISOString()
          })
        })

        console.log('Update response status:', updateResponse.status)
        const updateResult = await updateResponse.json()
        console.log('Update result:', updateResult)
        
        if (updateResult.success) {
          this.$emit('reprocessed', { ...result, messageId: this.message.id })
          
          // Show success notification using simple alert for now
          alert('✓ Message marked as PROCESSED')
          this.closeDrawer()
        } else {
          throw new Error(updateResult.error || 'Failed to update message status')
        }
      } catch (error) {
        console.error('Error reprocessing message:', error)
        alert('✗ Error: ' + error.message)
      } finally {
        this.isReprocessing = false
      }
    }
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

.message-details-drawer-overlay {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background-color: rgba(0, 0, 0, 0.7);
  display: flex;
  justify-content: flex-end;
  z-index: 1000;
  animation: fadeIn 0.3s ease-in-out;
}

@keyframes fadeIn {
  from {
    opacity: 0;
  }
  to {
    opacity: 1;
  }
}

.message-details-drawer {
  width: 600px;
  max-width: 90vw;
  height: 100vh;
  background-color: white;
  display: flex;
  flex-direction: column;
  animation: slideIn 0.3s ease-in-out;
  box-shadow: -2px 0 8px rgba(0, 0, 0, 0.2);
}

@keyframes slideIn {
  from {
    transform: translateX(100%);
  }
  to {
    transform: translateX(0);
  }
}

.drawer-header {
  padding: 1.5rem;
  border-bottom: 1px solid #e8e8e8;
  display: flex;
  justify-content: space-between;
  align-items: center;
  background-color: #fafafa;
}

.drawer-header .title {
  margin: 0;
}

.drawer-content {
  flex: 1;
  overflow-y: auto;
  padding: 0;
}

.drawer-content .section {
  padding: 1.5rem;
  border-bottom: 1px solid #e8e8e8;
}

.drawer-content .section:last-child {
  border-bottom: none;
}

pre {
  background-color: #2b2b2b;
  color: #f8f8f2;
  padding: 1rem;
  border-radius: 4px;
  overflow-x: auto;
}

code {
  font-family: 'Courier New', monospace;
}

@media (max-width: 768px) {
  .message-details-drawer {
    width: 100%;
  }
}
</style>
