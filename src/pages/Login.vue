<template>
  <div class="login-wrapper">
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
                  class="button is-fullwidth"
                  style="background-color: #082b3f; border-color: #082b3f; color: white;"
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
            <router-link to="/register" class="button is-fullwidth" style="background-color: #ffdd57; border-color: #ffdd57; color: #0a1821; font-weight: 600;">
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
  top: 52px;
  left: 0;
  right: 0;
  bottom: 0;
  width: 100vw;
  height: calc(100vh - 100px);
  overflow: hidden;
}

.login-container {
  width: 100%;
  height: 100%;
  display: flex;
  align-items: flex-start;
  justify-content: center;
  padding-top: 200px;
  background-image: linear-gradient(135deg, rgba(8, 43, 63, 0.75) 0%, rgba(10, 58, 82, 0.75) 100%), 
                    url('@/assets/image.png');
  background-size: cover;
  background-position: center;
  background-attachment: fixed;
  background-repeat: no-repeat;
  overflow: hidden;
}

.login-card {
  width: 100%;
  max-width: 400px;
  margin: 2rem;
}

.card {
  box-shadow: 0 8px 32px rgba(0, 0, 0, 0.15);
  border-radius: 8px;
}

.card-content {
  padding: 2.5rem;
}

.title {
  color: #082b3f;
  font-weight: 700;
}

.subtitle {
  color: #0a3a52;
}

.button {
  transition: all 0.3s ease;
  font-weight: 600;
}

.button:hover:not(:disabled) {
  transform: translateY(-2px);
  box-shadow: 0 4px 12px rgba(8, 43, 63, 0.3);
}

.label {
  color: #0a1821;
  font-weight: 600;
}

.input:focus {
  border-color: #082b3f;
  box-shadow: 0 0 0 0.125em rgba(8, 43, 63, 0.25);
}

.notification.is-danger {
  background-color: #fde7e7;
  border-left: 4px solid #f14668;
  color: #721c24;
}
</style>