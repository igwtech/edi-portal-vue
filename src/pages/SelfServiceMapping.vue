<template>
  <div class="self-service-mapping">
    <nav class="breadcrumb mt-5" aria-label="breadcrumbs">
      <ul>
        <li><router-link to="/dashboard">Dashboard</router-link></li>
        <li class="is-active"><router-link to="/self-service-mapping" aria-current="true">Self-Service Mapping</router-link></li>
      </ul>
    </nav>

    <div class="columns is-multiline">
      <div class="column is-12">
        <h1 class="title">Self-Service Mapping Engine</h1>
        <p class="subtitle">Upload your message format and create custom mappings to Westport's standardized formats</p>
      </div>
    </div>

    <!-- Information Box -->
    <div class="columns is-multiline mb-5">
      <div class="column is-12">
        <div class="message is-info">
          <div class="message-header">
            <p>Create Custom Field Mappings</p>
          </div>
          <div class="message-body">
            <p>
              This self-service tool allows you to upload your own message format and create field-level mappings to Westport's standardized UN/EDIFACT formats. 
              You can define transformation rules, test your mappings with sample data, and export the configuration for use in your integration.
            </p>
            <p class="mt-3">
              <strong>Process:</strong> Upload Format → Analyze → Select Target → Map Fields → Test → Export
            </p>
          </div>
        </div>
      </div>
    </div>

    <!-- Main Mapping Card -->
    <div class="columns is-multiline">
      <div class="column is-12">
        <div class="card">
          <header class="card-header">
            <p class="card-header-title">
              <font-awesome-icon icon="tools" class="mr-2" />
              Mapping Configuration Wizard
            </p>
          </header>
          <div class="card-content">
            <!-- Progress Indicator -->
            <div class="level mb-5">
              <div class="level-left">
                <div class="level-item">
                  <p class="heading is-size-7">Step {{ currentStep }} of 4</p>
                </div>
              </div>
              <div class="level-right">
                <div class="level-item">
                  <progress class="progress is-primary" :value="currentStep" max="4"></progress>
                </div>
              </div>
            </div>

            <!-- Step 1: Upload Format -->
            <div v-show="currentStep === 1" class="step-content">
              <p class="heading mb-3">Step 1: Upload Your Message Format</p>
              <p class="mb-4">Upload a sample of your current message format (JSON, CSV, or plain text) for analysis.</p>
              
              <div class="file is-boxed mb-4">
                <label class="file-label">
                  <input 
                    class="file-input" 
                    type="file" 
                    @change="handleFormatUpload"
                    accept=".json,.csv,.txt"
                  />
                  <span class="file-cta">
                    <span class="file-icon">
                      <font-awesome-icon icon="cloud-upload-alt" />
                    </span>
                    <span class="file-label">Choose a file</span>
                  </span>
                  <span class="file-name" v-if="uploadedFormat">
                    {{ uploadedFormat.name }}
                  </span>
                </label>
              </div>

              <div v-if="uploadedFormatData" class="notification is-success is-light mb-4">
                <button class="delete" @click="uploadedFormatData = null"></button>
                <p>✅ Format uploaded successfully</p>
                <p class="is-size-7 mt-2">Fields detected: {{ userFormatFields.length }}</p>
              </div>

              <div v-if="uploadedFormatData" class="box mb-4">
                <p class="heading is-size-6 mb-3">Uploaded Format Preview</p>
                <div class="box has-background-dark preview-box">
                  <pre class="is-size-7 has-text-white"><code>{{ JSON.stringify(uploadedFormatData, null, 2) }}</code></pre>
                </div>
              </div>

              <div class="level">
                <div class="level-left"></div>
                <div class="level-right">
                  <div class="level-item">
                    <button 
                      @click="goToStep(2)"
                      :disabled="!uploadedFormatData"
                      class="button is-primary"
                    >
                      <span class="icon"><font-awesome-icon icon="arrow-right" /></span>
                      <span>Next: Analyze Format</span>
                    </button>
                  </div>
                </div>
              </div>
            </div>

            <!-- Step 2: Select Target -->
            <div v-show="currentStep === 2" class="step-content">
              <p class="heading mb-3">Step 2: Select Target Message Type</p>
              <p class="mb-4">Choose which Westport message type you want to map your format to.</p>

              <div class="box mb-4">
                <div class="field">
                  <label class="label">Target Westport Message Type</label>
                  <div class="control">
                    <div class="select is-fullwidth">
                      <select v-model="selectedTargetMessageType">
                        <option value="">-- Select a message type --</option>
                        <option v-for="doc in allDocuments" :key="doc.code" :value="doc.code">
                          {{ doc.code }} - {{ doc.name }}
                        </option>
                      </select>
                    </div>
                  </div>
                </div>
              </div>

              <div v-if="selectedTargetMessageType" class="box mb-4 has-background-light">
                <p class="heading is-size-6 mb-2">Selected: {{ selectedTargetMessageType }}</p>
                <p class="is-size-7">
                  {{ getSelectedMessageDetails().description || 'Loading...' }}
                </p>
              </div>

              <div class="level">
                <div class="level-left">
                  <div class="level-item">
                    <button @click="goToStep(1)" class="button">
                      <span class="icon"><font-awesome-icon icon="arrow-left" /></span>
                      <span>Back</span>
                    </button>
                  </div>
                </div>
                <div class="level-right">
                  <div class="level-item">
                    <button 
                      @click="goToStep(3)"
                      :disabled="!selectedTargetMessageType"
                      class="button is-primary"
                    >
                      <span class="icon"><font-awesome-icon icon="arrow-right" /></span>
                      <span>Next: Map Fields</span>
                    </button>
                  </div>
                </div>
              </div>
            </div>

            <!-- Step 3: Visual Field Mapping Widget (Line Drawing) -->
            <div v-show="currentStep === 3" class="step-content">
              <mapping-widget
                :message-types="messageTypes"
                :selected-target-message-type="selectedTargetMessageType"
                :user-format-fields="userFormatFields"
                :uploaded-format-data="uploadedFormatData"
                :field-mappings="fieldMappings"
                :field-transforms="fieldTransforms"
                @back="goToStep(2)"
                @next="goToStep(4)"
              />
            </div>

            <!-- Step 4: Finalize & Deploy -->
            <div v-show="currentStep === 4" class="step-content">
              <p class="heading mb-3">Step 4: Finalize & Deploy</p>
              <p class="mb-4">Your field mapping is configured! Now configure connectivity and run integration tests before production deployment.</p>

              <!-- Next Steps -->
              <div class="columns is-multiline mb-5">
                <div class="column is-12">
                  <p class="heading is-size-6 mb-4">Required Next Steps</p>
                </div>

                <!-- Step 1: Connectivity Setup -->
                <div class="column is-6">
                  <div class="card">
                    <div class="card-header card-header-step-1">
                      <p class="card-header-title has-text-white">
                        <font-awesome-icon icon="plug" class="mr-2" />
                        Step 1: Configure Connectivity
                      </p>
                    </div>
                    <div class="card-content">
                      <p class="is-size-7 mb-4">
                        Select your preferred connectivity method (REST API, HTTPS, SFTP, Email, or EDI Network) 
                        and configure the connection parameters.
                      </p>
                      <ul class="is-size-7 mb-4">
                        <li><strong>REST API:</strong> Modern JSON-based integration</li>
                        <li><strong>HTTPS POST:</strong> Secure web-based integration</li>
                        <li><strong>SFTP:</strong> File transfer for batch processing</li>
                        <li><strong>Email:</strong> Email-based message delivery</li>
                        <li><strong>EDI Network:</strong> Enterprise VAN integration</li>
                      </ul>
                      <router-link to="/connectivity-setup" class="button button-step-1 is-fullwidth">
                        <span class="icon"><font-awesome-icon icon="arrow-right" /></span>
                        <span>Go to Connectivity Setup</span>
                      </router-link>
                    </div>
                  </div>
                </div>

                <!-- Step 2: Integration Testing -->
                <div class="column is-6">
                  <div class="card">
                    <div class="card-header card-header-step-2">
                      <p class="card-header-title has-text-dark">
                        <font-awesome-icon icon="flask" class="mr-2" />
                        Step 2: Run Integration Tests
                      </p>
                    </div>
                    <div class="card-content">
                      <p class="is-size-7 mb-4">
                        Execute six mandatory test scenarios to validate your mapping and connectivity before production.
                      </p>
                      <ol class="is-size-7 mb-4">
                        <li><strong>Send Message:</strong> Verify message delivery</li>
                        <li><strong>Receive Status:</strong> Verify acknowledgments</li>
                        <li><strong>Mandatory Fields:</strong> Validate required fields</li>
                        <li><strong>Field Validation:</strong> Test transformations</li>
                        <li><strong>Error Handling:</strong> Verify error management</li>
                        <li><strong>Performance:</strong> Check processing speed</li>
                      </ol>
                      <router-link to="/integration-testing" class="button button-step-2 is-fullwidth">
                        <span class="icon"><font-awesome-icon icon="arrow-right" /></span>
                        <span>Go to Integration Testing</span>
                      </router-link>
                    </div>
                  </div>
                </div>
              </div>

              <!-- Configuration Export -->
              <div class="columns is-multiline mb-5">
                <div class="column is-12">
                  <div class="box">
                    <p class="heading is-size-6 mb-4">Save & Export Your Mapping</p>
                    <div class="columns">
                      <div class="column is-6">
                        <button 
                          @click="saveMappingConfig"
                          class="button is-success is-fullwidth"
                        >
                          <span class="icon"><font-awesome-icon icon="save" /></span>
                          <span>Save Mapping Configuration</span>
                        </button>
                        <p class="help mt-2">Save your field mapping for future reference and editing.</p>
                      </div>
                      <div class="column is-6">
                        <button 
                          @click="exportMapping"
                          :disabled="!savedMappingId"
                          class="button is-primary is-fullwidth"
                        >
                          <span class="icon"><font-awesome-icon icon="download" /></span>
                          <span>Export Configuration</span>
                        </button>
                        <p class="help mt-2">Download your configuration as JSON for integration.</p>
                      </div>
                    </div>
                    <div v-if="savedMappingId" class="notification is-success is-light mt-4">
                      <p>✅ Mapping configuration saved successfully</p>
                    </div>
                  </div>
                </div>
              </div>

              <!-- Action Buttons -->
              <div class="level mt-5">
                <div class="level-left">
                  <div class="level-item">
                    <button @click="goToStep(3)" class="button">
                      <span class="icon"><font-awesome-icon icon="arrow-left" /></span>
                      <span>Back</span>
                    </button>
                  </div>
                </div>
                <div class="level-right">
                  <div class="level-item">
                    <button 
                      @click="resetWizard"
                      class="button is-light"
                    >
                      <span class="icon"><font-awesome-icon icon="redo" /></span>
                      <span>Start New Mapping</span>
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- Message Sender Component -->
    <message-sender></message-sender>

    <!-- System Integration Link -->
    <div class="columns is-multiline mt-5">
      <div class="column is-12">
        <div class="card production-card">
          <div class="card-content">
            <div class="level">
              <div class="level-left">
                <div class="level-item">
                  <div>
                    <p class="heading">Ready for Production?</p>
                    <p class="subtitle is-6">Configure your target systems and set up message delivery</p>
                  </div>
                </div>
              </div>
              <div class="level-right">
                <div class="level-item">
                  <router-link to="/system-integration" class="button button-production">
                    <span class="icon"><span class="icon"><font-awesome-icon icon="network-wired" /></span></span>
                    <span>System Integration Setup</span>
                  </router-link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- Saved Mappings Library -->
    <div class="columns is-multiline mt-5">
      <div class="column is-12">
        <div class="card">
          <header class="card-header">
            <p class="card-header-title">
              <font-awesome-icon icon="history" class="mr-2" />
              Your Mapping Configurations
            </p>
          </header>
          <div class="card-content">
            <div v-if="savedMappings.length === 0" class="box has-background-light">
              <p class="has-text-grey">No saved mappings yet. Complete the wizard above to create one.</p>
            </div>
            <div v-else>
              <div class="table-container">
                <table class="table is-fullwidth is-hoverable">
                  <thead>
                    <tr>
                      <th>Name</th>
                      <th>Source Format</th>
                      <th>Target Type</th>
                      <th>Fields Mapped</th>
                      <th>Created</th>
                      <th>Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr v-for="mapping in savedMappings" :key="mapping.id">
                      <td><strong>{{ mapping.name }}</strong></td>
                      <td>{{ mapping.sourceFormat }}</td>
                      <td><span class="tag is-info">{{ mapping.targetMessageType }}</span></td>
                      <td>{{ mapping.fieldCount }}</td>
                      <td>{{ formatDate(mapping.createdAt) }}</td>
                      <td>
                        <div class="buttons are-small">
                          <button 
                            @click="loadMappingForEdit(mapping)"
                            class="button is-info is-light"
                            title="Edit mapping"
                          >
                            <span class="icon is-small"><font-awesome-icon icon="edit" /></span>
                          </button>
                          <button 
                            @click="downloadMappingConfig(mapping)"
                            class="button is-success is-light"
                            title="Download configuration"
                          >
                            <span class="icon is-small"><font-awesome-icon icon="download" /></span>
                          </button>
                          <button 
                            @click="deleteMapping(mapping.id)"
                            class="button is-danger is-light"
                            title="Delete mapping"
                          >
                            <span class="icon is-small"><font-awesome-icon icon="trash" /></span>
                          </button>
                        </div>
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- Documentation -->
    <div class="columns is-multiline mt-5">
      <div class="column is-12">
        <div class="card">
          <header class="card-header">
            <p class="card-header-title">
              <font-awesome-icon icon="question-circle" class="mr-2" />
              Help & Documentation
            </p>
          </header>
          <div class="card-content">
            <div class="columns">
              <div class="column is-6">
                <p class="heading">Transformation Types</p>
                <ul class="ml-3 is-size-7">
                  <li><strong>Direct:</strong> Copy value as-is</li>
                  <li><strong>Uppercase:</strong> Convert to uppercase</li>
                  <li><strong>Lowercase:</strong> Convert to lowercase</li>
                  <li><strong>Trim:</strong> Remove leading/trailing whitespace</li>
                  <li><strong>Date Format:</strong> Convert to ISO date format (YYYY-MM-DD)</li>
                  <li><strong>Custom:</strong> Apply custom transformation rule</li>
                </ul>
              </div>
              <div class="column is-6">
                <p class="heading">File Format Support</p>
                <p class="is-size-7 mb-3">
                  <strong>Supported Upload Formats:</strong> JSON, CSV, Plain Text
                </p>
                <p class="is-size-7">
                  <strong>Export Formats:</strong> JSON (configuration file), ready for integration into your mapping middleware.
                </p>
                <p class="is-size-7 mt-3">
                  For detailed field definitions and mapping rules, see the Message Templates section.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import { mapState, mapGetters } from 'vuex'
import MappingWidget from '@/components/MappingWidget.vue'
import MessageSender from '@/components/MessageSender.vue'

export default {
  name: 'SelfServiceMapping',
  components: {
    MappingWidget,
    MessageSender
  },
  data() {
    return {
      currentStep: 1,
      uploadedFormat: null,
      uploadedFormatData: null,
      userFormatFields: [],
      selectedTargetMessageType: '',
      fieldMappings: {},
      fieldTransforms: {},
      requiredFields: {},
      savedMappings: [],
      savedMappingId: null,
      testResult: null,
      lastAutoSaved: null,
      autoSaveTimer: null
    }
  },
  computed: {
    ...mapState('messages', ['messageTypes']),
    ...mapGetters('documents', ['allDocuments']),
    mappingProgress() {
      const requiredFields = this.getRequiredTargetFields()
      if (requiredFields.length === 0) return 0
      const mappedCount = this.getMappedFieldCount()
      return Math.round((mappedCount / requiredFields.length) * 100)
    }
  },
  methods: {
    handleFormatUpload(event) {
      const file = event.target.files[0]
      if (!file) return

      this.uploadedFormat = file
      const reader = new FileReader()

      reader.onload = (e) => {
        try {
          const content = e.target.result
          
          try {
            this.uploadedFormatData = JSON.parse(content)
          } catch {
            this.uploadedFormatData = this.parseCSV(content)
          }

          this.userFormatFields = Object.keys(this.uploadedFormatData)
          this.fieldMappings = {}
          this.fieldTransforms = {}
          this.requiredFields = {}

          console.log(`✅ Format uploaded: ${this.userFormatFields.length} fields detected`)
        } catch (error) {
          console.error('Error parsing file:', error)
          alert('Failed to parse file. Ensure it\'s valid JSON or CSV.')
          this.uploadedFormatData = null
        }
      }

      reader.readAsText(file)
    },
    parseCSV(csvContent) {
      const lines = csvContent.trim().split('\n')
      if (lines.length === 0) return {}

      const headers = lines[0].split(',').map(h => h.trim())
      const dataLine = lines[1]?.split(',').map(v => v.trim()) || []

      const result = {}
      headers.forEach((header, index) => {
        result[header] = dataLine[index] || ''
      })

      return result
    },
    goToStep(step) {
      this.autoSaveMapping()
      this.currentStep = step
    },
    getSelectedMessageDetails() {
      const doc = this.allDocuments.find(d => d.code === this.selectedTargetMessageType)
      if (doc) {
        return {
          name: doc.name,
          description: `${doc.name} - Category: ${doc.category}, Direction: ${doc.direction}`
        }
      }
      return {}
    },
    getAvailableTargetFields() {
      const targetMessage = this.messageTypes.find(m => m.code === this.selectedTargetMessageType)
      if (!targetMessage) return []

      const fields = []
      targetMessage.structure.segments.forEach(segment => {
        segment.fields.forEach(field => {
          fields.push(`${segment.tag}.${field.name}`)
        })
      })

      return fields.sort()
    },
    getRequiredTargetFields() {
      const targetMessage = this.messageTypes.find(m => m.code === this.selectedTargetMessageType)
      if (!targetMessage) return []

      const fields = []
      targetMessage.structure.segments.forEach(segment => {
        segment.fields.forEach(field => {
          // For this implementation, we'll consider fields in mandatory segments as required
          if (segment.mandatory) {
            fields.push(`${segment.tag}.${field.name}`)
          }
        })
      })

      return fields.sort()
    },
    getMappingSource(targetField) {
      // Find which source field maps to this target field
      for (const [sourceField, target] of Object.entries(this.fieldMappings)) {
        if (target === targetField) {
          return sourceField
        }
      }
      return null
    },
    getMappedFieldCount() {
      const requiredFields = this.getRequiredTargetFields()
      return requiredFields.filter(field => this.getMappingSource(field)).length
    },
    hasAnyMapping() {
      return Object.values(this.fieldMappings).some(v => v)
    },
    isAllFieldsMapped() {
      const requiredFields = this.getRequiredTargetFields()
      return requiredFields.every(field => this.getMappingSource(field))
    },
    saveMappingConfig() {
      if (!this.selectedTargetMessageType) {
        alert('Please select a target message type')
        return
      }

      const mapping = {
        id: Date.now(),
        name: `${this.uploadedFormat?.name || 'Custom Format'} → ${this.selectedTargetMessageType}`,
        sourceFormat: this.uploadedFormat?.name || 'Custom Format',
        targetMessageType: this.selectedTargetMessageType,
        fieldCount: this.userFormatFields.length,
        fieldMappings: { ...this.fieldMappings },
        fieldTransforms: { ...this.fieldTransforms },
        requiredFields: { ...this.requiredFields },
        sampleData: this.uploadedFormatData,
        createdAt: new Date().toISOString(),
        status: 'Active'
      }

      this.savedMappings.push(mapping)
      this.savedMappingId = mapping.id
      localStorage.setItem('selfServiceMappings', JSON.stringify(this.savedMappings))

      console.log(`✅ Mapping saved successfully`)
      alert('Mapping configuration saved successfully!')
    },
    downloadMappingConfig(mapping) {
      const config = {
        name: mapping.name,
        sourceFormat: mapping.sourceFormat,
        targetMessageType: mapping.targetMessageType,
        fieldMappings: mapping.fieldMappings,
        fieldTransforms: mapping.fieldTransforms,
        requiredFields: mapping.requiredFields,
        createdAt: mapping.createdAt,
        exportedAt: new Date().toISOString()
      }

      const dataStr = JSON.stringify(config, null, 2)
      const dataBlob = new Blob([dataStr], { type: 'application/json' })
      const url = URL.createObjectURL(dataBlob)
      const link = document.createElement('a')
      link.href = url
      link.download = `mapping_${mapping.targetMessageType}_${Date.now()}.json`
      link.click()
      URL.revokeObjectURL(url)

      console.log('✅ Mapping configuration exported')
    },
    exportMapping() {
      if (!this.savedMappingId) {
        alert('Please save the mapping first')
        return
      }

      const mapping = this.savedMappings.find(m => m.id === this.savedMappingId)
      if (mapping) {
        this.downloadMappingConfig(mapping)
      }
    },
    deleteMapping(id) {
      if (confirm('Are you sure you want to delete this mapping?')) {
        this.savedMappings = this.savedMappings.filter(m => m.id !== id)
        localStorage.setItem('selfServiceMappings', JSON.stringify(this.savedMappings))
        if (this.savedMappingId === id) {
          this.savedMappingId = null
        }
        console.log('✅ Mapping deleted')
      }
    },
    loadMappingForEdit(mapping) {
      this.selectedTargetMessageType = mapping.targetMessageType
      this.fieldMappings = { ...mapping.fieldMappings }
      this.fieldTransforms = { ...mapping.fieldTransforms }
      this.requiredFields = { ...mapping.requiredFields }
      this.uploadedFormatData = mapping.sampleData
      this.userFormatFields = Object.keys(mapping.fieldMappings)
      this.uploadedFormat = { name: mapping.sourceFormat }
      this.savedMappingId = mapping.id
      this.currentStep = 3
      window.scrollTo(0, 0)
    },
    resetWizard() {
      this.currentStep = 1
      this.uploadedFormat = null
      this.uploadedFormatData = null
      this.userFormatFields = []
      this.selectedTargetMessageType = ''
      this.fieldMappings = {}
      this.fieldTransforms = {}
      this.requiredFields = {}
      this.savedMappingId = null
      this.testResult = null
      window.scrollTo(0, 0)
    },
    formatDate(dateString) {
      return new Date(dateString).toLocaleString()
    },
    loadSavedMappings() {
      const saved = localStorage.getItem('selfServiceMappings')
      if (saved) {
        this.savedMappings = JSON.parse(saved)
      }
    },
    autoSaveMapping() {
      if (this.selectedTargetMessageType && this.userFormatFields.length > 0) {
        const draft = {
          currentStep: this.currentStep,
          uploadedFormatName: this.uploadedFormat?.name,
          uploadedFormatData: this.uploadedFormatData,
          userFormatFields: this.userFormatFields,
          selectedTargetMessageType: this.selectedTargetMessageType,
          fieldMappings: this.fieldMappings,
          fieldTransforms: this.fieldTransforms,
          requiredFields: this.requiredFields,
          savedAt: new Date().toISOString()
        }
        localStorage.setItem('mappingDraft', JSON.stringify(draft))
        this.lastAutoSaved = new Date()
        console.log('✅ Mapping draft auto-saved')
      }
    },
    loadDraftMapping() {
      const draft = localStorage.getItem('mappingDraft')
      if (draft) {
        try {
          const data = JSON.parse(draft)
          this.currentStep = data.currentStep || 1
          this.uploadedFormatData = data.uploadedFormatData
          this.userFormatFields = data.userFormatFields || []
          this.selectedTargetMessageType = data.selectedTargetMessageType || ''
          this.fieldMappings = data.fieldMappings || {}
          this.fieldTransforms = data.fieldTransforms || {}
          this.requiredFields = data.requiredFields || {}
          console.log('✅ Draft mapping loaded')
        } catch (error) {
          console.error('Failed to load draft:', error)
        }
      }
    }
  },
  async mounted() {
    console.log('📋 Loading message types...')
    const result = await this.$store.dispatch('messages/fetchMessageTypes')
    if (result.success) {
      console.log(`✅ Loaded ${this.messageTypes.length} message types`)
    } else {
      console.error('❌ Failed to load message types:', result.error)
    }

    // Document specifications loaded from centralized store
    console.log(`📚 Loaded ${this.allDocuments.length} document specifications from store`)

    this.loadSavedMappings()
    this.loadDraftMapping()
    console.log(`📚 Loaded ${this.savedMappings.length} saved mappings`)

    // Setup auto-save every 30 seconds
    this.autoSaveTimer = setInterval(() => {
      this.autoSaveMapping()
    }, 30000)
  },
  beforeUnmount() {
    // Save before leaving
    this.autoSaveMapping()
    // Clear auto-save timer
    if (this.autoSaveTimer) {
      clearInterval(this.autoSaveTimer)
    }
  }
}
</script>

<style scoped>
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

.card-header-step-1 {
  background-color: #082b3f !important;
  color: white !important;
}

.card-header-step-2 {
  background-color: #ffdd57 !important;
  color: #363636 !important;
}

.button-step-1 {
  background-color: #082b3f !important;
  border-color: #082b3f !important;
  color: white !important;
}

.button-step-1:hover {
  background-color: #0a3a52 !important;
  border-color: #0a3a52 !important;
}

.button-step-1 .icon {
  color: white !important;
}

.button-step-2 {
  background-color: #ffdd57 !important;
  border-color: #ffdd57 !important;
  color: #363636 !important;
}

.button-step-2:hover {
  background-color: #ffd93d !important;
  border-color: #ffd93d !important;
}

.button-step-2 .icon {
  color: #363636 !important;
}

.production-card {
  background-color: #0a3a52 !important;
  color: white !important;
  border: 2px solid #082b3f;
}

.production-card .heading {
  color: white !important;
}

.production-card .subtitle {
  color: rgba(255, 255, 255, 0.8) !important;
}

.button-production {
  background-color: #082b3f !important;
  border-color: #082b3f !important;
  color: white !important;
}

.button-production:hover {
  background-color: #0d3a52 !important;
  border-color: #0d3a52 !important;
}

.button-production .icon {
  color: white !important;
}

.message.is-info {
  background-color: #082b3f !important;
  color: white !important;
}

.message.is-info .message-header {
  background-color: #082b3f !important;
  color: white !important;
}

.message.is-info .message-body {
  background-color: #0a3a52 !important;
  color: white !important;
}

.self-service-mapping {
  padding: 2rem 1rem;
}

.step-content {
  animation: fadeIn 0.3s ease-in;
}

@keyframes fadeIn {
  from {
    opacity: 0;
    transform: translateY(10px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

.file-input:hover ~ .file-cta {
  background-color: #f5f5f5;
  border-color: #3273dc;
}

.file-cta {
  cursor: pointer;
}

.table-container {
  overflow-x: auto;
}

code {
  background-color: #f5f5f5;
  padding: 0.2rem 0.4rem;
  border-radius: 3px;
  font-size: 0.9em;
  font-family: 'Courier New', monospace;
}

pre {
  padding: 1rem;
  border-radius: 4px;
  overflow-x: auto;
  max-height: 300px;
}

.buttons.are-fullwidth {
  display: flex;
  gap: 0.5rem;
}

.buttons.are-fullwidth .button {
  flex: 1;
}

.buttons.are-small {
  display: flex;
  gap: 0.25rem;
}

progress {
  height: 0.75rem;
}

.notification {
  border-left: 4px solid #48c774;
}

.select {
  background-color: white;
}

.select select {
  padding: 0.375rem 0.75rem;
}

.table tbody tr:hover {
  background-color: #f5f5f5;
}

.level {
  margin-top: 2rem;
  padding-top: 1rem;
  border-top: 1px solid #f0f0f0;
}

/* Responsive */
@media (max-width: 768px) {
  .columns.is-multiline {
    margin-left: -0.75rem;
    margin-right: -0.75rem;
    margin-top: -0.75rem;
  }

  .column {
    padding: 0.75rem;
  }
}

.test-scenario-card {
  transition: all 0.3s ease;
  border-left: 4px solid #e9ecef;
}

.test-scenario-card:hover {
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
  transform: translateY(-2px);
}

.test-scenario-card.is-success {
  border-left-color: #48c774;
  background-color: #f0fdf4;
}

.test-scenario-card.is-danger {
  border-left-color: #f14668;
  background-color: #fdf4f6;
}

code {
  background-color: #f5f5f5;
  padding: 0.2rem 0.4rem;
  border-radius: 3px;
  font-family: 'Monaco', 'Menlo', monospace;
  font-size: 0.875rem;
}

pre {
  font-family: 'Monaco', 'Menlo', monospace;
  overflow-x: auto;
  white-space: pre-wrap;
  word-wrap: break-word;
}

.preview-box {
  background-color: #1e1e1e !important;
  color: #ffffff !important;
  border: 1px solid #333 !important;
}

.preview-box pre {
  color: #ffffff !important;
  background-color: transparent !important;
}

.preview-box code {
  color: #ffffff !important;
  background-color: transparent !important;
}
</style>
