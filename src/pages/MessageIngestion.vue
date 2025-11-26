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

    <!-- Channel Status Overview -->
    <div class="columns is-multiline mb-5">
      <div class="column is-12">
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

    <section class="section pt-0">
      <div class="container">
        <div class="columns">
          <!-- Processing Pipeline -->
          <div class="column is-4">
            <div class="card">
              <header class="card-header">
                <p class="card-header-title">
                  <font-awesome-icon icon="cogs" class="mr-2" />
                  Processing Pipeline
                </p>
              </header>
              <div class="card-content">
                <div class="processing-steps">
                  <div v-for="step in processingSteps" :key="step.id" class="step-item">
                    <div class="step-indicator">
                      <font-awesome-icon :icon="step.icon" :class="getStepClass(step.status)" />
                    </div>
                    <div class="step-content">
                      <p class="has-text-weight-bold">{{ step.name }}</p>
                      <p class="is-size-7">{{ step.description }}</p>
                      <span class="badge is-small" :class="getStatusClass(step.status)">
                        {{ step.status }}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <!-- Upload Zone -->
          <div class="column is-4">
            <div class="card">
              <header class="card-header">
                <p class="card-header-title">
                  <font-awesome-icon icon="upload" class="mr-2" />
                  Manual Upload
                </p>
              </header>
              <div class="card-content">
                <div 
                  class="upload-zone"
                  @dragover.prevent
                  @drop.prevent="handleDrop"
                  @click="$refs.fileInput.click()"
                >
                  <div class="upload-content">
                    <font-awesome-icon icon="file-upload" size="2x" class="has-text-grey-light mb-3" />
                    <p class="title is-6">Drop files here or click to browse</p>
                    <p class="subtitle is-7">EDIFACT, X12, XML, JSON, CSV</p>
                  </div>
                  <input 
                    ref="fileInput"
                    type="file"
                    @change="handleFileSelect"
                    style="display: none"
                    accept=".edi,.xml,.json,.txt,.csv"
                  >
                </div>

                <div v-if="selectedFile" class="mt-4">
                  <div class="field">
                    <label class="label">Selected File</label>
                    <div class="control">
                      <input class="input" :value="selectedFile.name" readonly>
                    </div>
                  </div>

                  <div class="field">
                    <label class="label">Partner</label>
                    <div class="control">
                      <div class="select is-fullwidth">
                        <select v-model="uploadForm.partner">
                          <option value="">Select Partner</option>
                          <option v-for="partner in activePartners" :key="partner.id" :value="partner.name">
                            {{ partner.name }}
                          </option>
                        </select>
                      </div>
                    </div>
                  </div>

                  <div class="field">
                    <label class="label">Message Type</label>
                    <div class="control">
                      <div class="select is-fullwidth">
                        <select v-model="uploadForm.type">
                          <option value="">Select Type</option>
                          <option v-for="type in messageTypes" :key="type.code" :value="type.code">
                            {{ type.code }} - {{ type.name }}
                          </option>
                        </select>
                      </div>
                    </div>
                  </div>

                  <div class="field">
                    <div class="control">
                      <button 
                        @click="uploadMessage"
                        class="button is-primary is-fullwidth"
                        :disabled="!canUpload || isUploading"
                      >
                        <font-awesome-icon v-if="isUploading" icon="sync" spin class="mr-2" />
                        {{ isUploading ? 'Processing...' : 'Process Message' }}
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <!-- Message Normalization -->
          <div class="column is-4">
            <div class="card">
              <header class="card-header">
                <p class="card-header-title">
                  <font-awesome-icon icon="exchange-alt" class="mr-2" />
                  Message Normalization
                </p>
              </header>
              <div class="card-content">
                <div class="normalization-info">
                  <div class="field">
                    <label class="label">Source Format</label>
                    <div class="control">
                      <div class="select is-fullwidth">
                        <select v-model="normalizationDemo.sourceFormat">
                          <option v-for="format in supportedFormats" :key="format.code" :value="format.code">
                            {{ format.name }}
                          </option>
                        </select>
                      </div>
                    </div>
                  </div>
                  
                  <div class="has-text-centered my-3">
                    <font-awesome-icon icon="arrow-down" class="has-text-primary" />
                  </div>
                  
                  <div class="canonical-model">
                    <p class="has-text-weight-bold mb-2">Canonical JSON Model</p>
                    <div class="json-preview">
                      <pre class="is-size-7">{
  "messageId": "{{ generateMessageId() }}",
  "source": "{{ normalizationDemo.sourceFormat }}",
  "partner": "{{ uploadForm.partner || 'Selected Partner' }}",
  "timestamp": "{{ new Date().toISOString() }}",
  "authentication": "verified",
  "encryption": "AES-256",
  "normalizedData": { ... }
}</pre>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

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
                        <button class="button is-light is-small" title="View Details">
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
  </div>
</template>

<script>
import { mapState, mapGetters } from 'vuex'

export default {
  name: 'MessageIngestion',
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
      isRefreshingChannels: false,
      messageFilter: 'all',
      normalizationDemo: {
        sourceFormat: 'EDIFACT'
      },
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
      processingSteps: [
        { id: 1, name: 'Authentication', icon: 'user-check', status: 'Green', description: 'Partner identity verification' },
        { id: 2, name: 'Encryption Check', icon: 'lock', status: 'Green', description: 'Message security validation' },
        { id: 3, name: 'Format Detection', icon: 'search', status: 'Green', description: 'Auto-detect message format' },
        { id: 4, name: 'Normalization', icon: 'exchange-alt', status: 'Green', description: 'Convert to canonical JSON' },
        { id: 5, name: 'Validation', icon: 'check-circle', status: 'Green', description: 'Business rule validation' },
        { id: 6, name: 'Logging', icon: 'clipboard-list', status: 'Green', description: 'Audit trail creation' }
      ],
      supportedFormats: [
        { code: 'EDIFACT', name: 'UN/EDIFACT' },
        { code: 'X12', name: 'ANSI X12' },
        { code: 'XML', name: 'XML Document' },
        { code: 'JSON', name: 'JSON Object' },
        { code: 'CSV', name: 'Comma Separated Values' },
        { code: 'FLAT', name: 'Fixed Width / Flat File' }
      ]
    }
  },
  computed: {
    ...mapState('partners', ['partners', 'messageTypes']),
    ...mapState('messages', ['messages', 'channels']),
    ...mapGetters('partners', ['activePartners']),
    recentMessages() {
      return this.messages.slice(0, 20).map(message => ({
        ...message,
        authenticated: Math.random() > 0.1, // 90% success rate
        encrypted: Math.random() > 0.05, // 95% encrypted
        format: this.getRandomFormat()
      }))
    },
    filteredRecentMessages() {
      if (this.messageFilter === 'all') return this.recentMessages
      
      const statusMap = {
        'success': ['Validated', 'Green'],
        'failed': ['Failed', 'Red'],
        'processing': ['Processing', 'Amber']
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
        const messageData = {
          ...this.uploadForm,
          fileName: this.selectedFile.name,
          size: this.formatFileSize(this.selectedFile.size),
          content: this.filePreview
        }
        
        const result = await this.$store.dispatch('messages/uploadMessage', messageData)
        
        if (result.success) {
          this.resetForm()
          this.$store.dispatch('addNotification', {
            type: 'success',
            message: 'Message uploaded successfully'
          })
        }
      } catch (error) {
        this.$store.dispatch('addNotification', {
          type: 'error',
          message: 'Failed to upload message'
        })
      } finally {
        this.isUploading = false
      }
    },
    
    async reprocessMessage(messageId) {
      await this.$store.dispatch('messages/reprocessMessage', messageId)
      this.$store.dispatch('addNotification', {
        type: 'info',
        message: 'Message queued for reprocessing'
      })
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
      const channelInfo = this.channels.find(c => c.id === channel)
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
    
    getStatusIcon(status) {
      switch (status) {
        case 'Green': return 'check-circle'
        case 'Amber': return 'exclamation-triangle'
        case 'Red': return 'times-circle'
        default: return 'question-circle'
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