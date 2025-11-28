<template>
  <div class="welcome-page">
    <nav class="breadcrumb" aria-label="breadcrumbs">
      <ul>
        <li class="is-active"><a aria-current="page"></a></li>
      </ul>
    </nav>

    <div class="columns is-multiline">
      <div class="column is-12">
        <h1 class="title">
          <font-awesome-icon icon="hand-spock" class="mr-3" />
          Welcome to Westport EDI Portal
        </h1>
        <p class="subtitle" v-if="!isGoLivePhase">Partner Onboarding Journey - Begin Your Integration</p>
        <p class="subtitle" v-else>Go-Live Approval - Final Step to Production</p>
      </div>
    </div>

    <!-- Partner Onboarding Journey Section -->
    <div class="columns is-multiline">
      <div class="column is-12">
        <div class="card">
          <header class="card-header">
            <p class="card-header-title">
              <font-awesome-icon :icon="isGoLivePhase ? 'rocket' : 'route'" class="mr-2" />
              {{ isGoLivePhase ? 'Go-Live Approval Process' : 'Partner Onboarding Journey' }}
            </p>
          </header>
          <div class="card-content">
            <div v-if="!isGoLivePhase" class="steps">
              <div class="step-item is-completed">
                <div class="step-marker">
                  <span class="icon">
                    <font-awesome-icon icon="user-plus" />
                  </span>
                </div>
                <div class="step-details">
                  <p class="step-title">Registration</p>
                  <p class="has-text-grey">Secure registration with role-based access</p>
                </div>
              </div>
              
              <div class="step-item is-completed">
                <div class="step-marker">
                  <span class="icon">
                    <font-awesome-icon icon="cog" />
                  </span>
                </div>
                <div class="step-details">
                  <p class="step-title">Profile Setup</p>
                  <p class="has-text-grey">Create profile and subscribe to message types</p>
                </div>
              </div>
              
              <div class="step-item is-completed">
                <div class="step-marker">
                  <span class="icon">
                    <font-awesome-icon icon="project-diagram" />
                  </span>
                </div>
                <div class="step-details">
                  <p class="step-title">Configure Data Mapping</p>
                  <p class="has-text-grey">Map your internal formats to EDI standards</p>
                </div>
              </div>
              
              <div class="step-item is-active">
                <div class="step-marker">
                  <span class="icon">
                    <font-awesome-icon icon="vial" />
                  </span>
                </div>
                <div class="step-details">
                  <p class="step-title">UAT Testing</p>
                  <p class="has-text-grey">Complete UAT with 2+ test transactions per message type</p>
                </div>
              </div>
              
              <div class="step-item">
                <div class="step-marker">
                  <span class="icon">
                    <font-awesome-icon icon="check-double" />
                  </span>
                </div>
                <div class="step-details">
                  <p class="step-title">Go-Live Approval</p>
                  <p class="has-text-grey">Submit go-live request through approval workflow</p>
                </div>
              </div>
              
              <div class="step-item">
                <div class="step-marker">
                  <span class="icon">
                    <font-awesome-icon icon="rocket" />
                  </span>
                </div>
                <div class="step-details">
                  <p class="step-title">Production Ready</p>
                  <p class="has-text-grey">Activated in production with full compliance</p>
                </div>
              </div>
            </div>
            
            <!-- Go-Live Approval Phase -->
            <div v-else class="go-live-content">
              <div class="notification is-info is-light mb-5">
                <p class="heading mb-2">
                  <font-awesome-icon icon="check-circle" class="mr-2" />
                  Onboarding Complete - Ready for Production
                </p>
                <p class="is-size-7">
                  All integration tests have passed successfully. Your configuration is validated and ready to be deployed to production.
                </p>
              </div>
              
              <div class="content mb-5">
                <h3 class="title is-5">Final Steps to Production</h3>
                <p>Before your integration goes live, please complete the following:</p>
                <ol>
                  <li><strong>Review Configuration:</strong> Verify all mappings and connectivity settings are correct</li>
                  <li><strong>Testing Confirmation:</strong> Confirm all 6 integration tests have passed</li>
                  <li><strong>Documentation:</strong> Ensure all documentation and SOPs are complete</li>
                  <li><strong>Submit Go-Live Request:</strong> Submit your request for Westport admin approval</li>
                </ol>
              </div>
              
              <div class="columns is-multiline mb-5">
                <div class="column is-6">
                  <div class="box">
                    <p class="heading is-size-6 mb-3">
                      <font-awesome-icon icon="tasks" class="mr-2" />
                      Go-Live Summary
                    </p>
                    <div class="is-size-7">
                      <p class="mb-2"><strong>Status:</strong> <span class="tag is-info">Ready for Production</span></p>
                      <p class="mb-2"><strong>Tests Passed:</strong> <span class="tag is-info">6/6</span></p>
                      <p class="mb-2"><strong>Configuration:</strong> <span class="tag is-info">Validated</span></p>
                      <p><strong>Last Updated:</strong> Today</p>
                    </div>
                  </div>
                </div>
                <div class="column is-6">
                  <div class="box">
                    <p class="heading is-size-6 mb-3">
                      <font-awesome-icon icon="clock" class="mr-2" />
                      Expected Timeline
                    </p>
                    <div class="is-size-7">
                      <p class="mb-2"><strong>Request Review:</strong> 24-48 hours</p>
                      <p class="mb-2"><strong>Admin Approval:</strong> 1-2 business days</p>
                      <p class="mb-2"><strong>Production Activation:</strong> Same day</p>
                      <p><strong>Go-Live Confirmation:</strong> Via email notification</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- Action Button Section (Go-Live Only) -->
    <div v-if="isGoLivePhase" class="columns is-multiline mb-5">
      <div class="column is-12">
        <div class="level">
          <div class="level-left">
            <div class="level-item">
              <button @click="goBack" class="button is-light">
                <span class="icon"><font-awesome-icon icon="arrow-left" /></span>
                <span>Back to Testing</span>
              </button>
            </div>
          </div>
          <div class="level-right">
            <div class="level-item">
              <button @click="submitGoLiveRequest" class="button is-success is-large">
                <span class="icon"><font-awesome-icon icon="rocket" /></span>
                <span>Submit Go-Live Request</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- Quick Links -->
    <div class="mt-5">
      <h2 class="title is-5">Quick Links</h2>
      <div class="columns is-multiline">
        <div class="column is-3">
          <div class="card">
            <div class="card-content has-text-centered">
              <p class="heading">
                <font-awesome-icon icon="project-diagram" class="mr-2" />
                Message Mapping
              </p>
              <p class="is-size-7 mb-3">Configure how your data maps to EDI formats</p>
              <router-link to="/mapping" class="button is-small is-info is-fullwidth">
                Go to Mapping
              </router-link>
            </div>
          </div>
        </div>
        <div class="column is-3">
        <div class="card">
          <div class="card-content has-text-centered">
            <p class="heading">
              <font-awesome-icon icon="plug" class="mr-2" />
              Adapter Configs
            </p>
            <p class="is-size-7 mb-3">Configure your connection adapters</p>
            <router-link to="/adapter-configs" class="button is-small is-info is-fullwidth">
              Configure Adapters
            </router-link>
          </div>
        </div>
      </div>
      <div class="column is-3">
        <div class="card">
          <div class="card-content has-text-centered">
            <p class="heading">
              <font-awesome-icon icon="server" class="mr-2" />
              System Integration
            </p>
            <p class="is-size-7 mb-3">System configuration and testing</p>
            <router-link to="/system-integration" class="button is-small is-info is-fullwidth">
              System Setup
            </router-link>
          </div>
        </div>
      </div>
      <div class="column is-3">
        <div class="card">
          <div class="card-content has-text-centered">
            <p class="heading">
              <font-awesome-icon icon="headset" class="mr-2" />
              Support
            </p>
            <p class="is-size-7 mb-3">Get help from our support team</p>
            <router-link to="/support" class="button is-small is-info is-fullwidth">
              Contact Support
            </router-link>
          </div>
        </div>
      </div>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: 'Welcome',
  data() {
    return {
      isGoLivePhase: false
    }
  },
  methods: {
    goBack() {
      this.isGoLivePhase = false
      this.$router.push('/integration-testing')
    },
    submitGoLiveRequest() {
      alert('✅ Go-Live request submitted successfully!\n\nThe Westport admin team will review your request and contact you within 24-48 hours.')
      this.isGoLivePhase = false
      this.$router.push('/dashboard')
    }
  },
  mounted() {
    // Check if coming from integration-testing page
    if (this.$route.query.phase === 'golive') {
      this.isGoLivePhase = true
    }
  }
}
</script>

<style scoped lang="scss">
.button.is-success {
  background-color: #082b3f !important;
  border-color: #082b3f !important;
  color: white !important;
}

.button.is-success:hover {
  background-color: #0a3a52 !important;
  border-color: #0a3a52 !important;
}

.button.is-success .icon {
  color: white !important;
}

/* Quick Links Button Styling */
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

.welcome-page {
  background: white;
}

.steps {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin: 2rem 0;
  flex-wrap: wrap;
  gap: 1rem;
}

.step-item {
  display: flex;
  flex-direction: column;
  align-items: center;
  flex: 1;
  position: relative;
  min-width: 140px;
  transition: all 0.3s ease;
}

.step-item:not(:last-child)::after {
  content: '';
  position: absolute;
  top: 25px;
  left: 60%;
  width: 80%;
  height: 2px;
  background-color: #dbdbdb;
  z-index: 1;
}

.step-item.is-completed::after {
  background-color: #082b3f;
}

.step-item.is-active::after {
  background-color: #485fc7;
}

.step-marker {
  width: 50px;
  height: 50px;
  border-radius: 50%;
  background-color: #dbdbdb;
  display: flex;
  align-items: center;
  justify-content: center;
  margin-bottom: 0.75rem;
  position: relative;
  z-index: 2;
  color: #7a7a7a;
  font-size: 1.25rem;
  transition: all 0.3s ease;
}

.step-item.is-completed .step-marker {
  background-color: #082b3f;
  color: white;
}

.step-item.is-active .step-marker {
  background-color: #485fc7;
  color: white;
  box-shadow: 0 0 10px rgba(72, 95, 199, 0.3);
}

.step-details {
  text-align: center;
  flex: 1;
}

.step-title {
  font-weight: 600;
  color: #363636;
  margin-bottom: 0.25rem;
  font-size: 0.95rem;
}

.has-text-grey {
  font-size: 0.85rem;
  color: #7a7a7a;
}

.quick-links {
  margin-top: 3rem;
}

.link-card {
  background: white;
  border: 1px solid #e8e8e8;
  border-radius: 8px;
  padding: 1.5rem;
  height: 100%;
  transition: all 0.3s ease;
  text-decoration: none;
  color: inherit;
  display: block;

  &:hover {
    border-color: #3273dc;
    box-shadow: 0 2px 12px rgba(50, 115, 220, 0.15);
    transform: translateY(-2px);
  }

  .icon {
    font-size: 2rem;
    color: #3273dc;
    margin-bottom: 0.75rem;
  }

  .title {
    font-size: 1rem;
    font-weight: 600;
    margin-bottom: 0.5rem;
  }

  .subtitle {
    font-size: 0.85rem;
    color: #7a7a7a;
  }
}

@media (max-width: 768px) {
  .steps {
    flex-direction: column;
    gap: 2rem;
  }

  .step-item:not(:last-child)::after {
    display: none;
  }

  .step-item {
    width: 100%;
  }
}
</style>
