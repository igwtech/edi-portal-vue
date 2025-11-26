<template>
  <div class="dashboard">
    <nav class="breadcrumb mt-5" aria-label="breadcrumbs">
      <ul>
        <li class="is-active"><router-link to="/dashboard" aria-current="true">Dashboard</router-link></li>
      </ul>
    </nav>

    <div class="columns is-multiline">
      <div class="column is-12">
        <h1 class="title">Dashboard</h1>
      </div>
    </div>

    <!-- KPI Cards -->
    <section class="section pt-0">
      <div class="container">
        <div class="columns is-multiline">
          <div class="column is-one-quarter">
            <div class="card kpi-card">
              <div class="card-content">
                <div class="media">
                  <div class="media-left">
                    <span class="icon is-large has-text-grey-dark">
                      <font-awesome-icon icon="check-circle" size="2x" />
                    </span>
                  </div>
                  <div class="media-content">
                    <p class="title is-4">{{ slaMetrics.totalProcessed }}</p>
                    <p class="subtitle is-6">Messages Processed</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
          
          <div class="column is-one-quarter">
            <div class="card kpi-card">
              <div class="card-content">
                <div class="media">
                  <div class="media-left">
                    <span class="icon is-large has-text-grey-dark">
                      <font-awesome-icon icon="exclamation-triangle" size="2x" />
                    </span>
                  </div>
                  <div class="media-content">
                    <p class="title is-4">{{ slaMetrics.totalFailed }}</p>
                    <p class="subtitle is-6">Failed Messages</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
          
          <div class="column is-one-quarter">
            <div class="card kpi-card">
              <div class="card-content">
                <div class="media">
                  <div class="media-left">
                    <span class="icon is-large has-text-grey-dark">
                      <font-awesome-icon icon="chart-line" size="2x" />
                    </span>
                  </div>
                  <div class="media-content">
                    <p class="title is-4">{{ complianceRate }}%</p>
                    <p class="subtitle is-6">SLA Compliance</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
          
          <div class="column is-one-quarter">
            <div class="card kpi-card">
              <div class="card-content">
                <div class="media">
                  <div class="media-left">
                    <span class="icon is-large has-text-grey-dark">
                      <font-awesome-icon icon="bell" size="2x" />
                    </span>
                  </div>
                  <div class="media-content">
                    <p class="title is-4">{{ slaMetrics.alertsCount }}</p>
                    <p class="subtitle is-6">Active Alerts</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Activity Overview -->
    <section class="section">
      <div class="container">
        <div class="columns">
          <!-- Recent Messages -->
          <div class="column is-half">
            <div class="card">
              <header class="card-header">
                <p class="card-header-title">
                  <font-awesome-icon icon="file-alt" class="mr-2" />
                  Recent Messages
                </p>
                <router-link to="/validation" class="card-header-icon">
                  <span class="icon">
                    <font-awesome-icon icon="eye" />
                  </span>
                </router-link>
              </header>
              <div class="card-content">
                <div class="content">
                  <div v-for="message in recentMessages" :key="message.id" class="message-item">
                    <div class="level">
                      <div class="level-left">
                        <div class="level-item">
                          <div>
                            <strong>{{ message.id }}</strong> - {{ message.partner }}
                            <br>
                            <small class="has-text-grey">{{ message.type }} • {{ formatTime(message.timestamp) }}</small>
                          </div>
                        </div>
                      </div>
                      <div class="level-right">
                        <div class="level-item">
                          <span class="badge" :class="getStatusClass(message.status)">
                            {{ message.status }}
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <!-- Partner Status -->
          <div class="column is-half">
            <div class="card">
              <header class="card-header">
                <p class="card-header-title">
                  <font-awesome-icon icon="users" class="mr-2" />
                  Partner Status
                </p>
                <router-link to="/partners" class="card-header-icon">
                  <span class="icon">
                    <font-awesome-icon icon="eye" />
                  </span>
                </router-link>
              </header>
              <div class="card-content">
                <div class="content">
                  <div v-for="partner in partners" :key="partner.id" class="partner-item">
                    <div class="level">
                      <div class="level-left">
                        <div class="level-item">
                          <div>
                            <strong>{{ partner.name }}</strong>
                            <br>
                            <small class="has-text-grey">
                              {{ getPartnerSubscriptions(partner) }}
                            </small>
                          </div>
                        </div>
                      </div>
                      <div class="level-right">
                        <div class="level-item">
                          <span class="badge" :class="getPartnerStatusClass(partner.status)">
                            {{ partner.status }}
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Quick Actions -->
    <section class="section">
      <div class="container">
        <div class="card">
          <header class="card-header">
            <p class="card-header-title">
              <font-awesome-icon icon="cog" class="mr-2" />
              Quick Actions
            </p>
          </header>
          <div class="card-content">
            <div class="columns">
              <div class="column">
                <button class="button is-primary is-fullwidth">
                  <font-awesome-icon icon="plus" class="mr-2" />
                  Add New Partner
                </button>
              </div>
              <div class="column">
                <router-link to="/ingestion" class="button is-light is-fullwidth">
                  <font-awesome-icon icon="upload" class="mr-2" />
                  Upload Message
                </router-link>
              </div>
              <div class="column">
                <router-link to="/mapping" class="button is-light is-fullwidth">
                  <font-awesome-icon icon="project-diagram" class="mr-2" />
                  Create Mapping
                </router-link>
              </div>
              <div class="column">
                <router-link to="/governance" class="button is-light is-fullwidth">
                  <font-awesome-icon icon="file-alt" class="mr-2" />
                  View Reports
                </router-link>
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
  name: 'Dashboard',
  computed: {
    ...mapState('sla', ['slaMetrics']),
    ...mapState('messages', ['messages']),
    ...mapState('partners', ['partners']),
    ...mapGetters('sla', ['complianceRate']),
    recentMessages() {
      return this.messages.slice(0, 5)
    }
  },
  methods: {
    getStatusClass(status) {
      switch (status) {
        case 'Validated': 
        case 'Completed': 
        case 'Green': return 'has-background-success has-text-white'
        case 'Failed': 
        case 'Red': return 'has-background-danger has-text-white'
        case 'Processing': 
        case 'Amber': return 'has-background-warning has-text-dark'
        default: return 'has-background-light has-text-dark'
      }
    },
    getPartnerStatusClass(status) {
      switch (status) {
        case 'Active': return 'has-background-success has-text-white'
        case 'Pending Approval': return 'has-background-warning has-text-dark'
        case 'UAT': return 'has-background-info has-text-white'
        default: return 'has-background-light has-text-dark'
      }
    },
    formatTime(timestamp) {
      return new Date(timestamp).toLocaleTimeString()
    },
    getPartnerSubscriptions(partner) {
      if (!partner || !partner.subscriptions || !Array.isArray(partner.subscriptions)) {
        return 'No subscriptions'
      }
      
      const messageTypes = partner.subscriptions
        .filter(sub => sub && sub.messageType)
        .map(sub => sub.messageType)
      
      return messageTypes.length > 0 ? messageTypes.join(', ') : 'No subscriptions'
    }
  },
  async mounted() {
    // Load dashboard data
    await Promise.all([
      this.$store.dispatch('sla/fetchSLAMetrics'),
      this.$store.dispatch('messages/fetchMessages'),
      this.$store.dispatch('partners/fetchPartners')
    ])
  }
}
</script>

<style scoped>
.kpi-card {
  height: 100%;
  transition: transform 0.2s;
}

.kpi-card:hover {
  transform: translateY(-2px);
}

.message-item, .partner-item {
  padding: 0.5rem 0;
  border-bottom: 1px solid #f5f5f5;
}

.message-item:last-child, .partner-item:last-child {
  border-bottom: none;
}
</style>