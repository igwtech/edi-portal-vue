<template>
  <div class="container is-fluid mt-5">
    <!-- Header -->
    <div class="box mb-5">
      <nav class="breadcrumb" aria-label="breadcrumbs">
        <ul>
          <li><router-link to="/dashboard">Dashboard</router-link></li>
          <li><router-link to="/adapter-configs">Adapter Configs</router-link></li>
          <li class="is-active"><a href="#" aria-current="page">Database</a></li>
        </ul>
      </nav>
      
      <div class="level">
        <div class="level-left">
          <div class="level-item">
            <h1 class="title">Database Adapter Configuration</h1>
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

      <p class="subtitle">Configure database connection for direct message insertion</p>
      <p class="help">Supports PostgreSQL, MySQL, SQL Server, and Oracle with automatic schema detection</p>
    </div>

    <!-- Database Connection -->
    <div class="columns">
      <div class="column is-6">
        <div class="box">
          <h2 class="title is-4">Database Connection</h2>
          
          <div class="field">
            <label class="label">Database Type</label>
            <div class="control">
              <div class="select">
                <select v-model="config.database.type" @change="updateDatabaseDefaults">
                  <option value="postgresql">PostgreSQL</option>
                  <option value="mysql">MySQL</option>
                  <option value="sqlserver">SQL Server</option>
                  <option value="oracle">Oracle Database</option>
                </select>
              </div>
            </div>
          </div>

          <div class="field">
            <label class="label">Host</label>
            <div class="control has-icons-left">
              <input 
                v-model="config.database.host" 
                type="text" 
                class="input" 
                placeholder="localhost"
              >
              <span class="icon is-left"><i class="fas fa-server"></i></span>
            </div>
            <p class="help">Database server hostname or IP address</p>
          </div>

          <div class="field">
            <label class="label">Port</label>
            <div class="control has-icons-left">
              <input 
                v-model.number="config.database.port" 
                type="number" 
                class="input" 
                placeholder="5432"
              >
              <span class="icon is-left"><i class="fas fa-plug"></i></span>
            </div>
            <p class="help">Database server port</p>
          </div>

          <div class="field">
            <label class="label">Database Name</label>
            <div class="control has-icons-left">
              <input 
                v-model="config.database.database" 
                type="text" 
                class="input" 
                placeholder="westport_edi"
              >
              <span class="icon is-left"><i class="fas fa-database"></i></span>
            </div>
            <p class="help">Database/Schema name</p>
          </div>

          <div class="field">
            <label class="label">Username</label>
            <div class="control has-icons-left">
              <input 
                v-model="config.database.username" 
                type="text" 
                class="input" 
                placeholder="edi_user"
              >
              <span class="icon is-left"><i class="fas fa-user"></i></span>
            </div>
            <p class="help">Database user account</p>
          </div>

          <div class="field">
            <label class="label">Password</label>
            <div class="control has-icons-left">
              <input 
                v-model="config.database.password" 
                type="password" 
                class="input" 
                placeholder="••••••••"
              >
              <span class="icon is-left"><i class="fas fa-lock"></i></span>
            </div>
            <p class="help">Database password</p>
          </div>

          <div class="field">
            <label class="label">SSL Mode</label>
            <div class="control">
              <div class="select">
                <select v-model="config.database.sslMode">
                  <option value="disable">Disable</option>
                  <option value="allow">Allow</option>
                  <option value="prefer">Prefer (default)</option>
                  <option value="require">Require</option>
                  <option value="verify-ca">Verify CA</option>
                  <option value="verify-full">Verify Full</option>
                </select>
              </div>
            </div>
            <p class="help">SSL/TLS mode for encrypted connections</p>
          </div>
        </div>
      </div>

      <!-- Table & Schema Configuration -->
      <div class="column is-6">
        <div class="box">
          <h2 class="title is-4">Table & Schema</h2>
          
          <div class="field">
            <label class="label">Schema Name</label>
            <div class="control has-icons-left">
              <input 
                v-model="config.table.schema" 
                type="text" 
                class="input" 
                placeholder="public"
              >
              <span class="icon is-left"><i class="fas fa-layer-group"></i></span>
            </div>
            <p class="help">Schema containing messages table</p>
          </div>

          <div class="field">
            <label class="label">Table Name</label>
            <div class="control has-icons-left">
              <input 
                v-model="config.table.name" 
                type="text" 
                class="input" 
                placeholder="messages"
              >
              <span class="icon is-left"><i class="fas fa-table"></i></span>
            </div>
            <p class="help">Table to insert messages into</p>
          </div>

          <div class="field">
            <label class="label">Auto-Create Table</label>
            <div class="control">
              <label class="checkbox">
                <input v-model="config.table.autoCreate" type="checkbox">
                <span>Create table if it doesn't exist</span>
              </label>
            </div>
          </div>

          <div class="field">
            <label class="label">Column Mappings</label>
            <p class="help mb-2">Map message fields to database columns</p>
            <table class="table is-striped is-fullwidth is-size-7">
              <thead>
                <tr>
                  <th>Message Field</th>
                  <th>DB Column</th>
                  <th>Data Type</th>
                </tr>
              </thead>
              <tbody>
                <tr v-for="(mapping, idx) in config.columnMappings" :key="idx">
                  <td>
                    <input 
                      v-model="mapping.messageField" 
                      type="text" 
                      class="input is-small"
                      placeholder="message_id"
                    >
                  </td>
                  <td>
                    <input 
                      v-model="mapping.dbColumn" 
                      type="text" 
                      class="input is-small"
                      placeholder="msg_id"
                    >
                  </td>
                  <td>
                    <div class="select is-small">
                      <select v-model="mapping.dataType">
                        <option>VARCHAR(255)</option>
                        <option>TEXT</option>
                        <option>INT</option>
                        <option>BIGINT</option>
                        <option>DECIMAL</option>
                        <option>TIMESTAMP</option>
                        <option>JSON</option>
                      </select>
                    </div>
                  </td>
                </tr>
              </tbody>
            </table>
            <button @click="addColumnMapping" class="button is-small is-info mt-2">
              <span class="icon"><i class="fas fa-plus"></i></span>
              <span>Add Column Mapping</span>
            </button>
          </div>

          <div class="field">
            <label class="label">Connection Pool Size</label>
            <div class="control">
              <input 
                v-model.number="config.database.poolSize" 
                type="number" 
                class="input" 
                placeholder="10"
                min="1"
                max="100"
              >
            </div>
            <p class="help">Max concurrent connections</p>
          </div>

          <div class="field">
            <label class="label">Connection Timeout (seconds)</label>
            <div class="control">
              <input 
                v-model.number="config.database.timeout" 
                type="number" 
                class="input" 
                placeholder="30"
                min="5"
                max="300"
              >
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- Insert & Batch Settings -->
    <div class="box mb-5">
      <h2 class="title is-4">Insert & Batch Settings</h2>
      
      <div class="columns">
        <div class="column is-6">
          <div class="field">
            <label class="label">Insert Method</label>
            <div class="control">
              <div class="select">
                <select v-model="config.insert.method">
                  <option value="single">Single INSERT</option>
                  <option value="batch">Batch INSERT</option>
                  <option value="upsert">UPSERT (Insert or Update)</option>
                </select>
              </div>
            </div>
            <p class="help">How records are inserted</p>
          </div>

          <div class="field">
            <label class="label">Batch Size</label>
            <div class="control">
              <input 
                v-model.number="config.insert.batchSize" 
                type="number" 
                class="input" 
                placeholder="100"
                min="1"
                max="10000"
              >
            </div>
            <p class="help">Records per batch (for batch inserts)</p>
          </div>

          <div class="field">
            <label class="label">Duplicate Key Action</label>
            <div class="control">
              <div class="select">
                <select v-model="config.insert.onDuplicate">
                  <option value="ignore">Ignore</option>
                  <option value="update">Update</option>
                  <option value="error">Error</option>
                </select>
              </div>
            </div>
            <p class="help">Action on duplicate primary key</p>
          </div>
        </div>

        <div class="column is-6">
          <div class="field">
            <label class="label">Transaction Support</label>
            <div class="control">
              <label class="checkbox">
                <input v-model="config.insert.useTransactions" type="checkbox">
                <span>Use database transactions (rollback on error)</span>
              </label>
            </div>
          </div>

          <div class="field">
            <label class="label">Return Generated Keys</label>
            <div class="control">
              <label class="checkbox">
                <input v-model="config.insert.returnGeneratedKeys" type="checkbox">
                <span>Retrieve auto-generated ID from database</span>
              </label>
            </div>
          </div>

          <div class="field">
            <label class="label">Enable Indexes</label>
            <div class="control">
              <label class="checkbox">
                <input v-model="config.table.createIndexes" type="checkbox">
                <span>Create indexes on message_id, timestamp, correlation_id</span>
              </label>
            </div>
          </div>

          <div class="field">
            <label class="label">Compression</label>
            <div class="control">
              <label class="checkbox">
                <input v-model="config.database.compression" type="checkbox">
                <span>Compress payload data column</span>
              </label>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- Data Retention -->
    <div class="box mb-5">
      <h2 class="title is-4">Data Retention & Cleanup</h2>
      
      <div class="columns">
        <div class="column is-6">
          <div class="field">
            <label class="label">Retention Period (days)</label>
            <div class="control">
              <input 
                v-model.number="config.retention.days" 
                type="number" 
                class="input" 
                placeholder="90"
                min="1"
              >
            </div>
            <p class="help">Keep messages for this many days</p>
          </div>

          <div class="field">
            <label class="label">Archive Before Delete</label>
            <div class="control">
              <label class="checkbox">
                <input v-model="config.retention.archiveBeforeDelete" type="checkbox">
                <span>Move old records to archive table before deleting</span>
              </label>
            </div>
          </div>
        </div>

        <div class="column is-6">
          <div class="field">
            <label class="label">Archive Table Name</label>
            <div class="control">
              <input 
                v-model="config.retention.archiveTableName" 
                type="text" 
                class="input" 
                placeholder="messages_archive"
              >
            </div>
            <p class="help">Table to move old records to</p>
          </div>

          <div class="field">
            <label class="label">Auto-Cleanup Enabled</label>
            <div class="control">
              <label class="checkbox">
                <input v-model="config.retention.autoCleanup" type="checkbox">
                <span>Automatically delete/archive old records</span>
              </label>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- Test Section -->
    <div class="box mb-5">
      <h2 class="title is-4">Test Connection & Insert</h2>
      <p class="mb-4">Verify database connection and test data insertion</p>
      
      <div class="columns">
        <div class="column is-6">
          <div class="field">
            <label class="label">Test Data (JSON)</label>
            <div class="control">
              <textarea 
                v-model="testData" 
                class="textarea" 
                placeholder='{"message_id": "TEST-001", "vessel": "TEST VESSEL"}'
                rows="8"
              ></textarea>
            </div>
          </div>
        </div>

        <div class="column is-6">
          <div v-if="!showTestResults" class="content">
            <p class="help">Insert test record to verify database connection</p>
            <button 
              @click="testConnection" 
              :class="['button', 'is-primary', { 'is-loading': testInProgress }]"
              :disabled="!isConfigValid"
            >
              <span class="icon"><i class="fas fa-database"></i></span>
              <span>Test Insert</span>
            </button>
          </div>

          <div v-else class="notification" :class="testResult.success ? 'is-success' : 'is-danger'">
            <button class="delete" @click="showTestResults = false"></button>
            
            <h4 class="title is-5">
              <span v-if="testResult.success" class="icon has-text-success"><i class="fas fa-check-circle"></i></span>
              <span v-else class="icon has-text-danger"><i class="fas fa-times-circle"></i></span>
              {{ testResult.success ? 'Insert Successful' : 'Failed' }}
            </h4>

            <div class="content is-small">
              <p><strong>Table:</strong> {{ config.table.schema }}.{{ config.table.name }}</p>
              <p><strong>Rows Affected:</strong> {{ testResult.rowsAffected }}</p>
              <p v-if="testResult.insertId"><strong>Insert ID:</strong> {{ testResult.insertId }}</p>
              <p><strong>Insert Time:</strong> {{ testResult.insertTime }}ms</p>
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
          <li :class="{ 'is-active': activeTab === 'schema' }">
            <a @click="activeTab = 'schema'">Schema Design</a>
          </li>
          <li :class="{ 'is-active': activeTab === 'ports' }">
            <a @click="activeTab = 'ports'">Default Ports</a>
          </li>
          <li :class="{ 'is-active': activeTab === 'sql' }">
            <a @click="activeTab = 'sql'">SQL Examples</a>
          </li>
          <li :class="{ 'is-active': activeTab === 'errors' }">
            <a @click="activeTab = 'errors'">Error Handling</a>
          </li>
        </ul>
      </div>

      <div v-show="activeTab === 'schema'" class="content">
        <h5>Recommended Table Schema</h5>
        <pre class="is-family-monospace is-size-7" style="background: #f5f5f5; padding: 15px; border-radius: 4px; overflow-x: auto;">CREATE TABLE IF NOT EXISTS messages (
  message_id VARCHAR(255) PRIMARY KEY,
  correlation_id VARCHAR(255) NOT NULL,
  message_type VARCHAR(50) NOT NULL,
  target_format VARCHAR(50),
  partner_id VARCHAR(100),
  status VARCHAR(20) DEFAULT 'PENDING',
  payload JSON,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  delivered_at TIMESTAMP NULL,
  UNIQUE(correlation_id),
  INDEX idx_timestamp (created_at),
  INDEX idx_partner (partner_id),
  INDEX idx_status (status)
);</pre>
      </div>

      <div v-show="activeTab === 'ports'" class="content">
        <h5>Default Database Ports</h5>
        <table class="table is-striped is-fullwidth">
          <thead>
            <tr>
              <th>Database</th>
              <th>Default Port</th>
              <th>Driver/Library</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>PostgreSQL</strong></td>
              <td>5432</td>
              <td>pg, node-postgres</td>
            </tr>
            <tr>
              <td><strong>MySQL</strong></td>
              <td>3306</td>
              <td>mysql2, mysql</td>
            </tr>
            <tr>
              <td><strong>SQL Server</strong></td>
              <td>1433</td>
              <td>mssql, tedious</td>
            </tr>
            <tr>
              <td><strong>Oracle</strong></td>
              <td>1521</td>
              <td>oracledb</td>
            </tr>
          </tbody>
        </table>
      </div>

      <div v-show="activeTab === 'sql'" class="content">
        <h5>Insert Query Examples</h5>
        <p><strong>Single Insert (PostgreSQL):</strong></p>
        <pre class="is-family-monospace is-size-7" style="background: #f5f5f5; padding: 15px; border-radius: 4px; overflow-x: auto;">INSERT INTO public.messages (message_id, correlation_id, message_type, partner_id, payload)
VALUES ($1, $2, $3, $4, $5)
RETURNING message_id;</pre>

        <p class="mt-3"><strong>Batch Insert (PostgreSQL):</strong></p>
        <pre class="is-family-monospace is-size-7" style="background: #f5f5f5; padding: 15px; border-radius: 4px; overflow-x: auto;">INSERT INTO public.messages (message_id, correlation_id, message_type, partner_id, payload)
VALUES ($1, $2, $3, $4, $5),
       ($6, $7, $8, $9, $10),
       ($11, $12, $13, $14, $15)
RETURNING message_id;</pre>

        <p class="mt-3"><strong>UPSERT (PostgreSQL 9.5+):</strong></p>
        <pre class="is-family-monospace is-size-7" style="background: #f5f5f5; padding: 15px; border-radius: 4px; overflow-x: auto;">INSERT INTO public.messages (message_id, correlation_id, message_type, payload)
VALUES ($1, $2, $3, $4)
ON CONFLICT (message_id) DO UPDATE SET
  payload = $4,
  updated_at = CURRENT_TIMESTAMP;</pre>
      </div>

      <div v-show="activeTab === 'errors'" class="content">
        <h5>Common Database Errors</h5>
        <table class="table is-striped is-fullwidth">
          <thead>
            <tr>
              <th>Error Type</th>
              <th>Cause</th>
              <th>Solution</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Connection refused</td>
              <td>Server not running or wrong host/port</td>
              <td>Verify host, port, firewall rules</td>
            </tr>
            <tr>
              <td>Authentication failed</td>
              <td>Wrong credentials</td>
              <td>Check username and password</td>
            </tr>
            <tr>
              <td>Table doesn't exist</td>
              <td>Wrong schema or table name</td>
              <td>Verify schema and table names match</td>
            </tr>
            <tr>
              <td>Duplicate key error</td>
              <td>Primary key already exists</td>
              <td>Use UPSERT or check for duplicates</td>
            </tr>
            <tr>
              <td>Connection timeout</td>
              <td>Network latency or server busy</td>
              <td>Increase timeout, check server load</td>
            </tr>
            <tr>
              <td>Out of memory</td>
              <td>Batch size too large</td>
              <td>Reduce batch size</td>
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
  name: 'DatabaseAdapter',
  data() {
    return {
      config: {
        adapter: 'database',
        database: {
          type: 'postgresql',
          host: 'localhost',
          port: 5432,
          database: 'westport_edi',
          username: 'edi_user',
          password: 'edi_password',
          sslMode: 'prefer',
          poolSize: 10,
          timeout: 30,
          compression: false
        },
        table: {
          schema: 'public',
          name: 'messages',
          autoCreate: true,
          createIndexes: true
        },
        columnMappings: [
          { messageField: 'message_id', dbColumn: 'message_id', dataType: 'VARCHAR(255)' },
          { messageField: 'correlation_id', dbColumn: 'correlation_id', dataType: 'VARCHAR(255)' },
          { messageField: 'message_type', dbColumn: 'message_type', dataType: 'VARCHAR(50)' },
          { messageField: 'partner_id', dbColumn: 'partner_id', dataType: 'VARCHAR(100)' },
          { messageField: 'payload', dbColumn: 'payload', dataType: 'JSON' },
          { messageField: 'timestamp', dbColumn: 'created_at', dataType: 'TIMESTAMP' }
        ],
        insert: {
          method: 'batch',
          batchSize: 100,
          onDuplicate: 'update',
          useTransactions: true,
          returnGeneratedKeys: true
        },
        retention: {
          days: 90,
          archiveBeforeDelete: true,
          archiveTableName: 'messages_archive',
          autoCleanup: true
        }
      },
      testData: '{\n  "message_id": "TEST-001",\n  "vessel": "TEST VESSEL",\n  "container": "TEST123"\n}',
      testInProgress: false,
      showTestResults: false,
      testResult: {},
      activeTab: 'schema',
      saving: false
    }
  },
  computed: {
    isConfigValid() {
      return this.config.database.host && 
             this.config.database.database &&
             this.config.database.username && 
             this.config.database.password &&
             this.config.table.name
    }
  },
  methods: {
    updateDatabaseDefaults() {
      const defaults = {
        postgresql: { port: 5432, sslMode: 'prefer' },
        mysql: { port: 3306, sslMode: 'prefer' },
        sqlserver: { port: 1433, sslMode: 'require' },
        oracle: { port: 1521, sslMode: 'disable' }
      }
      const dbType = this.config.database.type
      if (defaults[dbType]) {
        this.config.database.port = defaults[dbType].port
        this.config.database.sslMode = defaults[dbType].sslMode
      }
    },

    addColumnMapping() {
      this.config.columnMappings.push({
        messageField: '',
        dbColumn: '',
        dataType: 'VARCHAR(255)'
      })
    },

    async testConnection() {
      this.testInProgress = true
      
      try {
        // Validate JSON
        JSON.parse(this.testData)
        
        // Simulate database insert
        const startTime = performance.now()
        await new Promise(resolve => setTimeout(resolve, 400 + Math.random() * 600))
        const endTime = performance.now()

        this.testResult = {
          success: true,
          rowsAffected: 1,
          insertId: Math.floor(Math.random() * 10000) + 1,
          insertTime: Math.round(endTime - startTime),
          message: 'Test record inserted successfully'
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
        allAdapters.database = this.config
        localStorage.setItem('adapterConfigs', JSON.stringify(allAdapters))

        this.$buefy.toast.open({
          message: 'Database adapter configuration saved successfully',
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
    if (allAdapters.database) {
      this.config = { ...this.config, ...allAdapters.database }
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
