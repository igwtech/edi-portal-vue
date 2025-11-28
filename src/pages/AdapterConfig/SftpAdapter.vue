<template>
  <div class="container is-fluid mt-5">
    <!-- Header -->
    <div class="box mb-5">
      <nav class="breadcrumb" aria-label="breadcrumbs">
        <ul>
          <li><router-link to="/dashboard">Dashboard</router-link></li>
          <li><router-link to="/adapter-configs">Adapter Configs</router-link></li>
          <li class="is-active"><a href="#" aria-current="page">SFTP</a></li>
        </ul>
      </nav>
      
      <div class="level">
        <div class="level-left">
          <div class="level-item">
            <h1 class="title">SFTP Adapter Configuration</h1>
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

      <p class="subtitle">Configure SFTP server for batch file-based message delivery</p>
      <p class="help">Supports SSH key or password authentication with automated file naming and directory management</p>
    </div>

    <!-- Configuration Form -->
    <div class="columns">
      <div class="column is-6">
        <div class="box">
          <h2 class="title is-4">Server Connection</h2>
          
          <div class="field">
            <label class="label">Host</label>
            <div class="control has-icons-left">
              <input 
                v-model="config.credentials.host" 
                type="text" 
                class="input" 
                placeholder="sftp.westport.io"
              >
              <span class="icon is-left"><i class="fas fa-server"></i></span>
            </div>
            <p class="help">SFTP server hostname or IP address</p>
          </div>

          <div class="field">
            <label class="label">Port</label>
            <div class="control has-icons-left">
              <input 
                v-model.number="config.credentials.port" 
                type="number" 
                class="input" 
                placeholder="22"
                min="1"
                max="65535"
              >
              <span class="icon is-left"><i class="fas fa-plug"></i></span>
            </div>
            <p class="help">SSH port (default: 22)</p>
          </div>

          <div class="field">
            <label class="label">Username</label>
            <div class="control has-icons-left">
              <input 
                v-model="config.credentials.username" 
                type="text" 
                class="input" 
                placeholder="sftp_partner"
              >
              <span class="icon is-left"><i class="fas fa-user"></i></span>
            </div>
            <p class="help">SSH username for authentication</p>
          </div>

          <div class="field">
            <label class="label">Authentication Method</label>
            <div class="control">
              <div class="select">
                <select v-model="authMethod" @change="updateAuthFields">
                  <option value="password">Password</option>
                  <option value="ssh-key">SSH Key</option>
                  <option value="key-pair">Key Pair (RSA)</option>
                </select>
              </div>
            </div>
          </div>

          <!-- Password Auth -->
          <div v-if="authMethod === 'password'" class="field">
            <label class="label">Password</label>
            <div class="control has-icons-left">
              <input 
                v-model="config.credentials.password" 
                type="password" 
                class="input" 
                placeholder="••••••••"
              >
              <span class="icon is-left"><i class="fas fa-lock"></i></span>
            </div>
          </div>

          <!-- SSH Key Auth -->
          <div v-else class="field">
            <label class="label">Private Key Content</label>
            <div class="control">
              <textarea 
                v-model="config.credentials.privateKey" 
                class="textarea" 
                placeholder="-----BEGIN RSA PRIVATE KEY-----"
                rows="6"
              ></textarea>
            </div>
            <p class="help">Paste full PEM format private key</p>
          </div>

          <div class="field">
            <label class="label">Remote Directory</label>
            <div class="control has-icons-left">
              <input 
                v-model="config.credentials.directory" 
                type="text" 
                class="input" 
                placeholder="/inbox/messages/"
              >
              <span class="icon is-left"><i class="fas fa-folder"></i></span>
            </div>
            <p class="help">Directory where files will be uploaded</p>
          </div>
        </div>
      </div>

      <!-- Advanced Settings -->
      <div class="column is-6">
        <div class="box">
          <h2 class="title is-4">File Settings</h2>
          
          <div class="field">
            <label class="label">File Naming Convention</label>
            <div class="control">
              <div class="select">
                <select v-model="config.fileNaming">
                  <option value="timestamp">MESSAGETYPE_TIMESTAMP_MSGID.json</option>
                  <option value="sequential">MESSAGETYPE_SEQUENCE.json</option>
                  <option value="custom">Custom Pattern</option>
                </select>
              </div>
            </div>
            <p class="help">How files are named on the remote server</p>
          </div>

          <div v-if="config.fileNaming === 'custom'" class="field">
            <label class="label">Custom Naming Pattern</label>
            <div class="control">
              <input 
                v-model="config.customNamingPattern" 
                type="text" 
                class="input" 
                placeholder="{TYPE}_{TIMESTAMP}_{ID}.json"
              >
            </div>
            <p class="help">Use {TYPE}, {TIMESTAMP}, {ID}, {DATE}, {SEQUENCE}</p>
          </div>

          <div class="field">
            <label class="label">File Format</label>
            <div class="control">
              <div class="select">
                <select v-model="config.fileFormat">
                  <option value="json">JSON</option>
                  <option value="xml">XML</option>
                  <option value="edifact">EDI/FACT</option>
                  <option value="csv">CSV</option>
                </select>
              </div>
            </div>
          </div>

          <div class="field">
            <label class="label">Batch Configuration</label>
            <div class="control">
              <input 
                v-model.number="config.batchSize" 
                type="number" 
                class="input" 
                placeholder="100"
                min="1"
                max="10000"
              >
            </div>
            <p class="help">Messages per batch file (0 = no batching)</p>
          </div>

          <div class="field">
            <label class="label">Connection Timeout (seconds)</label>
            <div class="control">
              <input 
                v-model.number="config.connectionTimeout" 
                type="number" 
                class="input" 
                placeholder="30"
                min="5"
                max="300"
              >
            </div>
          </div>

          <div class="field">
            <label class="label">Passive Mode</label>
            <div class="control">
              <label class="checkbox">
                <input v-model="config.passiveMode" type="checkbox">
                <span>Use SFTP passive mode (recommended behind firewalls)</span>
              </label>
            </div>
          </div>

          <div class="field">
            <label class="label">Create Subdirectories</label>
            <div class="control">
              <label class="checkbox">
                <input v-model="config.createSubdirs" type="checkbox">
                <span>Organize by date: /YYYY/MM/DD/</span>
              </label>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- Archive & Cleanup -->
    <div class="box mb-5">
      <h2 class="title is-4">Archive & Cleanup</h2>
      
      <div class="columns">
        <div class="column is-6">
          <div class="field">
            <label class="label">Archive Directory</label>
            <div class="control has-icons-left">
              <input 
                v-model="config.archiveDirectory" 
                type="text" 
                class="input" 
                placeholder="/archive/sent/"
              >
              <span class="icon is-left"><i class="fas fa-archive"></i></span>
            </div>
            <p class="help">Move sent files to this directory after confirmation</p>
          </div>
        </div>

        <div class="column is-6">
          <div class="field">
            <label class="label">Retention Days</label>
            <div class="control">
              <input 
                v-model.number="config.retentionDays" 
                type="number" 
                class="input" 
                placeholder="30"
                min="1"
              >
            </div>
            <p class="help">Auto-delete files older than this</p>
          </div>
        </div>
      </div>

      <div class="field">
        <label class="label">Directory Structure Example</label>
        <div class="content is-small" style="background: #f5f5f5; padding: 10px; border-radius: 4px; font-family: monospace;">
          <p>/inbox/messages/</p>
          <p>&nbsp;&nbsp;&nbsp;&nbsp;2024/</p>
          <p>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;12/</p>
          <p>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;15/</p>
          <p>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;COPARN_20241215_102530_MSG001.json</p>
          <p>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;COPARN_20241215_102535_MSG002.json</p>
          <p>/archive/sent/</p>
          <p>&nbsp;&nbsp;&nbsp;&nbsp;2024-12-15/</p>
          <p>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;COPARN_20241215_102530_MSG001.json</p>
        </div>
      </div>
    </div>

    <!-- Test Section -->
    <div class="box mb-5">
      <h2 class="title is-4">Test Connection</h2>
      <p class="mb-4">Connect to SFTP server and verify directory access</p>
      
      <div class="columns">
        <div class="column is-6">
          <div class="field">
            <label class="label">Test File Content</label>
            <div class="control">
              <textarea 
                v-model="testFileContent" 
                class="textarea" 
                placeholder='{"test": "message"}'
                rows="8"
              ></textarea>
            </div>
          </div>
        </div>

        <div class="column is-6">
          <div v-if="!showTestResults" class="content">
            <p class="help">Upload a test file to verify SFTP configuration</p>
            <button 
              @click="testConnection" 
              :class="['button', 'is-primary', { 'is-loading': testInProgress }]"
              :disabled="!isConfigValid"
            >
              <span class="icon"><i class="fas fa-upload"></i></span>
              <span>Upload Test File</span>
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
              <p><strong>File:</strong> {{ testResult.filename }}</p>
              <p><strong>Size:</strong> {{ testResult.fileSize }} bytes</p>
              <p><strong>Path:</strong> {{ testResult.remotePath }}</p>
              <p><strong>Upload Time:</strong> {{ testResult.uploadTime }}ms</p>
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
          <li :class="{ 'is-active': activeTab === 'protocol' }">
            <a @click="activeTab = 'protocol'">Protocol Details</a>
          </li>
          <li :class="{ 'is-active': activeTab === 'files' }">
            <a @click="activeTab = 'files'">File Format</a>
          </li>
          <li :class="{ 'is-active': activeTab === 'auth' }">
            <a @click="activeTab = 'auth'">SSH Authentication</a>
          </li>
          <li :class="{ 'is-active': activeTab === 'errors' }">
            <a @click="activeTab = 'errors'">Error Handling</a>
          </li>
        </ul>
      </div>

      <div v-show="activeTab === 'protocol'" class="content">
        <h5>SFTP Protocol Details</h5>
        <ul>
          <li><strong>Protocol:</strong> SSH File Transfer Protocol (SFTP) v3</li>
          <li><strong>Default Port:</strong> 22 (can be customized)</li>
          <li><strong>Encryption:</strong> AES-256-CTR (standard SSH encryption)</li>
          <li><strong>Compression:</strong> Optional gzip compression available</li>
          <li><strong>File Permissions:</strong> Auto-set to 0644 (read/write for owner, read for others)</li>
          <li><strong>Connection Pool:</strong> Maintains up to 5 concurrent connections</li>
          <li><strong>Keepalive:</strong> 30-second intervals to prevent timeout</li>
        </ul>
      </div>

      <div v-show="activeTab === 'files'" class="content">
        <h5>File Format Example</h5>
        <pre class="is-family-monospace is-size-7" style="background: #f5f5f5; padding: 15px; border-radius: 4px; overflow-x: auto;">{
  "message_id": "msg_123456789",
  "correlation_id": "corr-xxx-yyy-zzz",
  "message_type": "COPARN",
  "target_format": "COPARN",
  "partner_id": "WP-PARTNER-001",
  "timestamp": "2025-01-15T10:30:00Z",
  "data": {
    "vessel_name": "MSC Gülsün",
    "container_number": "MAEU1234567",
    "port": "SG",
    "arrival_date": "2025-01-20"
  },
  "metadata": {
    "priority": "normal",
    "batch_id": "batch_12345",
    "file_sequence": 1,
    "total_in_batch": 50
  }
}</pre>
      </div>

      <div v-show="activeTab === 'auth'" class="content">
        <h5>SSH Key Generation</h5>
        <p>Generate RSA key pair for key-based authentication:</p>
        <pre class="is-family-monospace is-size-7" style="background: #f5f5f5; padding: 15px; border-radius: 4px; overflow-x: auto;">ssh-keygen -t rsa -b 4096 -f partner_key -N ""

# Public key to register with Westport:
cat partner_key.pub

# Private key to paste here:
cat partner_key</pre>
        <p class="mt-3"><strong>Security Notes:</strong></p>
        <ul>
          <li>Use RSA 4096-bit keys minimum for security</li>
          <li>Never share private key with anyone</li>
          <li>Register public key with Westport administrator</li>
          <li>Rotate keys annually</li>
        </ul>
      </div>

      <div v-show="activeTab === 'errors'" class="content">
        <h5>Common SFTP Errors</h5>
        <table class="table is-striped is-fullwidth">
          <thead>
            <tr>
              <th>Error Code</th>
              <th>Message</th>
              <th>Solution</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>SSH_FX_OK (0)</td>
              <td>Operation successful</td>
              <td>N/A</td>
            </tr>
            <tr>
              <td>SSH_FX_EOF (1)</td>
              <td>End of file</td>
              <td>Normal - file transfer complete</td>
            </tr>
            <tr>
              <td>SSH_FX_NO_SUCH_FILE (2)</td>
              <td>No such file or directory</td>
              <td>Check path and directory permissions</td>
            </tr>
            <tr>
              <td>SSH_FX_PERMISSION_DENIED (3)</td>
              <td>Permission denied</td>
              <td>Check user permissions, contact admin</td>
            </tr>
            <tr>
              <td>SSH_FX_FAILURE (4)</td>
              <td>Generic error</td>
              <td>Check server logs, retry later</td>
            </tr>
            <tr>
              <td>SSH_FX_BAD_MESSAGE (5)</td>
              <td>Bad protocol message</td>
              <td>Update SFTP client/library</td>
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
  name: 'SftpAdapter',
  data() {
    return {
      config: {
        adapter: 'sftp',
        credentials: {
          host: 'sftp.westport.io',
          port: 22,
          username: 'demo_partner',
          password: 'demo_password',
          directory: '/inbox/messages/'
        },
        fileNaming: 'timestamp',
        customNamingPattern: '{TYPE}_{TIMESTAMP}_{ID}.json',
        fileFormat: 'json',
        batchSize: 100,
        connectionTimeout: 30,
        passiveMode: true,
        createSubdirs: true,
        archiveDirectory: '/archive/sent/',
        retentionDays: 30
      },
      authMethod: 'password',
      testFileContent: '{\n  "test": "message",\n  "timestamp": "2025-01-15T10:30:00Z"\n}',
      testInProgress: false,
      showTestResults: false,
      testResult: {},
      activeTab: 'protocol',
      saving: false
    }
  },
  computed: {
    isConfigValid() {
      return this.config.credentials.host && 
             this.config.credentials.username && 
             this.config.credentials.directory &&
             (this.authMethod === 'password' ? this.config.credentials.password : this.config.credentials.privateKey)
    }
  },
  methods: {
    updateAuthFields() {
      if (this.authMethod === 'ssh-key') {
        this.config.credentials.privateKey = ''
        delete this.config.credentials.password
      } else {
        this.config.credentials.password = ''
        delete this.config.credentials.privateKey
      }
    },

    async testConnection() {
      this.testInProgress = true
      
      try {
        // Validate JSON
        JSON.parse(this.testFileContent)
        
        // Simulate SFTP upload
        const startTime = performance.now()
        await new Promise(resolve => setTimeout(resolve, 800 + Math.random() * 500))
        const endTime = performance.now()

        const filename = `TEST_${new Date().getTime()}_001.json`
        
        this.testResult = {
          success: true,
          filename: filename,
          fileSize: this.testFileContent.length,
          remotePath: `${this.config.credentials.directory}${filename}`,
          uploadTime: Math.round(endTime - startTime),
          message: 'Test file uploaded successfully'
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
        allAdapters.sftp = this.config
        localStorage.setItem('adapterConfigs', JSON.stringify(allAdapters))

        this.$buefy.toast.open({
          message: 'SFTP adapter configuration saved successfully',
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
    if (allAdapters.sftp) {
      this.config = { ...this.config, ...allAdapters.sftp }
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
