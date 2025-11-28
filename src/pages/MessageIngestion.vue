<template>
  <div class="message-ingestion">
    <nav class="breadcrumb mt-5" aria-label="breadcrumbs">
      <ul>
        <li><router-link to="/dashboard">Dashboard</router-link></li>
        <li class="is-active"><router-link to="/ingestion" aria-current="true">Message Ingestion</router-link></li>
      </ul>
    </nav>

    <div class="columns is-multiline">
      <div class="column is-12">
        <h1 class="title">Message Ingestion</h1>
      </div>
    </div>



    <section class="section pt-0">
      <div class="container">
        <!-- Real-time Monitoring -->
        <div class="card mt-5">
          <header class="card-header">
            <p class="card-header-title">
              <font-awesome-icon icon="chart-line" class="mr-2" />
              Real-time Message Flow
            </p>
            <div class="card-header-icon">
              <button class="button is-small is-light" @click="refreshMonitoring">
                <font-awesome-icon icon="sync" :class="{ 'fa-spin': isRefreshing }" />
              </button>
            </div>
          </header>
          <div class="card-content">
            <div class="columns">
              <div class="column is-3">
                <div class="has-text-centered">
                  <p class="title is-3 status-success">{{ totalMessages }}</p>
                  <p class="subtitle is-6">Total Messages Today</p>
                </div>
              </div>
              <div class="column is-3">
                <div class="has-text-centered">
                  <p class="title is-3 status-success">{{ successfulMessages }}</p>
                  <p class="subtitle is-6">Successfully Processed</p>
                </div>
              </div>
              <div class="column is-3">
                <div class="has-text-centered">
                  <p class="title is-3 status-warning">{{ processingMessages }}</p>
                  <p class="subtitle is-6">Currently Processing</p>
                </div>
              </div>
              <div class="column is-3">
                <div class="has-text-centered">
                  <p class="title is-3 status-danger">{{ failedMessages }}</p>
                  <p class="subtitle is-6">Failed / Requires Attention</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        <!-- Recent Messages -->
        <div class="card mt-5">
          <header class="card-header">
            <p class="card-header-title">
              <font-awesome-icon icon="history" class="mr-2" />
              Recent Message Ingestion Log
            </p>
            <div class="card-header-icon">
              <div class="field has-addons">
                <div class="control">
                  <div class="select is-small">
                    <select v-model="messageFilter">
                      <option value="all">All Messages</option>
                      <option value="success">Successful</option>
                      <option value="failed">Failed</option>
                      <option value="processing">Processing</option>
                    </select>
                  </div>
                </div>
                <div class="control">
                  <button class="button is-small is-light">
                    <font-awesome-icon icon="filter" />
                  </button>
                </div>
              </div>
            </div>
          </header>
          <div class="card-content">
            <div class="table-container">
              <table class="table is-fullwidth is-hoverable">
                <thead>
                  <tr>
                    <th>Message ID</th>
                    <th>Partner</th>
                    <th>Channel</th>
                    <th>Format</th>
                    <th>Authentication</th>
                    <th>Encryption</th>
                    <th>Status</th>
                    <th>Timestamp</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  <tr v-for="message in filteredRecentMessages" :key="message.id">
                    <td><strong>{{ message.id }}</strong></td>
                    <td>{{ message.partner }}</td>
                    <td>
                      <span class="tag" :class="getChannelClass(message.channel)">
                        <font-awesome-icon :icon="getChannelIcon(message.channel)" class="mr-1" />
                        {{ message.channel }}
                      </span>
                    </td>
                    <td>
                      <span class="tag is-light">{{ message.format }}</span>
                    </td>
                    <td>
                      <span class="badge" :class="message.authenticated ? 'is-success' : 'is-danger'">
                        <font-awesome-icon :icon="message.authenticated ? 'check' : 'times'" class="mr-1" />
                        {{ message.authenticated ? 'Verified' : 'Failed' }}
                      </span>
                    </td>
                    <td>
                      <span class="badge" :class="message.encrypted ? 'is-success' : 'is-warning'">
                        <font-awesome-icon :icon="message.encrypted ? 'lock' : 'unlock'" class="mr-1" />
                        {{ message.encrypted ? 'AES-256' : 'None' }}
                      </span>
                    </td>
                    <td>
                      <span class="badge" :class="getStatusClass(message.status)">
                        {{ message.status }}
                      </span>
                    </td>
                    <td>{{ formatTime(message.timestamp) }}</td>
                    <td>
                      <div class="buttons are-small">
                        <button 
                          @click="viewMessageDetails(message)"
                          class="button is-light is-small" 
                          title="View Details"
                        >
                          <font-awesome-icon icon="eye" />
                        </button>
                        <button 
                          v-if="message.status === 'Failed'"
                          @click="reprocessMessage(message.id)"
                          class="button is-light is-small"
                          title="Reprocess"
                        >
                          <font-awesome-icon icon="sync" />
                        </button>
                        <button 
                          v-if="message.status === 'Failed'"
                          @click="sendNotification(message.id)"
                          class="button is-light is-small"
                          title="Send Notification"
                        >
                          <font-awesome-icon icon="bell" />
                        </button>
                      </div>
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Message Details Drawer -->
    <message-details-drawer 
      :isOpen="showDetailsDrawer"
      :message="selectedMessage"
      @close="showDetailsDrawer = false"
      @reprocessed="onMessageReprocessed"
    />
  </div>
</template>

<script>
import { mapState, mapGetters } from 'vuex'
import MessageDetailsDrawer from '../components/MessageDetailsDrawer.vue'

export default {
  name: 'MessageIngestion',
  components: {
    MessageDetailsDrawer
  },
  data() {
    return {
      selectedFile: null,
      filePreview: '',
      uploadForm: {
        partner: '',
        type: '',
        channel: 'FTP'
      },
      isUploading: false,
      isRefreshing: false,
      messageFilter: 'all',
      showDetailsDrawer: false,
      selectedMessage: {}
    }
  },
  computed: {
    ...mapState('partners', ['partners', 'messageTypes']),
    ...mapState('messages', ['messages', 'channels']),
    ...mapGetters('partners', ['activePartners']),
    apiChannels() {
      return this.channels && this.channels.length > 0 ? this.channels : [
        { id: 'FTP', name: 'FTP Upload', icon: 'server', color: 'is-info' },
        { id: 'API', name: 'REST API', icon: 'code', color: 'is-success' },
        { id: 'Email', name: 'Email Attachment', icon: 'envelope', color: 'is-warning' },
        { id: 'DB', name: 'Database', icon: 'database', color: 'is-primary' }
      ]
    },
    recentMessages() {
      // Sort messages by timestamp, newest first
      const sorted = [...this.messages].sort((a, b) => {
        const timeA = new Date(a.timestamp || 0).getTime()
        const timeB = new Date(b.timestamp || 0).getTime()
        return timeB - timeA // Newest first
      })
      
      return sorted.slice(0, 50).map(message => {
        // Map API message format to UI format
        let status = 'Processing'
        if (message.status === 'validated' || message.status === 'Validated') {
          status = 'Validated'
        } else if (message.status === 'failed' || message.status === 'Failed') {
          status = 'Failed'
        } else if (message.status === 'processing' || message.status === 'Processing') {
          status = 'Processing'
        }
        
        const sla = status === 'Failed' ? 'Red' : status === 'Processing' ? 'Amber' : 'Green'
        
        return {
          ...message,
          status: status,
          sla: sla,
          type: message.type || message.messageType || 'Unknown',
          authenticated: message.validationErrors && message.validationErrors.length === 0,
          encrypted: true,
          format: message.type || message.messageType || 'UNKNOWN',
          timestamp: message.timestamp || new Date().toISOString()
        }
      })
    },
    filteredRecentMessages() {
      if (this.messageFilter === 'all') return this.recentMessages
      
      const statusMap = {
        'success': ['Validated'],
        'failed': ['Failed'],
        'processing': ['Processing']
      }
      
      return this.recentMessages.filter(msg => 
        statusMap[this.messageFilter]?.includes(msg.status)
      )
    },
    canUpload() {
      return this.selectedFile && 
             this.uploadForm.partner && 
             this.uploadForm.type
    },
    totalMessages() {
      return this.recentMessages.length
    },
    successfulMessages() {
      return this.recentMessages.filter(m => ['Validated', 'Green'].includes(m.status)).length
    },
    processingMessages() {
      return this.recentMessages.filter(m => ['Processing', 'Amber'].includes(m.status)).length
    },
    failedMessages() {
      return this.recentMessages.filter(m => ['Failed', 'Red'].includes(m.status)).length
    }
  },
  methods: {
    handleDrop(event) {
      const files = event.dataTransfer.files
      if (files.length > 0) {
        this.selectFile(files[0])
      }
    },
    
    handleFileSelect(event) {
      const files = event.target.files
      if (files.length > 0) {
        this.selectFile(files[0])
      }
    },
    
    selectFile(file) {
      this.selectedFile = file
      
      // Read file content for preview
      const reader = new FileReader()
      reader.onload = (e) => {
        this.filePreview = e.target.result.substring(0, 1000) // First 1000 chars
        if (e.target.result.length > 1000) {
          this.filePreview += '\n\n... (truncated)'
        }
      }
      reader.readAsText(file)
    },
    
    async uploadMessage() {
      this.isUploading = true
      try {
        // Read file content
        const fileContent = await new Promise((resolve, reject) => {
          const reader = new FileReader()
          reader.onload = (e) => resolve(e.target.result)
          reader.onerror = reject
          reader.readAsText(this.selectedFile)
        })
        
        // Call /api/ingest endpoint directly
        const response = await fetch('http://localhost:3001/api/ingest', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            content: fileContent,
            partner: this.uploadForm.partner,
            channel: this.uploadForm.channel,
            fileName: this.selectedFile.name
          })
        })
        
        if (!response.ok) {
          throw new Error(`Upload failed: ${response.statusText}`)
        }
        
        const result = await response.json()
        
        // Refresh messages from store
        await this.$store.dispatch('messages/fetchMessages')
        
        // Show result notification
        this.$store.dispatch('addNotification', {
          type: result.success ? 'success' : 'warning',
          message: result.success 
            ? `Message ${result.messageId} processed successfully` 
            : `Message ${result.messageId} processed with validation errors - check Validation Console`
        })
        
        // Reset form
        this.resetForm()
      } catch (error) {
        this.$store.dispatch('addNotification', {
          type: 'error',
          message: `Upload error: ${error.message}`
        })
      } finally {
        this.isUploading = false
      }
    },
    
    async reprocessMessage(messageId) {
      try {
        const result = await this.$store.dispatch('messages/reprocessMessage', messageId)
        if (result.success) {
          this.$store.dispatch('addNotification', {
            type: 'success',
            message: 'Message reprocessed successfully'
          })
        } else {
          this.$store.dispatch('addNotification', {
            type: 'error',
            message: 'Failed to reprocess message: ' + (result.error || 'Unknown error')
          })
        }
      } catch (error) {
        this.$store.dispatch('addNotification', {
          type: 'error',
          message: 'Error reprocessing message: ' + error.message
        })
      }
    },
    
    resetForm() {
      this.selectedFile = null
      this.filePreview = ''
      this.uploadForm = {
        partner: '',
        type: '',
        channel: 'FTP'
      }
      this.$refs.fileInput.value = ''
    },

    getStatusClass(status) {
      switch (status) {
        case 'Validated': 
        case 'Green': return 'has-background-success has-text-white'
        case 'Failed': 
        case 'Red': return 'has-background-danger has-text-white'
        case 'Processing': 
        case 'Amber': return 'has-background-warning has-text-dark'
        default: return 'has-background-light has-text-dark'
      }
    },
    
    getChannelClass(channel) {
      switch (channel) {
        case 'FTP': return 'has-background-info has-text-white'
        case 'API': return 'has-background-success has-text-white'
        case 'Email': return 'has-background-warning has-text-dark'
        case 'DB': return 'has-background-primary has-text-white'
        default: return 'has-background-light has-text-dark'
      }
    },
    
    getChannelIcon(channel) {
      const channelInfo = this.apiChannels.find(c => c.id === channel)
      return channelInfo ? channelInfo.icon : 'network-wired'
    },
    
    formatTime(timestamp) {
      return new Date(timestamp).toLocaleString()
    },
    
    formatFileSize(bytes) {
      if (bytes === 0) return '0 B'
      const k = 1024
      const sizes = ['B', 'KB', 'MB', 'GB']
      const i = Math.floor(Math.log(bytes) / Math.log(k))
      return parseFloat((bytes / Math.pow(k, i)).toFixed(1)) + ' ' + sizes[i]
    },
    
    async refreshMonitoring() {
      this.isRefreshing = true
      try {
        await this.$store.dispatch('messages/fetchMessages')
        await new Promise(resolve => setTimeout(resolve, 1000)) // Simulate processing time
      } finally {
        this.isRefreshing = false
      }
    },
    
    generateMessageId() {
      return 'MSG-' + Date.now().toString().slice(-8)
    },
    
    getRandomFormat() {
      const formats = ['EDIFACT', 'X12', 'XML', 'JSON', 'CSV']
      return formats[Math.floor(Math.random() * formats.length)]
    },
    
    getChannelStatusClass(status) {
      switch (status) {
        case 'Green': return 'has-background-success-light'
        case 'Amber': return 'has-background-warning-light'
        case 'Red': return 'has-background-danger-light'
        default: return 'has-background-light'
      }
    },
    
    getStepClass(status) {
      switch (status) {
        case 'Green': return 'has-text-success'
        case 'Amber': return 'has-text-warning'
        case 'Red': return 'has-text-danger'
        default: return 'has-text-grey'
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

    viewMessageDetails(message) {
      this.selectedMessage = message
      this.showDetailsDrawer = true
    },

    async sendNotification(messageId) {
      const message = this.messages.find(m => m.id === messageId)
      if (!message) return

      try {
        // Send notification to partner about the failed message
        const response = await fetch('/api/notifications', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            type: 'message_failed',
            messageId: messageId,
            partner: message.partner,
            errors: message.errors,
            subject: `Message Processing Failed: ${messageId}`,
            body: `Your message ${messageId} failed validation. Details: ${message.errors.map(e => e.message).join('; ')}`
          })
        })

        if (response.ok) {
          this.$buefy.toast.open({
            message: '✓ Notification sent to partner',
            type: 'is-success',
            duration: 3000
          })
        } else {
          throw new Error('Failed to send notification')
        }
      } catch (error) {
        this.$buefy.toast.open({
          message: '✗ Error sending notification: ' + error.message,
          type: 'is-danger',
          duration: 4000
        })
      }
    },

    async onMessageReprocessed(result) {
      // Refresh messages list
      try {
        await this.$store.dispatch('messages/fetchMessages')
        
        this.$store.dispatch('addNotification', {
          type: 'success',
          message: '✓ Message reprocessed and status updated to PROCESSED'
        })
      } catch (error) {
        console.error('Error refreshing messages:', error)
      }
    }
  },
  
  async mounted() {
    await Promise.all([
      this.$store.dispatch('partners/fetchPartners'),
      this.$store.dispatch('messages/fetchMessages')
    ])
  }
}
</script>

<style scoped>
.upload-zone {
  border: 3px dashed #dbdbdb;
  border-radius: 8px;
  padding: 2rem;
  text-align: center;
  cursor: pointer;
  transition: all 0.3s ease;
}

.upload-zone:hover {
  border-color: #3298dc;
  background-color: #f8f9fa;
}

.upload-content {
  pointer-events: none;
}

.message-preview {
  background-color: #f5f5f5;
  padding: 1rem;
  border-radius: 4px;
  font-size: 0.8rem;
  max-height: 400px;
  overflow-y: auto;
  white-space: pre-wrap;
}

.channel-status {
  padding: 1rem;
  border-radius: 8px;
  margin-bottom: 0.5rem;
  border: 1px solid #e0e0e0;
  transition: all 0.3s ease;
}

.channel-status:hover {
  transform: translateY(-2px);
  box-shadow: 0 4px 8px rgba(0,0,0,0.1);
}

.processing-steps {
  display: flex;
  flex-direction: column;
  gap: 1rem;
}

.step-item {
  display: flex;
  align-items: center;
  gap: 1rem;
  padding: 0.75rem;
  border-radius: 6px;
  border: 1px solid #e0e0e0;
  background-color: #fafafa;
}

.step-indicator {
  width: 40px;
  height: 40px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  background-color: white;
  border: 2px solid #e0e0e0;
}

.step-content {
  flex: 1;
}

.normalization-info {
  text-align: center;
}

.json-preview {
  background-color: #f5f5f5;
  border-radius: 6px;
  padding: 1rem;
  text-align: left;
  border: 1px solid #e0e0e0;
}

.json-preview pre {
  margin: 0;
  background: none;
  color: #363636;
}

.canonical-model {
  background-color: #f0f8ff;
  padding: 1rem;
  border-radius: 6px;
  border: 1px solid #b3d9ff;
}

.badge.is-small {
  font-size: 0.65rem;
  padding: 0.2rem 0.4rem;
}

.table th {
  background-color: #f5f5f5;
  font-weight: 600;
  border-bottom: 2px solid #dbdbdb;
}

.table tr:hover {
  background-color: #f8f9fa;
}

.media {
  align-items: center;
}

.media-left {
  margin-right: 0.75rem;
}

.media-content {
  overflow: visible;
}

.channel-status-table .table td {
  vertical-align: middle;
  padding: 1rem 0.75rem;
}

.channel-status-table .table td:first-child {
  min-width: 150px;
}

@media (max-width: 768px) {
  .channel-status {
    margin-bottom: 1rem;
  }
  
  .step-item {
    flex-direction: column;
    text-align: center;
  }
  
  .table-container {
    overflow-x: auto;
  }
}
</style>