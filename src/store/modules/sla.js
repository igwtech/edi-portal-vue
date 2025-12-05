export default {
  namespaced: true,
  state: {
    slaMetrics: {
      totalProcessed: 2847,
      totalFailed: 127,
      complianceRate: 95.5,
      averageProcessingTime: 2.1,
      alertsCount: 8
    },
    transactions: [
      {
        id: "TXN001",
        messageId: "MSG001",
        partner: "Maersk",
        type: "COPARN",
        slaTimer: "00:01:23",
        status: "Completed",
        slaStatus: "Green",
        startTime: "2025-10-05T10:30:00Z",
        endTime: "2025-10-05T10:31:23Z"
      },
      {
        id: "TXN002",
        messageId: "MSG002",
        partner: "CMA CGM",
        type: "CODECO",
        slaTimer: "00:04:45",
        status: "Failed",
        slaStatus: "Red",
        startTime: "2025-10-05T11:15:00Z",
        endTime: "2025-10-05T11:19:45Z"
      },
      {
        id: "TXN003",
        messageId: "MSG003",
        partner: "MSC",
        type: "COARRI",
        slaTimer: "00:03:21",
        status: "Processing",
        slaStatus: "Amber",
        startTime: "2025-10-05T11:45:00Z",
        endTime: null
      },
      {
        id: "TXN004",
        messageId: "MSG004",
        partner: "Hapag-Lloyd",
        type: "COPARN",
        slaTimer: "00:00:54",
        status: "Completed",
        slaStatus: "Green",
        startTime: "2025-10-05T12:00:00Z",
        endTime: "2025-10-05T12:00:54Z"
      },
      {
        id: "TXN005",
        messageId: "MSG005",
        partner: "COSCO",
        type: "IFTMBC",
        slaTimer: "00:01:35",
        status: "Completed",
        slaStatus: "Green",
        startTime: "2025-10-05T12:15:00Z",
        endTime: "2025-10-05T12:16:35Z"
      },
      {
        id: "TXN006",
        messageId: "MSG006",
        partner: "Yang Ming",
        type: "COARRI",
        slaTimer: "00:05:12",
        status: "Failed",
        slaStatus: "Red",
        startTime: "2025-10-05T12:30:00Z",
        endTime: "2025-10-05T12:35:12Z"
      },
      {
        id: "TXN007",
        messageId: "MSG007",
        partner: "ZIM",
        type: "CODECO",
        slaTimer: "00:02:48",
        status: "Processing",
        slaStatus: "Amber",
        startTime: "2025-10-05T12:45:00Z",
        endTime: null
      },
      {
        id: "TXN008",
        messageId: "MSG008",
        partner: "Maersk",
        type: "IFTMIN",
        slaTimer: "00:00:42",
        status: "Completed",
        slaStatus: "Green",
        startTime: "2025-10-05T13:00:00Z",
        endTime: "2025-10-05T13:00:42Z"
      }
    ],
    alerts: [
      {
        id: 1,
        type: "SLA Breach",
        severity: "Red",
        message: "Message MSG002 exceeded SLA threshold",
        timestamp: "2025-10-05T11:20:00Z",
        acknowledged: false
      },
      {
        id: 2,
        type: "System Alert",
        severity: "Amber",
        message: "High message volume detected",
        timestamp: "2025-10-05T11:00:00Z",
        acknowledged: false
      },
      {
        id: 3,
        type: "Connection Issue",
        severity: "Red",
        message: "FTP connection timeout for partner Evergreen",
        timestamp: "2025-10-05T10:45:00Z",
        acknowledged: true
      },
      {
        id: 4,
        type: "Processing Delay",
        severity: "Amber",
        message: "Queue processing slower than expected",
        timestamp: "2025-10-05T10:30:00Z",
        acknowledged: false
      },
      {
        id: 5,
        type: "Validation Error",
        severity: "Red",
        message: "Multiple validation failures for Yang Ming messages",
        timestamp: "2025-10-05T10:15:00Z",
        acknowledged: false
      },
      {
        id: 6,
        type: "System Performance",
        severity: "Amber",
        message: "Database response time above threshold",
        timestamp: "2025-10-05T10:00:00Z",
        acknowledged: true
      },
      {
        id: 7,
        type: "Partner Integration",
        severity: "Green",
        message: "COSCO API integration test successful",
        timestamp: "2025-10-05T09:45:00Z",
        acknowledged: true
      },
      {
        id: 8,
        type: "Capacity Warning",
        severity: "Amber",
        message: "Message queue approaching 80% capacity",
        timestamp: "2025-10-05T09:30:00Z",
        acknowledged: false
      }
    ],
    slaThresholds: {
      COPARN: 300, // 5 minutes
      CODECO: 180, // 3 minutes
      COARRI: 240, // 4 minutes
      IFTMBC: 600, // 10 minutes
    },
    autoReprocessing: false
  },
  getters: {
    complianceRate: (state) => {
      const total = state.slaMetrics.totalProcessed
      const failed = state.slaMetrics.totalFailed
      return total > 0 ? ((total - failed) / total * 100).toFixed(1) : 0
    },
    criticalAlerts: (state) => state.alerts.filter(a => a.severity === 'High' && !a.acknowledged),
    pendingTransactions: (state) => state.transactions.filter(t => t.status === 'Processing'),
    breachedTransactions: (state) => state.transactions.filter(t => t.slaStatus === 'Breach'),
    averageProcessingTime: (state) => state.slaMetrics.averageProcessingTime
  },
  mutations: {
    SET_SLA_METRICS(state, metrics) {
      state.slaMetrics = { ...state.slaMetrics, ...metrics }
    },
    SET_TRANSACTIONS(state, transactions) {
      state.transactions = transactions
    },
    ADD_TRANSACTION(state, transaction) {
      state.transactions.unshift(transaction)
    },
    UPDATE_TRANSACTION(state, updatedTransaction) {
      const index = state.transactions.findIndex(t => t.id === updatedTransaction.id)
      if (index !== -1) {
        state.transactions.splice(index, 1, updatedTransaction)
      }
    },
    SET_ALERTS(state, alerts) {
      state.alerts = alerts
    },
    ADD_ALERT(state, alert) {
      state.alerts.unshift({
        ...alert,
        id: Math.max(...state.alerts.map(a => a.id)) + 1,
        timestamp: new Date().toISOString()
      })
    },
    ACKNOWLEDGE_ALERT(state, alertId) {
      const alert = state.alerts.find(a => a.id === alertId)
      if (alert) {
        alert.acknowledged = true
      }
    },
    SET_AUTO_REPROCESSING(state, enabled) {
      state.autoReprocessing = enabled
    },
    UPDATE_SLA_THRESHOLD(state, { messageType, threshold }) {
      state.slaThresholds[messageType] = threshold
    }
  },
  actions: {
    async fetchSLAMetrics({ commit }) {
      // Mock API call - replace with real API
      const metrics = {
        totalProcessed: Math.floor(Math.random() * 2000) + 1000,
        totalFailed: Math.floor(Math.random() * 50) + 10,
        averageProcessingTime: (Math.random() * 3 + 0.5).toFixed(1),
        alertsCount: Math.floor(Math.random() * 10)
      }
      commit('SET_SLA_METRICS', metrics)
    },
    async fetchTransactions({ commit }) {
      // Mock API call - replace with real API
      commit('SET_TRANSACTIONS', state.transactions)
    },
    async toggleAutoReprocessing({ commit, state }) {
      const newState = !state.autoReprocessing
      commit('SET_AUTO_REPROCESSING', newState)
      return { success: true, enabled: newState }
    },
    async acknowledgeAlert({ commit }, alertId) {
      commit('ACKNOWLEDGE_ALERT', alertId)
      return { success: true }
    },
    async updateSLAThreshold({ commit }, { messageType, threshold }) {
      commit('UPDATE_SLA_THRESHOLD', { messageType, threshold })
      return { success: true }
    },
    async generateSLAReport({ state }) {
      // Mock report generation - replace with real API
      const report = {
        period: "Last 30 days",
        totalMessages: state.slaMetrics.totalProcessed,
        complianceRate: state.slaMetrics.complianceRate,
        averageTime: state.slaMetrics.averageProcessingTime,
        breaches: state.transactions.filter(t => t.slaStatus === 'Breach').length
      }
      return { success: true, report }
    }
  }
}