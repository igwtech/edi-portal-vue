<template>
  <div class="container is-fluid mt-5">
    <!-- Header -->
    <div class="box mb-5">
      <nav class="breadcrumb" aria-label="breadcrumbs">
        <ul>
          <li><router-link to="/dashboard">Dashboard</router-link></li>
          <li><router-link to="/adapter-configs">Adapter Configs</router-link></li>
          <li class="is-active"><a href="#" aria-current="page">REST API</a></li>
        </ul>
      </nav>
      
      <div class="level">
        <div class="level-left">
          <div class="level-item">
            <h1 class="title">REST API Adapter Configuration</h1>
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

      <p class="subtitle">Configure RESTful API endpoints for real-time message delivery</p>
      <p class="help">Supports JSON payloads over HTTPS with Bearer token authentication and correlation tracking</p>
    </div>

    <!-- Configuration Form -->
    <div class="columns">
      <div class="column is-6">
        <div class="box">
          <h2 class="title is-4">Endpoint Configuration</h2>
          
          <div class="field">
            <label class="label">Base URL</label>
            <div class="control has-icons-left">
              <input 
                v-model="config.endpoint" 
                type="url" 
                class="input" 
                placeholder="https://api.westport.io/v1/messages"
              >
              <span class="icon is-left"><i class="fas fa-globe"></i></span>
            </div>
            <p class="help">The HTTPS endpoint where messages will be POSTed</p>
          </div>

          <div class="field">
            <label class="label">API Key</label>
            <div class="control has-icons-left">
              <input 
                v-model="config.credentials.apiKey" 
                type="password" 
                class="input" 
                placeholder="sk_live_..."
              >
              <span class="icon is-left"><i class="fas fa-key"></i></span>
            </div>
            <p class="help">Bearer token for authentication. Will be sent in Authorization header</p>
          </div>

          <div class="field">
            <label class="label">Partner ID</label>
            <div class="control has-icons-left">
              <input 
                v-model="config.credentials.partnerId" 
                type="text" 
                class="input" 
                placeholder="WP-PARTNER-001"
              >
              <span class="icon is-left"><i class="fas fa-id-card"></i></span>
            </div>
            <p class="help">Unique identifier for this partner in the API system</p>
          </div>

          <div class="field">
            <label class="label">HTTP Timeout (ms)</label>
            <div class="control">
              <input 
                v-model.number="config.headers['X-Request-Timeout']" 
                type="number" 
                class="input" 
                placeholder="30000"
                min="5000"
                max="120000"
              >
            </div>
            <p class="help">Maximum time to wait for response (5s - 120s)</p>
          </div>

          <div class="field">
            <label class="label">API Version</label>
            <div class="control">
              <div class="select">
                <select v-model="config.headers['X-API-Version']">
                  <option value="1.0">1.0 (Legacy)</option>
                  <option value="2.0">2.0 (Current)</option>
                  <option value="3.0">3.0 (Beta)</option>
                </select>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- Advanced Settings -->
      <div class="column is-6">
        <div class="box">
          <h2 class="title is-4">Advanced Settings</h2>
          
          <div class="field">
            <label class="label">Retry Configuration</label>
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
            <p class="help">Maximum retry attempts on failure</p>
          </div>

          <div class="field">
            <label class="label">Backoff Strategy</label>
            <div class="control">
              <div class="select">
                <select v-model="config.retry.backoffStrategy">
                  <option value="linear">Linear (1s, 2s, 3s)</option>
                  <option value="exponential">Exponential (1s, 2s, 4s)</option>
                  <option value="fibonacci">Fibonacci (1s, 1s, 2s, 3s, 5s)</option>
                </select>
              </div>
            </div>
          </div>

          <div class="field">
            <label class="label">Enable Compression</label>
            <div class="control">
              <label class="checkbox">
                <input v-model="config.compression.enabled" type="checkbox">
                <span>Compress payloads > 1KB with gzip</span>
              </label>
            </div>
          </div>

          <div class="field">
            <label class="label">Custom Headers</label>
            <div class="control">
              <textarea 
                v-model="customHeadersJson" 
                class="textarea" 
                placeholder='{"X-Custom": "value"}'
                rows="4"
              ></textarea>
            </div>
            <p class="help">JSON format additional headers</p>
          </div>

          <div class="field">
            <label class="label">Request Template</label>
            <div class="control">
              <textarea 
                v-model="requestTemplate" 
                class="textarea" 
                placeholder='{"message_type": "COPARN", "data": {}}'
                rows="6"
              ></textarea>
            </div>
            <p class="help">Template for request payload structure</p>
          </div>
        </div>
      </div>
    </div>

    <!-- Test Section -->
    <div class="box mb-5">
      <h2 class="title is-4">Test Connection</h2>
      <p class="mb-4">Send a test message to verify endpoint configuration</p>
      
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
            <p class="help">Enter test data and click "Send Test Message" to verify configuration</p>
            <button 
              @click="testConnection" 
              :class="['button', 'is-primary', { 'is-loading': testInProgress }]"
              :disabled="!isConfigValid"
            >
              <span class="icon"><i class="fas fa-paper-plane"></i></span>
              <span>Send Test Message</span>
            </button>
          </div>

          <div v-else class="notification" :class="testResult.success ? 'is-success' : 'is-danger'">
            <button class="delete" @click="showTestResults = false"></button>
            
            <h4 class="title is-5">
              <span v-if="testResult.success" class="icon has-text-success"><i class="fas fa-check-circle"></i></span>
              <span v-else class="icon has-text-danger"><i class="fas fa-times-circle"></i></span>
              {{ testResult.success ? 'Success' : 'Failed' }}
            </h4>

            <div class="content is-small">
              <p><strong>Status Code:</strong> {{ testResult.statusCode }}</p>
              <p><strong>Response Time:</strong> {{ testResult.responseTime }}ms</p>
              <p><strong>Tracking ID:</strong> {{ testResult.trackingId }}</p>
              <p v-if="testResult.message"><strong>Message:</strong> {{ testResult.message }}</p>
              
              <div v-if="testResult.responseBody" class="mt-3">
                <strong>Response Body:</strong>
                <pre class="is-family-monospace is-size-7 mt-2" style="background: #f5f5f5; padding: 10px; border-radius: 4px;">{{ testResult.responseBody }}</pre>
              </div>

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
          <li :class="{ 'is-active': activeTab === 'request' }">
            <a @click="activeTab = 'request'">Request Format</a>
          </li>
          <li :class="{ 'is-active': activeTab === 'response' }">
            <a @click="activeTab = 'response'">Response Format</a>
          </li>
          <li :class="{ 'is-active': activeTab === 'headers' }">
            <a @click="activeTab = 'headers'">HTTP Headers</a>
          </li>
          <li :class="{ 'is-active': activeTab === 'errors' }">
            <a @click="activeTab = 'errors'">Error Codes</a>
          </li>
        </ul>
      </div>

      <div v-show="activeTab === 'request'" class="content">
        <h5>HTTP POST Request Format</h5>
        <pre class="is-family-monospace is-size-7" style="background: #f5f5f5; padding: 15px; border-radius: 4px; overflow-x: auto;">POST /v1/messages HTTP/1.1
Host: api.westport.io
Authorization: Bearer sk_live_xxx
Content-Type: application/json
X-API-Version: 2.0
X-Request-Timeout: 30000
X-Partner-ID: WP-PARTNER-001
X-Correlation-ID: corr-xxx-yyy-zzz

{
  "message_type": "COPARN",
  "target_format": "COPARN",
  "partner_id": "WP-PARTNER-001",
  "correlation_id": "corr-xxx-yyy-zzz",
  "data": {
    "vessel_name": "MSC Gülsün",
    "container_number": "MAEU1234567",
    "port": "SG"
  },
  "metadata": {
    "priority": "high",
    "acknowledgment_required": true,
    "timestamp": "2025-01-15T10:30:00Z"
  }
}</pre>
      </div>

      <div v-show="activeTab === 'response'" class="content">
        <h5>HTTP 200 Response Format</h5>
        <pre class="is-family-monospace is-size-7" style="background: #f5f5f5; padding: 15px; border-radius: 4px; overflow-x: auto;">{
  "success": true,
  "status": "accepted",
  "message_id": "msg_123456789",
  "tracking_id": "TRK-xxx-yyy-zzz",
  "correlation_id": "corr-xxx-yyy-zzz",
  "timestamp": "2025-01-15T10:30:00.123Z",
  "queue_position": 5,
  "estimated_delivery": "2025-01-15T10:35:00Z",
  "metadata": {
    "adapter": "api",
    "version": "2.0"
  }
}</pre>
      </div>

      <div v-show="activeTab === 'headers'" class="content">
        <h5>Required HTTP Headers</h5>
        <table class="table is-striped is-fullwidth">
          <thead>
            <tr>
              <th>Header</th>
              <th>Value</th>
              <th>Description</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><code>Authorization</code></td>
              <td><code>Bearer {apiKey}</code></td>
              <td>OAuth 2.0 Bearer token</td>
            </tr>
            <tr>
              <td><code>Content-Type</code></td>
              <td><code>application/json</code></td>
              <td>Payload format</td>
            </tr>
            <tr>
              <td><code>X-API-Version</code></td>
              <td><code>2.0</code></td>
              <td>API version to use</td>
            </tr>
            <tr>
              <td><code>X-Partner-ID</code></td>
              <td>Partner identifier</td>
              <td>Route to correct partner context</td>
            </tr>
            <tr>
              <td><code>X-Correlation-ID</code></td>
              <td>UUID</td>
              <td>End-to-end message tracking</td>
            </tr>
            <tr>
              <td><code>X-Request-Timeout</code></td>
              <td>milliseconds</td>
              <td>Response timeout threshold</td>
            </tr>
          </tbody>
        </table>
      </div>

      <div v-show="activeTab === 'errors'" class="content">
        <h5>HTTP Error Status Codes</h5>
        <table class="table is-striped is-fullwidth">
          <thead>
            <tr>
              <th>Code</th>
              <th>Meaning</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><code>400</code></td>
              <td>Bad Request - Invalid JSON or missing fields</td>
              <td>Check request format and required fields</td>
            </tr>
            <tr>
              <td><code>401</code></td>
              <td>Unauthorized - Invalid API key</td>
              <td>Verify API key is correct and active</td>
            </tr>
            <tr>
              <td><code>403</code></td>
              <td>Forbidden - Partner not authorized</td>
              <td>Contact Westport support</td>
            </tr>
            <tr>
              <td><code>409</code></td>
              <td>Conflict - Duplicate message ID</td>
              <td>Use new correlation ID</td>
            </tr>
            <tr>
              <td><code>429</code></td>
              <td>Too Many Requests - Rate limited</td>
              <td>Implement backoff and retry</td>
            </tr>
            <tr>
              <td><code>500</code></td>
              <td>Server Error</td>
              <td>Retry with exponential backoff</td>
            </tr>
            <tr>
              <td><code>503</code></td>
              <td>Service Unavailable</td>
              <td>Retry after delay</td>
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
              :class="['button', 'is-success', { 'is-loading': saving }]"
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
  name: 'RestApiAdapter',
  data() {
    return {
      config: {
        adapter: 'api',
        endpoint: 'https://api.westport.io/v1/messages',
        credentials: {
          apiKey: 'sk_demo_rest_api_key_12345',
          partnerId: 'WP-DEMO-001'
        },
        headers: {
          'X-API-Version': '2.0',
          'X-Request-Timeout': '30000'
        },
        retry: {
          maxAttempts: 3,
          backoffStrategy: 'exponential'
        },
        compression: {
          enabled: true
        }
      },
      customHeadersJson: '{"X-Custom-Header": "value"}',
      requestTemplate: '{"message_type": "COPARN", "data": {}}',
      testMessage: '{\n  "containerNumber": "TEST123",\n  "vesselName": "TEST VESSEL",\n  "port": "SG"\n}',
      testInProgress: false,
      showTestResults: false,
      testResult: {},
      activeTab: 'request',
      saving: false
    }
  },
  computed: {
    isConfigValid() {
      return this.config.endpoint && 
             this.config.credentials.apiKey && 
             this.config.credentials.partnerId
    }
  },
  methods: {
    async testConnection() {
      this.testInProgress = true
      
      try {
        // Simulate API call
        const startTime = performance.now()
        
        // Validate JSON
        const messageData = JSON.parse(this.testMessage)
        
        // Simulate network delay
        await new Promise(resolve => setTimeout(resolve, 500 + Math.random() * 1000))
        
        const endTime = performance.now()
        
        this.testResult = {
          success: true,
          statusCode: 200,
          responseTime: Math.round(endTime - startTime),
          trackingId: `TRK-${Math.random().toString(36).substr(2, 9).toUpperCase()}`,
          message: 'Message accepted and queued for processing',
          responseBody: JSON.stringify({
            success: true,
            status: 'accepted',
            tracking_id: `TRK-${Math.random().toString(36).substr(2, 9).toUpperCase()}`,
            queue_position: Math.floor(Math.random() * 10) + 1,
            estimated_delivery: new Date(Date.now() + 5 * 60000).toISOString()
          }, null, 2)
        }
      } catch (error) {
        this.testResult = {
          success: false,
          statusCode: 400,
          responseTime: 0,
          message: error.message,
          responseBody: JSON.stringify({ error: error.message }, null, 2)
        }
      }
      
      this.showTestResults = true
      this.testInProgress = false
    },
    
    saveConfiguration() {
      this.saving = true
      
      try {
        // Parse custom headers
        try {
          const customHeaders = JSON.parse(this.customHeadersJson)
          this.config.headers = { ...this.config.headers, ...customHeaders }
        } catch (e) {
          this.$buefy.toast.open({
            message: 'Invalid custom headers JSON',
            type: 'is-danger'
          })
          this.saving = false
          return
        }

        // Save to localStorage
        const allAdapters = JSON.parse(localStorage.getItem('adapterConfigs') || '{}')
        allAdapters.restApi = this.config
        localStorage.setItem('adapterConfigs', JSON.stringify(allAdapters))

        this.$buefy.toast.open({
          message: 'REST API adapter configuration saved successfully',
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
    // Load existing configuration if available
    const allAdapters = JSON.parse(localStorage.getItem('adapterConfigs') || '{}')
    if (allAdapters.restApi) {
      this.config = { ...this.config, ...allAdapters.restApi }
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
