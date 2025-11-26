export default {
  namespaced: true,
  state: {
    profile: {
      firstName: 'John',
      lastName: 'Doe',
      username: 'admin',
      email: 'john.doe@westport.com',
      role: 'Administrator',
      avatar: null
    }
  },
  getters: {
    fullName: (state) => `${state.profile.firstName} ${state.profile.lastName}`,
    isAdmin: (state) => state.profile.role === 'Administrator'
  },
  mutations: {
    SET_PROFILE(state, profile) {
      state.profile = { ...state.profile, ...profile }
    },
    CLEAR_PROFILE(state) {
      state.profile = {
        firstName: '',
        lastName: '',
        username: '',
        email: '',
        role: '',
        avatar: null
      }
    }
  },
  actions: {
    async loadProfile({ commit }) {
      // Mock profile loading - replace with real API call
      const mockProfile = {
        firstName: 'John',
        lastName: 'Doe',
        username: 'admin',
        email: 'john.doe@westport.com',
        role: 'Administrator'
      }
      commit('SET_PROFILE', mockProfile)
    },
    async updateProfile({ commit }, profile) {
      // Mock profile update - replace with real API call
      commit('SET_PROFILE', profile)
      return { success: true }
    }
  }
}