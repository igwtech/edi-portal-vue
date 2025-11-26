import axios from 'axios'

const API_BASE = 'http://localhost:3001/api'

const state = {
  mappingTemplates: [],
  mappingRules: [],
  approvalWorkflows: [],
  auditTrail: [],
  partnerVariations: []
}

const mutations = {
  SET_MAPPING_TEMPLATES(state, templates) {
    state.mappingTemplates = templates
  },
  SET_MAPPING_RULES(state, rules) {
    state.mappingRules = rules
  },
  SET_APPROVAL_WORKFLOWS(state, workflows) {
    state.approvalWorkflows = workflows
  },
  SET_AUDIT_TRAIL(state, trail) {
    state.auditTrail = trail
  },
  SET_PARTNER_VARIATIONS(state, variations) {
    state.partnerVariations = variations
  },
  UPDATE_TEMPLATE(state, updatedTemplate) {
    const index = state.mappingTemplates.findIndex(t => t.id === updatedTemplate.id)
    if (index !== -1) {
      state.mappingTemplates[index] = updatedTemplate
    }
  }
}

const actions = {
  async fetchMappingTemplates({ commit }) {
    try {
      const response = await axios.get(`${API_BASE}/mappings/templates`)
      commit('SET_MAPPING_TEMPLATES', response.data)
      return { success: true }
    } catch (error) {
      console.error('Error fetching mapping templates:', error)
      return { success: false, error: error.message }
    }
  },

  async fetchMappingRules({ commit }) {
    try {
      const response = await axios.get(`${API_BASE}/mappings/rules`)
      commit('SET_MAPPING_RULES', response.data)
      return { success: true }
    } catch (error) {
      console.error('Error fetching mapping rules:', error)
      return { success: false, error: error.message }
    }
  },

  async fetchApprovalWorkflows({ commit }) {
    try {
      const response = await axios.get(`${API_BASE}/mappings/workflows`)
      commit('SET_APPROVAL_WORKFLOWS', response.data)
      return { success: true }
    } catch (error) {
      console.error('Error fetching approval workflows:', error)
      return { success: false, error: error.message }
    }
  },

  async fetchAuditTrail({ commit }) {
    try {
      const response = await axios.get(`${API_BASE}/mappings/audit`)
      commit('SET_AUDIT_TRAIL', response.data)
      return { success: true }
    } catch (error) {
      console.error('Error fetching audit trail:', error)
      return { success: false, error: error.message }
    }
  },

  async fetchPartnerVariations({ commit }) {
    try {
      const response = await axios.get(`${API_BASE}/mappings/variations`)
      commit('SET_PARTNER_VARIATIONS', response.data)
      return { success: true }
    } catch (error) {
      console.error('Error fetching partner variations:', error)
      return { success: false, error: error.message }
    }
  },

  async updateMappingTemplate({ commit }, { templateId, data }) {
    try {
      const response = await axios.put(`${API_BASE}/mappings/templates/${templateId}`, data)
      commit('UPDATE_TEMPLATE', response.data)
      return { success: true, template: response.data }
    } catch (error) {
      console.error('Error updating mapping template:', error)
      return { success: false, error: error.message }
    }
  }
}

const getters = {
  activeTemplates: state => state.mappingTemplates.filter(t => t.status === 'Active'),
  draftTemplates: state => state.mappingTemplates.filter(t => t.status === 'Draft'),
  templateById: state => id => state.mappingTemplates.find(t => t.id === id),
  rulesByType: state => type => state.mappingRules.filter(r => r.type === type && r.enabled)
}

export default {
  namespaced: true,
  state,
  mutations,
  actions,
  getters
}
