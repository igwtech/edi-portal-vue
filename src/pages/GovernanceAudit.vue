<template>
  <div class="governance-audit">
    <nav class="breadcrumb mt-5" aria-label="breadcrumbs">
      <ul>
        <li><router-link to="/dashboard">Dashboard</router-link></li>
        <li class="is-active"><router-link to="/governance" aria-current="true">Governance & Audit</router-link></li>
      </ul>
    </nav>

    <div class="columns is-multiline">
      <div class="column is-12">
        <h1 class="title">Governance & Audit</h1>
      </div>
    </div>

    <section class="section pt-0">
      <div class="container">
        <div class="columns">
          <!-- Audit Trail -->
          <div class="column is-two-thirds">
            <div class="card">
              <header class="card-header">
                <p class="card-header-title">
                  <font-awesome-icon icon="history" class="mr-2" />
                  Audit Trail
                </p>
              </header>
              <div class="card-content">
                <!-- Filters -->
                <div class="field is-grouped mb-4">
                  <div class="control">
                    <div class="select">
                      <select v-model="auditFilters.type">
                        <option value="">All Types</option>
                        <option value="Partner Action">Partner Actions</option>
                        <option value="Mapping Change">Mapping Changes</option>
                        <option value="Approval">Approvals</option>
                        <option value="Resubmission">Resubmissions</option>
                      </select>
                    </div>
                  </div>
                  <div class="control">
                    <input v-model="auditFilters.actor" class="input" placeholder="Filter by actor">
                  </div>
                  <div class="control">
                    <button @click="applyAuditFilters" class="button is-primary">
                      <font-awesome-icon icon="filter" class="mr-1" />
                      Filter
                    </button>
                  </div>
                </div>

                <!-- Audit Timeline -->
                <div class="timeline">
                  <div v-for="log in recentAuditLogs" :key="log.id" class="timeline-item">
                    <div class="timeline-marker" :class="getAuditMarkerClass(log.type)"></div>
                    <div class="timeline-content">
                      <p class="heading">{{ formatTime(log.timestamp) }} • {{ log.actor }}</p>
                      <p><strong>{{ log.action }}</strong></p>
                      <p>{{ log.details }}</p>
                      <span class="tag" :class="getStatusClass(log.status)">{{ log.status }}</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <!-- Pending Approvals -->
          <div class="column is-one-third">
            <div class="card mb-4">
              <header class="card-header">
                <p class="card-header-title">
                  <font-awesome-icon icon="check-square" class="mr-2" />
                  Pending Approvals
                </p>
              </header>
              <div class="card-content">
                <div v-for="approval in pendingApprovals" :key="approval.id" class="approval-item">
                  <div class="card">
                    <div class="card-content">
                      <p class="subtitle is-6">{{ approval.type }}</p>
                      <p><strong>{{ approval.description }}</strong></p>
                      <p class="is-size-7 has-text-grey">
                        Requested by: {{ approval.requestor }}<br>
                        {{ formatTime(approval.requestDate) }}
                      </p>
                      <div class="field is-grouped mt-3">
                        <div class="control">
                          <button 
                            @click="processApproval(approval.id, 'Approved')"
                            class="button is-primary is-small"
                          >
                            Approve
                          </button>
                        </div>
                        <div class="control">
                          <button 
                            @click="processApproval(approval.id, 'Rejected')"
                            class="button is-light is-small"
                          >
                            Reject
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                
                <div v-if="pendingApprovals.length === 0" class="has-text-centered has-text-grey">
                  <font-awesome-icon icon="check-circle" size="2x" class="mb-3" />
                  <p>No pending approvals</p>
                </div>
              </div>
            </div>

            <!-- Quick Actions -->
            <div class="card">
              <header class="card-header">
                <p class="card-header-title">
                  <font-awesome-icon icon="download" class="mr-2" />
                  Reports & Export
                </p>
              </header>
              <div class="card-content">
                <div class="field">
                  <button @click="generateComplianceReport" class="button is-light is-fullwidth mb-3">
                    <font-awesome-icon icon="file-alt" class="mr-2" />
                    Generate Compliance Report
                  </button>
                </div>
                <div class="field">
                  <button @click="exportAuditLogs" class="button is-light is-fullwidth">
                    <font-awesome-icon icon="download" class="mr-2" />
                    Export Audit Logs
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>

<script>
import { mapState, mapGetters } from 'vuex'

export default {
  name: 'GovernanceAudit',
  data() {
    return {
      auditFilters: {
        type: '',
        actor: '',
        dateFrom: '',
        dateTo: ''
      }
    }
  },
  computed: {
    ...mapState('audit', ['auditLogs', 'approvals']),
    ...mapGetters('audit', ['recentAuditLogs', 'pendingApprovals'])
  },
  methods: {
    async applyAuditFilters() {
      await this.$store.dispatch('audit/fetchAuditLogs', this.auditFilters)
    },
    
    async processApproval(approvalId, decision) {
      const result = await this.$store.dispatch('audit/processApproval', {
        approvalId,
        decision,
        approver: this.$store.getters.userProfile.firstName + ' ' + this.$store.getters.userProfile.lastName
      })
      
      if (result.success) {
        this.$store.dispatch('addNotification', {
          type: 'success',
          message: `Approval ${decision.toLowerCase()} successfully`
        })
      }
    },
    
    async generateComplianceReport() {
      const result = await this.$store.dispatch('audit/generateComplianceReport', {
        type: 'Monthly',
        period: new Date().toISOString().slice(0, 7), // YYYY-MM
        generatedBy: this.$store.getters.userProfile.firstName + ' ' + this.$store.getters.userProfile.lastName
      })
      
      if (result.success) {
        this.$store.dispatch('addNotification', {
          type: 'success',
          message: 'Compliance report generated successfully'
        })
      }
    },
    
    async exportAuditLogs() {
      const result = await this.$store.dispatch('audit/exportAuditLogs', this.auditFilters)
      
      if (result.success) {
        this.$store.dispatch('addNotification', {
          type: 'success',
          message: `Exported ${result.recordCount} audit records`
        })
      }
    },
    
    getAuditMarkerClass(type) {
      switch (type) {
        case 'Partner Action': return 'has-background-success'
        case 'Mapping Change': return 'has-background-warning'
        case 'Approval': return 'has-background-info'
        case 'Resubmission': return 'has-background-danger'
        case 'System Change': return 'has-background-primary'
        default: return 'has-background-light'
      }
    },
    
    getStatusClass(status) {
      switch (status) {
        case 'Completed': 
        case 'Approved': return 'has-background-success has-text-white'
        case 'Pending': return 'has-background-warning has-text-dark'
        case 'Rejected': return 'has-background-danger has-text-white'
        default: return 'has-background-light has-text-dark'
      }
    },
    
    formatTime(timestamp) {
      return new Date(timestamp).toLocaleString()
    }
  },
  
  async mounted() {
    await Promise.all([
      this.$store.dispatch('audit/fetchAuditLogs'),
      this.$store.dispatch('audit/fetchApprovals')
    ])
  }
}
</script>

<style scoped>
.timeline {
  padding-left: 2rem;
  position: relative;
}

.timeline-item {
  position: relative;
  padding-bottom: 2rem;
}

.timeline-item:before {
  content: '';
  position: absolute;
  left: -1.5rem;
  top: 1rem;
  bottom: -1rem;
  width: 2px;
  background-color: #dbdbdb;
}

.timeline-item:last-child:before {
  display: none;
}

.timeline-marker {
  position: absolute;
  left: -1.75rem;
  top: 0.25rem;
  width: 0.75rem;
  height: 0.75rem;
  border-radius: 50%;
  background-color: #dbdbdb;
  border: 2px solid #fff;
}

.timeline-content {
  padding-left: 1rem;
}

.approval-item {
  margin-bottom: 1rem;
}

.approval-item:last-child {
  margin-bottom: 0;
}
</style>