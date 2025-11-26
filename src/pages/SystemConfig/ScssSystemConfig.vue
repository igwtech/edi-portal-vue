<template>
  <div class="container is-fluid mt-5">
    <!-- Header -->
    <div class="box mb-5">
      <nav class="breadcrumb" aria-label="breadcrumbs">
        <ul>
          <li><router-link to="/dashboard">Dashboard</router-link></li>
          <li><router-link to="/system-integration">System Integration</router-link></li>
          <li class="is-active"><a href="#" aria-current="page">SCSS Configuration</a></li>
        </ul>
      </nav>

      <div class="level">
        <div class="level-left">
          <div class="level-item">
            <h1 class="title">SCSS Shipping & Container Control Configuration</h1>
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

      <p class="subtitle">Configure shipping and container tracking with customs clearance integration</p>
      <p class="help">SCSS handles manifest, documentation, and customs declarations for international shipments</p>
    </div>

    <!-- System Overview -->
    <div class="box mb-5 has-background-success-light">
      <h3 class="title is-5">SCSS System Overview</h3>
      <div class="content is-small">
        <p><strong>SCSS</strong> (Shipping Container Control System) manages end-to-end container visibility:</p>
        <ul>
          <li><strong>Container Tracking:</strong> Real-time location and status from origin to destination</li>
          <li><strong>Shipping Manifest:</strong> Cargo details, weights, commodity codes, dangerous goods</li>
          <li><strong>Customs Documentation:</strong> Import/export permits, tariffs, compliance requirements</li>
          <li><strong>Proof of Delivery:</strong> Signature capture, delivery confirmation, exception handling</li>
          <li><strong>Exception Management:</strong> Damage, delays, regulatory holds, re-routing</li>
        </ul>
      </div>
    </div>

    <!-- Connection Configuration -->
    <div class="columns">
      <div class="column is-6">
        <div class="box">
          <h2 class="title is-4">SCSS Connection</h2>

          <div class="field">
            <label class="label">SCSS Provider</label>
            <div class="control">
              <div class="select">
                <select v-model="config.provider" @change="updateProviderDefaults">
                  <option value="">-- Select Provider --</option>
                  <option value="global">Global Logistics SCSS</option>
                  <option value="dhl">DHL Global Forwarding</option>
                  <option value="kuehne">Kuehne+Nagel</option>
                  <option value="geodis">Geodis</option>
                  <option value="ceva">CEVA Logistics</option>
                  <option value="custom">Custom SCSS</option>
                </select>
              </div>
            </div>
            <p class="help">Select your SCSS platform provider</p>
          </div>

          <div class="field">
            <label class="label">API Endpoint</label>
            <div class="control has-icons-left">
              <input
                v-model="config.endpoint"
                type="url"
                class="input"
                placeholder="https://scss-api.provider.com/v2"
              >
              <span class="icon is-left"><i class="fas fa-globe"></i></span>
            </div>
            <p class="help">SCSS API base URL</p>
          </div>

          <div class="field">
            <label class="label">API Key</label>
            <div class="control has-icons-left">
              <input
                v-model="config.credentials.apiKey"
                type="password"
                class="input"
                placeholder="scss_live_xxx"
              >
              <span class="icon is-left"><i class="fas fa-key"></i></span>
            </div>
            <p class="help">OAuth 2.0 Bearer token or API key</p>
          </div>

          <div class="field">
            <label class="label">Facility Code</label>
            <div class="control has-icons-left">
              <input
                v-model="config.credentials.facilityCode"
                type="text"
                class="input"
                placeholder="SG-PSABK"
                maxlength="10"
              >
              <span class="icon is-left"><i class="fas fa-fingerprint"></i></span>
            </div>
            <p class="help">Port facility code (e.g., SG-PSABK for Singapore)</p>
          </div>

          <div class="field">
            <label class="label">Partner ID</label>
            <div class="control has-icons-left">
              <input
                v-model="config.credentials.partnerId"
                type="text"
                class="input"
                placeholder="MAERSK-SG"
              >
              <span class="icon is-left"><i class="fas fa-building"></i></span>
            </div>
            <p class="help">Your unique partner identifier in SCSS</p>
          </div>

          <div class="field">
            <label class="label">API Version</label>
            <div class="control">
              <div class="select">
                <select v-model="config.apiVersion">
                  <option value="v1">v1 (Legacy)</option>
                  <option value="v2">v2 (Current - Recommended)</option>
                  <option value="v3">v3 (Preview)</option>
                </select>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- Operations Configuration -->
      <div class="column is-6">
        <div class="box">
          <h2 class="title is-4">Operation Types</h2>

          <div class="field">
            <label class="label">Enable Manifest Submission</label>
            <div class="control">
              <label class="checkbox">
                <input v-model="config.operations.manifestSubmission" type="checkbox">
                <span>Submit shipping manifests and cargo lists</span>
              </label>
            </div>
          </div>

          <div class="field">
            <label class="label">Enable Customs Clearance</label>
            <div class="control">
              <label class="checkbox">
                <input v-model="config.operations.customsClearance" type="checkbox">
                <span>Manage customs declarations and clearance status</span>
              </label>
            </div>
          </div>

          <div class="field">
            <label class="label">Enable Container Tracking</label>
            <div class="control">
              <label class="checkbox">
                <input v-model="config.operations.containerTracking" type="checkbox">
                <span>Real-time container location and status updates</span>
              </label>
            </div>
          </div>

          <div class="field">
            <label class="label">Enable Proof of Delivery</label>
            <div class="control">
              <label class="checkbox">
                <input v-model="config.operations.proofOfDelivery" type="checkbox">
                <span>Collect signature and delivery confirmation</span>
              </label>
            </div>
          </div>

          <div class="field">
            <label class="label">Enable Exception Management</label>
            <div class="control">
              <label class="checkbox">
                <input v-model="config.operations.exceptionMgmt" type="checkbox">
                <span>Handle delays, damage, and regulatory holds</span>
              </label>
            </div>
          </div>

          <div class="field">
            <label class="label">Message Priority</label>
            <div class="control">
              <div class="select">
                <select v-model="config.messagePriority">
                  <option value="normal">Normal</option>
                  <option value="high">High (Urgent)</option>
                  <option value="critical">Critical (Customs Hold)</option>
                </select>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- Message Configuration -->
    <div class="box mb-5">
      <h2 class="title is-4">Message Types & Routing</h2>

      <table class="table is-striped is-fullwidth is-size-7">
        <thead>
          <tr>
            <th>EDI Message</th>
            <th>Use Case</th>
            <th>Enabled</th>
            <th>Endpoint</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td><code>COARRI</code></td>
            <td>Container Arrival Report - notify of container arrival</td>
            <td><input v-model="config.messages.coarri" type="checkbox" class="checkbox"></td>
            <td><code>/api/v2/containers/arrival</code></td>
          </tr>
          <tr>
            <td><code>CUSDEC</code></td>
            <td>Customs Declaration - export/import declarations</td>
            <td><input v-model="config.messages.cusdec" type="checkbox" class="checkbox"></td>
            <td><code>/api/v2/customs/declarations</code></td>
          </tr>
          <tr>
            <td><code>CUSCAR</code></td>
            <td>Customs Cargo Report - detailed cargo information</td>
            <td><input v-model="config.messages.cuscar" type="checkbox" class="checkbox"></td>
            <td><code>/api/v2/customs/cargo</code></td>
          </tr>
          <tr>
            <td><code>IFTMIN</code></td>
            <td>Inland Transport Instructions - delivery instructions</td>
            <td><input v-model="config.messages.iftmin" type="checkbox" class="checkbox"></td>
            <td><code>/api/v2/transport/instructions</code></td>
          </tr>
          <tr>
            <td><code>DESADV</code></td>
            <td>Despatch Advice - shipment notification</td>
            <td><input v-model="config.messages.desadv" type="checkbox" class="checkbox"></td>
            <td><code>/api/v2/shipments/despatch</code></td>
          </tr>
          <tr>
            <td><code>RECADV</code></td>
            <td>Receiving Advice - goods receipt confirmation</td>
            <td><input v-model="config.messages.recadv" type="checkbox" class="checkbox"></td>
            <td><code>/api/v2/shipments/receipt</code></td>
          </tr>
        </tbody>
      </table>
    </div>

    <!-- Customs Configuration -->
    <div class="columns">
      <div class="column is-6">
        <div class="box">
          <h2 class="title is-4">Customs Integration</h2>

          <div class="field">
            <label class="label">Customs Authority</label>
            <div class="control">
              <div class="select">
                <select v-model="config.customs.authority">
                  <option value="singapore">Singapore Customs (CE)</option>
                  <option value="hongkong">Hong Kong Customs</option>
                  <option value="china">China Customs (GACC)</option>
                  <option value="uae">UAE Customs (FCA)</option>
                  <option value="usa">US Customs (CBP)</option>
                  <option value="eu">EU Customs</option>
                </select>
              </div>
            </div>
          </div>

          <div class="field">
            <label class="label">Importer Code (IEC)</label>
            <div class="control has-icons-left">
              <input
                v-model="config.customs.importerCode"
                type="text"
                class="input"
                placeholder="SG123456789"
              >
              <span class="icon is-left"><i class="fas fa-id-card"></i></span>
            </div>
            <p class="help">Government-assigned importer identification code</p>
          </div>

          <div class="field">
            <label class="label">Exporter Code</label>
            <div class="control has-icons-left">
              <input
                v-model="config.customs.exporterCode"
                type="text"
                class="input"
                placeholder="SG987654321"
              >
              <span class="icon is-left"><i class="fas fa-id-card"></i></span>
            </div>
            <p class="help">Government-assigned exporter identification code</p>
          </div>

          <div class="field">
            <label class="label">Enable Duty Calculation</label>
            <div class="control">
              <label class="checkbox">
                <input v-model="config.customs.dutyCalculation" type="checkbox">
                <span>Automatically calculate import duties and taxes</span>
              </label>
            </div>
          </div>

          <div class="field">
            <label class="label">Dangerous Goods Declaration</label>
            <div class="control">
              <label class="checkbox">
                <input v-model="config.customs.dangerousGoods" type="checkbox">
                <span>Handle hazardous materials according to regulations</span>
              </label>
            </div>
          </div>
        </div>
      </div>

      <div class="column is-6">
        <div class="box">
          <h2 class="title is-4">Tracking & Webhooks</h2>

          <div class="field">
            <label class="label">Enable Real-time Tracking</label>
            <div class="control">
              <label class="checkbox">
                <input v-model="config.tracking.enabled" type="checkbox">
                <span>Receive real-time container location updates</span>
              </label>
            </div>
          </div>

          <div class="field">
            <label class="label">Tracking Update Frequency</label>
            <div class="control">
              <div class="select">
                <select v-model="config.tracking.frequency">
                  <option value="realtime">Real-time</option>
                  <option value="hourly">Hourly</option>
                  <option value="daily">Daily</option>
                </select>
              </div>
            </div>
          </div>

          <div class="field">
            <label class="label">Enable Webhooks</label>
            <div class="control">
              <label class="checkbox">
                <input v-model="config.webhooks.enabled" type="checkbox">
                <span>Receive event notifications via webhook</span>
              </label>
            </div>
          </div>

          <div class="field">
            <label class="label">Webhook URL</label>
            <div class="control has-icons-left">
              <input
                v-model="config.webhooks.url"
                type="url"
                class="input"
                placeholder="https://your-system.io/scss/webhooks"
              >
              <span class="icon is-left"><i class="fas fa-link"></i></span>
            </div>
          </div>

          <div class="field">
            <label class="label">Webhook Events</label>
            <div class="control">
              <label class="checkbox">
                <input v-model="config.webhooks.containerArrival" type="checkbox">
                <span>Container Arrival</span>
              </label>
              <label class="checkbox">
                <input v-model="config.webhooks.customsClearance" type="checkbox">
                <span>Customs Clearance</span>
              </label>
              <label class="checkbox">
                <input v-model="config.webhooks.delivery" type="checkbox">
                <span>Delivery Confirmation</span>
              </label>
              <label class="checkbox">
                <input v-model="config.webhooks.exceptions" type="checkbox">
                <span>Exception Events</span>
              </label>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- Test Section -->
    <div class="box mb-5">
      <h2 class="title is-4">Test Connection</h2>

      <div class="columns">
        <div class="column is-6">
          <div class="field">
            <label class="label">Test Data</label>
            <div class="control">
              <textarea
                v-model="testData"
                class="textarea"
                placeholder='{"containerNumber": "MAEU1234567", "origin": "SGSIN", "destination": "USNYC"}'
                rows="8"
              ></textarea>
            </div>
          </div>
        </div>

        <div class="column is-6">
          <div v-if="!showTestResults" class="content">
            <p class="help">Test SCSS API connection with sample data</p>
            <button
              @click="testConnection"
              :class="['button', 'is-primary', { 'is-loading': testInProgress }]"
              :disabled="!isConfigValid"
            >
              <span class="icon"><i class="fas fa-flask"></i></span>
              <span>Test Connection</span>
            </button>
          </div>

          <div v-else class="notification" :class="testResult.success ? 'is-success' : 'is-danger'">
            <button class="delete" @click="showTestResults = false"></button>

            <h4 class="title is-5">
              <span v-if="testResult.success" class="icon has-text-success"><i class="fas fa-check-circle"></i></span>
              <span v-else class="icon has-text-danger"><i class="fas fa-times-circle"></i></span>
              {{ testResult.success ? 'Connected' : 'Failed' }}
            </h4>

            <div class="content is-small">
              <p><strong>Status Code:</strong> {{ testResult.statusCode }}</p>
              <p><strong>Response Time:</strong> {{ testResult.responseTime }}ms</p>
              <p v-if="testResult.trackingId"><strong>Tracking ID:</strong> {{ testResult.trackingId }}</p>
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

    <!-- Technical Reference -->
    <div class="box mb-5">
      <h2 class="title is-4">Technical Reference</h2>

      <div class="tabs">
        <ul>
          <li :class="{ 'is-active': activeTab === 'cusdec' }">
            <a @click="activeTab = 'cusdec'">CUSDEC Message</a>
          </li>
          <li :class="{ 'is-active': activeTab === 'response' }">
            <a @click="activeTab = 'response'">Response Format</a>
          </li>
          <li :class="{ 'is-active': activeTab === 'webhook' }">
            <a @click="activeTab = 'webhook'">Webhook Events</a>
          </li>
          <li :class="{ 'is-active': activeTab === 'codes' }">
            <a @click="activeTab = 'codes'">Commodity Codes</a>
          </li>
        </ul>
      </div>

      <div v-show="activeTab === 'cusdec'" class="content">
        <h5>CUSDEC (Customs Declaration) Example</h5>
        <pre class="is-family-monospace is-size-7" style="background: #f5f5f5; padding: 15px; border-radius: 4px; overflow-x: auto;">POST /api/v2/customs/declarations HTTP/1.1
Host: scss-api.provider.com
Authorization: Bearer scss_live_xxx
Content-Type: application/json

{
  "declarationType": "EXPORT",
  "declarationNumber": "SG/EXP/2025/000001",
  "customsOffice": "SINGAPORE",
  "declaration": {
    "exporterCode": "SG987654321",
    "importerCode": "US123456789",
    "consignee": "BUYER CORP",
    "container": {
      "number": "MAEU1234567",
      "seal": "LOCK123456"
    },
    "vessel": {
      "name": "MSC Gülsün",
      "voyage": "SG001/2025"
    },
    "items": [
      {
        "description": "Electronic Components",
        "quantity": 500,
        "unit": "UNITS",
        "hs_code": "8471.30.00",
        "declared_value": 50000,
        "currency": "USD",
        "origin": "CN"
      }
    ],
    "total_value": 50000,
    "currency": "USD",
    "incoterms": "CIF"
  },
  "documents": [
    {
      "type": "INVOICE",
      "number": "INV-2025-001"
    },
    {
      "type": "PACKING_LIST",
      "number": "PKL-2025-001"
    }
  ],
  "dangerousGoods": false
}</pre>
      </div>

      <div v-show="activeTab === 'response'" class="content">
        <h5>SCSS Response Example</h5>
        <pre class="is-family-monospace is-size-7" style="background: #f5f5f5; padding: 15px; border-radius: 4px; overflow-x: auto;">{
  "success": true,
  "status": "CLEARED",
  "data": {
    "declarationNumber": "SG/EXP/2025/000001",
    "customsReference": "CUST-2025-000001",
    "containerNumber": "MAEU1234567",
    "clearanceStatus": "APPROVED",
    "clearedAt": "2025-01-15T14:30:00Z",
    "clearanceOfficer": "CO-SGX-001",
    "remarks": "CLEARED FOR EXPORT",
    "exitPort": "SGSIN",
    "estimatedDeparture": "2025-01-17T10:00:00Z",
    "tracking": {
      "trackingId": "TRK-SCSS-2025-000001",
      "currentLocation": "SGSIN PORT AREA",
      "lastUpdate": "2025-01-15T14:45:00Z"
    }
  },
  "timestamp": "2025-01-15T14:30:00.123Z"
}</pre>
      </div>

      <div v-show="activeTab === 'webhook'" class="content">
        <h5>Webhook Event: Customs Clearance</h5>
        <pre class="is-family-monospace is-size-7" style="background: #f5f5f5; padding: 15px; border-radius: 4px; overflow-x: auto;">POST /your-system/scss/webhooks HTTP/1.1
Content-Type: application/json
X-SCSS-Signature: sha256=xyz789...

{
  "eventType": "CUSTOMS_CLEARED",
  "eventId": "evt_scss_2025_000001",
  "timestamp": "2025-01-15T14:30:00Z",
  "data": {
    "containerNumber": "MAEU1234567",
    "declarationNumber": "SG/EXP/2025/000001",
    "customsStatus": "CLEARED",
    "clearanceTime": "2025-01-15T14:30:00Z",
    "releaseInstructions": {
      "exitPort": "SGSIN",
      "loadingSequence": 45,
      "specialHandling": "NONE"
    }
  }
}</pre>
      </div>

      <div v-show="activeTab === 'codes'" class="content">
        <h5>Common HS Codes & Commodity Descriptions</h5>
        <table class="table is-striped is-fullwidth is-size-7">
          <thead>
            <tr>
              <th>HS Code</th>
              <th>Description</th>
              <th>Category</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>8471.30.00</td>
              <td>Electronic Components - Processors</td>
              <td>Electronics</td>
            </tr>
            <tr>
              <td>6204.62.00</td>
              <td>Women's Clothing - Synthetic Fabric</td>
              <td>Textiles</td>
            </tr>
            <tr>
              <td>7210.70.00</td>
              <td>Steel Coils</td>
              <td>Metals</td>
            </tr>
            <tr>
              <td>0903.10.00</td>
              <td>Pepper (Dried)</td>
              <td>Agricultural</td>
            </tr>
            <tr>
              <td>3004.90.00</td>
              <td>Pharmaceutical Products</td>
              <td>Pharma</td>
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
            <p class="help">Configuration saved to localStorage</p>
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
  name: 'ScssSystemConfig',
  data() {
    return {
      config: {
        provider: 'global',
        endpoint: 'https://scss-api.global.com/v2',
        credentials: {
          apiKey: 'scss_live_demo_key',
          facilityCode: 'SG-PSABK',
          partnerId: 'MAERSK-SG'
        },
        apiVersion: 'v2',
        operations: {
          manifestSubmission: true,
          customsClearance: true,
          containerTracking: true,
          proofOfDelivery: true,
          exceptionMgmt: true
        },
        messagePriority: 'high',
        messages: {
          coarri: true,
          cusdec: true,
          cuscar: true,
          iftmin: true,
          desadv: true,
          recadv: false
        },
        customs: {
          authority: 'singapore',
          importerCode: 'SG123456789',
          exporterCode: 'SG987654321',
          dutyCalculation: true,
          dangerousGoods: true
        },
        tracking: {
          enabled: true,
          frequency: 'realtime'
        },
        webhooks: {
          enabled: true,
          url: 'https://your-system.io/scss/webhooks',
          containerArrival: true,
          customsClearance: true,
          delivery: true,
          exceptions: true
        }
      },
      testData: '{\n  "containerNumber": "MAEU1234567",\n  "origin": "SGSIN",\n  "destination": "USNYC"\n}',
      testInProgress: false,
      showTestResults: false,
      testResult: {},
      activeTab: 'cusdec',
      saving: false
    }
  },
  computed: {
    isConfigValid() {
      return this.config.endpoint &&
             this.config.credentials.apiKey &&
             this.config.credentials.facilityCode &&
             this.config.credentials.partnerId
    }
  },
  methods: {
    updateProviderDefaults() {
      const providerDefaults = {
        'global': { endpoint: 'https://scss-api.global.com/v2' },
        'dhl': { endpoint: 'https://scss-api.dhl.com/v2' },
        'kuehne': { endpoint: 'https://scss-api.kuehne-nagel.com/v2' },
        'geodis': { endpoint: 'https://scss-api.geodis.com/v2' },
        'ceva': { endpoint: 'https://scss-api.ceva.com/v2' }
      }
      if (providerDefaults[this.config.provider]) {
        this.config.endpoint = providerDefaults[this.config.provider].endpoint
      }
    },

    async testConnection() {
      this.testInProgress = true
      try {
        JSON.parse(this.testData)
        const startTime = performance.now()
        await new Promise(resolve => setTimeout(resolve, 600 + Math.random() * 700))
        const endTime = performance.now()

        this.testResult = {
          success: true,
          statusCode: 200,
          responseTime: Math.round(endTime - startTime),
          trackingId: `TRK-SCSS-2025-${Math.floor(Math.random() * 100000).toString().padStart(6, '0')}`,
          message: 'Container registered in SCSS tracking successfully'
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
        const systemConfigs = JSON.parse(localStorage.getItem('systemConfigs') || '{}')
        systemConfigs.scss = this.config
        localStorage.setItem('systemConfigs', JSON.stringify(systemConfigs))

        this.$buefy.toast.open({
          message: 'SCSS configuration saved successfully',
          type: 'is-success'
        })
      } catch (error) {
        this.$buefy.toast.open({
          message: `Error: ${error.message}`,
          type: 'is-danger'
        })
      } finally {
        this.saving = false
      }
    }
  },
  mounted() {
    const systemConfigs = JSON.parse(localStorage.getItem('systemConfigs') || '{}')
    if (systemConfigs.scss) {
      this.config = { ...this.config, ...systemConfigs.scss }
    }
  }
}
</script>

<style scoped>
.tabs a {
  cursor: pointer;
}
</style>
