<template>
  <div class="profile">
    <section class="section">
      <div class="container">
        <div class="columns">
          <div class="column is-one-third">
            <div class="card">
              <div class="card-content has-text-centered">
                <figure class="image is-128x128 is-inline-block">
                  <img class="is-rounded" :src="avatarUrl" alt="Profile Avatar">
                </figure>
                <h1 class="title is-4 mt-4">{{ userProfile.firstName }} {{ userProfile.lastName }}</h1>
                <p class="subtitle is-6">{{ userProfile.role }}</p>
                <p class="has-text-grey">{{ userProfile.email }}</p>
              </div>
            </div>
          </div>
          
          <div class="column is-two-thirds">
            <div class="card">
              <header class="card-header">
                <p class="card-header-title">Profile Information</p>
              </header>
              <div class="card-content">
                <form @submit.prevent="updateProfile">
                  <div class="columns">
                    <div class="column">
                      <div class="field">
                        <label class="label">First Name</label>
                        <div class="control">
                          <input v-model="profileForm.firstName" class="input" type="text" required>
                        </div>
                      </div>
                    </div>
                    <div class="column">
                      <div class="field">
                        <label class="label">Last Name</label>
                        <div class="control">
                          <input v-model="profileForm.lastName" class="input" type="text" required>
                        </div>
                      </div>
                    </div>
                  </div>
                  
                  <div class="field">
                    <label class="label">Email</label>
                    <div class="control">
                      <input v-model="profileForm.email" class="input" type="email" required>
                    </div>
                  </div>
                  
                  <div class="field">
                    <label class="label">Role</label>
                    <div class="control">
                      <input v-model="profileForm.role" class="input" type="text" readonly>
                    </div>
                  </div>
                  
                  <div class="field is-grouped">
                    <div class="control">
                      <button type="submit" class="button is-primary" :disabled="isUpdating">
                        <font-awesome-icon v-if="isUpdating" icon="sync" spin class="mr-2" />
                        {{ isUpdating ? 'Updating...' : 'Update Profile' }}
                      </button>
                    </div>
                    <div class="control">
                      <button type="button" @click="resetForm" class="button is-light">
                        Cancel
                      </button>
                    </div>
                  </div>
                </form>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>

<script>
import { mapGetters } from 'vuex'

export default {
  name: 'Profile',
  data() {
    return {
      profileForm: {
        firstName: '',
        lastName: '',
        email: '',
        role: ''
      },
      isUpdating: false,
      avatarUrl: 'https://via.placeholder.com/128x128/007acc/ffffff?text=User'
    }
  },
  computed: {
    ...mapGetters(['userProfile'])
  },
  methods: {
    async updateProfile() {
      this.isUpdating = true
      try {
        const result = await this.$store.dispatch('user/updateProfile', this.profileForm)
        if (result.success) {
          this.$store.dispatch('addNotification', {
            type: 'success',
            message: 'Profile updated successfully'
          })
        }
      } catch (error) {
        this.$store.dispatch('addNotification', {
          type: 'error',
          message: 'Failed to update profile'
        })
      } finally {
        this.isUpdating = false
      }
    },
    
    resetForm() {
      this.profileForm = {
        firstName: this.userProfile.firstName,
        lastName: this.userProfile.lastName,
        email: this.userProfile.email,
        role: this.userProfile.role
      }
    },
    
    getRoleClass(role) {
      switch (role) {
        case 'Administrator': return 'has-background-success has-text-white'
        case 'Manager': return 'has-background-info has-text-white'
        case 'User': return 'has-background-warning has-text-dark'
        default: return 'has-background-light has-text-dark'
      }
    },
    
    getStatusClass(status) {
      switch (status) {
        case 'Active': return 'has-background-success has-text-white'
        case 'Pending': return 'has-background-warning has-text-dark'
        case 'Inactive': return 'has-background-danger has-text-white'
        default: return 'has-background-light has-text-dark'
      }
    }
  },
  
  mounted() {
    this.resetForm()
  }
}
</script>

<style scoped>
.image.is-128x128 {
  margin: 0 auto;
}
</style>