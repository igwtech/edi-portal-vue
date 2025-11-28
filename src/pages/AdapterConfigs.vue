<template>
  <div class="container is-fluid mt-5">
    <!-- Header -->
    <div class="box mb-5">
      <nav class="breadcrumb" aria-label="breadcrumbs">
        <ul>
          <li><router-link to="/dashboard">Dashboard</router-link></li>
          <li class="is-active"><a href="#" aria-current="page">Adapter Configurations</a></li>
        </ul>
      </nav>

      <h1 class="title">Adapter Configuration Hub</h1>
    </div>

    <!-- Overview Cards -->
    <div class="box mb-5">
      <h2 class="title is-4">Supported Adapters</h2>
      <div class="columns is-multiline">
        <!-- REST API Card -->
        <div class="column is-6">
          <div class="card">
            <div class="card-header has-background-info adapter-header-blue">
              <p class="card-header-title has-text-white">
                <span class="icon mr-2"><i class="fas fa-globe"></i></span>
                REST API Adapter
              </p>
            </div>
            <div class="card-content">
              <div class="content is-small">
                <p><strong>Use Case:</strong> Modern, real-time integrations</p>
                <p><strong>Protocol:</strong> HTTP/HTTPS with Bearer tokens</p>
                <p><strong>Best For:</strong> Cloud platforms, microservices, webhooks</p>
                <p><strong>Features:</strong></p>
                <ul class="ml-4">
                  <li>JSON payload support</li>
                  <li>Custom headers and authentication</li>
                  <li>Exponential backoff retry</li>
                  <li>Message correlation tracking</li>
                  <li>Response monitoring</li>
                </ul>
              </div>
              <div class="card-footer">
                <router-link to="/adapter-config-rest" class="card-footer-item button is-small is-info">
                  <span class="icon"><i class="fas fa-cog"></i></span>
                  <span>Configure REST API</span>
                </router-link>
              </div>
            </div>
          </div>
        </div>

        <!-- SFTP Card -->
        <div class="column is-6">
          <div class="card">
            <div class="card-header has-background-info adapter-header-blue">
              <p class="card-header-title has-text-white">
                <span class="icon mr-2"><i class="fas fa-file-upload"></i></span>
                SFTP Adapter
              </p>
            </div>
            <div class="card-content">
              <div class="content is-small">
                <p><strong>Use Case:</strong> Batch file transfers</p>
                <p><strong>Protocol:</strong> SSH/SFTP with key or password auth</p>
                <p><strong>Best For:</strong> Legacy systems, batch processing, file-based EDI</p>
                <p><strong>Features:</strong></p>
                <ul class="ml-4">
                  <li>SSH key or password authentication</li>
                  <li>Automatic directory creation</li>
                  <li>Archive and retention policies</li>
                  <li>Multiple file naming conventions</li>
                  <li>Connection pooling</li>
                </ul>
              </div>
              <div class="card-footer">
                <router-link to="/adapter-config-sftp" class="card-footer-item button is-small is-info">
                  <span class="icon"><i class="fas fa-cog"></i></span>
                  <span>Configure SFTP</span>
                </router-link>
              </div>
            </div>
          </div>
        </div>

        <!-- Email Card -->
        <div class="column is-6">
          <div class="card">
            <div class="card-header has-background-info adapter-header-blue">
              <p class="card-header-title has-text-white">
                <span class="icon mr-2"><i class="fas fa-envelope"></i></span>
                Email Adapter
              </p>
            </div>
            <div class="card-content">
              <div class="content is-small">
                <p><strong>Use Case:</strong> Manual workflows, document delivery</p>
                <p><strong>Protocol:</strong> SMTP with TLS</p>
                <p><strong>Best For:</strong> Notifications, human review, external partners</p>
                <p><strong>Features:</strong></p>
                <ul class="ml-4">
                  <li>SMTP provider integration (Gmail, SendGrid, AWS SES)</li>
                  <li>JSON attachment support</li>
                  <li>Email templates with variable substitution</li>
                  <li>CC/BCC recipients</li>
                  <li>Read receipt tracking</li>
                </ul>
              </div>
              <div class="card-footer">
                <router-link to="/adapter-config-email" class="card-footer-item button is-small is-info">
                  <span class="icon"><i class="fas fa-cog"></i></span>
                  <span>Configure Email</span>
                </router-link>
              </div>
            </div>
          </div>
        </div>

        <!-- Database Card -->
        <div class="column is-6">
          <div class="card">
            <div class="card-header has-background-info adapter-header-blue">
              <p class="card-header-title has-text-white">
                <span class="icon mr-2"><i class="fas fa-database"></i></span>
                Database Adapter
              </p>
            </div>
            <div class="card-content">
              <div class="content is-small">
                <p><strong>Use Case:</strong> Direct database insertion</p>
                <p><strong>Protocol:</strong> Native DB drivers (SQL)</p>
                <p><strong>Best For:</strong> Enterprise systems, internal integrations</p>
                <p><strong>Features:</strong></p>
                <ul class="ml-4">
                  <li>Multi-DB support (PostgreSQL, MySQL, SQL Server, Oracle)</li>
                  <li>Automatic schema creation</li>
                  <li>Batch inserts and transactions</li>
                  <li>Column mapping configuration</li>
                  <li>Data retention and archiving</li>
                </ul>
              </div>
              <div class="card-footer">
                <router-link to="/adapter-config-database" class="card-footer-item button is-small is-info">
                  <span class="icon"><i class="fas fa-cog"></i></span>
                  <span>Configure Database</span>
                </router-link>
              </div>
            </div>
          </div>
        </div>

        <!-- EDI Network Card -->
        <div class="column is-12">
          <div class="card">
            <div class="card-header has-background-info adapter-header-blue">
              <p class="card-header-title has-text-white">
                <span class="icon mr-2"><i class="fas fa-network-wired"></i></span>
                EDI Network Adapter
              </p>
            </div>
            <div class="card-content">
              <div class="content is-small">
                <p><strong>Use Case:</strong> Traditional EDI/VAN exchanges</p>
                <p><strong>Protocols:</strong> AS2, AS3, X.400, SFTP</p>
                <p><strong>Best For:</strong> Traditional trading partners, supply chain networks</p>
                <p><strong>Features:</strong></p>
                <ul class="ml-4">
                  <li>Major VAN providers (Ebridge, Inovis, Sitel, Axway)</li>
                  <li>X12 and EDIFACT envelope support</li>
                  <li>Functional acknowledgments (FA997)</li>
                  <li>Digital signatures and encryption</li>
                  <li>Certificate-based security</li>
                  <li>Inbound message polling</li>
                </ul>
              </div>
              <div class="card-footer">
                <router-link to="/adapter-config-edi" class="card-footer-item button is-small is-info">
                  <span class="icon"><i class="fas fa-cog"></i></span>
                  <span>Configure EDI Network</span>
                </router-link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- Configuration Status -->
    <div class="box mb-5">
      <h2 class="title is-4">Configuration Status</h2>
      
      <table class="table is-striped is-fullwidth">
        <thead>
          <tr>
            <th>Adapter</th>
            <th>Status</th>
            <th>Configured</th>
            <th>Tested</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>
              <span class="icon-text">
                <span class="icon has-text-info"><i class="fas fa-globe"></i></span>
                <span>REST API</span>
              </span>
            </td>
            <td><span class="tag" :class="adapterStatus.restApi.configured ? 'tag-blue' : 'is-light'">{{ adapterStatus.restApi.configured ? 'Configured' : 'Not Configured' }}</span></td>
            <td><i v-if="adapterStatus.restApi.configured" class="fas fa-check has-text-info"></i><i v-else class="fas fa-times has-text-danger"></i></td>
            <td><i v-if="adapterStatus.restApi.tested" class="fas fa-check has-text-info"></i><i v-else class="fas fa-times has-text-light"></i></td>
            <td><router-link to="/adapter-config-rest" class="button is-small is-info">Configure</router-link></td>
          </tr>
          <tr>
            <td>
              <span class="icon-text">
                <span class="icon has-text-info"><i class="fas fa-file-upload"></i></span>
                <span>SFTP</span>
              </span>
            </td>
            <td><span class="tag" :class="adapterStatus.sftp.configured ? 'tag-blue' : 'is-light'">{{ adapterStatus.sftp.configured ? 'Configured' : 'Not Configured' }}</span></td>
            <td><i v-if="adapterStatus.sftp.configured" class="fas fa-check has-text-info"></i><i v-else class="fas fa-times has-text-danger"></i></td>
            <td><i v-if="adapterStatus.sftp.tested" class="fas fa-check has-text-info"></i><i v-else class="fas fa-times has-text-light"></i></td>
            <td><router-link to="/adapter-config-sftp" class="button is-small is-info">Configure</router-link></td>
          </tr>
          <tr>
            <td>
              <span class="icon-text">
                <span class="icon has-text-info"><i class="fas fa-envelope"></i></span>
                <span>Email</span>
              </span>
            </td>
            <td><span class="tag" :class="adapterStatus.email.configured ? 'tag-blue' : 'is-light'">{{ adapterStatus.email.configured ? 'Configured' : 'Not Configured' }}</span></td>
            <td><i v-if="adapterStatus.email.configured" class="fas fa-check has-text-info"></i><i v-else class="fas fa-times has-text-danger"></i></td>
            <td><i v-if="adapterStatus.email.tested" class="fas fa-check has-text-info"></i><i v-else class="fas fa-times has-text-light"></i></td>
            <td><router-link to="/adapter-config-email" class="button is-small is-info">Configure</router-link></td>
          </tr>
          <tr>
            <td>
              <span class="icon-text">
                <span class="icon has-text-info"><i class="fas fa-database"></i></span>
                <span>Database</span>
              </span>
            </td>
            <td><span class="tag" :class="adapterStatus.database.configured ? 'tag-blue' : 'is-light'">{{ adapterStatus.database.configured ? 'Configured' : 'Not Configured' }}</span></td>
            <td><i v-if="adapterStatus.database.configured" class="fas fa-check has-text-info"></i><i v-else class="fas fa-times has-text-danger"></i></td>
            <td><i v-if="adapterStatus.database.tested" class="fas fa-check has-text-info"></i><i v-else class="fas fa-times has-text-light"></i></td>
            <td><router-link to="/adapter-config-database" class="button is-small is-info">Configure</router-link></td>
          </tr>
          <tr>
            <td>
              <span class="icon-text">
                <span class="icon has-text-info"><i class="fas fa-network-wired"></i></span>
                <span>EDI Network</span>
              </span>
            </td>
            <td><span class="tag" :class="adapterStatus.edi.configured ? 'tag-blue' : 'is-light'">{{ adapterStatus.edi.configured ? 'Configured' : 'Not Configured' }}</span></td>
            <td><i v-if="adapterStatus.edi.configured" class="fas fa-check has-text-info"></i><i v-else class="fas fa-times has-text-danger"></i></td>
            <td><i v-if="adapterStatus.edi.tested" class="fas fa-check has-text-info"></i><i v-else class="fas fa-times has-text-light"></i></td>
            <td><router-link to="/adapter-config-edi" class="button is-small is-info">Configure</router-link></td>
          </tr>
        </tbody>
      </table>
    </div>

    <!-- Feature Comparison -->
    <div class="box mb-5">
      <h2 class="title is-4">Adapter Feature Comparison</h2>
      
      <table class="table is-striped is-fullwidth is-size-7">
        <thead>
          <tr>
            <th>Feature</th>
            <th>REST API</th>
            <th>SFTP</th>
            <th>Email</th>
            <th>Database</th>
            <th>EDI Network</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td><strong>Real-time Delivery</strong></td>
            <td><i class="fas fa-check has-text-info"></i></td>
            <td><i class="fas fa-times has-text-danger"></i></td>
            <td><i class="fas fa-check has-text-info"></i></td>
            <td><i class="fas fa-check has-text-info"></i></td>
            <td><i class="fas fa-check has-text-info"></i></td>
          </tr>
          <tr>
            <td><strong>Batch Processing</strong></td>
            <td><i class="fas fa-check has-text-info"></i></td>
            <td><i class="fas fa-check has-text-info"></i></td>
            <td><i class="fas fa-times has-text-danger"></i></td>
            <td><i class="fas fa-check has-text-info"></i></td>
            <td><i class="fas fa-check has-text-info"></i></td>
          </tr>
          <tr>
            <td><strong>Automatic Retry</strong></td>
            <td><i class="fas fa-check has-text-info"></i></td>
            <td><i class="fas fa-check has-text-info"></i></td>
            <td><i class="fas fa-check has-text-info"></i></td>
            <td><i class="fas fa-check has-text-info"></i></td>
            <td><i class="fas fa-check has-text-info"></i></td>
          </tr>
          <tr>
            <td><strong>Encryption</strong></td>
            <td>TLS</td>
            <td>SSH</td>
            <td>TLS</td>
            <td>TLS</td>
            <td>TLS/PKI</td>
          </tr>
          <tr>
            <td><strong>Authentication</strong></td>
            <td>Bearer Token</td>
            <td>Key/Password</td>
            <td>SMTP Auth</td>
            <td>DB User/Pass</td>
            <td>PKI/LDAP</td>
          </tr>
          <tr>
            <td><strong>Acknowledgments</strong></td>
            <td>HTTP Response</td>
            <td>File Existence</td>
            <td>Manual</td>
            <td>DB Trigger</td>
            <td>FA997/MDN</td>
          </tr>
          <tr>
            <td><strong>Multi-target</strong></td>
            <td><i class="fas fa-check has-text-info"></i></td>
            <td><i class="fas fa-check has-text-info"></i></td>
            <td><i class="fas fa-check has-text-info"></i></td>
            <td><i class="fas fa-times has-text-danger"></i></td>
            <td><i class="fas fa-check has-text-info"></i></td>
          </tr>
          <tr>
            <td><strong>Message Tracking</strong></td>
            <td><i class="fas fa-check has-text-info"></i></td>
            <td><i class="fas fa-check has-text-info"></i></td>
            <td><i class="fas fa-check has-text-info"></i></td>
            <td><i class="fas fa-check has-text-info"></i></td>
            <td><i class="fas fa-check has-text-info"></i></td>
          </tr>
        </tbody>
      </table>
    </div>

    <!-- Quick Start Guide -->
    <div class="box has-background-light">
      <h2 class="title is-4">Quick Start Guide</h2>
      
      <div class="steps">
        <div class="step-item is-completed">
          <div class="step-marker">1</div>
          <div class="step-details">
            <p class="step-title">Choose Your Adapter</p>
            <p class="step-content">Select the adapter that best fits your integration needs. Each adapter has been optimized for specific use cases.</p>
          </div>
        </div>

        <div class="step-item is-completed">
          <div class="step-marker">2</div>
          <div class="step-details">
            <p class="step-title">Configure Endpoint Settings</p>
            <p class="step-content">Enter your connection details, authentication credentials, and delivery preferences for your chosen adapter.</p>
          </div>
        </div>

        <div class="step-item is-completed">
          <div class="step-marker">3</div>
          <div class="step-details">
            <p class="step-title">Test Connection</p>
            <p class="step-content">Use the built-in test feature to verify connectivity and confirm your configuration is correct.</p>
          </div>
        </div>

        <div class="step-item is-completed">
          <div class="step-marker">4</div>
          <div class="step-details">
            <p class="step-title">Save Configuration</p>
            <p class="step-content">Save your settings. They will be persisted in your profile and available for message delivery.</p>
          </div>
        </div>

        <div class="step-item is-completed">
          <div class="step-marker">5</div>
          <div class="step-details">
            <p class="step-title">Send Messages</p>
            <p class="step-content">Use the Message Sender component to begin sending EDI messages through your configured adapters.</p>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: 'AdapterConfigs',
  data() {
    return {
      adapterStatus: {
        restApi: { configured: false, tested: false },
        sftp: { configured: false, tested: false },
        email: { configured: false, tested: false },
        database: { configured: false, tested: false },
        edi: { configured: false, tested: false }
      }
    }
  },
  mounted() {
    this.loadAdapterStatus()
  },
  methods: {
    loadAdapterStatus() {
      const allAdapters = JSON.parse(localStorage.getItem('adapterConfigs') || '{}')
      
      // Check REST API
      if (allAdapters.restApi && allAdapters.restApi.endpoint) {
        this.adapterStatus.restApi.configured = true
      }
      
      // Check SFTP
      if (allAdapters.sftp && allAdapters.sftp.credentials.host) {
        this.adapterStatus.sftp.configured = true
      }
      
      // Check Email
      if (allAdapters.email && allAdapters.email.smtp.host) {
        this.adapterStatus.email.configured = true
      }
      
      // Check Database
      if (allAdapters.database && allAdapters.database.database.host) {
        this.adapterStatus.database.configured = true
      }
      
      // Check EDI
      if (allAdapters.edi && allAdapters.edi.credentials.ediId) {
        this.adapterStatus.edi.configured = true
      }
    }
  }
}
</script>

<style scoped>
.card {
  transition: all 0.3s ease;
  height: 100%;
}

.card:hover {
  box-shadow: 0 8px 16px rgba(0, 0, 0, 0.1);
  transform: translateY(-4px);
}

.steps .step-item {
  display: flex;
  margin-bottom: 2rem;
  align-items: flex-start;
}

.step-marker {
  min-width: 50px;
  height: 50px;
  border-radius: 50%;
  background-color: #082b3f;
  color: white;
  display: flex;
  align-items: center;
  justify-content: center;
  font-weight: bold;
  font-size: 1.2rem;
  margin-right: 1.5rem;
  flex-shrink: 0;
}

.step-item.is-completed .step-marker {
  background-color: #082b3f;
}

.adapter-header-blue {
  background-color: #082b3f !important;
}

.tag-blue {
  background-color: #082b3f !important;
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

.step-details {
  flex: 1;
}

.step-title {
  font-weight: bold;
  font-size: 1.1rem;
  margin-bottom: 0.5rem;
}

.step-content {
  color: #606060;
  font-size: 0.95rem;
}
</style>
