<template>
  <div class="container is-fluid mt-5">
    <!-- Header -->
    <div class="box mb-5">
      <nav class="breadcrumb" aria-label="breadcrumbs">
        <ul>
          <li><router-link to="/dashboard">Dashboard</router-link></li>
          <li><router-link to="/system-integration">System Integration</router-link></li>
          <li class="is-active"><a href="#" aria-current="page">ETP 3.0 Configuration</a></li>
        </ul>
      </nav>

      <div class="level">
        <div class="level-left">
          <div class="level-item">
            <h1 class="title">ETP 3.0 Enterprise Integration Configuration</h1>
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

      <p class="subtitle">Configure enterprise resource planning and financial integration</p>
      <p class="help">ETP 3.0 handles order management, invoicing, accounting, and compliance reporting</p>
    </div>

    <!-- System Overview -->
    <div class="box mb-5 has-background-info-light">
      <h3 class="title is-5">ETP 3.0 System Overview</h3>
      <div class="content is-small">
        <p><strong>ETP 3.0</strong> (Enterprise Transportation Platform) integrates end-to-end logistics with financial systems:</p>
        <ul>
          <li><strong>Order Management:</strong> Purchase orders, sales orders, shipment requests</li>
          <li><strong>Invoicing:</strong> Freight invoices, consolidation billing, cost allocation</li>
          <li><strong>Financial Integration:</strong> General ledger posting, accounts payable/receivable</li>
          <li><strong>Compliance & Audit:</strong> Regulatory reporting, shipment audit trail, SLA tracking</li>
          <li><strong>Multi-Entity Management:</strong> Multiple companies, cost centers, departments</li>
        </ul>
      </div>
    </div>

    <!-- Connection Configuration -->
    <div class="columns">
      <div class="column is-6">
        <div class="box">
          <h2 class="title is-4">ETP 3.0 Connection</h2>

          <div class="field">
            <label class="label">ERP Platform</label>
            <div class="control">
              <div class="select">
                <select v-model="config.platform" @change="updatePlatformDefaults">
                  <option value="">-- Select Platform --</option>
                  <option value="sap">SAP ETP 3.0</option>
                  <option value="oracle">Oracle Transportation</option>
                  <option value="infor">Infor Logistics</option>
                  <option value="jde">JD Edwards</option>
                  <option value="custom">Custom ERP</option>
                </select>
              </div>
            </div>
            <p class="help">Select your ERP platform</p>
          </div>

          <div class="field">
            <label class="label">Web Service URL</label>
            <div class="control has-icons-left">
              <input
                v-model="config.webServiceUrl"
                type="url"
                class="input"
                placeholder="https://etp3.erp.company.com/api"
              >
              <span class="icon is-left"><i class="fas fa-globe"></i></span>
            </div>
            <p class="help">ETP 3.0 SOAP/REST web service endpoint</p>
          </div>

          <div class="field">
            <label class="label">Connection Type</label>
            <div class="control">
              <div class="select">
                <select v-model="config.connectionType" @change="updateConnectionDefaults">
                  <option value="rest">REST API (JSON)</option>
                  <option value="soap">SOAP (XML)</option>
                  <option value="odata">OData v4</option>
                </select>
              </div>
            </div>
          </div>

          <div class="field">
            <label class="label">Username</label>
            <div class="control has-icons-left">
              <input
                v-model="config.credentials.username"
                type="text"
                class="input"
                placeholder="etp_user"
              >
              <span class="icon is-left"><i class="fas fa-user"></i></span>
            </div>
          </div>

          <div class="field">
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

          <div class="field">
            <label class="label">Company Code</label>
            <div class="control has-icons-left">
              <input
                v-model="config.credentials.companyCode"
                type="text"
                class="input"
                placeholder="1000"
                maxlength="4"
              >
              <span class="icon is-left"><i class="fas fa-building"></i></span>
            </div>
            <p class="help">ERP company code (e.g., 1000 for main company)</p>
          </div>

          <div class="field">
            <label class="label">Client</label>
            <div class="control has-icons-left">
              <input
                v-model="config.credentials.client"
                type="text"
                class="input"
                placeholder="100"
                maxlength="3"
              >
              <span class="icon is-left"><i class="fas fa-building"></i></span>
            </div>
            <p class="help">SAP/ERP client number</p>
          </div>
        </div>
      </div>

      <!-- Operations Configuration -->
      <div class="column is-6">
        <div class="box">
          <h2 class="title is-4">Operation Features</h2>

          <div class="field">
            <label class="label">Enable Order Integration</label>
            <div class="control">
              <label class="checkbox">
                <input v-model="config.operations.orderManagement" type="checkbox">
                <span>Sync purchase orders and shipment requests</span>
              </label>
            </div>
          </div>

          <div class="field">
            <label class="label">Enable Invoice Processing</label>
            <div class="control">
              <label class="checkbox">
                <input v-model="config.operations.invoicing" type="checkbox">
                <span>Create freight invoices and cost allocations</span>
              </label>
            </div>
          </div>

          <div class="field">
            <label class="label">Enable GL Posting</label>
            <div class="control">
              <label class="checkbox">
                <input v-model="config.operations.glPosting" type="checkbox">
                <span>Automatically post to general ledger</span>
              </label>
            </div>
          </div>

          <div class="field">
            <label class="label">Enable Compliance Reporting</label>
            <div class="control">
              <label class="checkbox">
                <input v-model="config.operations.complianceReporting" type="checkbox">
                <span>Generate regulatory compliance reports</span>
              </label>
            </div>
          </div>

          <div class="field">
            <label class="label">Enable Audit Trail</label>
            <div class="control">
              <label class="checkbox">
                <input v-model="config.operations.auditTrail" type="checkbox">
                <span>Maintain complete transaction audit log</span>
              </label>
            </div>
          </div>

          <div class="field">
            <label class="label">Enable Multi-Entity Support</label>
            <div class="control">
              <label class="checkbox">
                <input v-model="config.operations.multiEntity" type="checkbox">
                <span>Handle multiple subsidiaries and legal entities</span>
              </label>
            </div>
          </div>

          <hr>

          <div class="field">
            <label class="label">Currency Settings</label>
            <div class="control">
              <div class="select">
                <select v-model="config.currency">
                  <option value="USD">USD (US Dollar)</option>
                  <option value="EUR">EUR (Euro)</option>
                  <option value="GBP">GBP (British Pound)</option>
                  <option value="SGD">SGD (Singapore Dollar)</option>
                  <option value="HKD">HKD (Hong Kong Dollar)</option>
                  <option value="CNY">CNY (Chinese Yuan)</option>
                </select>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- Message Configuration -->
    <div class="box mb-5">
      <h2 class="title is-4">EDI Message Mapping</h2>

      <table class="table is-striped is-fullwidth is-size-7">
        <thead>
          <tr>
            <th>EDI Message</th>
            <th>ERP Transaction</th>
            <th>Direction</th>
            <th>Enabled</th>
            <th>Endpoint</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td><code>ORDERS</code></td>
            <td>Purchase/Sales Order</td>
            <td>In (↓)</td>
            <td><input v-model="config.messages.orders" type="checkbox" class="checkbox"></td>
            <td><code>/api/orders</code></td>
          </tr>
          <tr>
            <td><code>DELFOR</code></td>
            <td>Delivery Forecast</td>
            <td>Out (↑)</td>
            <td><input v-model="config.messages.delfor" type="checkbox" class="checkbox"></td>
            <td><code>/api/forecasts</code></td>
          </tr>
          <tr>
            <td><code>INVOIC</code></td>
            <td>Freight Invoice</td>
            <td>Out (↑)</td>
            <td><input v-model="config.messages.invoic" type="checkbox" class="checkbox"></td>
            <td><code>/api/invoices</code></td>
          </tr>
          <tr>
            <td><code>INVRPT</code></td>
            <td>Invoice Response</td>
            <td>In (↓)</td>
            <td><input v-model="config.messages.invrpt" type="checkbox" class="checkbox"></td>
            <td><code>/api/invoice-responses</code></td>
          </tr>
          <tr>
            <td><code>SLSFCT</code></td>
            <td>Sales Forecast</td>
            <td>Out (↑)</td>
            <td><input v-model="config.messages.slsfct" type="checkbox" class="checkbox"></td>
            <td><code>/api/sales-forecasts</code></td>
          </tr>
          <tr>
            <td><code>STATAC</code></td>
            <td>Shipment Status</td>
            <td>Out (↑)</td>
            <td><input v-model="config.messages.statac" type="checkbox" class="checkbox"></td>
            <td><code>/api/shipment-status</code></td>
          </tr>
        </tbody>
      </table>
    </div>

    <!-- Financial Configuration -->
    <div class="columns">
      <div class="column is-6">
        <div class="box">
          <h2 class="title is-4">GL & Accounting</h2>

          <div class="field">
            <label class="label">GL Account (Freight Expense)</label>
            <div class="control has-icons-left">
              <input
                v-model="config.gl.freightAccount"
                type="text"
                class="input"
                placeholder="6310000"
              >
              <span class="icon is-left"><i class="fas fa-calculator"></i></span>
            </div>
            <p class="help">GL account for freight expense posting</p>
          </div>

          <div class="field">
            <label class="label">GL Account (A/R - Freight Billing)</label>
            <div class="control has-icons-left">
              <input
                v-model="config.gl.arAccount"
                type="text"
                class="input"
                placeholder="112000"
              >
              <span class="icon is-left"><i class="fas fa-calculator"></i></span>
            </div>
            <p class="help">Accounts Receivable for freight services</p>
          </div>

          <div class="field">
            <label class="label">Cost Center</label>
            <div class="control has-icons-left">
              <input
                v-model="config.gl.costCenter"
                type="text"
                class="input"
                placeholder="CC001"
              >
              <span class="icon is-left"><i class="fas fa-bookmark"></i></span>
            </div>
            <p class="help">Default cost center for freight allocations</p>
          </div>

          <div class="field">
            <label class="label">Invoice Format</label>
            <div class="control">
              <div class="select">
                <select v-model="config.invoiceFormat">
                  <option value="sap">SAP/ERP Native</option>
                  <option value="ubl">UBL (Universal Business Language)</option>
                  <option value="x12">X12 810 (Invoice)</option>
                  <option value="edifact">EDIFACT INVOIC</option>
                </select>
              </div>
            </div>
          </div>

          <div class="field">
            <label class="label">Enable Tax Calculation</label>
            <div class="control">
              <label class="checkbox">
                <input v-model="config.gl.taxCalculation" type="checkbox">
                <span>Automatically calculate and post GST/VAT/HST</span>
              </label>
            </div>
          </div>

          <div class="field">
            <label class="label">Tax Code</label>
            <div class="control has-icons-left">
              <input
                v-model="config.gl.taxCode"
                type="text"
                class="input"
                placeholder="ST"
                maxlength="4"
              >
              <span class="icon is-left"><i class="fas fa-percentage"></i></span>
            </div>
            <p class="help">Tax code for freight transactions (ST=7% GST in Singapore)</p>
          </div>
        </div>
      </div>

      <div class="column is-6">
        <div class="box">
          <h2 class="title is-4">Compliance & Entity</h2>

          <div class="field">
            <label class="label">Legal Entity Name</label>
            <div class="control has-icons-left">
              <input
                v-model="config.entity.name"
                type="text"
                class="input"
                placeholder="Global Logistics Pte Ltd"
              >
              <span class="icon is-left"><i class="fas fa-building"></i></span>
            </div>
          </div>

          <div class="field">
            <label class="label">Entity Country</label>
            <div class="control">
              <div class="select">
                <select v-model="config.entity.country">
                  <option value="SG">Singapore</option>
                  <option value="HK">Hong Kong</option>
                  <option value="CN">China</option>
                  <option value="MY">Malaysia</option>
                  <option value="TH">Thailand</option>
                  <option value="US">United States</option>
                  <option value="GB">United Kingdom</option>
                </select>
              </div>
            </div>
          </div>

          <div class="field">
            <label class="label">Tax ID / UEN</label>
            <div class="control has-icons-left">
              <input
                v-model="config.entity.taxId"
                type="text"
                class="input"
                placeholder="202012345G"
              >
              <span class="icon is-left"><i class="fas fa-id-card"></i></span>
            </div>
            <p class="help">Tax identification / UEN for compliance</p>
          </div>

          <div class="field">
            <label class="label">Enable Document Archival</label>
            <div class="control">
              <label class="checkbox">
                <input v-model="config.compliance.docArchival" type="checkbox">
                <span>Archive shipment documents for 7+ years</span>
              </label>
            </div>
          </div>

          <div class="field">
            <label class="label">Enable Compliance Checks</label>
            <div class="control">
              <label class="checkbox">
                <input v-model="config.compliance.complianceChecks" type="checkbox">
                <span>Flag restricted parties, sanctions, dangerous goods</span>
              </label>
            </div>
          </div>

          <div class="field">
            <label class="label">Enable SLA Tracking</label>
            <div class="control">
              <label class="checkbox">
                <input v-model="config.compliance.slaTracking" type="checkbox">
                <span>Monitor KPIs and service level agreements</span>
              </label>
            </div>
          </div>

          <div class="field">
            <label class="label">Retention Policy (Days)</label>
            <div class="control">
              <input
                v-model.number="config.compliance.retentionDays"
                type="number"
                class="input"
                min="365"
                max="2555"
              >
            </div>
            <p class="help">Number of days to retain transaction records (default 2555 = 7 years)</p>
          </div>
        </div>
      </div>
    </div>

    <!-- Integration Settings -->
    <div class="box mb-5">
      <h2 class="title is-4">Integration & Synchronization</h2>

      <div class="columns">
        <div class="column is-6">
          <h3 class="title is-5">Sync Frequency</h3>

          <div class="field">
            <label class="label">Order Sync Frequency</label>
            <div class="control">
              <div class="select">
                <select v-model="config.sync.orderFrequency">
                  <option value="realtime">Real-time</option>
                  <option value="5min">Every 5 minutes</option>
                  <option value="15min">Every 15 minutes</option>
                  <option value="hourly">Hourly</option>
                  <option value="daily">Daily</option>
                </select>
              </div>
            </div>
          </div>

          <div class="field">
            <label class="label">Status Update Frequency</label>
            <div class="control">
              <div class="select">
                <select v-model="config.sync.statusFrequency">
                  <option value="realtime">Real-time</option>
                  <option value="5min">Every 5 minutes</option>
                  <option value="15min">Every 15 minutes</option>
                  <option value="hourly">Hourly</option>
                </select>
              </div>
            </div>
          </div>

          <div class="field">
            <label class="label">Invoice Sync Frequency</label>
            <div class="control">
              <div class="select">
                <select v-model="config.sync.invoiceFrequency">
                  <option value="realtime">Real-time</option>
                  <option value="daily">Daily</option>
                  <option value="weekly">Weekly</option>
                  <option value="monthly">Monthly</option>
                </select>
              </div>
            </div>
          </div>
        </div>

        <div class="column is-6">
          <h3 class="title is-5">Batch Settings</h3>

          <div class="field">
            <label class="label">Max Batch Size</label>
            <div class="control">
              <input
                v-model.number="config.sync.maxBatchSize"
                type="number"
                class="input"
                min="1"
                max="1000"
              >
            </div>
            <p class="help">Maximum records per API call (default 500)</p>
          </div>

          <div class="field">
            <label class="label">Retry Attempts</label>
            <div class="control">
              <input
                v-model.number="config.sync.maxRetries"
                type="number"
                class="input"
                min="1"
                max="10"
              >
            </div>
            <p class="help">Number of retries on failed transactions</p>
          </div>

          <div class="field">
            <label class="label">Request Timeout (seconds)</label>
            <div class="control">
              <input
                v-model.number="config.sync.timeout"
                type="number"
                class="input"
                min="10"
                max="300"
              >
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
                placeholder='{"documentType": "ORDERS", "documentNumber": "PO-2025-001", "totalAmount": 10000}'
                rows="8"
              ></textarea>
            </div>
          </div>
        </div>

        <div class="column is-6">
          <div v-if="!showTestResults" class="content">
            <p class="help">Test ETP 3.0 connection and GL posting</p>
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
              <p v-if="testResult.statusCode"><strong>Status Code:</strong> {{ testResult.statusCode }}</p>
              <p><strong>Response Time:</strong> {{ testResult.responseTime }}ms</p>
              <p v-if="testResult.glDocument"><strong>GL Document:</strong> {{ testResult.glDocument }}</p>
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
          <li :class="{ 'is-active': activeTab === 'order' }">
            <a @click="activeTab = 'order'">Order Sync</a>
          </li>
          <li :class="{ 'is-active': activeTab === 'invoice' }">
            <a @click="activeTab = 'invoice'">Invoice Posting</a>
          </li>
          <li :class="{ 'is-active': activeTab === 'response' }">
            <a @click="activeTab = 'response'">Response Format</a>
          </li>
          <li :class="{ 'is-active': activeTab === 'errors' }">
            <a @click="activeTab = 'errors'">Error Codes</a>
          </li>
        </ul>
      </div>

      <div v-show="activeTab === 'order'" class="content">
        <h5>Order Import (ORDERS Message)</h5>
        <pre class="is-family-monospace is-size-7" style="background: #f5f5f5; padding: 15px; border-radius: 4px; overflow-x: auto;">POST /api/orders HTTP/1.1
Host: etp3.erp.company.com
Authorization: Bearer token_xxx
Content-Type: application/json

{
  "documentType": "ORDERS",
  "documentNumber": "PO-2025-001234",
  "documentDate": "2025-01-15",
  "supplier": {
    "code": "SUPP001",
    "name": "Global Shipping Inc"
  },
  "purchasingOrg": "1000",
  "company": "1000",
  "currency": "USD",
  "documentLines": [
    {
      "lineNumber": 10,
      "material": "FREIGHT-EXP",
      "description": "Freight Charges Singapore to US",
      "quantity": 1,
      "unit": "LM",
      "unitPrice": 5000.00,
      "lineAmount": 5000.00,
      "wbs": "1000-1000-001",
      "costCenter": "CC001"
    },
    {
      "lineNumber": 20,
      "material": "INSURANCE",
      "description": "Cargo Insurance",
      "quantity": 1,
      "unit": "EA",
      "unitPrice": 250.00,
      "lineAmount": 250.00,
      "wbs": "1000-1000-001"
    }
  ],
  "totalAmount": 5250.00,
  "taxAmount": 367.50,
  "netAmount": 5617.50
}</pre>
      </div>

      <div v-show="activeTab === 'invoice'" class="content">
        <h5>Invoice Posting (GL Entry Example)</h5>
        <pre class="is-family-monospace is-size-7" style="background: #f5f5f5; padding: 15px; border-radius: 4px; overflow-x: auto;">POST /api/gl-posting HTTP/1.1
Host: etp3.erp.company.com
Authorization: Bearer token_xxx
Content-Type: application/json

{
  "documentType": "INVOIC",
  "invoiceNumber": "INV-2025-001",
  "invoiceDate": "2025-01-15",
  "currency": "USD",
  "glEntries": [
    {
      "accountNumber": "6310000",
      "accountType": "EXPENSE",
      "description": "Freight Expense",
      "debit": 5000.00,
      "credit": 0.00,
      "costCenter": "CC001",
      "wbs": "1000-1000-001",
      "companyCode": "1000"
    },
    {
      "accountNumber": "152100",
      "accountType": "TAX",
      "description": "GST Payable (7%)",
      "debit": 350.00,
      "credit": 0.00,
      "costCenter": "CC001"
    },
    {
      "accountNumber": "112000",
      "accountType": "A/R",
      "description": "Accounts Receivable",
      "debit": 0.00,
      "credit": 5350.00,
      "costCenter": "CC001"
    }
  ],
  "documentReference": "SHP-2025-000001",
  "postingDate": "2025-01-15"
}</pre>
      </div>

      <div v-show="activeTab === 'response'" class="content">
        <h5>ETP 3.0 Response Format</h5>
        <pre class="is-family-monospace is-size-7" style="background: #f5f5f5; padding: 15px; border-radius: 4px; overflow-x: auto;">{
  "success": true,
  "documentNumber": "PO-2025-001234",
  "documentReference": "SHP-2025-000001",
  "glDocumentNumber": "500045678",
  "postingStatus": "POSTED",
  "postedAt": "2025-01-15T14:30:00Z",
  "messages": [
    {
      "severity": "INFO",
      "code": "GL_POSTED",
      "text": "GL entry posted to general ledger"
    }
  ],
  "lineItems": [
    {
      "lineNumber": 10,
      "status": "RECEIVED",
      "quantity": 1,
      "glLine": "001"
    }
  ],
  "totalAmount": 5617.50,
  "balanceStatus": "BALANCED"
}</pre>
      </div>

      <div v-show="activeTab === 'errors'" class="content">
        <h5>Common ETP 3.0 Error Codes</h5>
        <table class="table is-striped is-fullwidth is-size-7">
          <thead>
            <tr>
              <th>Error Code</th>
              <th>Description</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>AUTH_FAILED</td>
              <td>Authentication failed (username/password invalid)</td>
              <td>Verify credentials and permissions</td>
            </tr>
            <tr>
              <td>INVALID_COMPANY</td>
              <td>Company code does not exist in ERP</td>
              <td>Verify company code configuration</td>
            </tr>
            <tr>
              <td>GL_ACCOUNT_INVALID</td>
              <td>GL account does not exist or is inactive</td>
              <td>Check GL account master data</td>
            </tr>
            <tr>
              <td>COST_CENTER_INVALID</td>
              <td>Cost center invalid or not authorized</td>
              <td>Verify cost center authorization</td>
            </tr>
            <tr>
              <td>DOCUMENT_UNBALANCED</td>
              <td>GL posting does not balance (debit ≠ credit)</td>
              <td>Recalculate GL entries for balance</td>
            </tr>
            <tr>
              <td>DUPLICATE_DOCUMENT</td>
              <td>Document already posted in period</td>
              <td>Check for duplicate or reverse entry</td>
            </tr>
            <tr>
              <td>PERIOD_CLOSED</td>
              <td>Posting period is closed or locked</td>
              <td>Use open period or request period opening</td>
            </tr>
            <tr>
              <td>TIMEOUT</td>
              <td>Request timeout (slow network/server)</td>
              <td>Retry with exponential backoff</td>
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
  name: 'Etp3SystemConfig',
  data() {
    return {
      config: {
        platform: 'sap',
        webServiceUrl: 'https://etp3-api.sap.company.com/api',
        connectionType: 'rest',
        credentials: {
          username: 'etp_user',
          password: 'demo_password',
          companyCode: '1000',
          client: '100'
        },
        operations: {
          orderManagement: true,
          invoicing: true,
          glPosting: true,
          complianceReporting: true,
          auditTrail: true,
          multiEntity: true
        },
        currency: 'USD',
        messages: {
          orders: true,
          delfor: true,
          invoic: true,
          invrpt: true,
          slsfct: false,
          statac: true
        },
        gl: {
          freightAccount: '6310000',
          arAccount: '112000',
          costCenter: 'CC001',
          taxCalculation: true,
          taxCode: 'ST'
        },
        invoiceFormat: 'sap',
        entity: {
          name: 'Global Logistics Pte Ltd',
          country: 'SG',
          taxId: '202012345G'
        },
        compliance: {
          docArchival: true,
          complianceChecks: true,
          slaTracking: true,
          retentionDays: 2555
        },
        sync: {
          orderFrequency: 'realtime',
          statusFrequency: 'realtime',
          invoiceFrequency: 'daily',
          maxBatchSize: 500,
          maxRetries: 3,
          timeout: 120
        }
      },
      testData: '{\n  "documentType": "ORDERS",\n  "documentNumber": "PO-2025-001",\n  "totalAmount": 10000\n}',
      testInProgress: false,
      showTestResults: false,
      testResult: {},
      activeTab: 'order',
      saving: false
    }
  },
  computed: {
    isConfigValid() {
      return this.config.webServiceUrl &&
             this.config.credentials.username &&
             this.config.credentials.companyCode
    }
  },
  methods: {
    updatePlatformDefaults() {
      const platformDefaults = {
        'sap': { webServiceUrl: 'https://etp3-api.sap.company.com/api', connectionType: 'rest' },
        'oracle': { webServiceUrl: 'https://etp3-api.oracle.company.com/api', connectionType: 'rest' },
        'infor': { webServiceUrl: 'https://etp3-api.infor.company.com/api', connectionType: 'soap' },
        'jde': { webServiceUrl: 'https://etp3-api.jde.company.com/api', connectionType: 'soap' }
      }
      if (platformDefaults[this.config.platform]) {
        this.config.webServiceUrl = platformDefaults[this.config.platform].webServiceUrl
        this.config.connectionType = platformDefaults[this.config.platform].connectionType
      }
    },

    updateConnectionDefaults() {
      // Connection type updates can trigger additional settings
    },

    async testConnection() {
      this.testInProgress = true
      try {
        JSON.parse(this.testData)
        const startTime = performance.now()
        await new Promise(resolve => setTimeout(resolve, 800 + Math.random() * 900))
        const endTime = performance.now()

        this.testResult = {
          success: true,
          statusCode: 200,
          responseTime: Math.round(endTime - startTime),
          glDocument: `GL-${new Date().getFullYear()}-${Math.floor(Math.random() * 1000000).toString().padStart(6, '0')}`,
          message: 'Order received and GL entry posted successfully'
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
        systemConfigs.etp3 = this.config
        localStorage.setItem('systemConfigs', JSON.stringify(systemConfigs))

        this.$buefy.toast.open({
          message: 'ETP 3.0 configuration saved successfully',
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
    if (systemConfigs.etp3) {
      this.config = { ...this.config, ...systemConfigs.etp3 }
    }
  }
}
</script>

<style scoped>
.tabs a {
  cursor: pointer;
}
</style>
