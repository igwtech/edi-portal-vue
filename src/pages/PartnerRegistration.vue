<template>
  <div class="registration-portal">
    <!-- Header Section -->
    <section class="hero is-primary">
      <div class="hero-body">
        <div class="container has-text-centered">
          <img src="@/assets/Logo_DespaQ.png" alt="DespaQ Logo" style="max-width: 150px; margin-bottom: 2rem;">
          <h1 class="title">Westport EDI Portal</h1>
          <p class="subtitle">Trading Partner UAT Account Registration</p>
        </div>
      </div>
    </section>

    <section class="section">
      <div class="container">
        <div class="columns is-centered">
          <div class="column is-8">
            <!-- Info Cards -->
            <div class="columns is-multiline mb-6">
              <div class="column is-4">
                <div class="card">
                  <div class="card-content has-text-centered">
                    <div class="icon is-large mb-3">
                      <font-awesome-icon icon="users" size="2x" class="has-text-info" />
                    </div>
                    <h3 class="title is-5">Easy Registration</h3>
                    <p class="has-text-grey">Complete your registration in minutes with our simple form</p>
                  </div>
                </div>
              </div>

              <div class="column is-4">
                <div class="card">
                  <div class="card-content has-text-centered">
                    <div class="icon is-large mb-3">
                      <font-awesome-icon icon="vial" size="2x" class="has-text-success" />
                    </div>
                    <h3 class="title is-5">UAT Testing</h3>
                    <p class="has-text-grey">Test your EDI integrations in our secure sandbox environment</p>
                  </div>
                </div>
              </div>

              <div class="column is-4">
                <div class="card">
                  <div class="card-content has-text-centered">
                    <div class="icon is-large mb-3">
                      <font-awesome-icon icon="rocket" size="2x" class="has-text-danger" />
                    </div>
                    <h3 class="title is-5">Go Live</h3>
                    <p class="has-text-grey">Move to production after successful UAT completion</p>
                  </div>
                </div>
              </div>
            </div>

            <!-- Registration Form Card -->
            <div class="card">
              <header class="card-header">
                <p class="card-header-title">
                  <font-awesome-icon icon="clipboard-list" class="mr-2" />
                  Partner Registration Form
                </p>
              </header>
              <div class="card-content">
                <form @submit.prevent="submitRegistration">
                  <!-- Company Information Section -->
                  <div class="box has-background-white-bis">
                    <h3 class="title is-6 mb-4">Company Information</h3>

                    <div class="field">
                      <label class="label">Company Name <span class="has-text-danger">*</span></label>
                      <div class="control has-icons-left">
                        <input 
                          v-model="form.companyName" 
                          class="input" 
                          type="text" 
                          placeholder="Enter your company name"
                          required
                        >
                        <span class="icon is-left">
                          <font-awesome-icon icon="building" />
                        </span>
                      </div>
                    </div>

                    <div class="columns">
                      <div class="column is-6">
                        <div class="field">
                          <label class="label">Company Email <span class="has-text-danger">*</span></label>
                          <div class="control has-icons-left">
                            <input 
                              v-model="form.companyEmail" 
                              class="input" 
                              type="email" 
                              placeholder="company@example.com"
                              required
                            >
                            <span class="icon is-left">
                              <font-awesome-icon icon="envelope" />
                            </span>
                          </div>
                        </div>
                      </div>
                      <div class="column is-6">
                        <div class="field">
                          <label class="label">Company Phone <span class="has-text-danger">*</span></label>
                          <div class="control has-icons-left">
                            <input 
                              v-model="form.companyPhone" 
                              class="input" 
                              type="tel" 
                              placeholder="+1 (555) 000-0000"
                              required
                            >
                            <span class="icon is-left">
                              <font-awesome-icon icon="phone" />
                            </span>
                          </div>
                        </div>
                      </div>
                    </div>

                    <div class="field">
                      <label class="label">Company Address <span class="has-text-danger">*</span></label>
                      <div class="control has-icons-left">
                        <input 
                          v-model="form.companyAddress" 
                          class="input" 
                          type="text" 
                          placeholder="Street address"
                          required
                        >
                        <span class="icon is-left">
                          <font-awesome-icon icon="map-marker-alt" />
                        </span>
                      </div>
                    </div>
                  </div>

                  <!-- Primary Contact Section -->
                  <div class="box has-background-white-bis">
                    <h3 class="title is-6 mb-4">Primary Contact Information</h3>

                    <div class="columns">
                      <div class="column is-6">
                        <div class="field">
                          <label class="label">Contact First Name <span class="has-text-danger">*</span></label>
                          <div class="control has-icons-left">
                            <input 
                              v-model="form.contactFirstName" 
                              class="input" 
                              type="text" 
                              placeholder="First name"
                              required
                            >
                            <span class="icon is-left">
                              <font-awesome-icon icon="user" />
                            </span>
                          </div>
                        </div>
                      </div>
                      <div class="column is-6">
                        <div class="field">
                          <label class="label">Contact Last Name <span class="has-text-danger">*</span></label>
                          <div class="control has-icons-left">
                            <input 
                              v-model="form.contactLastName" 
                              class="input" 
                              type="text" 
                              placeholder="Last name"
                              required
                            >
                            <span class="icon is-left">
                              <font-awesome-icon icon="user" />
                            </span>
                          </div>
                        </div>
                      </div>
                    </div>

                    <div class="columns">
                      <div class="column is-6">
                        <div class="field">
                          <label class="label">Contact Email <span class="has-text-danger">*</span></label>
                          <div class="control has-icons-left">
                            <input 
                              v-model="form.contactEmail" 
                              class="input" 
                              type="email" 
                              placeholder="contact@example.com"
                              required
                            >
                            <span class="icon is-left">
                              <font-awesome-icon icon="envelope" />
                            </span>
                          </div>
                        </div>
                      </div>
                      <div class="column is-6">
                        <div class="field">
                          <label class="label">Contact Phone <span class="has-text-danger">*</span></label>
                          <div class="control has-icons-left">
                            <input 
                              v-model="form.contactPhone" 
                              class="input" 
                              type="tel" 
                              placeholder="+1 (555) 000-0000"
                              required
                            >
                            <span class="icon is-left">
                              <font-awesome-icon icon="phone" />
                            </span>
                          </div>
                        </div>
                      </div>
                    </div>

                    <div class="field">
                      <label class="label">Job Title <span class="has-text-danger">*</span></label>
                      <div class="control has-icons-left">
                        <div class="select is-fullwidth">
                          <select v-model="form.jobTitle" required>
                            <option value="">Select job title</option>
                            <option value="Technical Manager">Technical Manager</option>
                            <option value="Integration Manager">Integration Manager</option>
                            <option value="Operations Manager">Operations Manager</option>
                            <option value="IT Manager">IT Manager</option>
                            <option value="Business Analyst">Business Analyst</option>
                            <option value="Other">Other</option>
                          </select>
                        </div>
                        <span class="icon is-left">
                          <font-awesome-icon icon="briefcase" />
                        </span>
                      </div>
                    </div>
                  </div>

                  <!-- Message Type Selection Section -->
                  <div class="box has-background-white-bis">
                    <h3 class="title is-6 mb-4">
                      <font-awesome-icon icon="exchange-alt" class="mr-2" />
                      Message Types - Select Relevant Services <span class="has-text-danger">*</span>
                    </h3>
                    <p class="help mb-4">Choose which EDI message types you need to exchange. You can always add more later.</p>

                    <div class="columns is-multiline">
                      <div v-for="messageType in messageTypes" :key="messageType.code" class="column is-6">
                        <div class="box message-type-selector" :class="{ 'is-selected': form.selectedMessageTypes.includes(messageType.code) }">
                          <label class="checkbox">
                            <input 
                              type="checkbox" 
                              :value="messageType.code"
                              v-model="form.selectedMessageTypes"
                            >
                            <strong class="ml-2">{{ messageType.code }}</strong>
                          </label>
                          <h4 class="title is-7 mt-2">{{ messageType.name }}</h4>
                          <p class="is-size-7 has-text-grey">{{ messageType.description }}</p>
                        </div>
                      </div>
                    </div>

                    <div v-if="form.selectedMessageTypes.length === 0" class="notification is-warning">
                      <p>
                        <font-awesome-icon icon="info-circle" class="mr-2" />
                        Please select at least one message type to proceed
                      </p>
                    </div>
                  </div>

                  <!-- Terms and Conditions -->
                  <div class="box has-background-white-bis">
                    <h3 class="title is-6 mb-4">Terms & Conditions</h3>

                    <div class="field">
                      <label class="checkbox">
                        <input v-model="form.agreeTerms" type="checkbox" required>
                        <span class="ml-2">I agree to the <a href="#" target="_blank">Terms of Service</a> and <a href="#" target="_blank">Privacy Policy</a></span>
                      </label>
                    </div>

                    <div class="field">
                      <label class="checkbox">
                        <input v-model="form.agreeTestingPolicy" type="checkbox" required>
                        <span class="ml-2">I acknowledge the <a href="#" target="_blank">UAT Testing Policy</a> and commit to completing UAT within the agreed timeframe</span>
                      </label>
                    </div>

                    <div class="field">
                      <label class="checkbox">
                        <input v-model="form.agreeDataUsage" type="checkbox">
                        <span class="ml-2">I consent to receive communications about my registration and account updates</span>
                      </label>
                    </div>
                  </div>

                  <!-- Submit Button -->
                  <div class="field is-grouped">
                    <div class="control">
                      <button 
                        class="button is-success is-large"
                        :disabled="!isFormValid || isSubmitting"
                        @click="submitRegistration"
                      >
                        <span class="icon">
                          <font-awesome-icon :icon="isSubmitting ? 'spinner' : 'check'" :spin="isSubmitting" />
                        </span>
                        <span>{{ isSubmitting ? 'Registering...' : 'Submit Registration' }}</span>
                      </button>
                    </div>
                    <div class="control">
                      <router-link to="/login" class="button is-light is-large">
                        Back to Login
                      </router-link>
                    </div>
                  </div>
                </form>
              </div>
            </div>

            <!-- Success Message -->
            <div v-if="registrationSuccess" class="notification is-success mt-5">
              <button class="delete"></button>
              <p>
                <font-awesome-icon icon="check-circle" class="mr-2" />
                <strong>Registration Successful!</strong><br>
                Your registration has been submitted. An email has been sent to the Westport EDI administrator for approval.
                You will receive a confirmation email once your account is activated. This typically happens within 24 business hours.
              </p>
            </div>

            <!-- Error Message -->
            <div v-if="registrationError" class="notification is-danger mt-5">
              <button class="delete"></button>
              <p>
                <font-awesome-icon icon="exclamation-triangle" class="mr-2" />
                <strong>Registration Failed:</strong><br>
                {{ registrationError }}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Footer -->
    <footer class="footer has-background-light">
      <div class="content has-text-centered">
        <p>
          <strong>Westport EDI Portal</strong> | For support, contact <a href="mailto:aaron@despq.com">aaron@despq.com</a>
        </p>
        <p>© 2024 DespaQ. All rights reserved.</p>
      </div>
    </footer>
  </div>
</template>

<script>
export default {
  name: 'PartnerRegistration',
  data() {
    return {
      form: {
        companyName: '',
        companyEmail: '',
        companyPhone: '',
        companyAddress: '',
        contactFirstName: '',
        contactLastName: '',
        contactEmail: '',
        contactPhone: '',
        jobTitle: '',
        selectedMessageTypes: [],
        agreeTerms: false,
        agreeTestingPolicy: false,
        agreeDataUsage: false
      },
      messageTypes: [
        {
          code: 'COPARN',
          name: 'Container Announcement',
          description: 'Container discharge/loading lists and stowage plans'
        },
        {
          code: 'CODECO', 
          name: 'Container Gate Movement',
          description: 'Container gate-in/gate-out and equipment status'
        },
        {
          code: 'COARRI',
          name: 'Container Arrival Notice', 
          description: 'Vessel and container arrival notifications'
        },
        {
          code: 'CUSDEC',
          name: 'Customs Declaration',
          description: 'Customs clearance and declaration messages'
        }
      ],
      isSubmitting: false,
      registrationSuccess: false,
      registrationError: null
    }
  },
  computed: {
    isFormValid() {
      const { companyName, companyEmail, companyPhone, companyAddress, contactFirstName, contactLastName, contactEmail, contactPhone, jobTitle, selectedMessageTypes, agreeTerms, agreeTestingPolicy } = this.form
      
      return (
        companyName && companyEmail && companyPhone && companyAddress &&
        contactFirstName && contactLastName && contactEmail && contactPhone &&
        jobTitle && selectedMessageTypes.length > 0 && agreeTerms && agreeTestingPolicy
      )
    }
  },
  methods: {
    async submitRegistration() {
      if (!this.isFormValid || this.isSubmitting) return

      this.isSubmitting = true
      this.registrationError = null

      try {
        // Create registration request with selected message types
        const registrationData = {
          companyName: this.form.companyName,
          companyEmail: this.form.companyEmail,
          companyPhone: this.form.companyPhone,
          companyAddress: this.form.companyAddress,
          contactFirstName: this.form.contactFirstName,
          contactLastName: this.form.contactLastName,
          contactEmail: this.form.contactEmail,
          contactPhone: this.form.contactPhone,
          jobTitle: this.form.jobTitle,
          selectedMessageTypes: this.form.selectedMessageTypes,
          agreeTerms: this.form.agreeTerms,
          agreeTestingPolicy: this.form.agreeTestingPolicy,
          agreeDataUsage: this.form.agreeDataUsage,
          status: 'Pending Approval',
          submittedAt: new Date().toISOString()
        }

        // Submit registration
        const result = await this.$store.dispatch('partners/submitPartnerRegistration', registrationData)

        if (result.success) {
          // Trigger notification for new registration
          this.$store.dispatch('notifications/notifyNewRegistration', {
            companyName: this.form.companyName,
            contactEmail: this.form.contactEmail,
            contactName: `${this.form.contactFirstName} ${this.form.contactLastName}`,
            messageTypes: this.form.selectedMessageTypes
          })

          this.registrationSuccess = true
          // Reset form
          this.resetForm()
          // Scroll to success message
          this.$nextTick(() => {
            window.scrollTo({ top: document.documentElement.scrollHeight, behavior: 'smooth' })
          })
        } else {
          this.registrationError = result.error || 'An error occurred during registration. Please try again.'
        }
      } catch (error) {
        this.registrationError = error.message || 'Failed to submit registration. Please try again.'
      } finally {
        this.isSubmitting = false
      }
    },

    resetForm() {
      this.form = {
        companyName: '',
        companyEmail: '',
        companyPhone: '',
        companyAddress: '',
        contactFirstName: '',
        contactLastName: '',
        contactEmail: '',
        contactPhone: '',
        jobTitle: '',
        selectedMessageTypes: [],
        agreeTerms: false,
        agreeTestingPolicy: false,
        agreeDataUsage: false
      }
    }
  },
  mounted() {
    // Ensure not authenticated
    if (this.$store.state.isAuthenticated) {
      this.$router.push('/dashboard')
    }
  }
}
</script>

<style scoped>
.registration-portal {
  display: flex;
  flex-direction: column;
  min-height: 100vh;
}

.hero {
  background: linear-gradient(135deg, #0a1821 0%, #0a3954 100%);
}

.section {
  flex-grow: 1;
  padding: 3rem 1.5rem;
}

.footer {
  margin-top: auto;
}

.card {
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
  border: none;
}

.card-header {
  border-bottom: 2px solid #f5f5f5;
  background-color: #fafafa;
}

.box {
  border-left: 4px solid #0a3954;
}

.message-type-selector {
  cursor: pointer;
  transition: all 0.2s ease;
  border: 2px solid #dbdbdb;
  border-left: 4px solid #dbdbdb;
}

.message-type-selector:hover {
  border-color: #0a3954;
  background-color: #f8f9fa;
}

.message-type-selector.is-selected {
  border-color: #485fc7;
  border-left-color: #485fc7;
  background-color: #f0f4ff;
}

.field {
  margin-bottom: 1.5rem;
}

.label {
  font-weight: 600;
  color: #363636;
}

.control.has-icons-left .icon {
  color: #0a3954;
}

.input:focus,
.select:focus {
  border-color: #485fc7;
  box-shadow: 0 0 0 0.125em rgba(72, 95, 199, 0.25);
}

.button.is-success {
  background-color: #48c774;
}

.button.is-success:hover {
  background-color: #3aa373;
}

.button:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}

.notification {
  border-radius: 4px;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
}

.checkbox {
  display: block;
  padding: 0.5rem;
  border-radius: 4px;
  transition: background-color 0.2s;
}

.checkbox:hover {
  background-color: #f5f5f5;
}

.checkbox input[type="checkbox"] {
  margin-right: 0.5rem;
}

@media screen and (max-width: 768px) {
  .columns.is-multiline .column.is-6 {
    flex-basis: 100%;
  }

  .column.is-8 {
    flex-basis: 100%;
  }
}
</style>
