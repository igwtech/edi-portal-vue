<template>
  <div class="login-container">
    <div class="login-card">
      <div class="card">
        <div class="card-content">
          <div class="has-text-centered mb-6">
            <h1 class="title is-3">Westport EDI Portal</h1>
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
                  class="button is-primary is-fullwidth"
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
            <router-link to="/register" class="button is-success is-fullwidth">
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
.login-container {
  min-height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
  background-color: #f5f5f5;
}

.login-card {
  width: 100%;
  max-width: 400px;
  margin: 2rem;
}

.card {
  box-shadow: 0 8px 32px rgba(0, 0, 0, 0.1);
}

.title {
  color: #0a1821;
}
</style>