import { createStore } from 'vuex'
import partners from './modules/partners'
import messages from './modules/messages'
import sla from './modules/sla'
import audit from './modules/audit'
import user from './modules/user'
import notifications from './modules/notifications'
import mappings from './modules/mappings'

export default createStore({
  state: {
    isAuthenticated: false,
    loading: false,
    notifications: []
  },
  getters: {
    userProfile: (state) => state.user.profile,
    isLoading: (state) => state.loading,
    notifications: (state) => state.notifications
  },
  mutations: {
    SET_AUTHENTICATED(state, value) {
      state.isAuthenticated = value
    },
    SET_LOADING(state, value) {
      state.loading = value
    },
    ADD_NOTIFICATION(state, notification) {
      state.notifications.push({
        id: Date.now(),
        ...notification
      })
    },
    REMOVE_NOTIFICATION(state, id) {
      state.notifications = state.notifications.filter(n => n.id !== id)
    }
  },
  actions: {
    async checkAuth({ commit, dispatch }) {
      const token = localStorage.getItem('authToken')
      if (token) {
        commit('SET_AUTHENTICATED', true)
        await dispatch('user/loadProfile')
      }
    },
    async login({ commit, dispatch }, credentials) {
      commit('SET_LOADING', true)
      try {
        // Mock login - replace with real API call
        if (credentials.username === 'admin' && credentials.password === 'password') {
          const token = 'mock-token-' + Date.now()
          localStorage.setItem('authToken', token)
          commit('SET_AUTHENTICATED', true)
          await dispatch('user/loadProfile')
          return { success: true }
        } else {
          throw new Error('Invalid credentials')
        }
      } catch (error) {
        return { success: false, error: error.message }
      } finally {
        commit('SET_LOADING', false)
      }
    },
    logout({ commit }) {
      localStorage.removeItem('authToken')
      commit('SET_AUTHENTICATED', false)
      commit('user/CLEAR_PROFILE', null, { root: true })
    },
    addNotification({ commit }, notification) {
      commit('ADD_NOTIFICATION', notification)
      // Auto-remove after 5 seconds
      setTimeout(() => {
        commit('REMOVE_NOTIFICATION', notification.id)
      }, 5000)
    }
  },
  modules: {
    partners,
    messages,
    sla,
    audit,
    user,
    notifications,
    mappings
  }
})