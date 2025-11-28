<template>
  <div class="system-integration">
    <nav class="breadcrumb mt-5" aria-label="breadcrumbs">
      <ul>
        <li><router-link to="/dashboard">Dashboard</router-link></li>
        <li class="is-active"><router-link to="/system-integration" aria-current="true">System Integration Setup</router-link></li>
      </ul>
    </nav>

    <div class="columns is-multiline">
      <div class="column is-12">
        <h1 class="title">System Integration & Message Delivery</h1>
      </div>
    </div>

    <!-- Integration Overview -->
    <div class="columns is-multiline mb-5">
      <div class="column is-12">
        <div class="card">
          <header class="card-header has-background-info-light">
            <p class="card-header-title">
              <font-awesome-icon icon="project-diagram" class="mr-2" />
              DespaQ EDIC 2.0 Integration Topology
            </p>
          </header>
          <div class="card-content">
            <div class="content">
              <p>
                <strong>Inbound Flow:</strong> Source format → Canonical Layer → Mapping Layer → Target format
              </p>
              <p>
                <strong>Outbound Flow:</strong> Validated messages → Adapter Layer → Target System (OPUS, SCSS, ETP 3.0, etc.)
              </p>
              <p>
                <strong>Acknowledgment:</strong> System responses → Reverse pipeline → Partner notification
              </p>
            </div>
            <div class="box has-background-white-bis">
              <p class="heading is-size-6 mb-3">Supported Message Types</p>
              <div class="tags">
                <span class="tag is-light">COPARN</span>
                <span class="tag is-light">CODECO</span>
                <span class="tag is-light">COARRI</span>
                <span class="tag is-light">CUSDEC</span>
                <span class="tag is-light">BAPLIE</span>
                <span class="tag is-light">IFTMIN</span>
                <span class="tag is-light">And more...</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- System Configuration Links -->
    <div class="columns is-multiline mb-5">
      <div class="column is-12">
        <p class="heading">System-Specific Configuration</p>
        <p class="help mb-3">Access detailed configuration pages for each system's specific settings, endpoints, and message types</p>
      </div>

      <div class="column is-6-tablet is-3-desktop">
        <router-link to="/system-config-opus" class="card has-background-info-light">
          <div class="card-content has-text-centered">
            <p class="heading"><font-awesome-icon icon="cube" class="mr-2" />OPUS Configuration</p>
            <p class="is-size-7">Port operations, berths, vessels</p>
          </div>
        </router-link>
      </div>

      <div class="column is-6-tablet is-3-desktop">
        <router-link to="/system-config-scss" class="card has-background-info-light">
          <div class="card-content has-text-centered">
            <p class="heading"><font-awesome-icon icon="ship" class="mr-2" />SCSS Configuration</p>
            <p class="is-size-7">Container tracking, customs</p>
          </div>
        </router-link>
      </div>

      <div class="column is-6-tablet is-3-desktop">
        <router-link to="/system-config-etp3" class="card has-background-info-light">
          <div class="card-content has-text-centered">
            <p class="heading"><font-awesome-icon icon="chart-bar" class="mr-2" />ETP 3.0 Configuration</p>
            <p class="is-size-7">Financial, compliance, GL</p>
          </div>
        </router-link>
      </div>
    </div>

    <!-- System Target Selection -->
    <div class="columns is-multiline mb-5">
      <div class="column is-12">
        <p class="heading">Select Target System(s)</p>
      </div>

      <!-- OPUS -->
      <div class="column is-6">
        <div class="card" :class="{ 'has-background-info-light': systemTargets.opus.enabled }">
          <div class="card-header">
            <p class="card-header-title">
              <font-awesome-icon icon="cube" class="mr-2" />
              OPUS (Port Operations)
            </p>
            <div class="card-header-icon">
              <label class="checkbox">
                <input type="checkbox" v-model="systemTargets.opus.enabled">
              </label>
            </div>
          </div>
          <div v-if="systemTargets.opus.enabled" class="card-content">
            <div class="content is-size-7 mb-4">
              <p><strong>Purpose:</strong> Port operations, vessel planning, berth allocation, and equipment management</p>
              <p class="mt-2"><strong>Messages:</strong> COPARN, CODECO, BAPLIE</p>
            </div>
            <div class="field">
              <label class="label is-size-7">API Endpoint</label>
              <div class="control">
                <input
                  type="text"
                  class="input is-small"
                  v-model="systemTargets.opus.endpoint"
                  placeholder="https://opus.westport.io/api/v1/messages"
                />
              </div>
            </div>
            <div class="field">
              <label class="label is-size-7">API Key</label>
              <div class="control">
                <input
                  type="password"
                  class="input is-small"
                  v-model="systemTargets.opus.apiKey"
                  placeholder="Your OPUS API key"
                />
              </div>
            </div>
            <div class="field">
              <label class="label is-size-7">System ID</label>
              <div class="control">
                <input
                  type="text"
                  class="input is-small"
                  v-model="systemTargets.opus.systemId"
                  placeholder="e.g., OPUS-PROD-001"
                />
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- SCSS -->
      <div class="column is-6">
        <div class="card" :class="{ 'has-background-info-light': systemTargets.scss.enabled }">
          <div class="card-header">
            <p class="card-header-title">
              <font-awesome-icon icon="ship" class="mr-2" />
              SCSS (Shipping/Container)
            </p>
            <div class="card-header-icon">
              <label class="checkbox">
                <input type="checkbox" v-model="systemTargets.scss.enabled">
              </label>
            </div>
          </div>
          <div v-if="systemTargets.scss.enabled" class="card-content">
            <div class="content is-size-7 mb-4">
              <p><strong>Purpose:</strong> Container tracking, shipping documentation, manifest management</p>
              <p class="mt-2"><strong>Messages:</strong> COARRI, IFTMIN, CUSDEC</p>
            </div>
            <div class="field">
              <label class="label is-size-7">API Endpoint</label>
              <div class="control">
                <input
                  type="text"
                  class="input is-small"
                  v-model="systemTargets.scss.endpoint"
                  placeholder="https://scss.westport.io/api/v1/messages"
                />
              </div>
            </div>
            <div class="field">
              <label class="label is-size-7">API Key</label>
              <div class="control">
                <input
                  type="password"
                  class="input is-small"
                  v-model="systemTargets.scss.apiKey"
                  placeholder="Your SCSS API key"
                />
              </div>
            </div>
            <div class="field">
              <label class="label is-size-7">Facility Code</label>
              <div class="control">
                <input
                  type="text"
                  class="input is-small"
                  v-model="systemTargets.scss.facilityCode"
                  placeholder="e.g., WP-SG"
                />
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- ETP 3.0 -->
      <div class="column is-6">
        <div class="card" :class="{ 'has-background-info-light': systemTargets.etp.enabled }">
          <div class="card-header">
            <p class="card-header-title">
              <font-awesome-icon icon="network-wired" class="mr-2" />
              ETP 3.0 (Enterprise)
            </p>
            <div class="card-header-icon">
              <label class="checkbox">
                <input type="checkbox" v-model="systemTargets.etp.enabled">
              </label>
            </div>
          </div>
          <div v-if="systemTargets.etp.enabled" class="card-content">
            <div class="content is-size-7 mb-4">
              <p><strong>Purpose:</strong> Enterprise resource planning, financial integration, compliance reporting</p>
              <p class="mt-2"><strong>Messages:</strong> All message types with enterprise context</p>
            </div>
            <div class="field">
              <label class="label is-size-7">Web Service URL</label>
              <div class="control">
                <input
                  type="text"
                  class="input is-small"
                  v-model="systemTargets.etp.wsUrl"
                  placeholder="https://etp3.westport.io/ws/messages"
                />
              </div>
            </div>
            <div class="field">
              <label class="label is-size-7">User</label>
              <div class="control">
                <input
                  type="text"
                  class="input is-small"
                  v-model="systemTargets.etp.username"
                  placeholder="ETP username"
                />
              </div>
            </div>
            <div class="field">
              <label class="label is-size-7">Password</label>
              <div class="control">
                <input
                  type="password"
                  class="input is-small"
                  v-model="systemTargets.etp.password"
                  placeholder="ETP password"
                />
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- Custom System -->
      <div class="column is-6">
        <div class="card" :class="{ 'has-background-info-light': systemTargets.custom.enabled }">
          <div class="card-header">
            <p class="card-header-title">
              <font-awesome-icon icon="puzzle-piece" class="mr-2" />
              Custom Integration
            </p>
            <div class="card-header-icon">
              <label class="checkbox">
                <input type="checkbox" v-model="systemTargets.custom.enabled">
              </label>
            </div>
          </div>
          <div v-if="systemTargets.custom.enabled" class="card-content">
            <div class="content is-size-7 mb-4">
              <p><strong>Purpose:</strong> Integrate with custom or third-party systems</p>
              <p class="mt-2"><strong>Protocol Support:</strong> REST, SOAP, SFTP, Database, EDI</p>
            </div>
            <div class="field">
              <label class="label is-size-7">System Name</label>
              <div class="control">
                <input
                  type="text"
                  class="input is-small"
                  v-model="systemTargets.custom.systemName"
                  placeholder="e.g., LegacyERP, CustomPortal"
                />
              </div>
            </div>
            <div class="field">
              <label class="label is-size-7">Integration Protocol</label>
              <div class="control">
                <div class="select is-small is-fullwidth">
                  <select v-model="systemTargets.custom.protocol">
                    <option value="rest">REST API</option>
                    <option value="soap">SOAP Web Service</option>
                    <option value="sftp">SFTP File Transfer</option>
                    <option value="database">Database Direct</option>
                    <option value="edi">EDI Network</option>
                  </select>
                </div>
              </div>
            </div>
            <div class="field">
              <label class="label is-size-7">Endpoint/Connection String</label>
              <div class="control">
                <input
                  type="text"
                  class="input is-small"
                  v-model="systemTargets.custom.endpoint"
                  placeholder="Connection details"
                />
              </div>
            </div>
            <div class="field">
              <label class="label is-size-7">Authentication Details</label>
              <div class="control">
                <textarea
                  class="textarea is-small"
                  v-model="systemTargets.custom.authDetails"
                  placeholder="API key, username/password, token, etc."
                  rows="3"
                ></textarea>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- Message Routing Rules -->
    <div class="columns is-multiline mb-5">
      <div class="column is-12">
        <div class="card">
          <header class="card-header">
            <p class="card-header-title">
              <font-awesome-icon icon="directions" class="mr-2" />
              Message Routing Rules
            </p>
          </header>
          <div class="card-content">
            <p class="heading mb-3">Configure which messages route to which systems</p>
            <div class="table-container">
              <table class="table is-fullwidth is-striped">
                <thead>
                  <tr>
                    <th>Message Type</th>
                    <th>OPUS</th>
                    <th>SCSS</th>
                    <th>ETP 3.0</th>
                    <th>Custom</th>
                    <th>Priority</th>
                  </tr>
                </thead>
                <tbody>
                  <tr v-for="msgType in messageTypes" :key="msgType.code">
                    <td><strong>{{ msgType.code }}</strong></td>
                    <td>
                      <label class="checkbox">
                        <input
                          type="checkbox"
                          :checked="isRoutedTo(msgType.code, 'opus')"
                          @change="toggleRoute(msgType.code, 'opus', $event)"
                        >
                      </label>
                    </td>
                    <td>
                      <label class="checkbox">
                        <input
                          type="checkbox"
                          :checked="isRoutedTo(msgType.code, 'scss')"
                          @change="toggleRoute(msgType.code, 'scss', $event)"
                        >
                      </label>
                    </td>
                    <td>
                      <label class="checkbox">
                        <input
                          type="checkbox"
                          :checked="isRoutedTo(msgType.code, 'etp')"
                          @change="toggleRoute(msgType.code, 'etp', $event)"
                        >
                      </label>
                    </td>
                    <td>
                      <label class="checkbox">
                        <input
                          type="checkbox"
                          :checked="isRoutedTo(msgType.code, 'custom')"
                          @change="toggleRoute(msgType.code, 'custom', $event)"
                        >
                      </label>
                    </td>
                    <td>
                      <div class="select is-small">
                        <select :value="getMessagePriority(msgType.code)" @change="setMessagePriority(msgType.code, $event)">
                          <option value="low">Low</option>
                          <option value="normal" selected>Normal</option>
                          <option value="high">High</option>
                        </select>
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

    <!-- Save & Test -->
    <div class="level mb-5">
      <div class="level-left">
        <div class="level-item">
          <button @click="goBack" class="button">
            <span class="icon"><font-awesome-icon icon="arrow-left" /></span>
            <span>Back</span>
          </button>
        </div>
      </div>
      <div class="level-right">
        <div class="level-item">
          <div class="buttons">
            <button @click="testConnections" class="button is-warning">
              <span class="icon"><font-awesome-icon icon="flask" /></span>
              <span>Test Connections</span>
            </button>
            <button @click="saveConfiguration" class="button is-success" :disabled="saving">
              <span class="icon"><font-awesome-icon icon="save" /></span>
              <span v-if="!saving">Save Configuration</span>
              <span v-else>Saving...</span>
            </button>
          </div>
        </div>
      </div>
    </div>

    <!-- Test Results -->
    <div v-if="testResults" class="card">
      <header class="card-header">
        <p class="card-header-title">
          <font-awesome-icon icon="check-circle" class="mr-2" />
          Connection Test Results
        </p>
      </header>
      <div class="card-content">
        <div v-for="(result, system) in testResults" :key="system" class="box mb-3" :class="result.success ? 'has-background-warning-light' : 'has-background-danger-light'">
          <div class="level">
            <div class="level-left">
              <div class="level-item">
                <p>
                  <strong>{{ system.toUpperCase() }}</strong>
                  <span v-if="result.success" class="tag is-warning ml-2">✓ Connected</span>
                  <span v-else class="tag is-danger ml-2">✗ Failed</span>
                </p>
              </div>
            </div>
            <div class="level-right">
              <div class="level-item">
                <p class="is-size-7">{{ result.message }}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: 'SystemIntegration',
  data() {
    return {
      systemTargets: {
        opus: {
          enabled: false,
          endpoint: 'https://opus.westport.io/api/v1/messages',
          apiKey: '',
          systemId: ''
        },
        scss: {
          enabled: false,
          endpoint: 'https://scss.westport.io/api/v1/messages',
          apiKey: '',
          facilityCode: ''
        },
        etp: {
          enabled: false,
          wsUrl: 'https://etp3.westport.io/ws/messages',
          username: '',
          password: ''
        },
        custom: {
          enabled: false,
          systemName: '',
          protocol: 'rest',
          endpoint: '',
          authDetails: ''
        }
      },
      messageTypes: [
        { code: 'COPARN', name: 'Container Announcement' },
        { code: 'CODECO', name: 'Container Gate Movement' },
        { code: 'COARRI', name: 'Container Arrival' },
        { code: 'CUSDEC', name: 'Customs Declaration' },
        { code: 'BAPLIE', name: 'Stowage Plan' },
        { code: 'IFTMIN', name: 'Transport Instructions' }
      ],
      messageRouting: {},
      messagePriority: {},
      testResults: null,
      saving: false
    }
  },
  methods: {
    isRoutedTo(messageType, system) {
      return this.messageRouting[messageType]?.includes(system) || false
    },

    toggleRoute(messageType, system, event) {
      if (!this.messageRouting[messageType]) {
        this.messageRouting[messageType] = []
      }

      if (event.target.checked) {
        this.messageRouting[messageType].push(system)
      } else {
        this.messageRouting[messageType] = this.messageRouting[messageType].filter(s => s !== system)
      }
    },

    getMessagePriority(messageType) {
      return this.messagePriority[messageType] || 'normal'
    },

    setMessagePriority(messageType, event) {
      this.messagePriority[messageType] = event.target.value
    },

    async testConnections() {
      const results = {}
      const systems = ['opus', 'scss', 'etp', 'custom']

      for (const system of systems) {
        if (this.systemTargets[system].enabled) {
          results[system] = await this.testSystemConnection(system)
        }
      }

      this.testResults = results
    },

    async testSystemConnection(system) {
      // Simulate connection test
      return new Promise(resolve => {
        setTimeout(() => {
          const success = Math.random() > 0.2 // 80% success rate
          resolve({
            success,
            message: success
              ? `✓ Successfully connected to ${system.toUpperCase()}`
              : `✗ Connection failed - please verify credentials and endpoint`
          })
        }, 1000)
      })
    },

    async saveConfiguration() {
      this.saving = true
      try {
        const config = {
          systemTargets: this.systemTargets,
          messageRouting: this.messageRouting,
          messagePriority: this.messagePriority,
          savedAt: new Date().toISOString()
        }

        localStorage.setItem('systemIntegrationConfig', JSON.stringify(config))
        alert('✅ System integration configuration saved successfully!')
        
      } catch (error) {
        alert(`❌ Error saving configuration: ${error.message}`)
      } finally {
        this.saving = false
      }
    },

    goBack() {
      this.$router.back()
    },

    loadConfiguration() {
      const saved = localStorage.getItem('systemIntegrationConfig')
      if (saved) {
        const config = JSON.parse(saved)
        this.systemTargets = config.systemTargets
        this.messageRouting = config.messageRouting || {}
        this.messagePriority = config.messagePriority || {}
      }
    }
  },
  mounted() {
    this.loadConfiguration()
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

.tag.is-info {
  background-color: #082b3f !important;
  color: white !important;
}

.button.is-warning {
  background-color: #ffdd57 !important;
  border-color: #ffdd57 !important;
  color: #363636 !important;
}

.button.is-warning:hover {
  background-color: #ffd93d !important;
  border-color: #ffd93d !important;
}

.button.is-warning .icon {
  color: #363636 !important;
}

.tag.is-warning {
  background-color: #ffdd57 !important;
  color: #363636 !important;
}

.has-background-warning-light {
  background-color: #fffbeb !important;
}

.has-background-info-light {
  background-color: #e8f4f8 !important;
}

.system-integration {
  padding: 1.5rem;
}

.card {
  transition: all 0.3s ease;
}

.card:hover {
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
}

.checkbox {
  margin-right: 0.5rem;
}

.table-container {
  overflow-x: auto;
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
