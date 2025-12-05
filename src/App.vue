<template>
  <div id="wrapper">
    <nav class="navbar is-fixed-top">
      <div class="navbar-brand">
        <router-link to="/" class="navbar-item has-text-blurple">
          <strong>Wdlnds EDI Portal</strong>
        </router-link>
      </div>
      <div class="navbar-menu has-text-centered">
        <div class="navbar-start has-text-centered">
          <template v-if="$store.state.isAuthenticated">
            <span class="navbar-item has-text-centered">
              Welcome back, {{ userProfile.firstName }} {{ userProfile.lastName }}!
            </span>
            <!-- View As Dropdown -->
            <div class="navbar-item has-dropdown is-hoverable ml-5">
              <a class="navbar-link">
                <font-awesome-icon icon="eye" class="mr-2"></font-awesome-icon>
                View As: <strong>{{ viewAsRole }}</strong>
              </a>
              <div class="navbar-dropdown is-left">
                <a class="navbar-item" :class="{ 'is-active': currentViewAs === 'Wdlnds' }" @click="switchViewAs('Wdlnds')">
                  <font-awesome-icon icon="building" class="mr-2"></font-awesome-icon>
                  Wdlnds (Admin)
                </a>
                <a class="navbar-item" :class="{ 'is-active': currentViewAs === 'partner-uat' }" @click="switchViewAs('partner-uat')">
                  <font-awesome-icon icon="flask" class="mr-2"></font-awesome-icon>
                  Partner (UAT)
                </a>
                <a class="navbar-item" :class="{ 'is-active': currentViewAs === 'partner-live' }" @click="switchViewAs('partner-live')">
                  <font-awesome-icon icon="rocket" class="mr-2"></font-awesome-icon>
                  Partner (LIVE)
                </a>
              </div>
            </div>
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
            <router-link to="/profile" class="navbar-item pr-5">
              <font-awesome-icon icon="user" class="icon is-small mr-2"></font-awesome-icon>
              My Profile
            </router-link>
          </template>
          <template v-else>
            <div class="navbar-item">
              <p>support@KontextSystems.com</p>
            </div>
          </template>
        </div>
      </div>
    </nav>

    <aside v-if="$store.state.isAuthenticated" class="menu">
      <div class="menu-header">
        <img :src="logoUrl" alt="Wdlnds Logo" class="menu-logo">
        <p class="menu-role-indicator" :class="'role-' + currentViewAs">
          {{ viewAsRole }}
        </p>
      </div>
      <ul class="menu-list">
        <!-- Dashboard - All except Partner UAT -->
        <li v-if="currentViewAs !== 'partner-uat'">
          <router-link to="/dashboard" class="menu-item" active-class="is-active">
            <font-awesome-icon icon="tachometer-alt" class="icon is-small"></font-awesome-icon> Dashboard
          </router-link>
        </li>

        <!-- Partners - Wdlnds only -->
        <li v-if="currentViewAs === 'Wdlnds'">
          <router-link to="/partners" class="menu-item" active-class="is-active">
            <font-awesome-icon icon="users" class="icon is-small"></font-awesome-icon> Partners
          </router-link>
        </li>

        <!-- Welcome/Onboarding - Partner UAT only -->
        <li v-if="currentViewAs === 'partner-uat'">
          <router-link to="/welcome" class="menu-item" active-class="is-active">
            <font-awesome-icon icon="home" class="icon is-small"></font-awesome-icon> Welcome
          </router-link>
        </li>



        <!-- Message Ingestion (Transactions for Partner LIVE) -->
        <li v-if="currentViewAs === 'Wdlnds' || currentViewAs === 'partner-live'">
          <router-link to="/ingestion" class="menu-item" active-class="is-active">
            <font-awesome-icon icon="upload" class="icon is-small"></font-awesome-icon> 
            {{ currentViewAs === 'partner-live' ? 'Transactions' : 'Message Ingestion' }}
          </router-link>
        </li>

        <!-- Message Mapping - All roles -->
        <li>
          <router-link to="/mapping" class="menu-item" active-class="is-active">
            <font-awesome-icon icon="project-diagram" class="icon is-small"></font-awesome-icon> Message Mapping
          </router-link>
        </li>

        <!-- Validation Console - Wdlnds only -->
        <li v-if="currentViewAs === 'Wdlnds'">
          <router-link to="/validation" class="menu-item" active-class="is-active">
            <font-awesome-icon icon="check-circle" class="icon is-small"></font-awesome-icon> Validation Console
          </router-link>
        </li>

        <!-- SLA Monitor - Wdlnds only -->
        <li v-if="currentViewAs === 'Wdlnds'">
          <router-link to="/sla-monitor" class="menu-item" active-class="is-active">
            <font-awesome-icon icon="chart-line" class="icon is-small"></font-awesome-icon> SLA Monitor
          </router-link>
        </li>

        <!-- Governance & Audit - Wdlnds only -->
        <li v-if="currentViewAs === 'Wdlnds'">
          <router-link to="/governance" class="menu-item" active-class="is-active">
            <font-awesome-icon icon="file-alt" class="icon is-small"></font-awesome-icon> Governance & Audit
          </router-link>
        </li>

        <!-- Reporting - Wdlnds only -->

        <!-- Adapter Configs - All roles -->
        <li>
          <router-link to="/adapter-configs" class="menu-item" active-class="is-active">
            <font-awesome-icon icon="plug" class="icon is-small"></font-awesome-icon> Adapter Configs
          </router-link>
        </li>

        <!-- System Integration - All roles -->
        <li>
          <router-link to="/system-integration" class="menu-item" active-class="is-active">
            <font-awesome-icon icon="server" class="icon is-small"></font-awesome-icon> System Integration
          </router-link>
        </li>

        <!-- Integration Testing - All roles -->
        <li>
          <router-link to="/integration-testing" class="menu-item" active-class="is-active">
            <font-awesome-icon icon="vial" class="icon is-small"></font-awesome-icon> Integration Testing
          </router-link>
        </li>



        <!-- Settings - All except Partner UAT -->
        <li v-if="currentViewAs !== 'partner-uat'">
          <router-link to="/settings" class="menu-item" active-class="is-active">
            <font-awesome-icon icon="cog" class="icon is-small"></font-awesome-icon> Settings
          </router-link>
        </li>

 

        <!-- Learning Portal - All authenticated users -->
        <li>
          <router-link to="/learning" class="menu-item" active-class="is-active">
            <font-awesome-icon icon="graduation-cap" class="icon is-small"></font-awesome-icon> Learning Portal
          </router-link>
        </li>

        <!-- Training Management - Wdlnds (Admin) only -->
        <li v-if="currentViewAs === 'Wdlnds'">
          <router-link to="/training-management" class="menu-item" active-class="is-active">
            <font-awesome-icon icon="chart-bar" class="icon is-small"></font-awesome-icon> Training Mgmt
          </router-link>
        </li>

               <!-- Support - All except Partner UAT -->
        <li v-if="currentViewAs !== 'partner-uat'">
          <router-link to="/support" class="menu-item" active-class="is-active">
            <font-awesome-icon icon="headset" class="icon is-small"></font-awesome-icon> Support
          </router-link>
        </li>

        <!-- AI Assistant - Wdlnds only -->
        <li v-if="currentViewAs === 'Wdlnds'">
          <router-link to="/ai-assistant" class="menu-item" active-class="is-active">
            <font-awesome-icon icon="robot" class="icon is-small"></font-awesome-icon> AI Assistant
          </router-link>
        </li>

                <!-- Self Test - Wdlnds only -->
        <li v-if="currentViewAs === 'Wdlnds'">
          <router-link to="/self-test" class="menu-item" active-class="is-active">
            <font-awesome-icon icon="flask" class="icon is-small"></font-awesome-icon> Self Test
          </router-link>
        </li>

        <!-- My Profile - All roles -->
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
      <footer class="footer">
        <p class="has-text-centered">www.Wdlnds.com | Copyright (c) 2025</p>
      </footer>
    </main>

    <!-- Notifications Panel -->
    <NotificationsPanel v-if="$store.state.isAuthenticated" />
  </div>
</template>

<script>
import { mapState, mapGetters } from 'vuex'
import NotificationsPanel from './components/NotificationsPanel.vue'
import logo from './assets/Logo_Wdlnds.svg'

export default {
  name: 'App',
  components: {
    NotificationsPanel
  },
  data() {
    return {
      logoUrl: logo
    }
  },
  computed: {
    ...mapState(['isAuthenticated']),
    ...mapGetters(['userProfile']),
    ...mapGetters('notifications', ['unreadCount']),
    currentViewAs() {
      return this.$store.state.viewAs
    },
    notificationsCount() {
      return this.$store.state.notifications?.notifications?.length || 0
    },
    pendingApprovalsCount() {
      return this.$store.state.partners?.registrationRequests?.filter(r => r.status === 'Pending Approval')?.length || 0
    },
    viewAsRole() {
      const roles = {
        'Wdlnds': 'Wdlnds (Admin)',
        'partner-uat': 'Partner (UAT)',
        'partner-live': 'Partner (LIVE)'
      }
      return roles[this.currentViewAs] || 'Wdlnds (Admin)'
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
    },
    switchViewAs(role) {
      this.$store.dispatch('setViewAs', role)
      console.log('👁️ Switched view to:', role)
      // Redirect to appropriate home page based on role
      if (role === 'partner-uat') {
        this.$router.push('/welcome')
      } else {
        this.$router.push('/dashboard')
      }
    }
  },
  async mounted() {
    // Initialize authentication check
    await this.$store.dispatch('checkAuth')
  }
}
</script>

<style lang="scss">
// Styles are now managed in src/assets/scss/main.scss and _layout.scss
</style>
