/**
 * Vuex Module for Validation Rules Management
 * Handles loading, saving, and managing validation rules by message type
 */

const state = {
  rules: {
    COPARN: [],
    CODECO: [],
    COARRI: []
  },
  selectedMessageType: 'COPARN',
  messageTypeFields: {
    COPARN: [
      'containerNumber',
      'containerType',
      'grossWeight',
      'vesselName',
      'vesselCode',
      'partiesList',
      'loadPort',
      'dischargePort',
      'creationDate',
      'vesselArrivalDate',
      'scn'
    ],
    CODECO: [
      'containerNumber',
      'equipmentDetails',
      'status',
      'vesselName',
      'partiesList',
      'location'
    ],
    COARRI: [
      'vesselArrivalDate',
      'portOfDischarge',
      'containerNumber',
      'partiesList',
      'referenceNumber'
    ]
  },
  ruleSeverities: ['critical', 'high', 'medium'],
  ruleTypes: ['mandatory', 'format', 'business', 'validation'],
  isLoading: false,
  error: null,
  isDirty: false
}

const getters = {
  getRulesByMessageType: (state) => (messageType) => {
    return state.rules[messageType] || []
  },
  getFieldsByMessageType: (state) => (messageType) => {
    return state.messageTypeFields[messageType] || []
  },
  getAllMessageTypes: (state) => {
    return Object.keys(state.rules)
  },
  isRulesDirty: (state) => state.isDirty
}

const mutations = {
  SET_RULES(state, { messageType, rules }) {
    state.rules[messageType] = rules
  },
  SET_ALL_RULES(state, rules) {
    state.rules = rules
  },
  SET_SELECTED_MESSAGE_TYPE(state, messageType) {
    state.selectedMessageType = messageType
  },
  ADD_RULE(state, { messageType, rule }) {
    if (!state.rules[messageType]) {
      state.rules[messageType] = []
    }
    // Generate ID if not provided
    if (!rule.id) {
      rule.id = `rule-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`
    }
    state.rules[messageType].push(rule)
    state.isDirty = true
  },
  UPDATE_RULE(state, { messageType, ruleIndex, rule }) {
    if (state.rules[messageType] && state.rules[messageType][ruleIndex]) {
      state.rules[messageType][ruleIndex] = rule
      state.isDirty = true
    }
  },
  DELETE_RULE(state, { messageType, ruleIndex }) {
    if (state.rules[messageType]) {
      state.rules[messageType].splice(ruleIndex, 1)
      state.isDirty = true
    }
  },
  SET_LOADING(state, value) {
    state.isLoading = value
  },
  SET_ERROR(state, error) {
    state.error = error
  },
  CLEAR_DIRTY(state) {
    state.isDirty = false
  },
  REORDER_RULES(state, { messageType, rules }) {
    state.rules[messageType] = rules
    state.isDirty = true
  }
}

const actions = {
  async loadRules({ commit }) {
    commit('SET_LOADING', true)
    commit('SET_ERROR', null)
    try {
      const response = await fetch('/api/validation-rules')
      if (!response.ok) {
        throw new Error(`HTTP ${response.status}: Failed to load rules`)
      }
      const data = await response.json()
      commit('SET_ALL_RULES', data.rules || data)
      commit('CLEAR_DIRTY')
    } catch (error) {
      console.error('Error loading rules:', error)
      commit('SET_ERROR', error.message)
      // Set default rules if loading fails
      commit('SET_ALL_RULES', {
        COPARN: [],
        CODECO: [],
        COARRI: []
      })
    } finally {
      commit('SET_LOADING', false)
    }
  },

  async saveRules({ state, commit }) {
    commit('SET_LOADING', true)
    commit('SET_ERROR', null)
    try {
      const response = await fetch('/api/validation-rules', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ rules: state.rules })
      })
      if (!response.ok) {
        throw new Error(`HTTP ${response.status}: Failed to save rules`)
      }
      const data = await response.json()
      commit('CLEAR_DIRTY')
      return { success: true, data }
    } catch (error) {
      commit('SET_ERROR', error.message)
      console.error('Error saving rules:', error)
      return { success: false, error: error.message }
    } finally {
      commit('SET_LOADING', false)
    }
  },

  addRule({ commit }, { messageType, rule }) {
    commit('ADD_RULE', { messageType, rule })
  },

  updateRule({ commit }, { messageType, ruleIndex, rule }) {
    commit('UPDATE_RULE', { messageType, ruleIndex, rule })
  },

  deleteRule({ commit }, { messageType, ruleIndex }) {
    commit('DELETE_RULE', { messageType, ruleIndex })
  },

  setSelectedMessageType({ commit }, messageType) {
    commit('SET_SELECTED_MESSAGE_TYPE', messageType)
  },

  reorderRules({ commit }, { messageType, rules }) {
    commit('REORDER_RULES', { messageType, rules })
  },

  discardChanges({ commit, dispatch }) {
    return dispatch('loadRules')
  }
}

export default {
  namespaced: true,
  state,
  getters,
  mutations,
  actions
}
