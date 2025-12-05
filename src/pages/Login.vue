<template>
  <div class="login-wrapper">
    <div class="login-container">
      <div class="login-card">
        <div class="card">
          <div class="card-content">
            <div class="has-text-centered mb-6">
              <h1 class="title is-3">Wdlnds EDI Portal</h1>
              <p class="subtitle is-6">Please sign in to continue</p>
            </div>
          
          <form @submit.prevent="handleLogin">
            <div class="field">
              <label class="label">Username</label>
              <div class="control has-icons-left">
                <input 
                  v-model="credentials.username"
                  class="input" 
                  type="text" 
                  placeholder="Enter your username"
                  required
                >
                <span class="icon is-small is-left">
                  <font-awesome-icon icon="user" />
                </span>
              </div>
            </div>
            
            <div class="field">
              <label class="label">Password</label>
              <div class="control has-icons-left">
                <input 
                  v-model="credentials.password"
                  class="input" 
                  type="password" 
                  placeholder="Enter your password"
                  required
                >
                <span class="icon is-small is-left">
                  <font-awesome-icon icon="lock" />
                </span>
              </div>
            </div>
            
            <div class="field">
              <div class="control">
                <button 
                  type="submit" 
                  class="button is-primary is-fullwidth is-stripe"
                  :class="{ 'is-loading': $store.state.loading }"
                  :disabled="$store.state.loading"
                >
                  Sign In
                </button>
              </div>
            </div>
          </form>
          
          <div v-if="error" class="notification is-danger mt-4">
            {{ error }}
          </div>
          
          <div class="has-text-centered mt-4">
            <p class="is-size-7 has-text-grey">
              Demo credentials: admin / password
            </p>
          </div>

          <hr class="my-4">
          
          <div class="has-text-centered">
            <p class="is-size-7 mb-3">New Trading Partner?</p>
            <router-link to="/register" class="button is-fullwidth is-outlined is-info">
              <span class="icon">
                <font-awesome-icon icon="user-plus" />
              </span>
              <span>Register for UAT Account</span>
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
  name: 'Login',
  data() {
    return {
      credentials: {
        username: '',
        password: ''
      },
      error: null
    }
  },
  methods: {
    async handleLogin() {
      this.error = null
      
      const result = await this.$store.dispatch('login', this.credentials)
      
      if (result.success) {
        this.$router.push('/dashboard')
      } else {
        this.error = result.error
      }
    }
  }
}
</script>

<style scoped>
.login-wrapper {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  width: 100vw;
  height: 100vh;
  overflow: hidden;
  z-index: 1000; /* Ensure it sits on top if necessary */
  background-color: #f7f9fc;
}

.login-container {
  width: 100%;
  height: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
  background: radial-gradient(circle at 50% 0, rgba(99, 91, 255, 0.1), rgba(255, 255, 255, 0));
}

.login-card {
  width: 100%;
  max-width: 420px;
  margin: 1rem;
}

.card {
  box-shadow: 0 15px 35px rgba(50, 50, 93, 0.1), 0 5px 15px rgba(0, 0, 0, 0.07);
  border-radius: 8px;
  border: none;
}

.card-content {
  padding: 3rem;
}

.title {
  color: #32325d;
  font-weight: 700;
  letter-spacing: -0.5px;
}

.subtitle {
  color: #6b7c93;
}

.label {
  color: #6b7c93;
  font-weight: 500;
  font-size: 0.85rem;
  text-transform: uppercase;
  letter-spacing: 0.025em;
}

</style>
