<template>
  <div class="connectivity-setup">
    <nav class="breadcrumb mt-5" aria-label="breadcrumbs">
      <ul>
        <li><router-link to="/dashboard">Dashboard</router-link></li>
        <li class="is-active"><router-link to="/connectivity-setup" aria-current="true">Connectivity Setup</router-link></li>
      </ul>
    </nav>

    <div class="columns is-multiline">
      <div class="column is-12">
        <h1 class="title">Connectivity Configuration</h1>
        <p class="subtitle">Select and configure your preferred connectivity method for message exchange</p>
      </div>
    </div>

    <!-- Information Box -->
    <div class="columns is-multiline mb-5">
      <div class="column is-12">
        <div class="message is-info">
          <div class="message-header">
            <p>Westport Push Method</p>
          </div>
          <div class="message-body">
            <p>
              Westport uses a push-based integration model where you specify your connectivity method and we provide the UAT endpoint for sending test messages. 
              Select your preferred method below and we'll guide you through the configuration process.
            </p>
          </div>
        </div>
      </div>
    </div>

    <!-- Navigation Back Button -->
    <div class="columns is-multiline mb-5">
      <div class="column is-12">
        <button 
          @click="goBack"
          class="button"
        >
          <span class="icon"><font-awesome-icon icon="arrow-left" /></span>
          <span>Back to Mapping</span>
        </button>
      </div>
    </div>

    <!-- Connectivity Methods Grid -->
    <div class="columns is-multiline mb-5">
      <div class="column is-12">
        <p class="heading mb-4">Available Connectivity Methods</p>
      </div>

      <!-- REST API -->
      <div class="column is-6">
        <div 
          class="card connectivity-card" 
          :class="{ 'is-selected': selectedMethod === 'api' }"
          @click="selectMethod('api')"
        >
          <div class="card-header">
            <p class="card-header-title">
              <font-awesome-icon icon="code" class="mr-2" />
              REST API (JSON)
            </p>
          </div>
          <div class="card-content">
            <p class="is-size-7 mb-3">Modern, standardized API integration for JSON-based messages.</p>
            <div class="tags mb-3">
              <span class="tag is-light">Modern</span>
              <span class="tag is-light">JSON</span>
              <span class="tag is-light">Real-time</span>
            </div>
            <p class="is-size-7 has-text-grey">Best for: Web applications, microservices, cloud platforms</p>
          </div>
        </div>
      </div>

      <!-- HTTPS POST -->
      <div class="column is-6">
        <div 
          class="card connectivity-card" 
          :class="{ 'is-selected': selectedMethod === 'https' }"
          @click="selectMethod('https')"
        >
          <div class="card-header">
            <p class="card-header-title">
              <font-awesome-icon icon="lock" class="mr-2" />
              HTTPS POST
            </p>
          </div>
          <div class="card-content">
            <p class="is-size-7 mb-3">Secure HTTP POST requests with TLS encryption.</p>
            <div class="tags mb-3">
              <span class="tag is-light">Secure</span>
              <span class="tag is-light">HTTP/2</span>
              <span class="tag is-light">Encrypted</span>
            </div>
            <p class="is-size-7 has-text-grey">Best for: Standard web applications, traditional systems</p>
          </div>
        </div>
      </div>

      <!-- SFTP -->
      <div class="column is-6">
        <div 
          class="card connectivity-card" 
          :class="{ 'is-selected': selectedMethod === 'sftp' }"
          @click="selectMethod('sftp')"
        >
          <div class="card-header">
            <p class="card-header-title">
              <font-awesome-icon icon="folder-open" class="mr-2" />
              SFTP (File Transfer)
            </p>
          </div>
          <div class="card-content">
            <p class="is-size-7 mb-3">Secure file transfer protocol for batch file uploads.</p>
            <div class="tags mb-3">
              <span class="tag is-light">File-based</span>
              <span class="tag is-light">Batch</span>
              <span class="tag is-light">SSH</span>
            </div>
            <p class="is-size-7 has-text-grey">Best for: Batch processing, large file transfers, legacy systems</p>
          </div>
        </div>
      </div>

      <!-- Email -->
      <div class="column is-6">
        <div 
          class="card connectivity-card" 
          :class="{ 'is-selected': selectedMethod === 'email' }"
          @click="selectMethod('email')"
        >
          <div class="card-header">
            <p class="card-header-title">
              <font-awesome-icon icon="envelope" class="mr-2" />
              Email
            </p>
          </div>
          <div class="card-content">
            <p class="is-size-7 mb-3">Email-based message delivery with attachment support.</p>
            <div class="tags mb-3">
              <span class="tag is-light">Email</span>
              <span class="tag is-light">SMTP</span>
              <span class="tag is-light">Attachment</span>
            </div>
            <p class="is-size-7 has-text-grey">Best for: Non-integrated systems, manual workflows, notifications</p>
          </div>
        </div>
      </div>

      <!-- EDI Network -->
      <div class="column is-6">
        <div 
          class="card connectivity-card" 
          :class="{ 'is-selected': selectedMethod === 'edi' }"
          @click="selectMethod('edi')"
        >
          <div class="card-header">
            <p class="card-header-title">
              <font-awesome-icon icon="network-wired" class="mr-2" />
              EDI Network (VAN)
            </p>
          </div>
          <div class="card-content">
            <p class="is-size-7 mb-3">Traditional EDI via Value Added Network (VAN) providers.</p>
            <div class="tags mb-3">
              <span class="tag is-light">EDI/X12</span>
              <span class="tag is-light">VAN</span>
              <span class="tag is-light">Enterprise</span>
            </div>
            <p class="is-size-7 has-text-grey">Best for: Enterprise integration, regulated industries, B2B networks</p>
          </div>
        </div>
      </div>
    </div>

    <!-- Configuration Details -->
    <div v-if="selectedMethod" class="columns is-multiline">
      <div class="column is-12">
        <div class="box">
          <p class="heading is-size-5 mb-4">
            <font-awesome-icon icon="cog" class="mr-2" />
            {{ getMethodLabel(selectedMethod) }} Configuration
          </p>

          <!-- REST API Configuration -->
          <div v-if="selectedMethod === 'api'" class="content">
            <p class="heading is-size-6 mb-3">REST API Endpoint Configuration</p>
            <div class="box has-background-dark">
              <pre class="is-size-7 has-text-white"><code>
Method: POST
Endpoint: https://uat-api.westport.io/messages/receive
Content-Type: application/json
Authorization: Bearer YOUR_API_KEY

Example Request:
curl -X POST https://uat-api.westport.io/messages/receive \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_API_KEY" \
  -d '{
    "messageType": "COPARN",
    "data": { ... }
  }'

Response:
{
  "success": true,
  "trackingId": "TRK-20231215-001",
  "timestamp": "2023-12-15T10:30:00Z"
}</code></pre>
            </div>

            <p class="heading is-size-6 mb-3 mt-5">API Key Management</p>
            <div class="field mb-4">
              <label class="label">API Key</label>
              <div class="control">
                <input 
                  type="password" 
                  class="input" 
                  placeholder="Your API key will be provided after setup"
                  v-model="connectivity.api.apiKey"
                />
              </div>
              <p class="help">Keep your API key secure. Regenerate if compromised.</p>
            </div>

            <div class="field mb-4">
              <label class="label">Request Timeout (seconds)</label>
              <div class="control">
                <input 
                  type="number" 
                  class="input" 
                  v-model.number="connectivity.api.timeout"
                  min="5"
                  max="300"
                />
              </div>
              <p class="help">Default: 30 seconds. Adjust based on your network latency.</p>
            </div>

            <div class="field">
              <label class="checkbox">
                <input type="checkbox" v-model="connectivity.api.retryOnFailure" />
                Enable automatic retry on failure
              </label>
              <p class="help">Automatically retry failed requests up to 3 times</p>
            </div>
          </div>

          <!-- HTTPS Configuration -->
          <div v-else-if="selectedMethod === 'https'" class="content">
            <p class="heading is-size-6 mb-3">HTTPS POST Configuration</p>
            <div class="box has-background-dark">
              <pre class="is-size-7 has-text-white"><code>
Method: POST
Endpoint: https://uat-push.westport.io/v1/messages
Content-Type: application/json

Headers Required:
- Authorization: Bearer {token}
- X-Partner-ID: {your_partner_id}
- X-Message-Type: {message_type}

Maximum Payload Size: 10MB
Rate Limit: 1000 requests/hour</code></pre>
            </div>

            <p class="heading is-size-6 mb-3 mt-5">HTTPS Settings</p>
            <div class="field mb-4">
              <label class="label">Partner ID</label>
              <div class="control">
                <input 
                  type="text" 
                  class="input" 
                  placeholder="Your partner ID"
                  v-model="connectivity.https.partnerId"
                />
              </div>
            </div>

            <div class="field mb-4">
              <label class="label">Authentication Token</label>
              <div class="control">
                <input 
                  type="password" 
                  class="input" 
                  placeholder="Your authentication token"
                  v-model="connectivity.https.token"
                />
              </div>
            </div>

            <div class="field mb-4">
              <label class="label">TLS Version</label>
              <div class="select is-fullwidth">
                <select v-model="connectivity.https.tlsVersion">
                  <option value="1.2">TLS 1.2</option>
                  <option value="1.3">TLS 1.3</option>
                </select>
              </div>
              <p class="help">TLS 1.3 recommended for enhanced security</p>
            </div>

            <div class="field">
              <label class="checkbox">
                <input type="checkbox" v-model="connectivity.https.verifyCertificate" />
                Verify SSL/TLS certificate
              </label>
            </div>
          </div>

          <!-- SFTP Configuration -->
          <div v-else-if="selectedMethod === 'sftp'" class="content">
            <p class="heading is-size-6 mb-3">SFTP Connection Details</p>
            <div class="box has-background-dark">
              <pre class="is-size-7 has-text-white"><code>
Host: uat-sftp.westport.io
Port: 22
Directory: /inbox/messages/
Username: {your_username}
Authentication: SSH Key or Password
File Format: JSON (preferred) or XML

Example Command:
sftp -i ~/.ssh/id_rsa -P 22 username@uat-sftp.westport.io
put message.json /inbox/messages/</code></pre>
            </div>

            <p class="heading is-size-6 mb-3 mt-5">SFTP Settings</p>
            <div class="field mb-4">
              <label class="label">Username</label>
              <div class="control">
                <input 
                  type="text" 
                  class="input" 
                  placeholder="SFTP username"
                  v-model="connectivity.sftp.username"
                />
              </div>
            </div>

            <div class="field mb-4">
              <label class="label">Authentication Method</label>
              <div class="select is-fullwidth">
                <select v-model="connectivity.sftp.authMethod">
                  <option value="ssh-key">SSH Key</option>
                  <option value="password">Password</option>
                </select>
              </div>
            </div>

            <div v-if="connectivity.sftp.authMethod === 'password'" class="field mb-4">
              <label class="label">Password</label>
              <div class="control">
                <input 
                  type="password" 
                  class="input" 
                  v-model="connectivity.sftp.password"
                />
              </div>
            </div>

            <div class="field mb-4">
              <label class="label">Remote Directory</label>
              <div class="control">
                <input 
                  type="text" 
                  class="input" 
                  placeholder="/inbox/messages/"
                  v-model="connectivity.sftp.directory"
                />
              </div>
            </div>

            <div class="field">
              <label class="label">File Format</label>
              <div class="select is-fullwidth">
                <select v-model="connectivity.sftp.fileFormat">
                  <option value="json">JSON</option>
                  <option value="xml">XML</option>
                  <option value="csv">CSV</option>
                </select>
              </div>
            </div>
          </div>

          <!-- Email Configuration -->
          <div v-else-if="selectedMethod === 'email'" class="content">
            <p class="heading is-size-6 mb-3">Email Configuration</p>
            <div class="box has-background-dark">
              <pre class="is-size-7 has-text-white"><code>
Recipient Email: uat-messages@westport.io
Subject Format: EDI-{MessageType}-{PartnerID}
Attachment Format: JSON or XML
Max Attachment Size: 25MB

Example Subject:
EDI-COPARN-PARTNER001

Supported Attachment Types:
- .json (JSON format)
- .xml (XML format)
- .csv (Comma-separated values)</code></pre>
            </div>

            <p class="heading is-size-6 mb-3 mt-5">Email Settings</p>
            <div class="field mb-4">
              <label class="label">Your Email Address</label>
              <div class="control">
                <input 
                  type="email" 
                  class="input" 
                  placeholder="your.email@company.com"
                  v-model="connectivity.email.senderEmail"
                />
              </div>
            </div>

            <div class="field mb-4">
              <label class="label">Partner ID (for subject line)</label>
              <div class="control">
                <input 
                  type="text" 
                  class="input" 
                  placeholder="PARTNER001"
                  v-model="connectivity.email.partnerId"
                />
              </div>
            </div>

            <div class="field mb-4">
              <label class="label">Attachment Format</label>
              <div class="select is-fullwidth">
                <select v-model="connectivity.email.attachmentFormat">
                  <option value="json">JSON (recommended)</option>
                  <option value="xml">XML</option>
                  <option value="csv">CSV</option>
                </select>
              </div>
            </div>

            <div class="field">
              <label class="checkbox">
                <input type="checkbox" v-model="connectivity.email.encryptAttachment" />
                Encrypt attachment (PGP)
              </label>
              <p class="help">Recommended for sensitive data</p>
            </div>
          </div>

          <!-- EDI Network Configuration -->
          <div v-else-if="selectedMethod === 'edi'" class="content">
            <p class="heading is-size-6 mb-3">EDI Network (VAN) Setup</p>
            <div class="notification is-warning is-light mb-4">
              <p class="heading is-size-6 mb-2">⚠️ Requires Manual Setup</p>
              <p class="is-size-7">
                EDI Network integration requires coordinated setup with both Westport and your VAN provider. 
                Contact our EDI support team to initiate the process.
              </p>
            </div>

            <div class="box has-background-dark">
              <pre class="is-size-7 has-text-white"><code>
VAN Provider Integration:
- Westport EDI Network ID: WESTPORT001
- Your Company ID: {Your_EDI_ID}

Supported Protocols:
- X.400 (older networks)
- AS2 (modern, secure)
- AS3 (for HTTP transport)
- EDIINT

Standard: X12 EDI Format
Version: 005010

Contact EDI Support:
Email: edi-support@westport.io
Phone: +1-800-WESTPORT
Hours: 9AM-5PM EST, Monday-Friday</code></pre>
            </div>

            <p class="heading is-size-6 mb-3 mt-5">EDI Network Details</p>
            <div class="field mb-4">
              <label class="label">Your EDI ID</label>
              <div class="control">
                <input 
                  type="text" 
                  class="input" 
                  placeholder="Your EDI identification"
                  v-model="connectivity.edi.ediId"
                />
              </div>
            </div>

            <div class="field mb-4">
              <label class="label">VAN Provider</label>
              <div class="select is-fullwidth">
                <select v-model="connectivity.edi.vanProvider">
                  <option value="">-- Select VAN Provider --</option>
                  <option value="sterling">Sterling Commerce</option>
                  <option value="sap">SAP Ariba</option>
                  <option value="infor">Infor</option>
                  <option value="other">Other</option>
                </select>
              </div>
            </div>

            <div class="field mb-4">
              <label class="label">Communication Protocol</label>
              <div class="select is-fullwidth">
                <select v-model="connectivity.edi.protocol">
                  <option value="as2">AS2 (Recommended)</option>
                  <option value="as3">AS3</option>
                  <option value="x400">X.400</option>
                  <option value="other">Other</option>
                </select>
              </div>
            </div>

            <div class="notification is-info is-light">
              <p class="heading is-size-7 mb-2">Next Steps</p>
              <ol class="is-size-7">
                <li>1. Contact our EDI support team at edi-support@westport.io</li>
                <li>2. Provide your EDI ID and VAN provider information</li>
                <li>3. Complete mailbox setup with your VAN provider</li>
                <li>4. Exchange functional acknowledgments (997)</li>
                <li>5. Begin test transmission with sample messages</li>
              </ol>
            </div>
          </div>

          <!-- Action Buttons -->
          <div class="level mt-5">
            <div class="level-left">
              <div class="level-item">
                <button 
                  @click="goBack"
                  class="button"
                >
                  <span class="icon"><font-awesome-icon icon="arrow-left" /></span>
                  <span>Back to Mapping</span>
                </button>
              </div>
            </div>
            <div class="level-right">
              <div class="level-item">
                <button 
                  @click="proceedToTesting"
                  :disabled="!selectedMethod"
                  class="button is-primary"
                >
                  <span class="icon"><font-awesome-icon icon="arrow-right" /></span>
                  <span>Next: Run Tests</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- Configuration History -->
    <div v-if="savedConfigurations.length > 0" class="columns is-multiline mt-5">
      <div class="column is-12">
        <div class="card">
          <header class="card-header">
            <p class="card-header-title">
              <font-awesome-icon icon="history" class="mr-2" />
              Connectivity Configurations
            </p>
          </header>
          <div class="card-content">
            <div class="table-container">
              <table class="table is-fullwidth is-hoverable">
                <thead>
                  <tr>
                    <th>Method</th>
                    <th>Details</th>
                    <th>Created</th>
                    <th>Status</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  <tr v-for="config in savedConfigurations" :key="config.id">
                    <td><strong>{{ getMethodLabel(config.method) }}</strong></td>
                    <td class="is-size-7">
                      <span v-if="config.method === 'api'">API Key: {{ config.data.apiKey.substring(0, 10) }}***</span>
                      <span v-else-if="config.method === 'https'">Partner: {{ config.data.partnerId }}</span>
                      <span v-else-if="config.method === 'sftp'">{{ config.data.username }}@sftp.westport.io</span>
                      <span v-else-if="config.method === 'email'">{{ config.data.senderEmail }}</span>
                      <span v-else-if="config.method === 'edi'">EDI ID: {{ config.data.ediId }}</span>
                    </td>
                    <td class="is-size-7">{{ formatDate(config.createdAt) }}</td>
                    <td>
                      <span class="tag is-success">Active</span>
                    </td>
                    <td>
                      <div class="buttons are-small">
                        <button 
                          @click="loadConfiguration(config)"
                          class="button is-info is-light"
                          title="Load configuration"
                        >
                          <span class="icon is-small"><font-awesome-icon icon="edit" /></span>
                        </button>
                        <button 
                          @click="deleteConfiguration(config.id)"
                          class="button is-danger is-light"
                          title="Delete configuration"
                        >
                          <span class="icon is-small"><font-awesome-icon icon="trash" /></span>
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
    </div>
  </div>
</template>

<script>
export default {
  name: 'ConnectivitySetup',
  data() {
    return {
      selectedMethod: '',
      connectivity: {
        api: {
          apiKey: '',
          timeout: 30,
          retryOnFailure: true
        },
        https: {
          partnerId: '',
          token: '',
          tlsVersion: '1.3',
          verifyCertificate: true
        },
        sftp: {
          username: '',
          authMethod: 'ssh-key',
          password: '',
          directory: '/inbox/messages/',
          fileFormat: 'json'
        },
        email: {
          senderEmail: '',
          partnerId: '',
          attachmentFormat: 'json',
          encryptAttachment: false
        },
        edi: {
          ediId: '',
          vanProvider: '',
          protocol: 'as2'
        }
      },
      savedConfigurations: []
    }
  },
  mounted() {
    this.loadSavedConfigurations()
  },
  methods: {
    selectMethod(method) {
      this.selectedMethod = method
    },
    getMethodLabel(method) {
      const labels = {
        api: 'REST API (JSON)',
        https: 'HTTPS POST',
        sftp: 'SFTP (File Transfer)',
        email: 'Email',
        edi: 'EDI Network (VAN)'
      }
      return labels[method] || method
    },
    goBack() {
      this.$router.push('/self-service-mapping')
    },
    proceedToTesting() {
      if (!this.selectedMethod) {
        alert('Please select a connectivity method')
        return
      }
      this.saveConnectivityConfig()
      this.$router.push('/integration-testing')
    },
    saveConnectivityConfig() {
      if (!this.selectedMethod) {
        alert('Please select a connectivity method')
        return
      }

      const config = {
        id: Date.now(),
        method: this.selectedMethod,
        data: { ...this.connectivity[this.selectedMethod] },
        createdAt: new Date().toISOString()
      }

      this.savedConfigurations.push(config)
      localStorage.setItem('connectivityConfigs', JSON.stringify(this.savedConfigurations))
      
      alert(`${this.getMethodLabel(this.selectedMethod)} configuration saved successfully!`)
      console.log('✅ Connectivity configuration saved:', config)
    },
    clearSelection() {
      this.selectedMethod = ''
      Object.keys(this.connectivity).forEach(key => {
        Object.keys(this.connectivity[key]).forEach(field => {
          if (typeof this.connectivity[key][field] === 'string') {
            this.connectivity[key][field] = ''
          } else if (typeof this.connectivity[key][field] === 'boolean') {
            this.connectivity[key][field] = false
          } else if (typeof this.connectivity[key][field] === 'number') {
            this.connectivity[key][field] = 0
          }
        })
      })
    },
    loadConfiguration(config) {
      this.selectedMethod = config.method
      this.connectivity[config.method] = { ...config.data }
    },
    deleteConfiguration(configId) {
      if (confirm('Are you sure you want to delete this configuration?')) {
        this.savedConfigurations = this.savedConfigurations.filter(c => c.id !== configId)
        localStorage.setItem('connectivityConfigs', JSON.stringify(this.savedConfigurations))
        console.log('✅ Configuration deleted')
      }
    },
    loadSavedConfigurations() {
      const saved = localStorage.getItem('connectivityConfigs')
      if (saved) {
        this.savedConfigurations = JSON.parse(saved)
      }
    },
    formatDate(dateString) {
      const date = new Date(dateString)
      return date.toLocaleDateString('en-US', { 
        year: 'numeric', 
        month: 'short', 
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
      })
    }
  }
}
</script>

<style scoped>
.message.is-info {
  background-color: #082b3f !important;
  color: white !important;
}

.message.is-info .message-header {
  background-color: #082b3f !important;
  color: white !important;
}

.message.is-info .message-body {
  background-color: #0a3a52 !important;
  color: white !important;
}

.connectivity-setup {
  padding: 2rem 1rem;
}

.connectivity-card {
  cursor: pointer;
  transition: all 0.3s ease;
  border: 2px solid #e9ecef;
}

.connectivity-card:hover {
  border-color: #667eea;
  box-shadow: 0 4px 12px rgba(102, 126, 234, 0.2);
  transform: translateY(-4px);
}

.connectivity-card.is-selected {
  border-color: #667eea;
  background-color: #f0f2f5;
  box-shadow: 0 8px 16px rgba(102, 126, 234, 0.3);
}

.connectivity-card.is-selected .card-header {
  background-color: #667eea;
  color: white;
}

.box .content {
  color: #363636;
}

.box .content p,
.box .content h1,
.box .content h2,
.box .content h3,
.box .content h4,
.box .content h5,
.box .content h6,
.box .content strong {
  color: #363636;
}

.box .content .heading {
  color: #363636;
}

code {
  background-color: #f5f5f5;
  padding: 0.2rem 0.4rem;
  border-radius: 3px;
  font-family: 'Monaco', 'Menlo', monospace;
  font-size: 0.875rem;
  color: #363636;
}

pre {
  font-family: 'Monaco', 'Menlo', monospace;
  overflow-x: auto;
  white-space: pre-wrap;
  word-wrap: break-word;
}
</style>
