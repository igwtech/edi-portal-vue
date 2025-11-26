<template>
  <div id="wrapper">
    <nav class="navbar is-dark is-fixed-top">
      <div class="navbar-brand">
        <router-link to="/" class="navbar-item has-text-white">
          <strong>Westport EDI Portal</strong>
        </router-link>
      </div>
      <div class="navbar-menu has-text-centered">
        <div class="navbar-start has-text-centered">
          <template v-if="$store.state.isAuthenticated">
            <span class="navbar-item has-text-white has-text-centered">
              Welcome back, {{ userProfile.firstName }} {{ userProfile.lastName }}!
            </span>
          </template>
        </div>
        <div class="navbar-end">
          <template v-if="$store.state.isAuthenticated">
            <div class="navbar-item">
              <button class="button is-dark" @click="toggleNotifications" style="position: relative;">
                <font-awesome-icon icon="bell" class="icon is-small"></font-awesome-icon>
                <span v-if="unreadCount > 0" class="badge-counter">{{ unreadCount }}</span>
              </button>
            </div>
            <router-link to="/profile" class="navbar-item has-text-white pr-5">
              <font-awesome-icon icon="user" class="icon is-small mr-2"></font-awesome-icon>
              My Profile
            </router-link>
          </template>
          <template v-else>
            <div class="navbar-item">
              <p>support@despaq.com</p>
            </div>
          </template>
        </div>
      </div>
    </nav>

    <aside v-if="$store.state.isAuthenticated" class="menu" style="margin-top: 52px;">
      <div class="menu-header">
        <img :src="logoUrl" alt="Westport Logo" class="menu-logo">
      </div>
      <ul class="menu-list">
        <li>
          <router-link to="/dashboard" class="menu-item" active-class="is-active">
            <font-awesome-icon icon="tachometer-alt" class="icon is-small"></font-awesome-icon> Dashboard
          </router-link>
        </li>
        <li>
          <router-link to="/partners" class="menu-item" active-class="is-active">
            <font-awesome-icon icon="users" class="icon is-small"></font-awesome-icon> Partners
          </router-link>
        </li>
        <li>
          <router-link to="/admin-approvals" class="menu-item" active-class="is-active">
            <font-awesome-icon icon="check-circle" class="icon is-small"></font-awesome-icon> Approvals
            <span v-if="pendingApprovalsCount > 0" class="menu-badge">{{ pendingApprovalsCount }}</span>
          </router-link>
        </li>
        <li>
          <router-link to="/ingestion" class="menu-item" active-class="is-active">
            <font-awesome-icon icon="upload" class="icon is-small"></font-awesome-icon> Message Ingestion
          </router-link>
        </li>
        <li>
          <router-link to="/mapping" class="menu-item" active-class="is-active">
            <font-awesome-icon icon="project-diagram" class="icon is-small"></font-awesome-icon> Message Mapping
          </router-link>
        </li>
        <li>
          <router-link to="/validation" class="menu-item" active-class="is-active">
            <font-awesome-icon icon="check-circle" class="icon is-small"></font-awesome-icon> Validation Console
          </router-link>
        </li>
        <li>
          <router-link to="/sla-monitor" class="menu-item" active-class="is-active">
            <font-awesome-icon icon="chart-line" class="icon is-small"></font-awesome-icon> SLA Monitor
          </router-link>
        </li>
        <li>
          <router-link to="/governance" class="menu-item" active-class="is-active">
            <font-awesome-icon icon="file-alt" class="icon is-small"></font-awesome-icon> Governance & Audit
          </router-link>
        </li>
        <li>
          <router-link to="/reporting" class="menu-item" active-class="is-active">
            <font-awesome-icon icon="chart-bar" class="icon is-small"></font-awesome-icon> Reporting
          </router-link>
        </li>
        <li>
          <router-link to="/integration-monitor" class="menu-item" active-class="is-active">
            <font-awesome-icon icon="network-wired" class="icon is-small"></font-awesome-icon> Integration Monitor
          </router-link>
        </li>
        <li>
          <router-link to="/worker-monitoring" class="menu-item" active-class="is-active">
            <font-awesome-icon icon="server" class="icon is-small"></font-awesome-icon> Worker Monitor
          </router-link>
        </li>
        <li>
          <router-link to="/admin" class="menu-item" active-class="is-active">
            <font-awesome-icon icon="cog" class="icon is-small"></font-awesome-icon> Admin Settings
          </router-link>
        </li>
        <li>
          <router-link to="/adapter-configs" class="menu-item" active-class="is-active">
            <font-awesome-icon icon="plug" class="icon is-small"></font-awesome-icon> Adapter Configs
          </router-link>
        </li>
        <li>
          <router-link to="/system-integration" class="menu-item" active-class="is-active">
            <font-awesome-icon icon="server" class="icon is-small"></font-awesome-icon> System Integration
          </router-link>
        </li>
        <li>
          <router-link to="/self-test" class="menu-item" active-class="is-active">
            <font-awesome-icon icon="flask" class="icon is-small"></font-awesome-icon> Self Test
          </router-link>
        </li>
        <li>
          <router-link to="/support" class="menu-item" active-class="is-active">
            <font-awesome-icon icon="headset" class="icon is-small"></font-awesome-icon> Support
          </router-link>
        </li>
        <li>
          <router-link to="/ai-assistant" class="menu-item" active-class="is-active">
            <font-awesome-icon icon="robot" class="icon is-small"></font-awesome-icon> AI Assistant
          </router-link>
        </li>
        <li>
          <router-link to="/profile" class="menu-item" active-class="is-active">
            <font-awesome-icon icon="user" class="icon is-small"></font-awesome-icon> My Profile
          </router-link>
        </li>
      </ul>
      <div class="menu-footer">
        <hr class="footer-separator">
        <div class="footer-content">
          <a @click.prevent="logout" class="footer-logout">
            <font-awesome-icon icon="sign-out-alt" class="mr-2"></font-awesome-icon> Logout
          </a>
        </div>
      </div>
    </aside>

    <main :class="{'main-content': true, 'main-content-centered': !$store.state.isAuthenticated}">
      <section class="section">
        <router-view />
      </section>
      <footer class="footer has-background-light">
        <p class="has-text-centered">www.westport.com | Copyright (c) 2024</p>
      </footer>
    </main>

    <!-- Notifications Panel -->
    <NotificationsPanel v-if="$store.state.isAuthenticated" />
  </div>
</template>

<script>
import { mapState, mapGetters } from 'vuex'
import NotificationsPanel from './components/NotificationsPanel.vue'
import logo from './assets/Logo_DespaQ.png'

export default {
  name: 'App',
  components: {
    NotificationsPanel
  },
  data() {
    return {
      logoUrl: logo,
    }
  },
  computed: {
    ...mapState(['isAuthenticated']),
    ...mapGetters(['userProfile']),
    ...mapGetters('notifications', ['unreadCount']),
    notificationsCount() {
      return this.$store.state.notifications?.notifications?.length || 0
    },
    pendingApprovalsCount() {
      return this.$store.state.partners?.registrationRequests?.filter(r => r.status === 'Pending Approval')?.length || 0
    }
  },
  methods: {
    logout() {
      this.$store.dispatch('logout')
      this.$router.push('/login')
    },
    toggleNotifications() {
      console.log('🔔 Toggle notifications - Current unread count:', this.unreadCount)
      console.log('🔔 Total notifications in store:', this.$store.state.notifications?.notifications)
      this.$store.commit('notifications/togglePanel')
    }
  },
  async mounted() {
    // Initialize authentication check
    await this.$store.dispatch('checkAuth')
  }
}
</script>

<style lang="scss">
@use '../node_modules/bulma' as *;

#wrapper {
  display: flex;
  min-height: 100vh;

  nav.navbar {
    z-index: 100;
    width: 100%;
    background-color: #0a1821;
  }

  nav.navbar .navbar-item:hover {
    background-color: #0a3954;
  }

  nav.navbar .button {
    position: relative;
    border: none;
    
    &:hover {
      background-color: #0a3954;
    }
  }

  .badge-counter {
    position: absolute;
    top: -8px;
    right: -8px;
    background-color: #f14668;
    color: white;
    border-radius: 50%;
    width: 20px;
    height: 20px;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 0.75rem;
    font-weight: bold;
  }

  aside.menu {
    background-color: #082B3F;
    color: #fff;
    width: 240px;
    height: calc(100vh - 52px);
    position: fixed;
    overflow-y: auto;
    display: flex;
    flex-direction: column;

    .menu-header {
      padding: 1rem;
      text-align: center;
    }

    .menu-logo {
      max-width: 150px;
    }

    .menu-list {
      padding-top: 0;
    }

    .menu-item {
      padding: 0.5rem 1.5rem;
      color: #fff;
      background-color: transparent;
      border-radius: 0;
      display: flex;
      align-items: center;
      gap: 10px;
      position: relative;

      &:hover {
        background-color: #0a3954;
        color: #fff;
      }
    }

    .menu-badge {
      background-color: #f14668;
      color: white;
      border-radius: 50%;
      width: 24px;
      height: 24px;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      font-size: 0.75rem;
      font-weight: bold;
      margin-left: auto;
    }

    .is-active {
      background-color: #0a3954;
      color: #fff;
      border-radius: 0;
    }

    .icon {
      margin-right: 0.5rem;
      font-size: 0.8rem;
    }

    ul {
      padding-left: 0;
      background-color: transparent;
    }

    .menu-footer {
      margin-top: auto;
      padding: 1rem;
      text-align: center;

      .footer-separator {
        border-color: #fff;
      }

      .footer-content {
        display: flex;
        justify-content: space-between;
        align-items: center;
        padding: 0.5rem 0;
      }

      .footer-logout {
        color: #fff;
        cursor: pointer;

        &:hover {
          color: #ff0000;
        }
      }
    }
  }

  .main-content {
    flex-grow: 1;
    display: flex;
    flex-direction: column;
    min-height: 100vh;
    margin-left: 240px;

    .section {
      flex-grow: 1;
    }

    .footer {
      margin-top: auto;
      width: 100%;
      text-align: center;
      background-color: #f5f5f5;
      padding: 1rem;
    }
  }

  .main-content-centered {
    margin-left: 0;
    margin-right: 0;
    max-width: 100%;
    display: flex;
    justify-content: center;
  }
}

// Status color utilities
.status-success {
  color: #48c774;
}

.status-warning {
  color: #ffdd57;
}

.status-danger {
  color: #f14668;
}

.badge {
  padding: 0.25rem 0.5rem;
  border-radius: 4px;
  font-size: 0.75rem;
  font-weight: bold;
  text-transform: uppercase;

  &.is-success {
    background-color: #48c774;
    color: white;
  }

  &.is-warning {
    background-color: #ffdd57;
    color: #363636;
  }

  &.is-danger {
    background-color: #f14668;
    color: white;
  }

  &.is-info {
    background-color: #3298dc;
    color: white;
  }
}
</style>