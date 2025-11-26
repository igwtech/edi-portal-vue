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
                <div class="box has-background-dark">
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
                        <option v-for="msg in messageTypes" :key="msg.code" :value="msg.code">
                          {{ msg.code }} - {{ msg.name }}
                        </option>
                      </select>
                    </div>
                  </div>
                </div>
              </div>

              <div v-if="selectedTargetMessageType" class="box mb-4 has-background-light">
                <p class="heading is-size-6 mb-2">Selected: {{ selectedTargetMessageType }}</p>
                <p class="is-size-7">
                  {{ getSelectedMessageDetails().description }}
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

            <!-- Step 3: Visual Field Mapping Widget -->
            <div v-show="currentStep === 3" class="step-content">
              <p class="heading mb-3">Step 3: Map Your Fields (Drag & Drop)</p>
              <p class="mb-4">Drag fields from the left (your format) to the right (Westport required fields). All required fields must be mapped.</p>

              <div class="mapping-widget-container">
                <!-- Left Panel: Your Fields -->
                <div class="mapping-panel source-panel">
                  <div class="panel-header">
                    <p class="heading is-size-6 mb-0">
                      <font-awesome-icon icon="list" class="mr-2" />
                      Your Fields ({{ userFormatFields.length }})
                    </p>
                  </div>
                  <div class="panel-content">
                    <div class="source-fields">
                      <div 
                        v-for="field in userFormatFields"
                        :key="field"
                        @dragstart="dragStart($event, field)"
                        @dragend="dragEnd()"
                        draggable="true"
                        class="field-token source-field"
                        :class="{ 'is-mapped': fieldMappings[field] }"
                      >
                        <span class="field-name">{{ field }}</span>
                        <span class="field-value is-size-7">{{ uploadedFormatData[field] }}</span>
                        <span v-if="fieldMappings[field]" class="mapped-indicator">
                          ✓ {{ fieldMappings[field].split('.')[1] }}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>

                <!-- Right Panel: Westport Required Fields -->
                <div class="mapping-panel target-panel">
                  <div class="panel-header">
                    <p class="heading is-size-6 mb-0">
                      <font-awesome-icon icon="star" class="mr-2 has-text-warning" />
                      Required Fields ({{ getRequiredTargetFields().length }})
                    </p>
                  </div>
                  <div class="panel-content">
                    <div class="target-fields">
                      <div 
                        v-for="field in getRequiredTargetFields()"
                        :key="field"
                        @dragover="dragOver($event)"
                        @drop="dragDrop($event, field)"
                        @dragleave="dragLeave($event)"
                        class="field-drop-zone target-field"
                        :class="{ 
                          'is-mapped': getMappingSource(field), 
                          'is-drag-over': dragOverField === field,
                          'is-error': false
                        }"
                      >
                        <div class="field-label">
                          <span class="field-name">{{ field.split('.')[1] }}</span>
                          <span class="field-segment is-size-7">{{ field.split('.')[0] }}</span>
                        </div>
                        
                        <div v-if="getMappingSource(field)" class="mapping-info">
                          <div class="mapped-field-info">
                            <span class="mapped-source">{{ getMappingSource(field) }}</span>
                            <div class="transform-rule" v-if="fieldTransforms[getMappingSource(field)]">
                              <span class="tag is-small is-info">
                                {{ fieldTransforms[getMappingSource(field)] }}
                              </span>
                            </div>
                          </div>
                          <button 
                            @click="unmapField(field)"
                            class="button is-small is-danger is-light"
                            title="Unmap this field"
                          >
                            <span class="icon is-small"><font-awesome-icon icon="trash" /></span>
                          </button>
                        </div>
                        <div v-else class="empty-drop-zone">
                          <span class="icon"><font-awesome-icon icon="arrows-alt" /></span>
                          <p class="is-size-7">Drop field here</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <!-- Mapping Status -->
              <div class="mapping-status-container mt-4">
                <div class="box">
                  <div class="level mb-3">
                    <div class="level-left">
                      <div class="level-item">
                        <p class="heading is-size-6">
                          <font-awesome-icon 
                            :icon="mappingProgress === 100 ? 'check-circle' : 'circle'"
                            :class="mappingProgress === 100 ? 'has-text-success' : 'has-text-warning'"
                            class="mr-2"
                          />
                          Mapping Progress
                        </p>
                      </div>
                    </div>
                    <div class="level-right">
                      <div class="level-item">
                        <p class="heading is-size-6">{{ mappingProgress }}%</p>
                      </div>
                    </div>
                  </div>
                  <progress class="progress is-success" :value="mappingProgress" max="100"></progress>
                  <p class="is-size-7 has-text-grey mt-2">
                    {{ getMappedFieldCount() }} / {{ getRequiredTargetFields().length }} required fields mapped
                  </p>
                </div>
              </div>

              <!-- Transformation Rules -->
              <div v-if="hasAnyMapping()" class="transformation-config mt-4">
                <div class="box">
                  <p class="heading is-size-6 mb-3">Transformation Rules (Optional)</p>
                  <div class="transformation-rules">
                    <div 
                      v-for="field in userFormatFields.filter(f => fieldMappings[f])" 
                      :key="field"
                      class="rule-config"
                    >
                      <div class="level mb-2">
                        <div class="level-left">
                          <div class="level-item">
                            <span class="field-name has-text-weight-bold">{{ field }}</span>
                            <span class="arrow-icon">→</span>
                            <span class="field-name has-text-info">{{ fieldMappings[field].split('.')[1] }}</span>
                          </div>
                        </div>
                        <div class="level-right">
                          <div class="level-item">
                            <div class="select is-small">
                              <select v-model="fieldTransforms[field]">
                                <option value="direct">Direct</option>
                                <option value="uppercase">Uppercase</option>
                                <option value="lowercase">Lowercase</option>
                                <option value="trim">Trim</option>
                                <option value="date">Date Format</option>
                                <option value="custom">Custom</option>
                              </select>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div class="level mt-5">
                <div class="level-left">
                  <div class="level-item">
                    <button @click="goToStep(2)" class="button">
                      <span class="icon"><font-awesome-icon icon="arrow-left" /></span>
                      <span>Back</span>
                    </button>
                  </div>
                </div>
                <div class="level-right">
                  <div class="level-item">
                    <button 
                      @click="goToStep(4)"
                      :disabled="mappingProgress !== 100"
                      class="button is-primary"
                      :title="mappingProgress === 100 ? 'All fields mapped!' : 'Please map all required fields first'"
                    >
                      <span class="icon"><font-awesome-icon icon="arrow-right" /></span>
                      <span>Next: Test & Export</span>
                    </button>
                  </div>
                </div>
              </div>
            </div>

            <!-- Step 4: Test & Export -->
            <div v-show="currentStep === 4" class="step-content">
              <p class="heading mb-3">Step 4: Test and Export Mapping Configuration</p>
              <p class="mb-4">Test your mapping with the uploaded sample data and export the configuration for use in your system.</p>

              <div class="columns">
                <div class="column is-6">
                  <div class="box mb-4">
                    <p class="heading is-size-6 mb-3">Test Mapping</p>
                    <p class="is-size-7 mb-3">Click "Test Mapping" to validate your configuration with sample data.</p>
                    <button 
                      @click="testMapping"
                      class="button is-info is-fullwidth"
                    >
                      <span class="icon"><font-awesome-icon icon="vial" /></span>
                      <span>Run Test</span>
                    </button>
                  </div>

                  <div v-if="testResult" class="box mb-4">
                    <div v-if="testResult.success" class="message is-success">
                      <div class="message-header">
                        <p>✅ Test Passed</p>
                      </div>
                      <div class="message-body">
                        <p class="is-size-7">{{ testResult.fieldsTransformed }} fields successfully transformed</p>
                      </div>
                    </div>
                    <div v-else class="message is-danger">
                      <div class="message-header">
                        <p>❌ Test Failed</p>
                      </div>
                      <div class="message-body">
                        <p class="is-size-7">{{ testResult.error }}</p>
                      </div>
                    </div>
                  </div>
                </div>

                <div class="column is-6">
                  <div class="box mb-4">
                    <p class="heading is-size-6 mb-3">Save & Export</p>
                    <p class="is-size-7 mb-3">Save your mapping configuration for future use and export it for integration.</p>
                    <div class="buttons are-fullwidth">
                      <button 
                        @click="saveMappingConfig"
                        class="button is-success"
                      >
                        <span class="icon"><font-awesome-icon icon="save" /></span>
                        <span>Save</span>
                      </button>
                      <button 
                        @click="exportMapping"
                        :disabled="!savedMappingId"
                        class="button is-primary"
                      >
                        <span class="icon"><font-awesome-icon icon="download" /></span>
                        <span>Export</span>
                      </button>
                    </div>
                  </div>

                  <div v-if="savedMappingId" class="box has-background-success-light">
                    <p class="heading is-size-6 mb-2">✅ Mapping Saved</p>
                    <p class="is-size-7">Your configuration has been saved and is ready for export.</p>
                  </div>
                </div>
              </div>

              <div class="level mt-4">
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
import { mapState } from 'vuex'

export default {
  name: 'SelfServiceMapping',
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
      draggedField: null,
      dragOverField: null
    }
  },
  computed: {
    ...mapState('messages', ['messageTypes']),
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
      this.currentStep = step
    },
    getSelectedMessageDetails() {
      const msg = this.messageTypes.find(m => m.code === this.selectedTargetMessageType)
      return msg || {}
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
    // Drag and Drop Methods
    dragStart(event, field) {
      this.draggedField = field
      event.dataTransfer.effectAllowed = 'move'
      event.dataTransfer.setData('text/plain', field)
      event.target.style.opacity = '0.7'
    },
    dragEnd() {
      this.draggedField = null
      this.dragOverField = null
      document.querySelectorAll('.source-field').forEach(el => {
        el.style.opacity = '1'
      })
    },
    dragOver(event) {
      event.preventDefault()
      event.dataTransfer.dropEffect = 'move'
    },
    dragLeave(event) {
      if (event.target.classList.contains('field-drop-zone')) {
        this.dragOverField = null
      }
    },
    dragDrop(event, targetField) {
      event.preventDefault()
      const sourceField = event.dataTransfer.getData('text/plain')
      
      if (sourceField && targetField) {
        // Map the source field to target
        this.fieldMappings[sourceField] = targetField
        
        // Initialize transformation if not already set
        if (!this.fieldTransforms[sourceField]) {
          this.fieldTransforms[sourceField] = 'direct'
        }

        console.log(`✓ Mapped: ${sourceField} → ${targetField}`)
        this.dragOverField = null
      }
    },
    unmapField(targetField) {
      // Find and remove the mapping for this target field
      for (const [sourceField, target] of Object.entries(this.fieldMappings)) {
        if (target === targetField) {
          delete this.fieldMappings[sourceField]
          console.log(`✗ Unmapped: ${sourceField}`)
          break
        }
      }
    },
    removeFieldMapping(field) {
      delete this.fieldMappings[field]
      delete this.fieldTransforms[field]
      delete this.requiredFields[field]
      this.userFormatFields = this.userFormatFields.filter(f => f !== field)
    },
    isAllFieldsMapped() {
      const requiredFields = this.getRequiredTargetFields()
      return requiredFields.every(field => this.getMappingSource(field))
    },
    testMapping() {
      if (!this.selectedTargetMessageType) {
        alert('Please select a target message type')
        return
      }

      try {
        console.log('🧪 Testing mapping with sample data...')

        const transformedData = {}
        let fieldsTransformed = 0

        this.userFormatFields.forEach(sourceField => {
          const targetField = this.fieldMappings[sourceField]
          const transform = this.fieldTransforms[sourceField]

          if (targetField && this.uploadedFormatData[sourceField] !== undefined) {
            let value = this.uploadedFormatData[sourceField]

            switch (transform) {
              case 'uppercase':
                value = String(value).toUpperCase()
                break
              case 'lowercase':
                value = String(value).toLowerCase()
                break
              case 'trim':
                value = String(value).trim()
                break
              case 'date':
                value = new Date(value).toISOString().split('T')[0]
                break
            }

            transformedData[targetField] = value
            fieldsTransformed++
          }
        })

        this.testResult = {
          success: true,
          fieldsTransformed,
          transformedData
        }

        console.log(`✅ Test passed: ${fieldsTransformed} fields transformed`)
      } catch (error) {
        this.testResult = {
          success: false,
          error: error.message
        }
        console.error('❌ Test failed:', error)
      }
    },
    saveMappingConfig() {
      if (!this.selectedTargetMessageType) {
        alert('Please select a target message type')
        return
      }

      if (!this.isAllFieldsMapped()) {
        alert('Please map all fields before saving')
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

    this.loadSavedMappings()
    console.log(`📚 Loaded ${this.savedMappings.length} saved mappings`)
  }
}
</script>

<style scoped>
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

/* Drag and Drop Widget Styles */
.mapping-widget-container {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 2rem;
  margin: 2rem 0;
  min-height: 500px;
}

.mapping-panel {
  display: flex;
  flex-direction: column;
  border: 2px solid #e9ecef;
  border-radius: 8px;
  background-color: #f8f9fa;
  overflow: hidden;
}

.panel-header {
  padding: 1rem;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
  border-bottom: 2px solid #e9ecef;
}

.source-panel .panel-header {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
}

.target-panel .panel-header {
  background: linear-gradient(135deg, #f093fb 0%, #f5576c 100%);
}

.panel-content {
  flex: 1;
  overflow-y: auto;
  padding: 1rem;
}

.source-fields,
.target-fields {
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
}

/* Source Fields (Your Fields) */
.field-token {
  padding: 0.75rem;
  background: white;
  border: 2px solid #e9ecef;
  border-radius: 6px;
  cursor: grab;
  transition: all 0.2s ease;
  user-select: none;
}

.field-token:hover {
  border-color: #667eea;
  box-shadow: 0 2px 8px rgba(102, 126, 234, 0.2);
  transform: translateY(-2px);
}

.field-token:active {
  cursor: grabbing;
}

.field-token.is-mapped {
  background-color: #e8f5e9;
  border-color: #4caf50;
}

.source-field {
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
}

.field-name {
  font-weight: 600;
  font-size: 0.95rem;
  color: #363636;
}

.field-value {
  color: #7a7a7a;
  font-style: italic;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.mapped-indicator {
  display: inline-block;
  padding: 0.25rem 0.5rem;
  background-color: #4caf50;
  color: white;
  border-radius: 3px;
  font-size: 0.75rem;
  font-weight: 600;
}

/* Target Fields (Required Westport Fields) */
.field-drop-zone {
  padding: 1rem;
  background: white;
  border: 2px dashed #ccc;
  border-radius: 6px;
  transition: all 0.2s ease;
  min-height: 80px;
  display: flex;
  flex-direction: column;
  justify-content: center;
  gap: 0.5rem;
}

.field-drop-zone:hover {
  border-color: #667eea;
  background-color: #f5f7ff;
}

.field-drop-zone.is-drag-over {
  border-color: #667eea;
  background-color: #e8eaf6;
  border-style: solid;
  box-shadow: inset 0 0 8px rgba(102, 126, 234, 0.2);
}

.field-drop-zone.is-mapped {
  border-color: #4caf50;
  background-color: #f1f8f5;
  border-style: solid;
}

.field-label {
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.field-label .field-name {
  font-weight: 600;
  color: #363636;
}

.field-segment {
  display: inline-block;
  padding: 0.25rem 0.5rem;
  background-color: #e9ecef;
  border-radius: 3px;
  color: #7a7a7a;
  font-weight: 500;
}

.empty-drop-zone {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 0.5rem;
  color: #bbb;
}

.empty-drop-zone .icon {
  font-size: 1.5rem;
}

.mapping-info {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding-top: 0.5rem;
  border-top: 1px solid #e9ecef;
}

.mapped-field-info {
  flex: 1;
  display: flex;
  align-items: center;
  gap: 0.5rem;
}

.mapped-source {
  display: inline-block;
  padding: 0.25rem 0.75rem;
  background-color: #667eea;
  color: white;
  border-radius: 4px;
  font-size: 0.85rem;
  font-weight: 600;
  white-space: nowrap;
}

.transform-rule {
  display: inline-block;
}

/* Mapping Status */
.mapping-status-container {
  margin: 1.5rem 0;
}

.mapping-status-container .box {
  background-color: #f8f9fa;
  border: 1px solid #e9ecef;
}

progress {
  height: 1rem;
  border-radius: 4px;
}

/* Transformation Config */
.transformation-config {
  border: 1px solid #e9ecef;
  border-radius: 6px;
}

.transformation-rules {
  display: flex;
  flex-direction: column;
  gap: 1rem;
}

.rule-config {
  padding: 0.75rem;
  background-color: #f8f9fa;
  border-radius: 4px;
  border-left: 4px solid #667eea;
}

.rule-config .level {
  margin: 0;
  padding: 0;
  border: none;
}

.rule-config .field-name {
  display: inline;
  padding: 0.25rem 0.5rem;
  background-color: #e9ecef;
  border-radius: 3px;
  font-size: 0.85rem;
}

.rule-config .arrow-icon {
  margin: 0 0.5rem;
  color: #bbb;
}

/* Responsive */
@media (max-width: 768px) {
  .mapping-widget-container {
    grid-template-columns: 1fr;
    gap: 1rem;
    min-height: auto;
  }

  .field-token,
  .field-drop-zone {
    min-width: 100%;
  }

  .panel-content {
    min-height: 300px;
  }
}
</style>
