<template>
  <div class="configuration-management">
    <nav class="breadcrumb mt-5" aria-label="breadcrumbs">
      <ul>
        <li><router-link to="/dashboard">Dashboard</router-link></li>
        <li><router-link to="/admin">Admin</router-link></li>
        <li class="is-active"><router-link to="/admin/configuration" aria-current="true">Configuration Management</router-link></li>
      </ul>
    </nav>

    <div class="columns is-multiline mb-5">
      <div class="column is-12">
        <h1 class="title">
          <font-awesome-icon icon="cogs" class="mr-3" />
          Configuration Management
        </h1>
        <p class="subtitle">Master data management with full audit trail and version control — authorized users only</p>
        
        <!-- Quick Help Guide -->
      </div>
    </div>

    <!-- Action Buttons -->
    <div class="columns is-multiline mb-5">
      <div class="column is-12">
        <div class="buttons">
          <button class="button is-info" @click="backupToCloud" title="Backup all configurations to cloud storage">
            <font-awesome-icon icon="cloud-upload-alt" class="mr-1" />
            Backup to Cloud
          </button>
          <button class="button is-success" @click="exportAuditReport" title="Download audit trail as CSV">
            <font-awesome-icon icon="download" class="mr-1" />
            Export Audit Report
          </button>
        </div>
      </div>
    </div>

    <!-- Daily Activity Banner -->
    <div class="columns is-multiline mb-5">
      <div class="column is-12">
        <div v-if="dailyChangeSummary.total > 0" class="notification is-info is-light">
          <button class="delete"></button>
          <strong>{{ dailyChangeSummary.total }} configuration change(s) logged today</strong>
          <span class="ml-2">({{ dailyChangeSummary.creates }} created, {{ dailyChangeSummary.updates }} updated, {{ dailyChangeSummary.rollbacks }} rollback(s))</span>
          <router-link to="#" class="ml-5 has-text-link" @click="exportAuditReport">
            <font-awesome-icon icon="download" class="mr-1" />
            Export Audit Report
          </router-link>
        </div>
      </div>
    </div>

    <!-- Tabs for Different Configuration Types -->
    <section class="tabs-container mb-5">
      <div class="tabs is-boxed">
        <ul>
          <li :class="{ 'is-active': activeTab === 'iso-codes' }">
            <a @click="activeTab = 'iso-codes'">
              <font-awesome-icon icon="cube" />
              <span>ISO Container Codes</span>
            </a>
          </li>
          <li :class="{ 'is-active': activeTab === 'port-codes' }">
            <a @click="activeTab = 'port-codes'">
              <font-awesome-icon icon="anchor" />
              <span>Port Codes</span>
            </a>
          </li>
          <li :class="{ 'is-active': activeTab === 'currency-codes' }">
            <a @click="activeTab = 'currency-codes'">
              <font-awesome-icon icon="dollar-sign" />
              <span>Currency Codes</span>
            </a>
          </li>
          <li :class="{ 'is-active': activeTab === 'tax-mappings' }">
            <a @click="activeTab = 'tax-mappings'">
              <font-awesome-icon icon="percent" />
              <span>Tax Mappings</span>
            </a>
          </li>
        </ul>
      </div>

      <!-- Tab Content -->
      <div v-show="activeTab === 'iso-codes'" class="tab-content">
        <configuration-grid
          :items="isoContainerCodes"
          :columns="isoColumns"
          configType="iso-codes"
          @add="openAddModal('iso-codes')"
          @open-details="openDetailsDrawer"
        />
      </div>

      <div v-show="activeTab === 'port-codes'" class="tab-content">
        <configuration-grid
          :items="portCodes"
          :columns="portColumns"
          configType="port-codes"
          @add="openAddModal('port-codes')"
          @open-details="openDetailsDrawer"
        />
      </div>

      <div v-show="activeTab === 'currency-codes'" class="tab-content">
        <configuration-grid
          :items="currencyCodes"
          :columns="currencyColumns"
          configType="currency-codes"
          @add="openAddModal('currency-codes')"
          @open-details="openDetailsDrawer"
        />
      </div>

      <div v-show="activeTab === 'tax-mappings'" class="tab-content">
        <configuration-grid
          :items="taxMappings"
          :columns="taxColumns"
          configType="tax-mappings"
          @add="openAddModal('tax-mappings')"
          @open-details="openDetailsDrawer"
        />
      </div>
    </section>

    <!-- Add/Edit Modal -->
    <config-modal
      :isOpen="showModal"
      :configType="currentConfigType"
      :editingItem="editingItem"
      :validationError="validationError"
      @save="saveConfiguration"
      @close="closeModal"
    />

    <!-- Audit Log Drawer -->
    <configuration-details-drawer
      :isOpen="showDetailsDrawer"
      :item="selectedItem"
      :auditLogs="currentAuditLogs"
      :versions="currentVersionHistory"
      :canEdit="currentUser?.role === 'admin'"
      @close="showDetailsDrawer = false"
      @edit="handleEditFromDrawer"
      @delete="handleDeleteFromDrawer"
      @restore="restoreVersion"
    />

    <!-- Backup Status Modal -->
    <div class="modal" :class="{ 'is-active': showBackupModal }">
      <div class="modal-background" @click="showBackupModal = false"></div>
      <div class="modal-card">
        <header class="modal-header has-background-success">
          <p class="modal-card-title has-text-white">
            <font-awesome-icon icon="cloud-upload-alt" class="mr-2" />
            Configuration Backup
          </p>
          <button class="delete" @click="showBackupModal = false"></button>
        </header>
        <section class="modal-card-body">
          <div v-if="backupStatus === 'in-progress'" class="has-text-centered py-5">
            <p>
              <span class="icon is-large">
                <font-awesome-icon icon="spinner" size="2x" class="fa-spin" />
              </span>
            </p>
            <p class="mt-3">Backing up to cloud storage...</p>
          </div>
          <div v-else-if="backupStatus === 'success'" class="notification is-success">
            <p>
              <strong>Backup Successful!</strong>
            </p>
            <p>Snapshot stored to: <code>{{ backupSnapshot }}</code></p>
            <p class="is-small mt-2">All configuration files backed up for recovery and compliance.</p>
          </div>
          <div v-else-if="backupStatus === 'error'" class="notification is-danger">
            <p><strong>Backup Failed!</strong></p>
            <p>{{ backupError }}</p>
          </div>
        </section>
        <footer class="modal-footer">
          <button class="button" @click="showBackupModal = false">Close</button>
        </footer>
      </div>
    </div>
  </div>
</template>

<script>
import ConfigurationGrid from '../components/ConfigurationGrid.vue'
import ConfigModal from '../components/ConfigModal.vue'
import ConfigurationDetailsDrawer from '../components/ConfigurationDetailsDrawer.vue'
import { mapState } from 'vuex'

export default {
  name: 'ConfigurationManagement',
  components: {
    ConfigurationGrid,
    ConfigModal,
    ConfigurationDetailsDrawer
  },
  data() {
    return {
      activeTab: 'iso-codes',
      showModal: false,
      showDetailsDrawer: false,
      showBackupModal: false,
      currentConfigType: '',
      editingItem: null,
      selectedItem: null,
      currentAuditLogs: [],
      currentVersionHistory: [],
      validationError: '',
      backupStatus: 'idle', // idle, in-progress, success, error
      backupSnapshot: '',
      backupError: '',
      isoContainerCodes: [],
      portCodes: [],
      currencyCodes: [],
      taxMappings: [],
      dailyChangeSummary: {
        total: 0,
        creates: 0,
        updates: 0,
        rollbacks: 0
      },
      // Column definitions for each tab
      isoColumns: [
        { key: 'code', label: 'Code', sortable: true },
        { key: 'description', label: 'Description', sortable: true },
        { key: 'createdBy', label: 'Created By', sortable: false },
        { key: 'createdAt', label: 'Created At', sortable: true, format: 'date' },
        { key: 'lastModifiedBy', label: 'Last Modified By', sortable: false },
        { key: 'status', label: 'Status', sortable: false }
      ],
      portColumns: [
        { key: 'code', label: 'Port Code', sortable: true },
        { key: 'name', label: 'Port Name', sortable: true },
        { key: 'country', label: 'Country', sortable: true },
        { key: 'createdBy', label: 'Created By', sortable: false },
        { key: 'createdAt', label: 'Created At', sortable: true, format: 'date' },
        { key: 'status', label: 'Status', sortable: false }
      ],
      currencyColumns: [
        { key: 'code', label: 'Currency Code', sortable: true },
        { key: 'name', label: 'Currency Name', sortable: true },
        { key: 'symbol', label: 'Symbol', sortable: false },
        { key: 'createdBy', label: 'Created By', sortable: false },
        { key: 'createdAt', label: 'Created At', sortable: true, format: 'date' },
        { key: 'status', label: 'Status', sortable: false }
      ],
      taxColumns: [
        { key: 'taxType', label: 'Tax Type', sortable: true },
        { key: 'description', label: 'Description', sortable: true },
        { key: 'rate', label: 'Rate (%)', sortable: true },
        { key: 'createdBy', label: 'Created By', sortable: false },
        { key: 'createdAt', label: 'Created At', sortable: true, format: 'date' },
        { key: 'status', label: 'Status', sortable: false }
      ]
    }
  },
  computed: {
    ...mapState('user', ['currentUser'])
  },
  methods: {
    async loadConfigurations() {
      try {
        const [iso, port, currency, tax, summary] = await Promise.all([
          fetch('http://localhost:3001/api/config/iso-codes').then(r => r.json()),
          fetch('http://localhost:3001/api/config/port-codes').then(r => r.json()),
          fetch('http://localhost:3001/api/config/currency-codes').then(r => r.json()),
          fetch('http://localhost:3001/api/config/tax-mappings').then(r => r.json()),
          fetch('http://localhost:3001/api/audit/daily-summary').then(r => r.json())
        ])
        
        this.isoContainerCodes = iso
        this.portCodes = port
        this.currencyCodes = currency
        this.taxMappings = tax
        this.dailyChangeSummary = summary
      } catch (error) {
        console.error('Error loading configurations:', error)
        this.$store.dispatch('addNotification', {
          type: 'danger',
          message: 'Failed to load configurations'
        })
      }
    },

    openAddModal(configType) {
      this.currentConfigType = configType
      this.editingItem = null
      this.validationError = ''
      this.showModal = true
    },

    openEditModal(item) {
      this.currentConfigType = item.configType || this.activeTab
      this.editingItem = { ...item }
      this.validationError = ''
      this.showModal = true
    },

    async saveConfiguration(formData) {
      try {
        this.validationError = ''
        
        // Check for duplicates
        const configKey = this.currentConfigType === 'iso-codes' ? 'code' : 'code'
        const allCodes = this.getConfigData()
        const isDuplicate = allCodes.some(item => 
          item[configKey] === formData[configKey] && 
          (!this.editingItem || item.id !== this.editingItem.id)
        )

        if (isDuplicate) {
          this.validationError = `Duplicate Detected – Code ${formData[configKey]} already exists in active list.`
          this.$store.dispatch('addNotification', {
            type: 'warning',
            message: this.validationError
          })
          return
        }

        // Save to backend
        const isEdit = !!this.editingItem
        const endpoint = isEdit 
          ? `http://localhost:3001/api/config/${this.currentConfigType}/${this.editingItem.id}`
          : `http://localhost:3001/api/config/${this.currentConfigType}`

        const response = await fetch(endpoint, {
          method: isEdit ? 'PATCH' : 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            ...formData,
            user: this.currentUser?.email || 'admin@KontextSystems.com'
          })
        })

        if (!response.ok) throw new Error('Save failed')

        const result = await response.json()
        
        // Show success notification
        this.$store.dispatch('addNotification', {
          type: 'success',
          message: isEdit ? 'Code Updated Successfully' : 'New Code Added Successfully'
        })

        // Close modal and reload
        this.closeModal()
        await this.loadConfigurations()

        // Show audit log
        if (result.auditLog) {
          this.currentAuditLogs = result.auditLog
          this.selectedItem = result.item
          this.showAuditDrawer = true
        }
      } catch (error) {
        console.error('Error saving configuration:', error)
        this.$store.dispatch('addNotification', {
          type: 'danger',
          message: 'Failed to save configuration'
        })
      }
    },

    async deleteCode(item) {
      if (!confirm(`Are you sure you want to delete ${item.code}?`)) return

      try {
        const response = await fetch(`http://localhost:3001/api/config/${this.activeTab}/${item.id}`, {
          method: 'DELETE',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            user: this.currentUser?.email || 'admin@KontextSystems.com'
          })
        })

        if (!response.ok) throw new Error('Delete failed')

        this.$store.dispatch('addNotification', {
          type: 'success',
          message: 'Code Deleted Successfully'
        })

        await this.loadConfigurations()
      } catch (error) {
        console.error('Error deleting configuration:', error)
        this.$store.dispatch('addNotification', {
          type: 'danger',
          message: 'Failed to delete configuration'
        })
      }
    },

    async showAuditLog(item) {
      try {
        const response = await fetch(`http://localhost:3001/api/audit/logs/${item.id}`)
        const { logs, versions } = await response.json()
        
        this.currentAuditLogs = logs
        this.currentVersionHistory = versions
        this.selectedItem = item
        this.showDetailsDrawer = true
      } catch (error) {
        console.error('Error loading audit logs:', error)
        this.$store.dispatch('addNotification', {
          type: 'danger',
          message: 'Failed to load audit information'
        })
      }
    },

    openDetailsDrawer(item) {
      this.currentConfigType = item.configType
      this.selectedItem = item
      this.showAuditLog(item)
    },

    handleEditFromDrawer(item) {
      this.closeDetailsDrawer()
      this.openEditModal(item)
    },

    handleDeleteFromDrawer(item) {
      this.closeDetailsDrawer()
      this.deleteCode(item)
    },

    closeDetailsDrawer() {
      this.showDetailsDrawer = false
      this.selectedItem = null
      this.currentAuditLogs = []
      this.currentVersionHistory = []
    },

    async restoreVersion(versionId) {
      if (!confirm('You\'re restoring a previous version. A new version will be created automatically. Continue?')) return

      try {
        const response = await fetch(`http://localhost:3001/api/config/${this.currentConfigType}/${this.selectedItem.id}/restore`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            versionId,
            user: this.currentUser?.email || 'admin@KontextSystems.com'
          })
        })

        if (!response.ok) throw new Error('Restore failed')

        this.$store.dispatch('addNotification', {
          type: 'success',
          message: 'Version Restored Successfully'
        })

        await this.loadConfigurations()
        await this.showAuditLog(this.selectedItem)
      } catch (error) {
        console.error('Error restoring version:', error)
        this.$store.dispatch('addNotification', {
          type: 'danger',
          message: 'Failed to restore version'
        })
      }
    },

    async exportAuditReport() {
      try {
        const response = await fetch('http://localhost:3001/api/audit/export-csv')
        const blob = await response.blob()
        
        const url = window.URL.createObjectURL(blob)
        const link = document.createElement('a')
        link.href = url
        link.download = `audit-report-${new Date().toISOString().split('T')[0]}.csv`
        link.click()
        window.URL.revokeObjectURL(url)

        this.$store.dispatch('addNotification', {
          type: 'success',
          message: 'Audit report exported successfully'
        })
      } catch (error) {
        console.error('Error exporting audit report:', error)
      }
    },

    async backupToCloud() {
      this.showBackupModal = true
      this.backupStatus = 'in-progress'

      try {
        const response = await fetch('http://localhost:3001/api/config/backup', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            user: this.currentUser?.email || 'admin@KontextSystems.com'
          })
        })

        if (!response.ok) throw new Error('Backup failed')

        const result = await response.json()
        this.backupSnapshot = result.snapshot
        this.backupStatus = 'success'

        this.$store.dispatch('addNotification', {
          type: 'success',
          message: `Configuration backed up to ${result.snapshot}`
        })
      } catch (error) {
        this.backupStatus = 'error'
        this.backupError = error.message
        this.$store.dispatch('addNotification', {
          type: 'danger',
          message: 'Backup failed'
        })
      }
    },

    closeModal() {
      this.showModal = false
      this.editingItem = null
      this.validationError = ''
    },

    getConfigData() {
      switch (this.activeTab) {
        case 'iso-codes': return this.isoContainerCodes
        case 'port-codes': return this.portCodes
        case 'currency-codes': return this.currencyCodes
        case 'tax-mappings': return this.taxMappings
        default: return []
      }
    }
  },
  mounted() {
    this.loadConfigurations()
    // Reload every 30 seconds for live updates
    this.refreshInterval = setInterval(() => this.loadConfigurations(), 30000)
  },
  beforeUnmount() {
    if (this.refreshInterval) clearInterval(this.refreshInterval)
  }
}
</script>

<style scoped lang="scss">
.configuration-management {
  padding: 2rem 0;

  .tabs-container {
    margin-bottom: 2rem;
  }

  .tab-content {
    animation: fadeIn 0.3s ease;
  }
}

@keyframes fadeIn {
  from {
    opacity: 0;
  }
  to {
    opacity: 1;
  }
}

.modal-footer {
  padding: 1rem;
  border-top: 1px solid #ddd;
  display: flex;
  justify-content: flex-end;
  gap: 1rem;
}
</style>
