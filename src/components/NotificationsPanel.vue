<template>
  <div class="notifications-panel" :class="{ 'is-active': isOpen }">
    <div class="notifications-overlay" @click="closePanel" v-if="isOpen"></div>
    
    <div class="notifications-container">
      <!-- Header -->
      <div class="notifications-header">
        <h3 class="title is-4">Notifications</h3>
        <button class="delete" @click="closePanel"></button>
      </div>

      <!-- Notifications List -->
      <div class="notifications-list">
        <div v-if="notifications.length === 0" class="has-text-grey-light has-text-centered p-5">
          No notifications yet
        </div>

        <div
          v-for="notification in notifications"
          :key="notification.id"
          class="notification-item"
          :class="notification.read ? '' : 'is-unread'"
          @click="handleNotificationClick(notification)"
        >
          <!-- Notification Icon -->
          <div class="notification-icon">
            <span v-if="notification.type === 'registration'" class="icon">
              <i class="fas fa-clipboard-list"></i>
            </span>
            <span v-else-if="notification.type === 'approval'" class="icon has-text-success">
              <i class="fas fa-check-circle"></i>
            </span>
            <span v-else-if="notification.type === 'rejection'" class="icon has-text-danger">
              <i class="fas fa-times-circle"></i>
            </span>
            <span v-else-if="notification.type === 'sla-warning'" class="icon has-text-warning">
              <i class="fas fa-exclamation-triangle"></i>
            </span>
            <span v-else class="icon">
              <i class="fas fa-bell"></i>
            </span>
          </div>

          <!-- Notification Content -->
          <div class="notification-content">
            <p class="notification-title">{{ notification.title }}</p>
            <p class="notification-message">{{ notification.message }}</p>
            
            <!-- SLA Info if applicable -->
            <div v-if="notification.expiryDate" class="notification-sla">
              <small class="has-text-grey">
                <i class="fas fa-clock"></i>
                Expires: {{ formatDate(notification.expiryDate) }}
                <span v-if="getTimeRemaining(notification.expiryDate)" class="has-text-danger">
                  ({{ getTimeRemaining(notification.expiryDate) }} remaining)
                </span>
              </small>
            </div>

            <small class="has-text-grey-light">{{ formatTime(notification.timestamp) }}</small>
          </div>

          <!-- Read Indicator -->
          <div v-if="!notification.read" class="notification-indicator"></div>
        </div>
      </div>

      <!-- Footer -->
      <div class="notifications-footer" v-if="notifications.length > 0">
        <button class="button is-text is-small" @click="markAllAsRead">
          Mark all as read
        </button>
        <button class="button is-text is-small" @click="clearNotifications">
          Clear all
        </button>
      </div>
    </div>
  </div>
</template>

<script>
import { mapState, mapMutations } from 'vuex'

export default {
  name: 'NotificationsPanel',
  computed: {
    ...mapState('notifications', ['isOpen', 'notifications'])
  },
  methods: {
    ...mapMutations('notifications', ['togglePanel', 'markAsRead', 'clearAll']),
    closePanel() {
      this.$store.commit('notifications/togglePanel', false)
    },
    handleNotificationClick(notification) {
      // Mark as read
      this.$store.commit('notifications/markAsRead', notification.id)
      
      // Navigate to relevant screen based on type
      if (notification.type === 'registration') {
        this.$router.push('/admin-approvals')
      } else if (notification.type === 'approval' || notification.type === 'rejection') {
        this.$router.push('/admin-approvals')
      } else if (notification.type === 'sla-warning') {
        this.$router.push('/sla-monitor')
      }
      
      // Close panel after navigation
      this.$nextTick(() => {
        this.closePanel()
      })
    },
    markAllAsRead() {
      this.$store.commit('notifications/markAllAsRead')
    },
    clearNotifications() {
      this.$store.commit('notifications/clearAll')
    },
    formatTime(timestamp) {
      const date = new Date(timestamp)
      const now = new Date()
      const diffMs = now - date
      const diffMins = Math.floor(diffMs / 60000)
      const diffHours = Math.floor(diffMs / 3600000)
      const diffDays = Math.floor(diffMs / 86400000)

      if (diffMins < 1) return 'just now'
      if (diffMins < 60) return `${diffMins}m ago`
      if (diffHours < 24) return `${diffHours}h ago`
      if (diffDays < 7) return `${diffDays}d ago`
      
      return date.toLocaleDateString()
    },
    formatDate(dateString) {
      const date = new Date(dateString)
      return date.toLocaleDateString() + ' ' + date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    },
    getTimeRemaining(expiryDate) {
      const now = new Date()
      const expiry = new Date(expiryDate)
      const diffMs = expiry - now

      if (diffMs <= 0) return 'expired'
      
      const diffDays = Math.floor(diffMs / 86400000)
      const diffHours = Math.floor((diffMs % 86400000) / 3600000)
      const diffMins = Math.floor((diffMs % 3600000) / 60000)

      if (diffDays > 0) return `${diffDays}d ${diffHours}h`
      if (diffHours > 0) return `${diffHours}h ${diffMins}m`
      return `${diffMins}m`
    }
  }
}
</script>

<style scoped lang="scss">
// Global Variables used implicitly via main.scss, but here we define local usage
$panel-border-color: #e6ebf1;
$panel-bg-color: #ffffff;
$primary-color: #635bff;

.notifications-panel {
  position: fixed;
  top: 0;
  right: -400px;
  width: 400px;
  height: 100vh;
  background-color: $panel-bg-color;
  box-shadow: -5px 0 15px rgba(0, 0, 0, 0.05);
  z-index: 1050;
  transition: right 0.3s cubic-bezier(0.16, 1, 0.3, 1);
  display: flex;
  flex-direction: column;
}

.notifications-panel.is-active {
  right: 0;
}

.notifications-overlay {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background-color: rgba(0, 0, 0, 0.2);
  z-index: 1040;
  cursor: pointer;
  backdrop-filter: blur(2px);
}

.notifications-container {
  display: flex;
  flex-direction: column;
  height: 100%;
  position: relative;
  z-index: 1051;
}

.notifications-header {
  padding: 1.5rem;
  border-bottom: 1px solid $panel-border-color;
  display: flex;
  justify-content: space-between;
  align-items: center;
  flex-shrink: 0;
  background-color: $panel-bg-color;
  
  .title {
    margin: 0;
    color: #32325d;
    font-weight: 600;
  }
}

.notifications-list {
  flex: 1;
  overflow-y: auto;
  padding: 0;
}

.notification-item {
  display: flex;
  padding: 1rem 1.5rem;
  border-bottom: 1px solid $panel-border-color;
  cursor: pointer;
  transition: background-color 0.2s;
  position: relative;
}

.notification-item:hover {
  background-color: #f7f9fc;
}

.notification-item.is-unread {
  background-color: rgba(99, 91, 255, 0.05);
  border-left: 3px solid $primary-color;
}

.notification-icon {
  margin-right: 1rem;
  display: flex;
  align-items: flex-start;
  flex-shrink: 0;
}

.notification-icon .icon {
  width: 24px;
  height: 24px;
  display: inline-flex;
  justify-content: center;
  align-items: center;
  color: #8898aa;
}

.notification-content {
  flex: 1;
  min-width: 0;
}

.notification-title {
  margin: 0 0 0.25rem 0;
  font-weight: 600;
  color: #32325d;
  font-size: 0.95rem;
}

.notification-message {
  margin: 0.25rem 0;
  color: #6b7c93;
  font-size: 0.9rem;
  word-wrap: break-word;
}

.notification-sla {
  margin-top: 0.5rem;
  padding-top: 0.5rem;
  border-top: 1px solid $panel-border-color;
}

.notification-indicator {
  position: absolute;
  right: 1rem;
  top: 50%;
  transform: translateY(-50%);
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background-color: $primary-color;
  flex-shrink: 0;
}

.notifications-footer {
  padding: 1rem 1.5rem;
  border-top: 1px solid $panel-border-color;
  display: flex;
  gap: 1rem;
  flex-shrink: 0;
  justify-content: flex-end;
  background-color: #f7f9fc;
}

.notifications-footer .button.is-text {
  margin: 0;
  color: #6b7c93;
  font-weight: 500;
  text-decoration: none;
  
  &:hover {
    color: $primary-color;
    background-color: transparent;
  }
}

@media (max-width: 768px) {
  .notifications-panel {
    width: 100%;
    right: -100%;
  }
}
</style>
