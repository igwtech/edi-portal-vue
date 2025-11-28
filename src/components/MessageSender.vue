<template>
  <div class="message-sender">
    <div class="card">
      <header class="card-header has-background-info-light">
        <p class="card-header-title">
          <font-awesome-icon icon="paper-plane" class="mr-2" />
          Send Mapped Messages to Westport
        </p>
      </header>
      <div class="card-content">
        <!-- Message Input -->
        <div class="field mb-5">
          <label class="label">Message Data (JSON)</label>
          <div class="control">
            <textarea
              v-model="messageInput"
              class="textarea is-family-monospace"
              placeholder='{"field1": "value1", "field2": "value2"}'
              rows="8"
            ></textarea>
          </div>
          <p class="help">Enter the message data in JSON format. This will be transformed according to your mapping rules.</p>
        </div>

        <!-- Message Configuration -->
        <div class="columns is-multiline mb-5">
          <div class="column is-6">
            <div class="field">
              <label class="label">System Target</label>
              <div class="control">
                <div class="select is-fullwidth">
                  <select v-model="messageConfig.systemTarget">
                    <option value="">-- Select Target System --</option>
                    <option value="OPUS">OPUS (Port Operations)</option>
                    <option value="SCSS">SCSS (Shipping/Container)</option>
                    <option value="ETP">ETP 3.0 (Enterprise)</option>
                    <option value="Custom">Custom Integration</option>
                  </select>
                </div>
              </div>
            </div>
          </div>

          <div class="column is-6">
            <div class="field">
              <label class="label">Message Priority</label>
              <div class="control">
                <div class="select is-fullwidth">
                  <select v-model="messageConfig.priority">
                    <option value="low">Low</option>
                    <option value="normal" selected>Normal</option>
                    <option value="high">High</option>
                  </select>
                </div>
              </div>
            </div>
          </div>

          <div class="column is-6">
            <div class="field">
              <label class="label">Message Format</label>
              <div class="control">
                <div class="select is-fullwidth">
                  <select v-model="messageConfig.targetFormat">
                    <option value="">-- Select Format --</option>
                    <option value="COPARN">COPARN (Container Announcement)</option>
                    <option value="CODECO">CODECO (Container Movement)</option>
                    <option value="COARRI">COARRI (Arrival Notice)</option>
                    <option value="CUSDEC">CUSDEC (Customs Declaration)</option>
                  </select>
                </div>
              </div>
            </div>
          </div>

          <div class="column is-6">
            <div class="field">
              <label class="label">Delivery Method</label>
              <div class="control">
                <div class="select is-fullwidth">
                  <select v-model="messageConfig.adapter">
                    <option value="">-- Select Method --</option>
                    <option value="api">REST API</option>
                    <option value="sftp">SFTP Upload</option>
                    <option value="email">Email Delivery</option>
                    <option value="db">Database Insert</option>
                    <option value="edi">EDI Network (VAN)</option>
                  </select>
                </div>
              </div>
            </div>
          </div>

          <div class="column is-12">
            <div class="field">
              <label class="checkbox">
                <input type="checkbox" v-model="messageConfig.acknowledgmentRequired">
                Require acknowledgment
              </label>
              <p class="help">Request functional acknowledgment (997) or delivery confirmation</p>
            </div>
          </div>
        </div>

        <!-- Advanced Options -->
        <div class="box has-background-white-bis mb-5">
          <p class="heading is-size-6 mb-3">
            <font-awesome-icon icon="cog" class="mr-2" />
            Advanced Options
          </p>
          <div class="columns is-multiline">
            <div class="column is-6">
              <div class="field">
                <label class="label">Correlation ID (Optional)</label>
                <div class="control">
                  <input
                    type="text"
                    class="input"
                    v-model="messageConfig.correlationId"
                    placeholder="Leave blank to auto-generate"
                  />
                </div>
              </div>
            </div>
            <div class="column is-6">
              <div class="field">
                <label class="label">Batch Size (for SFTP/DB)</label>
                <div class="control">
                  <input
                    type="number"
                    class="input"
                    v-model.number="messageConfig.batchSize"
                    min="1"
                    max="1000"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>

        <!-- Validation & Send -->
        <div class="level">
          <div class="level-left">
            <div class="level-item">
              <button
                @click="validateMessage"
                class="button is-light"
              >
                <span class="icon"><font-awesome-icon icon="check" /></span>
                <span>Validate</span>
              </button>
            </div>
          </div>
          <div class="level-right">
            <div class="level-item">
              <div class="buttons">
                <button
                  @click="resetForm"
                  class="button"
                >
                  Reset
                </button>
                <button
                  @click="sendMessage"
                  :disabled="!isFormValid || sending"
                  :class="{ 'is-loading': sending }"
                  class="button is-success"
                >
                  <span class="icon"><font-awesome-icon icon="paper-plane" /></span>
                  <span>Send Message</span>
                </button>
              </div>
            </div>
          </div>
        </div>

        <!-- Validation Messages -->
        <div v-if="validationResult" class="mt-5">
          <div v-if="validationResult.valid" class="notification is-success is-light">
            <p><strong>✓ Message is valid!</strong></p>
            <p class="is-size-7 mt-2">{{ validationResult.message }}</p>
          </div>
          <div v-else class="notification is-danger is-light">
            <p><strong>✗ Validation failed</strong></p>
            <ul class="is-size-7 mt-2">
              <li v-for="error in validationResult.errors" :key="error">• {{ error }}</li>
            </ul>
          </div>
        </div>

        <!-- Send Result -->
        <div v-if="sendResult" class="mt-5">
          <div v-if="sendResult.success" class="notification is-success is-light">
            <button class="delete" @click="sendResult = null"></button>
            <p><strong>✓ Message sent successfully!</strong></p>
            <div class="content is-size-7 mt-3">
              <p><strong>Message ID:</strong> {{ sendResult.messageId }}</p>
              <p><strong>Correlation ID:</strong> {{ sendResult.correlationId }}</p>
              <p><strong>Tracking ID:</strong> {{ sendResult.trackingId }}</p>
              <p><strong>System Target:</strong> {{ sendResult.systemTarget }}</p>
              <p><strong>Delivery Method:</strong> {{ sendResult.adapter }}</p>
            </div>
          </div>
          <div v-else class="notification is-danger is-light">
            <button class="delete" @click="sendResult = null"></button>
            <p><strong>✗ Error sending message</strong></p>
            <p class="is-size-7 mt-2">{{ sendResult.error }}</p>
          </div>
        </div>
      </div>
    </div>

    <!-- Message Queue Monitor -->
    <div v-if="showQueueMonitor" class="card mt-5">
      <header class="card-header has-background-warning-light">
        <p class="card-header-title">
          <font-awesome-icon icon="list" class="mr-2" />
          Message Queue Monitor
        </p>
      </header>
      <div class="card-content">
        <div class="columns is-multiline mb-4">
          <div class="column is-2">
            <div class="box has-text-centered">
              <p class="heading">{{ queueStats.total }}</p>
              <p class="subtitle is-6">Total</p>
            </div>
          </div>
          <div class="column is-2">
            <div class="box has-text-centered has-background-warning-light">
              <p class="heading">{{ queueStats.pending }}</p>
              <p class="subtitle is-6">Pending</p>
            </div>
          </div>
          <div class="column is-2">
            <div class="box has-text-centered has-background-info-light">
              <p class="heading">{{ queueStats.processing }}</p>
              <p class="subtitle is-6">Processing</p>
            </div>
          </div>
          <div class="column is-2">
            <div class="box has-text-centered has-background-success-light">
              <p class="heading">{{ queueStats.sent }}</p>
              <p class="subtitle is-6">Sent</p>
            </div>
          </div>
          <div class="column is-2">
            <div class="box has-text-centered has-background-danger-light">
              <p class="heading">{{ queueStats.failed }}</p>
              <p class="subtitle is-6">Failed</p>
            </div>
          </div>
          <div class="column is-2">
            <div class="box has-text-centered">
              <p class="heading">{{ queueStats.avgProcessTime }}ms</p>
              <p class="subtitle is-6">Avg Time</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import messageQueue from '@/services/messageQueue'

export default {
  name: 'MessageSender',
  data() {
    return {
      messageInput: '',
      messageConfig: {
        systemTarget: '',
        targetFormat: '',
        adapter: '',
        priority: 'normal',
        acknowledgmentRequired: true,
        correlationId: '',
        batchSize: 1
      },
      validationResult: null,
      sendResult: null,
      sending: false,
      showQueueMonitor: false,
      queueStats: {
        total: 0,
        pending: 0,
        processing: 0,
        sent: 0,
        delivered: 0,
        acknowledged: 0,
        failed: 0,
        avgProcessTime: 0
      }
    }
  },
  computed: {
    isFormValid() {
      return (
        this.messageInput.trim() &&
        this.messageConfig.systemTarget &&
        this.messageConfig.targetFormat &&
        this.messageConfig.adapter &&
        this.validationResult?.valid
      )
    }
  },
  methods: {
    validateMessage() {
      const errors = []

      // Check JSON validity
      let parsedData
      try {
        parsedData = JSON.parse(this.messageInput)
        if (typeof parsedData !== 'object') {
          errors.push('Message data must be a valid JSON object')
        }
      } catch (e) {
        errors.push(`Invalid JSON: ${e.message}`)
        this.validationResult = { valid: false, errors }
        return
      }

      // Check required fields
      if (!this.messageConfig.systemTarget) {
        errors.push('System target is required')
      }
      if (!this.messageConfig.targetFormat) {
        errors.push('Message format is required')
      }
      if (!this.messageConfig.adapter) {
        errors.push('Delivery method is required')
      }

      if (errors.length > 0) {
        this.validationResult = { valid: false, errors }
      } else {
        this.validationResult = {
          valid: true,
          message: `Message ready to send (${Object.keys(parsedData).length} fields)`
        }
      }
    },

    async sendMessage() {
      if (!this.isFormValid) {
        alert('Please validate the message first')
        return
      }

      this.sending = true
      try {
        const parsedData = JSON.parse(this.messageInput)
        
        // Get mapping and transformation config from localStorage
        const mappingDraft = JSON.parse(localStorage.getItem('mappingDraft') || '{}')
        const connectivityConfig = JSON.parse(localStorage.getItem('connectivityConfigs') || '{}')

        // Create message object
        const message = {
          sourceFormat: 'JSON',
          targetFormat: this.messageConfig.targetFormat,
          data: parsedData,
          mappingConfig: mappingDraft.fieldMappings || {},
          transformations: mappingDraft.fieldTransforms || {},
          adapter: this.messageConfig.adapter,
          endpoint: connectivityConfig.endpoint || 'https://api.westport.io/messages',
          credentials: this.getCredentials(connectivityConfig),
          systemTarget: this.messageConfig.systemTarget,
          priority: this.messageConfig.priority,
          correlationId: this.messageConfig.correlationId,
          acknowledgmentRequired: this.messageConfig.acknowledgmentRequired
        }

        // Enqueue and send message
        const queuedMessage = messageQueue.enqueueMessage(message)
        const result = await messageQueue.sendMessage(queuedMessage)

        this.sendResult = {
          success: true,
          messageId: queuedMessage.id,
          correlationId: queuedMessage.correlationId,
          trackingId: result.trackingId,
          systemTarget: result.systemTarget,
          adapter: result.adapter
        }

        // Update queue stats
        this.updateQueueStats()

        // Clear form
        this.messageInput = ''
        this.validationResult = null

      } catch (error) {
        this.sendResult = {
          success: false,
          error: error.message
        }
      } finally {
        this.sending = false
      }
    },

    getCredentials(connectivityConfig) {
      switch (this.messageConfig.adapter) {
        case 'api':
          return {
            apiKey: connectivityConfig.api?.apiKey || 'demo-api-key',
            partnerId: connectivityConfig.api?.partnerId || ''
          }
        case 'sftp':
          return {
            host: connectivityConfig.sftp?.host || 'uat-sftp.westport.io',
            username: connectivityConfig.sftp?.username || '',
            password: connectivityConfig.sftp?.password || '',
            directory: connectivityConfig.sftp?.directory || '/inbox'
          }
        case 'email':
          return {
            senderEmail: connectivityConfig.email?.senderEmail || 'noreply@westport.io',
            recipientEmail: connectivityConfig.email?.recipientEmail || 'messages@westport.io'
          }
        case 'db':
          return {
            database: connectivityConfig.db?.database || 'westport_edic',
            table: connectivityConfig.db?.table || 'messages',
            schema: connectivityConfig.db?.schema || 'public'
          }
        case 'edi':
          return {
            ediId: connectivityConfig.edi?.ediId || '',
            vanProvider: connectivityConfig.edi?.vanProvider || 'Ebridge',
            protocol: connectivityConfig.edi?.protocol || 'AS2'
          }
        default:
          return {}
      }
    },

    updateQueueStats() {
      this.queueStats = messageQueue.getQueueStats()
    },

    resetForm() {
      this.messageInput = ''
      this.messageConfig = {
        systemTarget: '',
        targetFormat: '',
        adapter: '',
        priority: 'normal',
        acknowledgmentRequired: true,
        correlationId: '',
        batchSize: 1
      }
      this.validationResult = null
      this.sendResult = null
    }
  },
  mounted() {
    // Update queue stats periodically
    this.updateQueueStats()
    setInterval(() => {
      this.updateQueueStats()
    }, 5000)
  }
}
</script>

<style scoped>
.message-sender {
  padding: 1rem;
}

.card-header.has-background-info-light {
  background-color: #082b3f !important;
  color: white !important;
}

.card-header.has-background-info-light .card-header-title {
  color: white !important;
}

.box.has-background-info-light {
  background-color: #0a3a52 !important;
  color: white !important;
}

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

.box {
  transition: all 0.3s ease;
}

.box:hover {
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
}

.is-family-monospace {
  font-family: 'Monaco', 'Menlo', 'Ubuntu Mono', monospace;
  font-size: 0.875rem;
}

@media (max-width: 768px) {
  .columns {
    margin-left: -0.75rem;
    margin-right: -0.75rem;
  }

  .column {
    padding: 0.75rem;
  }
}
</style>
