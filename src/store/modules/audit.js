export default {
  namespaced: true,
  state: {
    auditLogs: [
      {
        id: 1,
        type: "Partner Action",
        actor: "John Doe",
        action: "Partner Registration",
        details: "Registered new partner: Maersk",
        timestamp: "2024-10-05T10:30:00Z",
        status: "Completed"
      },
      {
        id: 2,
        type: "Mapping Change",
        actor: "Jane Smith",
        action: "Updated Mapping Rules",
        details: "Modified COPARN mapping for container field validation",
        timestamp: "2024-10-05T09:15:00Z",
        status: "Approved"
      },
      {
        id: 3,
        type: "Approval",
        actor: "Admin User",
        action: "Partner Approval",
        details: "Approved CMA CGM for production deployment",
        timestamp: "2024-10-04T16:45:00Z",
        status: "Completed"
      },
      {
        id: 4,
        type: "Resubmission",
        actor: "System",
        action: "Message Reprocessing",
        details: "Reprocessed failed message MSG002",
        timestamp: "2024-10-04T14:20:00Z",
        status: "Completed"
      },
      {
        id: 5,
        type: "Partner Action",
        actor: "Sarah Wilson",
        action: "Partner Configuration",
        details: "Updated Hapag-Lloyd message type subscriptions",
        timestamp: "2024-10-04T13:30:00Z",
        status: "Completed"
      },
      {
        id: 6,
        type: "System Change",
        actor: "Mike Johnson",
        action: "SLA Threshold Update",
        details: "Modified CODECO processing time threshold from 3 to 2.5 minutes",
        timestamp: "2024-10-04T12:15:00Z",
        status: "Approved"
      },
      {
        id: 7,
        type: "Mapping Change",
        actor: "Lisa Chen",
        action: "New Mapping Created",
        details: "Created IFTMIN mapping rules for container instructions",
        timestamp: "2024-10-04T11:00:00Z",
        status: "Pending"
      },
      {
        id: 8,
        type: "Partner Action",
        actor: "David Brown",
        action: "Partner Deactivation",
        details: "Temporarily deactivated Evergreen due to integration issues",
        timestamp: "2024-10-04T10:45:00Z",
        status: "Completed"
      },
      {
        id: 9,
        type: "Approval",
        actor: "Admin User",
        action: "Security Review",
        details: "Approved security audit recommendations for API endpoints",
        timestamp: "2024-10-04T09:30:00Z",
        status: "Approved"
      },
      {
        id: 10,
        type: "System Change",
        actor: "Tom Anderson",
        action: "Database Maintenance",
        details: "Performed routine database optimization and cleanup",
        timestamp: "2024-10-04T08:00:00Z",
        status: "Completed"
      },
      {
        id: 11,
        type: "Partner Action",
        actor: "Emily Davis",
        action: "Contact Update",
        details: "Updated primary contact information for COSCO",
        timestamp: "2024-10-03T16:20:00Z",
        status: "Completed"
      },
      {
        id: 12,
        type: "Resubmission",
        actor: "System",
        action: "Bulk Reprocessing",
        details: "Reprocessed 15 failed messages from Yang Ming",
        timestamp: "2024-10-03T15:10:00Z",
        status: "Completed"
      }
    ],
    approvals: [
      {
        id: 1,
        type: "Partner Go-Live",
        requestor: "Integration Team",
        approver: "Operations Manager",
        partner: "MSC",
        status: "Pending",
        requestDate: "2024-10-05T08:00:00Z",
        description: "Approval request for MSC production go-live"
      },
      {
        id: 2,
        type: "Mapping Change",
        requestor: "John Doe",
        approver: "Technical Lead",
        partner: "All Partners",
        status: "Approved",
        requestDate: "2024-10-04T15:30:00Z",
        approvalDate: "2024-10-04T16:15:00Z",
        description: "Update validation rules for vessel codes"
      },
      {
        id: 3,
        type: "SLA Configuration",
        requestor: "Sarah Wilson",
        approver: "Operations Manager",
        partner: "Hapag-Lloyd",
        status: "Pending",
        requestDate: "2024-10-04T14:00:00Z",
        description: "Request to modify SLA thresholds for IFTMBC messages"
      },
      {
        id: 4,
        type: "Partner Suspension",
        requestor: "Security Team",
        approver: "Admin User",
        partner: "Evergreen",
        status: "Rejected",
        requestDate: "2024-10-04T12:30:00Z",
        approvalDate: "2024-10-04T13:45:00Z",
        description: "Temporary suspension due to security concerns"
      },
      {
        id: 5,
        type: "API Configuration",
        requestor: "Mike Johnson",
        approver: "Technical Lead",
        partner: "ZIM",
        status: "Approved",
        requestDate: "2024-10-04T10:15:00Z",
        approvalDate: "2024-10-04T11:30:00Z",
        description: "Enable new API endpoints for enhanced message tracking"
      },
      {
        id: 6,
        type: "Data Migration",
        requestor: "Database Team",
        approver: "Operations Manager",
        partner: "All Partners",
        status: "Pending",
        requestDate: "2024-10-03T16:00:00Z",
        description: "Migrate historical data to new archive storage system"
      }
    ],
    complianceReports: [
      {
        id: 1,
        name: "Monthly Compliance Report - September 2024",
        type: "Monthly",
        period: "2024-09",
        generatedBy: "System",
        generatedDate: "2024-10-01T00:00:00Z",
        status: "Completed",
        downloadUrl: "#"
      }
    ]
  },
  getters: {
    recentAuditLogs: (state) => state.auditLogs.slice(0, 10),
    pendingApprovals: (state) => state.approvals.filter(a => a.status === 'Pending'),
    approvedActions: (state) => state.approvals.filter(a => a.status === 'Approved'),
    auditLogsByType: (state) => (type) => state.auditLogs.filter(log => log.type === type),
    auditLogsByActor: (state) => (actor) => state.auditLogs.filter(log => log.actor === actor)
  },
  mutations: {
    SET_AUDIT_LOGS(state, logs) {
      state.auditLogs = logs
    },
    ADD_AUDIT_LOG(state, log) {
      state.auditLogs.unshift({
        ...log,
        id: Math.max(...state.auditLogs.map(l => l.id)) + 1,
        timestamp: new Date().toISOString()
      })
    },
    SET_APPROVALS(state, approvals) {
      state.approvals = approvals
    },
    ADD_APPROVAL_REQUEST(state, approval) {
      state.approvals.unshift({
        ...approval,
        id: Math.max(...state.approvals.map(a => a.id)) + 1,
        requestDate: new Date().toISOString(),
        status: 'Pending'
      })
    },
    UPDATE_APPROVAL(state, updatedApproval) {
      const index = state.approvals.findIndex(a => a.id === updatedApproval.id)
      if (index !== -1) {
        state.approvals.splice(index, 1, {
          ...updatedApproval,
          approvalDate: new Date().toISOString()
        })
      }
    },
    SET_COMPLIANCE_REPORTS(state, reports) {
      state.complianceReports = reports
    },
    ADD_COMPLIANCE_REPORT(state, report) {
      state.complianceReports.unshift({
        ...report,
        id: Math.max(...state.complianceReports.map(r => r.id)) + 1,
        generatedDate: new Date().toISOString()
      })
    }
  },
  actions: {
    async fetchAuditLogs({ commit }, filters = {}) {
      // Mock API call - replace with real API
      let logs = [...state.auditLogs]
      
      if (filters.type) {
        logs = logs.filter(log => log.type === filters.type)
      }
      if (filters.actor) {
        logs = logs.filter(log => log.actor.includes(filters.actor))
      }
      if (filters.dateFrom) {
        logs = logs.filter(log => new Date(log.timestamp) >= new Date(filters.dateFrom))
      }
      if (filters.dateTo) {
        logs = logs.filter(log => new Date(log.timestamp) <= new Date(filters.dateTo))
      }
      
      commit('SET_AUDIT_LOGS', logs)
    },
    async createAuditLog({ commit }, logData) {
      commit('ADD_AUDIT_LOG', logData)
      return { success: true }
    },
    async fetchApprovals({ commit }) {
      // Mock API call - replace with real API
      commit('SET_APPROVALS', state.approvals)
    },
    async submitApprovalRequest({ commit }, approvalData) {
      commit('ADD_APPROVAL_REQUEST', approvalData)
      
      // Also add to audit log
      commit('ADD_AUDIT_LOG', {
        type: 'Approval',
        actor: approvalData.requestor,
        action: 'Approval Request Submitted',
        details: `Submitted approval request: ${approvalData.description}`,
        status: 'Pending'
      })
      
      return { success: true }
    },
    async processApproval({ commit }, { approvalId, decision, approver }) {
      const approval = state.approvals.find(a => a.id === approvalId)
      if (approval) {
        const updatedApproval = {
          ...approval,
          status: decision,
          approver: approver
        }
        commit('UPDATE_APPROVAL', updatedApproval)
        
        // Add to audit log
        commit('ADD_AUDIT_LOG', {
          type: 'Approval',
          actor: approver,
          action: `Approval ${decision}`,
          details: `${decision} approval request: ${approval.description}`,
          status: 'Completed'
        })
        
        return { success: true }
      }
      return { success: false }
    },
    async generateComplianceReport({ commit }, reportConfig) {
      // Mock report generation - replace with real API
      const report = {
        name: `${reportConfig.type} Compliance Report - ${reportConfig.period}`,
        type: reportConfig.type,
        period: reportConfig.period,
        generatedBy: reportConfig.generatedBy || 'System',
        status: 'Completed',
        downloadUrl: '#mock-download-url'
      }
      
      commit('ADD_COMPLIANCE_REPORT', report)
      
      // Add to audit log
      commit('ADD_AUDIT_LOG', {
        type: 'Report Generation',
        actor: report.generatedBy,
        action: 'Generated Compliance Report',
        details: `Generated ${report.name}`,
        status: 'Completed'
      })
      
      return { success: true, report }
    },
    async exportAuditLogs({ state }, filters = {}) {
      // Mock export - replace with real API
      const logs = state.auditLogs.filter(log => {
        if (filters.dateFrom && new Date(log.timestamp) < new Date(filters.dateFrom)) return false
        if (filters.dateTo && new Date(log.timestamp) > new Date(filters.dateTo)) return false
        if (filters.type && log.type !== filters.type) return false
        return true
      })
      
      return { 
        success: true, 
        downloadUrl: '#mock-export-url',
        recordCount: logs.length 
      }
    }
  }
}