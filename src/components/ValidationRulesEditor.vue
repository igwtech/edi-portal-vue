<template>
  <div class="validation-rules-editor">
    <!-- Main Card -->
    <div class="card">
      <header class="card-header has-background-white-bis">
        <p class="card-header-title">
          <font-awesome-icon icon="shield-alt" class="mr-2" />
          Validation Rules Management
        </p>
        <div class="card-header-icon">
          <div class="level">
            <div class="level-item mr-3">
              <span v-if="isDirty" class="tag is-warning">
                <font-awesome-icon icon="exclamation-circle" class="mr-1" />
                Unsaved Changes
              </span>
            </div>
          </div>
        </div>
      </header>

      <div class="card-content">
        <!-- Message Type Tabs -->
        <div class="tabs is-toggle mb-5">
          <ul>
            <li v-for="type in messageTypes" :key="type" :class="{ 'is-active': selectedMessageType === type }">
              <a @click="selectMessageType(type)">
                <span class="icon is-small mr-1"><font-awesome-icon icon="envelope" /></span>
                <span>{{ type }}</span>
              </a>
            </li>
          </ul>
        </div>

        <!-- Rules Summary Card -->
        <div class="columns is-multiline mb-5">
          <div class="column is-3">
            <div class="box has-background-info-light">
              <div class="level">
                <div class="level-left">
                  <div class="level-item">
                    <div class="heading">Total Rules</div>
                    <div class="title">{{ selectedRules.length }}</div>
                  </div>
                </div>
                <div class="level-right">
                  <div class="level-item">
                    <font-awesome-icon icon="list" size="2x" class="has-text-info" />
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div class="column is-3">
            <div class="box has-background-danger-light">
              <div class="level">
                <div class="level-left">
                  <div class="level-item">
                    <div class="heading">Critical Rules</div>
                    <div class="title">{{ criticalRulesCount }}</div>
                  </div>
                </div>
                <div class="level-right">
                  <div class="level-item">
                    <font-awesome-icon icon="exclamation-circle" size="2x" class="has-text-danger" />
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div class="column is-3">
            <div class="box has-background-warning-light">
              <div class="level">
                <div class="level-left">
                  <div class="level-item">
                    <div class="heading">High Priority</div>
                    <div class="title">{{ highRulesCount }}</div>
                  </div>
                </div>
                <div class="level-right">
                  <div class="level-item">
                    <font-awesome-icon icon="flag" size="2x" class="has-text-warning" />
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div class="column is-3">
            <div class="box has-background-success-light">
              <div class="level">
                <div class="level-left">
                  <div class="level-item">
                    <div class="heading">Medium Level</div>
                    <div class="title">{{ mediumRulesCount }}</div>
                  </div>
                </div>
                <div class="level-right">
                  <div class="level-item">
                    <font-awesome-icon icon="check-circle" size="2x" class="has-text-success" />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <!-- Rules Section Header -->
        <div class="level mb-4">
          <div class="level-left">
            <div class="level-item">
              <h4 class="title is-4">Rules for <strong class="has-text-primary">{{ selectedMessageType }}</strong></h4>
            </div>
          </div>
          <div class="level-right">
            <div class="level-item">
              <button 
                class="button is-primary is-medium"
                @click="openAddRuleModal"
                :disabled="isLoading"
              >
                <span class="icon"><font-awesome-icon icon="plus" /></span>
                <span>Add New Rule</span>
              </button>
            </div>
          </div>
        </div>

        <!-- Rules List -->
        <div v-if="selectedRules.length > 0" class="rules-container">
          <div
            v-for="(rule, index) in selectedRules"
            :key="rule.id"
            class="rule-item mb-4"
          >
            <div class="rule-card">
              <div class="rule-header" :class="getSeverityBgClass(rule.severity)">
                <div class="level">
                  <div class="level-left">
                    <div class="level-item">
                      <div class="rule-icon" :class="getSeverityClass(rule.severity)">
                        <font-awesome-icon :icon="getSeverityIcon(rule.severity)" />
                      </div>
                      <div class="ml-3">
                        <h5 class="title is-5 mb-1">{{ rule.name }}</h5>
                        <p class="subtitle is-6">{{ rule.description }}</p>
                      </div>
                    </div>
                  </div>
                  <div class="level-right">
                    <div class="level-item">
                      <div class="tags">
                        <span class="tag" :class="getSeverityClass(rule.severity)">
                          {{ rule.severity }}
                        </span>
                        <span class="tag is-light">{{ rule.type }}</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div class="rule-body">
                <div class="level">
                  <div class="level-left">
                    <div class="level-item">
                      <div>
                        <p class="is-size-7 has-text-weight-bold mb-2">TARGET FIELDS:</p>
                        <div class="tags">
                          <span v-for="field in rule.fields" :key="field" class="tag is-info is-light">
                            {{ field }}
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div class="level-right">
                    <div class="level-item">
                      <div class="buttons">
                        <button 
                          class="button is-info is-outlined"
                          @click="editRule(index)"
                          title="Edit rule"
                        >
                          <span class="icon"><font-awesome-icon icon="edit" /></span>
                          <span>Edit</span>
                        </button>
                        <button 
                          class="button is-danger is-outlined"
                          @click="deleteRule(index)"
                          title="Delete rule"
                        >
                          <span class="icon"><font-awesome-icon icon="trash" /></span>
                          <span>Delete</span>
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <!-- Empty State -->
        <div v-else class="box has-text-centered has-background-white-ter">
          <div class="mb-3">
            <font-awesome-icon icon="inbox" size="3x" class="has-text-grey-light" />
          </div>
          <p class="is-size-5 mb-2">No validation rules defined</p>
          <p class="is-size-7 has-text-grey">Click "Add New Rule" above to create your first validation rule for {{ selectedMessageType }}</p>
        </div>

        <!-- Action Buttons -->
        <div class="field is-grouped mt-6">
          <div class="control">
            <button 
              class="button is-success is-loading is-medium"
              @click="saveAllRules"
              :loading="isLoading"
              :disabled="!isDirty || isLoading"
            >
              <span class="icon"><font-awesome-icon icon="save" /></span>
              <span>Save All Changes</span>
            </button>
          </div>
          <div class="control">
            <button 
              class="button is-light is-medium"
              @click="discardChanges"
              :disabled="!isDirty || isLoading"
            >
              <span class="icon"><font-awesome-icon icon="undo" /></span>
              <span>Discard Changes</span>
            </button>
          </div>
        </div>

        <!-- Status Message -->
        <div v-if="error" class="notification is-danger mt-4">
          <button class="delete" @click="error = null"></button>
          <strong>Error:</strong> {{ error }}
        </div>
        <div v-if="successMessage" class="notification is-success mt-4">
          <button class="delete" @click="successMessage = null"></button>
          {{ successMessage }}
        </div>
      </div>
    </div>

    <!-- Advanced Rule Builder Modal -->
    <div class="modal" :class="{ 'is-active': showRuleModal }">
      <div class="modal-background" @click="closeRuleModal"></div>
      <div class="modal-card is-large">
        <header class="modal-card-head has-background-white-bis">
          <p class="modal-card-title">
            <font-awesome-icon :icon="editingRuleIndex !== null ? 'pencil-alt' : 'plus'" class="mr-2" />
            {{ editingRuleIndex !== null ? 'Edit Rule' : 'Create New Validation Rule' }}
          </p>
          <button class="delete" aria-label="close" @click="closeRuleModal"></button>
        </header>
        <section class="modal-card-body">
          <!-- Rule Name & Description -->
          <div class="field">
            <label class="label has-text-weight-bold">Rule Name <span class="has-text-danger">*</span></label>
            <div class="control has-icons-left">
              <input
                v-model="formData.name"
                class="input"
                type="text"
                placeholder="e.g., Container Number Must Be Present"
              />
              <span class="icon is-left"><font-awesome-icon icon="heading" /></span>
            </div>
            <p class="help">A clear, descriptive name for this validation rule</p>
          </div>

          <div class="field">
            <label class="label has-text-weight-bold">Description <span class="has-text-danger">*</span></label>
            <div class="control">
              <textarea
                v-model="formData.description"
                class="textarea"
                placeholder="Detailed description of what this rule validates and why it's important"
                rows="3"
              ></textarea>
            </div>
            <p class="help">Provide context for this rule (e.g., required for tracking, must validate with SCN)</p>
          </div>

          <!-- Rule Configuration -->
          <div class="columns">
            <div class="column is-6">
              <div class="field">
                <label class="label has-text-weight-bold">Validation Type <span class="has-text-danger">*</span></label>
                <div class="control">
                  <div class="select is-fullwidth is-medium">
                    <select v-model="formData.type">
                      <option value="" disabled>Select type...</option>
                      <option value="mandatory">Mandatory (Field Required)</option>
                      <option value="format">Format (Pattern Match)</option>
                      <option value="business">Business Logic</option>
                      <option value="validation">General Validation</option>
                    </select>
                  </div>
                </div>
                <p class="help">Choose the type of validation</p>
              </div>
            </div>
            <div class="column is-6">
              <div class="field">
                <label class="label has-text-weight-bold">Severity Level <span class="has-text-danger">*</span></label>
                <div class="control">
                  <div class="select is-fullwidth is-medium">
                    <select v-model="formData.severity">
                      <option value="" disabled>Select severity...</option>
                      <option value="critical">🔴 Critical (Blocks Processing)</option>
                      <option value="high">🟠 High (Important Warning)</option>
                      <option value="medium">🟡 Medium (Informational)</option>
                    </select>
                  </div>
                </div>
                <p class="help">Impact level when rule validation fails</p>
              </div>
            </div>
          </div>

          <!-- Target Fields Selection -->
          <div class="field">
            <label class="label has-text-weight-bold">Target Fields <span class="has-text-danger">*</span></label>
            <p class="help mb-3">Select which fields this rule will validate</p>
            <div class="control">
              <div class="field is-grouped is-grouped-multiline">
                <div v-for="field in availableFields" :key="field" class="control">
                  <label class="checkbox-field">
                    <input
                      type="checkbox"
                      :value="field"
                      :checked="formData.fields.includes(field)"
                      @change="toggleField(field)"
                    />
                    <span class="checkbox-text">{{ field }}</span>
                  </label>
                </div>
              </div>
            </div>
          </div>

          <div v-if="formData.fields.length === 0" class="notification is-warning is-light">
            <font-awesome-icon icon="info-circle" class="mr-2" />
            Please select at least one target field to validate
          </div>
        </section>
        <footer class="modal-card-foot has-background-white-ter">
          <button class="button" @click="closeRuleModal">Cancel</button>
          <button 
            class="button is-success is-loading"
            @click="saveRule"
            :loading="isLoading"
            :disabled="!isFormValid"
          >
            <span class="icon"><font-awesome-icon :icon="editingRuleIndex !== null ? 'save' : 'plus'" /></span>
            <span>{{ editingRuleIndex !== null ? 'Update Rule' : 'Create Rule' }}</span>
          </button>
        </footer>
      </div>
    </div>
  </div>
</template>

<script>
import { mapState, mapActions, mapGetters } from 'vuex'

export default {
  name: 'ValidationRulesEditor',
  data() {
    return {
      showRuleModal: false,
      editingRuleIndex: null,
      successMessage: null,
      formData: {
        name: '',
        description: '',
        type: '',
        severity: '',
        fields: []
      }
    }
  },
  computed: {
    ...mapState('validationRules', ['selectedMessageType', 'isLoading', 'error']),
    ...mapGetters('validationRules', ['getRulesByMessageType', 'getFieldsByMessageType', 'getAllMessageTypes', 'isRulesDirty']),
    messageTypes() {
      return this.getAllMessageTypes
    },
    selectedRules() {
      return this.getRulesByMessageType(this.selectedMessageType)
    },
    availableFields() {
      return this.getFieldsByMessageType(this.selectedMessageType)
    },
    isDirty() {
      return this.isRulesDirty
    },
    isFormValid() {
      return this.formData.name.trim() && 
             this.formData.description.trim() && 
             this.formData.type &&
             this.formData.severity &&
             this.formData.fields.length > 0
    },
    criticalRulesCount() {
      return this.selectedRules.filter(r => r.severity === 'critical').length
    },
    highRulesCount() {
      return this.selectedRules.filter(r => r.severity === 'high').length
    },
    mediumRulesCount() {
      return this.selectedRules.filter(r => r.severity === 'medium').length
    }
  },
  methods: {
    ...mapActions('validationRules', ['setSelectedMessageType', 'addRule', 'updateRule', 'deleteRule', 'saveRules', 'discardChanges']),
    selectMessageType(type) {
      this.setSelectedMessageType(type)
    },
    openAddRuleModal() {
      this.editingRuleIndex = null
      this.resetForm()
      this.showRuleModal = true
    },
    editRule(index) {
      const rule = this.selectedRules[index]
      this.editingRuleIndex = index
      this.formData = {
        ...rule,
        fields: [...rule.fields]
      }
      this.showRuleModal = true
    },
    closeRuleModal() {
      this.showRuleModal = false
      this.resetForm()
    },
    resetForm() {
      this.formData = {
        name: '',
        description: '',
        type: '',
        severity: '',
        fields: []
      }
    },
    toggleField(field) {
      const index = this.formData.fields.indexOf(field)
      if (index > -1) {
        this.formData.fields.splice(index, 1)
      } else {
        this.formData.fields.push(field)
      }
    },
    saveRule() {
      if (!this.isFormValid) return

      const rule = {
        id: this.editingRuleIndex !== null 
          ? this.selectedRules[this.editingRuleIndex].id 
          : `rule-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
        ...this.formData,
        active: true,
        order: this.editingRuleIndex !== null 
          ? this.selectedRules[this.editingRuleIndex].order 
          : this.selectedRules.length + 1
      }

      if (this.editingRuleIndex !== null) {
        this.updateRule({
          messageType: this.selectedMessageType,
          ruleIndex: this.editingRuleIndex,
          rule
        })
      } else {
        this.addRule({
          messageType: this.selectedMessageType,
          rule
        })
      }

      this.closeRuleModal()
    },
    deleteRule(index) {
      if (confirm('Are you sure you want to delete this rule? This action cannot be undone.')) {
        this.$store.dispatch('validationRules/deleteRule', {
          messageType: this.selectedMessageType,
          ruleIndex: index
        })
      }
    },
    getSeverityClass(severity) {
      const classes = {
        critical: 'is-danger',
        high: 'is-warning',
        medium: 'is-info'
      }
      return classes[severity] || 'is-info'
    },
    getSeverityBgClass(severity) {
      const classes = {
        critical: 'has-background-danger-light',
        high: 'has-background-warning-light',
        medium: 'has-background-info-light'
      }
      return classes[severity] || 'has-background-grey-lighter'
    },
    getSeverityIcon(severity) {
      const icons = {
        critical: 'exclamation-circle',
        high: 'exclamation-triangle',
        medium: 'info-circle'
      }
      return icons[severity] || 'question-circle'
    },
    async saveAllRules() {
      const result = await this.saveRules()
      if (result && result.success) {
        this.successMessage = '✓ Validation rules saved successfully!'
        setTimeout(() => {
          this.successMessage = null
        }, 4000)
      }
    }
  },
  mounted() {
    // Load rules with error handling
    this.$store.dispatch('validationRules/loadRules').catch(error => {
      console.error('Failed to load validation rules:', error)
    })
  }
}
</script>

<style scoped>
.validation-rules-editor {
  width: 100%;
}

/* Tabs Styling */
.tabs.is-toggle ul {
  border-bottom: none;
}

.tabs.is-toggle li {
  flex: 1;
  margin-right: 0.5rem;
}

.tabs.is-toggle li:not(:last-child) {
  margin-right: 0.5rem;
}

.tabs.is-toggle a {
  border: 2px solid #dbdbdb;
  border-radius: 4px 4px 0 0;
  background-color: #fafafa;
  color: #7a7a7a;
  transition: all 0.3s ease;
}

.tabs.is-toggle a:hover {
  background-color: #f0f0f0;
  border-color: #b5b5b5;
}

.tabs.is-toggle li.is-active a {
  background-color: #3273dc;
  border-color: #3273dc;
  color: white;
}

/* Rule Card Styling */
.rule-card {
  border: 2px solid #e8e8e8;
  border-radius: 6px;
  overflow: hidden;
  transition: all 0.3s ease;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.05);
}

.rule-card:hover {
  border-color: #3273dc;
  box-shadow: 0 4px 8px rgba(50, 115, 220, 0.15);
}

.rule-header {
  padding: 1.25rem;
  border-bottom: 2px solid #e8e8e8;
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.rule-header.has-background-danger-light {
  border-bottom-color: #ff3860;
}

.rule-header.has-background-warning-light {
  border-bottom-color: #ffdd57;
}

.rule-header.has-background-info-light {
  background-color: #082b3f !important;
  color: white !important;
  border-bottom-color: #082b3f !important;
}

.box.has-background-info-light {
  background-color: #0a3a52 !important;
  color: white !important;
}

.box.has-background-info-light .heading,
.box.has-background-info-light .title {
  color: white !important;
}

.rule-icon {
  width: 48px;
  height: 48px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 1.5rem;
  flex-shrink: 0;
}

.rule-icon.is-danger {
  background-color: rgba(255, 56, 96, 0.1);
  color: #ff3860;
}

.rule-icon.is-warning {
  background-color: rgba(255, 221, 87, 0.1);
  color: #ffdd57;
}

.rule-icon.is-info {
  background-color: rgba(50, 115, 220, 0.1);
  color: #3273dc;
}

.rule-body {
  padding: 1.25rem;
}

.tags {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
}

/* Modal Styling */
.modal-card.is-large {
  max-width: 800px;
  width: 90vw;
}

.modal-card-head {
  border-bottom: 2px solid #e8e8e8;
}

.modal-card-body {
  padding: 2rem;
  max-height: 70vh;
  overflow-y: auto;
}

.modal-card-foot {
  border-top: 2px solid #e8e8e8;
  padding: 1.5rem;
  justify-content: flex-end;
}

/* Form Styling */
.label {
  color: #363636;
  font-size: 0.95rem;
}

.input,
.textarea,
.select select {
  border-radius: 4px;
  border: 2px solid #e8e8e8;
  transition: all 0.3s ease;
}

.input:focus,
.textarea:focus,
.select select:focus {
  border-color: #3273dc;
  box-shadow: 0 0 0 3px rgba(50, 115, 220, 0.1);
}

/* Checkbox Styling */
.checkbox-field {
  display: flex;
  align-items: center;
  padding: 0.5rem 0.75rem;
  border: 2px solid #e8e8e8;
  border-radius: 4px;
  cursor: pointer;
  transition: all 0.3s ease;
}

.checkbox-field:hover {
  border-color: #3273dc;
  background-color: #f9f9f9;
}

.checkbox-field input {
  margin-right: 0.5rem;
  cursor: pointer;
}

.checkbox-text {
  cursor: pointer;
  user-select: none;
}

/* Empty State */
.box.has-text-centered {
  border: 2px dashed #e8e8e8;
  border-radius: 6px;
  padding: 3rem 2rem;
}

/* Summary Boxes */
.box {
  border-radius: 6px;
  border: none;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.05);
  transition: all 0.3s ease;
}

.box:hover {
  box-shadow: 0 4px 8px rgba(0, 0, 0, 0.1);
}

.heading {
  font-weight: 600;
  color: #7a7a7a;
  font-size: 0.85rem;
  text-transform: uppercase;
  letter-spacing: 0.5px;
}

.title {
  font-size: 2.5rem;
  font-weight: 700;
  margin: 0.5rem 0 0 0;
}

/* Button Styling */
.button {
  border-radius: 4px;
  font-weight: 500;
  transition: all 0.3s ease;
}

.button.is-primary {
  background-color: #3273dc;
  color: white;
}

.button.is-primary:hover {
  background-color: #2366d1;
}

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

.button.is-danger {
  background-color: #f14668;
  color: white;
}

.button.is-danger:hover {
  background-color: #eb3962;
}

/* Notifications */
.notification {
  border-radius: 6px;
  animation: slideIn 0.3s ease-out;
}

@keyframes slideIn {
  from {
    opacity: 0;
    transform: translateY(-10px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

.notification.is-success {
  background-color: rgba(72, 199, 116, 0.1);
  border-left: 4px solid #48c774;
}

.notification.is-danger {
  background-color: rgba(241, 70, 104, 0.1);
  border-left: 4px solid #f14668;
}

.notification.is-warning {
  background-color: rgba(255, 221, 87, 0.1);
  border-left: 4px solid #ffdd57;
}

/* Animation */
.modal.is-active {
  animation: fadeIn 0.3s ease-out;
}

@keyframes fadeIn {
  from {
    opacity: 0;
  }
  to {
    opacity: 1;
  }
}

/* Responsive */
@media screen and (max-width: 768px) {
  .modal-card.is-large {
    max-width: 100%;
    width: 95vw;
  }

  .rule-header {
    flex-direction: column;
    align-items: flex-start;
  }

  .level-right {
    margin-top: 1rem;
    width: 100%;
  }

  .buttons {
    width: 100%;
    justify-content: flex-start;
  }
}
</style>
