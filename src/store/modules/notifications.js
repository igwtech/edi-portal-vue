const state = {
  isOpen: false,
  notifications: []
}

const mutations = {
  togglePanel(state, isOpen) {
    state.isOpen = isOpen !== undefined ? isOpen : !state.isOpen
  },
  addNotification(state, notification) {
    const notificationWithId = {
      id: Date.now(),
      read: false,
      timestamp: new Date().toISOString(),
      ...notification
    }
    console.log('💾 Adding notification to state:', notificationWithId)
    state.notifications.unshift(notificationWithId)
    console.log('📊 Total notifications in state:', state.notifications.length)
  },
  markAsRead(state, notificationId) {
    const notification = state.notifications.find(n => n.id === notificationId)
    if (notification) {
      notification.read = true
    }
  },
  markAllAsRead(state) {
    state.notifications.forEach(n => {
      n.read = true
    })
  },
  removeNotification(state, notificationId) {
    state.notifications = state.notifications.filter(n => n.id !== notificationId)
  },
  clearAll(state) {
    state.notifications = []
  }
}

const actions = {
  // Notification for new registration submitted
  notifyNewRegistration({ commit }, data) {
    commit('addNotification', {
      type: 'registration',
      title: 'New Partner Registration',
      message: `${data.companyName} has submitted a registration request`,
      data: data
    })
  },
  
  // Notification for registration approved
  notifyApprovalConfirmed({ commit }, data) {
    console.log('🔔 Notification action: notifyApprovalConfirmed called with:', data)
    commit('addNotification', {
      type: 'approval',
      title: 'Registration Approved',
      message: `${data.companyName} has been approved as a trading partner`,
      expiryDate: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString(), // 30 days
      data: data
    })
    console.log('🔔 Notification added to state')
  },
  
  // Notification for registration rejected
  notifyRejection({ commit }, data) {
    console.log('🔔 Notification action: notifyRejection called with:', data)
    commit('addNotification', {
      type: 'rejection',
      title: 'Registration Rejected',
      message: `${data.companyName} registration was rejected`,
      data: data
    })
    console.log('🔔 Notification added to state')
  },
  
  // Notification for SLA expiry approaching
  notifySLAWarning({ commit }, data) {
    commit('addNotification', {
      type: 'sla-warning',
      title: 'SLA Expiring Soon',
      message: `${data.partnerName} SLA expires in ${data.daysRemaining} day(s)`,
      expiryDate: data.expiryDate,
      data: data
    })
  },
  
  // Notification for message processing
  notifyMessageProcessing({ commit }, data) {
    commit('addNotification', {
      type: 'message',
      title: 'Message Processed',
      message: `${data.messageType} from ${data.partnerName} processed successfully`,
      data: data
    })
  }
}

const getters = {
  unreadCount: state => state.notifications.filter(n => !n.read).length,
  recentNotifications: state => state.notifications.slice(0, 5),
  notificationsByType: state => type => state.notifications.filter(n => n.type === type),
  expiredNotifications: state => {
    const now = new Date()
    return state.notifications.filter(n => {
      if (!n.expiryDate) return false
      return new Date(n.expiryDate) <= now
    })
  }
}

export default {
  namespaced: true,
  state,
  mutations,
  actions,
  getters
}
