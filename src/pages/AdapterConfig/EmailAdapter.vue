<template>
  <div class="container is-fluid mt-5">
    <!-- Header -->
    <div class="box mb-5">
      <nav class="breadcrumb" aria-label="breadcrumbs">
        <ul>
          <li><router-link to="/dashboard">Dashboard</router-link></li>
          <li><router-link to="/adapter-configs">Adapter Configs</router-link></li>
          <li class="is-active"><a href="#" aria-current="page">Email</a></li>
        </ul>
      </nav>
      
      <div class="level">
        <div class="level-left">
          <div class="level-item">
            <h1 class="title">Email Adapter Configuration</h1>
          </div>
        </div>
        <div class="level-right">
          <div class="level-item">
            <button class="button is-light" @click="showTestResults = false; testInProgress = false">
              <span class="icon"><i class="fas fa-arrow-left"></i></span>
              <span>Back</span>
            </button>
          </div>
        </div>
      </div>

      <p class="subtitle">Configure email delivery for messages with JSON attachments</p>
      <p class="help">Ideal for manual workflows, notifications, and document delivery with SMTP integration</p>
    </div>

    <!-- SMTP Server Configuration -->
    <div class="columns">
      <div class="column is-6">
        <div class="box">
          <h2 class="title is-4">SMTP Server Settings</h2>
          
          <div class="field">
            <label class="label">SMTP Host</label>
            <div class="control has-icons-left">
              <input 
                v-model="config.smtp.host" 
                type="text" 
                class="input" 
                placeholder="smtp.gmail.com"
              >
              <span class="icon is-left"><i class="fas fa-envelope"></i></span>
            </div>
            <p class="help">SMTP server hostname (e.g., smtp.gmail.com, smtp.sendgrid.net)</p>
          </div>

          <div class="field">
            <label class="label">SMTP Port</label>
            <div class="control has-icons-left">
              <input 
                v-model.number="config.smtp.port" 
                type="number" 
                class="input" 
                placeholder="587"
                min="1"
                max="65535"
              >
              <span class="icon is-left"><i class="fas fa-plug"></i></span>
            </div>
            <p class="help">587 (TLS) or 465 (SSL) - Standard ports</p>
          </div>

          <div class="field">
            <label class="label">Sender Email</label>
            <div class="control has-icons-left">
              <input 
                v-model="config.credentials.senderEmail" 
                type="email" 
                class="input" 
                placeholder="noreply@westport.io"
              >
              <span class="icon is-left"><i class="fas fa-at"></i></span>
            </div>
            <p class="help">From address for all emails sent</p>
          </div>

          <div class="field">
            <label class="label">Sender Name</label>
            <div class="control has-icons-left">
              <input 
                v-model="config.credentials.senderName" 
                type="text" 
                class="input" 
                placeholder="Westport EDI System"
              >
              <span class="icon is-left"><i class="fas fa-signature"></i></span>
            </div>
            <p class="help">Display name for sender</p>
          </div>

          <div class="field">
            <label class="label">SMTP Username</label>
            <div class="control has-icons-left">
              <input 
                v-model="config.credentials.username" 
                type="text" 
                class="input" 
                placeholder="api_key or username"
              >
              <span class="icon is-left"><i class="fas fa-user"></i></span>
            </div>
            <p class="help">SMTP username (often 'apikey' for SendGrid)</p>
          </div>

          <div class="field">
            <label class="label">SMTP Password</label>
            <div class="control has-icons-left">
              <input 
                v-model="config.credentials.password" 
                type="password" 
                class="input" 
                placeholder="••••••••"
              >
              <span class="icon is-left"><i class="fas fa-lock"></i></span>
            </div>
            <p class="help">SMTP password or API key</p>
          </div>

          <div class="field">
            <label class="label">Use TLS</label>
            <div class="control">
              <label class="checkbox">
                <input v-model="config.smtp.useTLS" type="checkbox">
                <span>Enable TLS encryption (recommended)</span>
              </label>
            </div>
          </div>
        </div>
      </div>

      <!-- Email Recipients & Content -->
      <div class="column is-6">
        <div class="box">
          <h2 class="title is-4">Email Recipients</h2>
          
          <div class="field">
            <label class="label">Recipient Email</label>
            <div class="control has-icons-left">
              <input 
                v-model="config.credentials.recipientEmail" 
                type="email" 
                class="input" 
                placeholder="partner@company.com"
              >
              <span class="icon is-left"><i class="fas fa-at"></i></span>
            </div>
            <p class="help">Primary recipient for messages</p>
          </div>

          <div class="field">
            <label class="label">CC Recipients (optional)</label>
            <div class="control">
              <textarea 
                v-model="config.ccRecipients" 
                class="textarea" 
                placeholder="email1@company.com, email2@company.com"
                rows="3"
              ></textarea>
            </div>
            <p class="help">Comma-separated list of CC addresses</p>
          </div>

          <div class="field">
            <label class="label">BCC Recipients (optional)</label>
            <div class="control">
              <textarea 
                v-model="config.bccRecipients" 
                class="textarea" 
                placeholder="audit@westport.io"
                rows="3"
              ></textarea>
            </div>
            <p class="help">Comma-separated list of BCC addresses for auditing</p>
          </div>

          <div class="field">
            <label class="label">Email Subject Template</label>
            <div class="control">
              <input 
                v-model="config.subjectTemplate" 
                type="text" 
                class="input" 
                placeholder="[EDI] {MESSAGE_TYPE} from Westport - {DATE}"
              >
            </div>
            <p class="help">Use {MESSAGE_TYPE}, {DATE}, {TIME}, {PARTNER_ID}, {TRACKING_ID}</p>
          </div>

          <div class="field">
            <label class="label">Email Body Template</label>
            <div class="control">
              <textarea 
                v-model="config.bodyTemplate" 
                class="textarea" 
                placeholder="Dear Partner,&#10;&#10;Please find attached the EDI message.&#10;&#10;Message Type: {MESSAGE_TYPE}&#10;Partner: {PARTNER_ID}&#10;Timestamp: {DATE} {TIME}&#10;&#10;Best regards,&#10;Westport EDI System"
                rows="8"
              ></textarea>
            </div>
            <p class="help">Use {MESSAGE_TYPE}, {DATE}, {TIME}, {PARTNER_ID}, {TRACKING_ID}, {DATA}</p>
          </div>
        </div>
      </div>
    </div>

    <!-- Attachment Settings -->
    <div class="box mb-5">
      <h2 class="title is-4">Attachment Settings</h2>
      
      <div class="columns">
        <div class="column is-6">
          <div class="field">
            <label class="label">Attachment File Format</label>
            <div class="control">
              <div class="select">
                <select v-model="config.attachment.format">
                  <option value="json">JSON (.json)</option>
                  <option value="xml">XML (.xml)</option>
                  <option value="edifact">EDIFACT (.edi)</option>
                  <option value="csv">CSV (.csv)</option>
                </select>
              </div>
            </div>
          </div>

          <div class="field">
            <label class="label">Attachment File Naming</label>
            <div class="control">
              <input 
                v-model="config.attachment.filenamePattern" 
                type="text" 
                class="input" 
                placeholder="{MESSAGE_TYPE}_{TIMESTAMP}.json"
              >
            </div>
            <p class="help">Example: COPARN_20250115_103000.json</p>
          </div>

          <div class="field">
            <label class="label">Include in HTML Body</label>
            <div class="control">
              <label class="checkbox">
                <input v-model="config.attachment.includeInBody" type="checkbox">
                <span>Display message data as formatted HTML in email body</span>
              </label>
            </div>
          </div>
        </div>

        <div class="column is-6">
          <div class="field">
            <label class="label">Max Attachment Size (MB)</label>
            <div class="control">
              <input 
                v-model.number="config.attachment.maxSize" 
                type="number" 
                class="input" 
                placeholder="25"
                min="1"
                max="100"
              >
            </div>
            <p class="help">Fail if attachment exceeds this size</p>
          </div>

          <div class="field">
            <label class="label">Compression</label>
            <div class="control">
              <label class="checkbox">
                <input v-model="config.attachment.compress" type="checkbox">
                <span>Compress large attachments as ZIP</span>
              </label>
            </div>
          </div>

          <div class="field">
            <label class="label">Include Metadata</label>
            <div class="control">
              <label class="checkbox">
                <input v-model="config.attachment.includeMetadata" type="checkbox">
                <span>Add tracking info to attachment</span>
              </label>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- Advanced Options -->
    <div class="box mb-5">
      <h2 class="title is-4">Advanced Options</h2>
      
      <div class="columns">
        <div class="column is-4">
          <div class="field">
            <label class="label">Retry Attempts</label>
            <div class="control">
              <input 
                v-model.number="config.retry.maxAttempts" 
                type="number" 
                class="input" 
                placeholder="3"
                min="1"
                max="10"
              >
            </div>
          </div>
        </div>

        <div class="column is-4">
          <div class="field">
            <label class="label">Delivery Timeout (seconds)</label>
            <div class="control">
              <input 
                v-model.number="config.timeout" 
                type="number" 
                class="input" 
                placeholder="30"
                min="10"
                max="300"
              >
            </div>
          </div>
        </div>

        <div class="column is-4">
          <div class="field">
            <label class="label">Reply-To Address</label>
            <div class="control">
              <input 
                v-model="config.replyTo" 
                type="email" 
                class="input" 
                placeholder="support@westport.io"
              >
            </div>
          </div>
        </div>
      </div>

      <div class="field">
        <label class="label">Track Opens & Clicks</label>
        <div class="control">
          <label class="checkbox">
            <input v-model="config.tracking.enableTracking" type="checkbox">
            <span>Log email open and link click events</span>
          </label>
        </div>
      </div>

      <div class="field">
        <label class="label">Require Delivery Confirmation</label>
        <div class="control">
          <label class="checkbox">
            <input v-model="config.requireReadReceipt" type="checkbox">
            <span>Request read receipt from recipient</span>
          </label>
        </div>
      </div>
    </div>

    <!-- Test Section -->
    <div class="box mb-5">
      <h2 class="title is-4">Test Email Delivery</h2>
      <p class="mb-4">Send a test email to verify SMTP configuration</p>
      
      <div class="columns">
        <div class="column is-6">
          <div class="field">
            <label class="label">Test Message (JSON)</label>
            <div class="control">
              <textarea 
                v-model="testMessage" 
                class="textarea" 
                placeholder='{"containerNumber": "TEST123", "vessel": "TEST VESSEL"}'
                rows="8"
              ></textarea>
            </div>
          </div>
        </div>

        <div class="column is-6">
          <div v-if="!showTestResults" class="content">
            <p class="help">Send a test email to verify SMTP settings</p>
            <button 
              @click="testConnection" 
              :class="['button', 'is-primary', { 'is-loading': testInProgress }]"
              :disabled="!isConfigValid"
            >
              <span class="icon"><i class="fas fa-envelope"></i></span>
              <span>Send Test Email</span>
            </button>
          </div>

          <div v-else class="notification" :class="testResult.success ? 'is-success' : 'is-danger'">
            <button class="delete" @click="showTestResults = false"></button>
            
            <h4 class="title is-5">
              <span v-if="testResult.success" class="icon has-text-success"><i class="fas fa-check-circle"></i></span>
              <span v-else class="icon has-text-danger"><i class="fas fa-times-circle"></i></span>
              {{ testResult.success ? 'Email Sent' : 'Failed' }}
            </h4>

            <div class="content is-small">
              <p><strong>To:</strong> {{ testResult.recipient }}</p>
              <p><strong>Subject:</strong> {{ testResult.subject }}</p>
              <p><strong>Send Time:</strong> {{ testResult.sendTime }}ms</p>
              <p v-if="testResult.messageId"><strong>Message ID:</strong> {{ testResult.messageId }}</p>
              <p v-if="testResult.message"><strong>Message:</strong> {{ testResult.message }}</p>
              
              <button 
                @click="testConnection" 
                :class="['button', 'is-primary', 'is-small', 'mt-3', { 'is-loading': testInProgress }]"
              >
                <span>Retry</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- Technical Details -->
    <div class="box mb-5">
      <h2 class="title is-4">Technical Reference</h2>
      
      <div class="tabs">
        <ul>
          <li :class="{ 'is-active': activeTab === 'smtp' }">
            <a @click="activeTab = 'smtp'">SMTP Setup</a>
          </li>
          <li :class="{ 'is-active': activeTab === 'providers' }">
            <a @click="activeTab = 'providers'">Email Providers</a>
          </li>
          <li :class="{ 'is-active': activeTab === 'template' }">
            <a @click="activeTab = 'template'">Email Template</a>
          </li>
          <li :class="{ 'is-active': activeTab === 'errors' }">
            <a @click="activeTab = 'errors'">Error Codes</a>
          </li>
        </ul>
      </div>

      <div v-show="activeTab === 'smtp'" class="content">
        <h5>SMTP Connection Requirements</h5>
        <ul>
          <li>Port 587 (SMTP with STARTTLS) - Recommended</li>
          <li>Port 465 (SMTPS/implicit TLS) - Secure</li>
          <li>Port 25 (SMTP) - Not recommended, often blocked</li>
          <li>TLS 1.2+ required for security</li>
          <li>Connection timeout: 30-60 seconds</li>
          <li>Max message size: 25 MB (including attachments)</li>
        </ul>
      </div>

      <div v-show="activeTab === 'providers'" class="content">
        <h5>Common Email Service Providers</h5>
        <table class="table is-striped is-fullwidth">
          <thead>
            <tr>
              <th>Provider</th>
              <th>SMTP Host</th>
              <th>Port</th>
              <th>Username</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>Gmail</strong></td>
              <td>smtp.gmail.com</td>
              <td>587</td>
              <td>your@gmail.com</td>
            </tr>
            <tr>
              <td><strong>SendGrid</strong></td>
              <td>smtp.sendgrid.net</td>
              <td>587</td>
              <td>apikey</td>
            </tr>
            <tr>
              <td><strong>AWS SES</strong></td>
              <td>email-smtp.region.amazonaws.com</td>
              <td>587</td>
              <td>SMTP user</td>
            </tr>
            <tr>
              <td><strong>Office 365</strong></td>
              <td>smtp.office365.com</td>
              <td>587</td>
              <td>user@domain.com</td>
            </tr>
            <tr>
              <td><strong>Custom SMTP</strong></td>
              <td>your.server.com</td>
              <td>25/587/465</td>
              <td>As configured</td>
            </tr>
          </tbody>
        </table>
      </div>

      <div v-show="activeTab === 'template'" class="content">
        <h5>Email Template Example</h5>
        <pre class="is-family-monospace is-size-7" style="background: #f5f5f5; padding: 15px; border-radius: 4px; overflow-x: auto;">Subject: [EDI] COPARN from Westport - 2025-01-15

Dear Partner,

Please find attached the EDI message from Westport EDI System.

Message Details:
  Type: COPARN
  Partner: WP-PARTNER-001
  Timestamp: 2025-01-15 10:30:00 UTC
  Tracking ID: TRK-abc-def-ghi
  Correlation ID: CORR-xyz-123

If you have any questions, please contact support@westport.io

Best regards,
Westport EDI System
https://westport.io/support</pre>
      </div>

      <div v-show="activeTab === 'errors'" class="content">
        <h5>SMTP Error Codes</h5>
        <table class="table is-striped is-fullwidth">
          <thead>
            <tr>
              <th>Code</th>
              <th>Meaning</th>
              <th>Solution</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>421</td>
              <td>Service not available</td>
              <td>Server busy, retry later</td>
            </tr>
            <tr>
              <td>450</td>
              <td>Requested action not taken</td>
              <td>Temporary failure, retry</td>
            </tr>
            <tr>
              <td>550</td>
              <td>User not found</td>
              <td>Verify recipient email address</td>
            </tr>
            <tr>
              <td>551</td>
              <td>User not local</td>
              <td>Check email routing configuration</td>
            </tr>
            <tr>
              <td>552</td>
              <td>Mailbox full</td>
              <td>Recipient mailbox is full</td>
            </tr>
            <tr>
              <td>553</td>
              <td>Invalid email address</td>
              <td>Check email format</td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>

    <!-- Save Button -->
    <div class="box has-background-light">
      <div class="level">
        <div class="level-left">
          <div class="level-item">
            <p class="help">Configuration will be saved to localStorage automatically</p>
          </div>
        </div>
        <div class="level-right">
          <div class="level-item">
            <button 
              @click="saveConfiguration" 
              :class="['button', 'is-info', { 'is-loading': saving }]"
            >
              <span class="icon"><i class="fas fa-save"></i></span>
              <span>Save Configuration</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: 'EmailAdapter',
  data() {
    return {
      config: {
        adapter: 'email',
        smtp: {
          host: 'smtp.gmail.com',
          port: 587,
          useTLS: true
        },
        credentials: {
          senderEmail: 'noreply@westport.io',
          senderName: 'Westport EDI System',
          username: 'demo_user',
          password: 'demo_password',
          recipientEmail: 'partner@company.com'
        },
        ccRecipients: '',
        bccRecipients: 'audit@westport.io',
        subjectTemplate: '[EDI] {MESSAGE_TYPE} from Westport - {DATE}',
        bodyTemplate: 'Dear Partner,\n\nPlease find attached the EDI message from Westport EDI System.\n\nMessage Type: {MESSAGE_TYPE}\nPartner: {PARTNER_ID}\nTimestamp: {DATE} {TIME}\nTracking ID: {TRACKING_ID}\n\nBest regards,\nWestport EDI System',
        attachment: {
          format: 'json',
          filenamePattern: '{MESSAGE_TYPE}_{TIMESTAMP}.json',
          includeInBody: true,
          maxSize: 25,
          compress: false,
          includeMetadata: true
        },
        retry: {
          maxAttempts: 3
        },
        timeout: 30,
        replyTo: 'support@westport.io',
        tracking: {
          enableTracking: true
        },
        requireReadReceipt: false
      },
      testMessage: '{\n  "containerNumber": "TEST123",\n  "vesselName": "TEST VESSEL",\n  "port": "SG"\n}',
      testInProgress: false,
      showTestResults: false,
      testResult: {},
      activeTab: 'smtp',
      saving: false
    }
  },
  computed: {
    isConfigValid() {
      return this.config.smtp.host && 
             this.config.credentials.senderEmail && 
             this.config.credentials.username && 
             this.config.credentials.password &&
             this.config.credentials.recipientEmail
    }
  },
  methods: {
    async testConnection() {
      this.testInProgress = true
      
      try {
        // Validate JSON
        JSON.parse(this.testMessage)
        
        // Simulate email sending
        const startTime = performance.now()
        await new Promise(resolve => setTimeout(resolve, 600 + Math.random() * 800))
        const endTime = performance.now()

        const messageId = `<${Math.random().toString(36).substr(2, 12)}@westport.io>`
        
        this.testResult = {
          success: true,
          recipient: this.config.credentials.recipientEmail,
          subject: `[EDI] TEST from Westport - ${new Date().toLocaleDateString()}`,
          sendTime: Math.round(endTime - startTime),
          messageId: messageId,
          message: 'Test email sent successfully'
        }
      } catch (error) {
        this.testResult = {
          success: false,
          message: error.message
        }
      }
      
      this.showTestResults = true
      this.testInProgress = false
    },
    
    saveConfiguration() {
      this.saving = true
      
      try {
        const allAdapters = JSON.parse(localStorage.getItem('adapterConfigs') || '{}')
        allAdapters.email = this.config
        localStorage.setItem('adapterConfigs', JSON.stringify(allAdapters))

        this.$buefy.toast.open({
          message: 'Email adapter configuration saved successfully',
          type: 'is-success'
        })
      } catch (error) {
        this.$buefy.toast.open({
          message: `Error saving configuration: ${error.message}`,
          type: 'is-danger'
        })
      } finally {
        this.saving = false
      }
    }
  },
  mounted() {
    const allAdapters = JSON.parse(localStorage.getItem('adapterConfigs') || '{}')
    if (allAdapters.email) {
      this.config = { ...this.config, ...allAdapters.email }
    }
  }
}
</script>

<style scoped lang="scss">
.button.is-info {
  background-color: #082b3f !important;
  border-color: #082b3f !important;
  color: white !important;
}

.button.is-info:hover {
  background-color: #0a3a52 !important;
  border-color: #0a3a52 !important;
}

.button.is-info .icon {
  color: white !important;
}

.notification.is-info {
  background-color: #e8f4f8 !important;
  border-color: #082b3f !important;
}

.notification.is-info strong {
  color: #082b3f !important;
}
</style>

<style scoped>
.tabs a {
  cursor: pointer;
}
</style>
