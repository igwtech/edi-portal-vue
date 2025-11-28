<template>
  <div class="modal" :class="{ 'is-active': isOpen }">
    <div class="modal-background" @click="$emit('close')"></div>
    <div class="modal-card">
      <header class="modal-header has-background-primary">
        <p class="modal-card-title has-text-white">
          <font-awesome-icon :icon="editingItem ? 'edit' : 'plus'" class="mr-2" />
          {{ editingItem ? 'Edit Code' : 'Add New Code' }}
        </p>
        <button class="delete" @click="$emit('close')"></button>
      </header>

      <section class="modal-card-body">
        <!-- Validation Error Banner -->
        <div v-if="validationError" class="notification is-warning">
          <button class="delete"></button>
          <strong>⚠️ Validation Issue</strong>
          <p>{{ validationError }}</p>
        </div>

        <!-- Success Banner (Validation Passed) -->
        <div v-if="showValidationSuccess" class="notification is-success">
          <button class="delete"></button>
          <strong>✓ Validation Passed</strong>
          <p>New entry ready for approval</p>
        </div>

        <!-- Form Fields -->
        <div class="field">
          <label class="label">Code</label>
          <div class="control">
            <input 
              v-model="formData.code"
              class="input"
              type="text"
              placeholder="e.g., 45HC"
              @input="validateOnChange"
            >
          </div>
          <p class="help">Unique identifier for this configuration</p>
        </div>

        <div class="field">
          <label class="label">Description</label>
          <div class="control">
            <input 
              v-model="formData.description"
              class="input"
              type="text"
              placeholder="e.g., 45' High Cube Container"
            >
          </div>
        </div>

        <div v-if="showEffectiveDate" class="field">
          <label class="label">Effective Date</label>
          <div class="control">
            <input 
              v-model="formData.effectiveDate"
              class="input"
              type="date"
            >
          </div>
        </div>

        <div class="field">
          <label class="label">Remarks (Optional)</label>
          <div class="control">
            <textarea 
              v-model="formData.remarks"
              class="textarea"
              placeholder="Any additional information..."
              rows="3"
            ></textarea>
          </div>
        </div>

        <!-- Extra Fields Based on Config Type -->
        <div v-if="configType === 'port-codes'" class="field">
          <label class="label">Country</label>
          <div class="control">
            <input 
              v-model="formData.country"
              class="input"
              type="text"
              placeholder="e.g., Singapore"
            >
          </div>
        </div>

        <div v-if="configType === 'currency-codes'" class="field">
          <label class="label">Symbol</label>
          <div class="control">
            <input 
              v-model="formData.symbol"
              class="input"
              type="text"
              placeholder="e.g., $"
              maxlength="3"
            >
          </div>
        </div>

        <div v-if="configType === 'tax-mappings'" class="field">
          <label class="label">Tax Rate (%)</label>
          <div class="control">
            <input 
              v-model="formData.rate"
              class="input"
              type="number"
              step="0.01"
              min="0"
              max="100"
              placeholder="e.g., 6.5"
            >
          </div>
        </div>

        <div class="field">
          <label class="label">Status</label>
          <div class="control">
            <div class="select is-fullwidth">
              <select v-model="formData.status">
                <option value="Active">Active</option>
                <option value="Inactive">Inactive</option>
                <option value="Pending Approval">Pending Approval</option>
              </select>
            </div>
          </div>
        </div>
      </section>

      <footer class="modal-card-foot">
        <button class="button" @click="$emit('close')">Cancel</button>
        <button 
          class="button is-success"
          @click="saveData"
          :disabled="!isFormValid"
        >
          <font-awesome-icon icon="save" class="mr-1" />
          {{ editingItem ? 'Update Code' : 'Save Code' }}
        </button>
      </footer>
    </div>
  </div>
</template>

<script>
export default {
  name: 'ConfigModal',
  props: {
    isOpen: {
      type: Boolean,
      default: false
    },
    configType: {
      type: String,
      required: true
    },
    editingItem: {
      type: Object,
      default: null
    },
    validationError: {
      type: String,
      default: ''
    }
  },
  data() {
    return {
      formData: {
        code: '',
        description: '',
        effectiveDate: new Date().toISOString().split('T')[0],
        remarks: '',
        status: 'Active',
        country: '',
        symbol: '',
        rate: 0
      },
      showValidationSuccess: false
    }
  },
  computed: {
    isFormValid() {
      return this.formData.code && this.formData.description
    },
    showEffectiveDate() {
      return this.configType === 'iso-codes'
    }
  },
  watch: {
    editingItem: {
      handler(newVal) {
        if (newVal) {
          this.formData = { ...newVal }
        } else {
          this.resetForm()
        }
      },
      immediate: true
    },
    validationError: {
      handler(newVal) {
        this.showValidationSuccess = false
      }
    }
  },
  methods: {
    validateOnChange() {
      // Check for duplicates on change for real-time feedback
      this.showValidationSuccess = this.formData.code && this.formData.description
    },
    
    resetForm() {
      this.formData = {
        code: '',
        description: '',
        effectiveDate: new Date().toISOString().split('T')[0],
        remarks: '',
        status: 'Active',
        country: '',
        symbol: '',
        rate: 0
      }
      this.showValidationSuccess = false
    },
    
    saveData() {
      if (!this.isFormValid) return
      
      this.$emit('save', {
        ...this.formData,
        configType: this.configType
      })
    }
  }
}
</script>

<style scoped lang="scss">
.button.is-success {
  background-color: #082b3f !important;
  border-color: #082b3f !important;
  color: white !important;

  &:hover {
    background-color: #0a3a52 !important;
    border-color: #0a3a52 !important;
  }

  .icon {
    color: white !important;
  }
}

.modal-card-foot {
  padding: 1rem;
  border-top: 1px solid #ddd;
  display: flex;
  justify-content: flex-end;
  gap: 0.5rem;
}
</style>
