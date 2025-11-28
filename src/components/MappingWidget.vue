<template>
  <div class="mapping-widget">
    <!-- Loading Overlay -->
    <div v-if="isLoading" class="loading-overlay">
      <div class="loading-spinner">
        <div class="spinner"></div>
        <p>Loading mapping fields...</p>
      </div>
    </div>

    <p class="heading mb-3">Step 3: Draw Mapping Lines</p>
    <p class="mb-4">Click a field on the left, then click a required field on the right to draw a connecting line. Click a line to edit rules or remove the mapping.</p>

    <div class="mapping-widget-container">
      <!-- SVG Canvas for Drawing Lines (drawn on top) -->
      <svg class="mapping-lines-canvas" ref="mappingCanvas" :width="containerWidth" :height="containerHeight" preserveAspectRatio="none">
        <!-- Lines will be drawn here -->
        <g id="lines-group">
          <line 
            v-for="(line, index) in mappingLines"
            :key="`line-${index}`"
            :x1="line.x1" 
            :y1="line.y1" 
            :x2="line.x2" 
            :y2="line.y2"
            class="mapping-line"
            :class="{ 
              'is-active': selectedLineIndex === index,
              'is-dimmed': shouldDimLine(index)
            }"
            @click="selectLine(index)"
            @mouseover="hoverLineIndex = index"
            @mouseout="hoverLineIndex = null"
          />
        </g>
      </svg>

      <!-- Left Panel: Your Fields -->
      <div class="mapping-panel source-panel" ref="sourcePanel">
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
              :key="`source-${field}`"
              :ref="`source-${field}`"
              class="field-node source-field"
              :class="{ 
                'is-selected': selectedSourceField === field,
                'is-mapped': fieldMappings[field],
                'is-dimmed': shouldDimSourceField(field),
                'is-highlighted': isHighlightedSourceField(field)
              }"
              @click="selectSourceField(field)"
            >
              <div class="field-content">
                <span class="field-name">{{ field }}</span>
                <span class="field-value is-size-7">{{ uploadedFormatData[field] }}</span>
              </div>
              <div class="field-connector left-connector"></div>
              <div v-if="fieldMappings[field]" class="mapped-badge">✓</div>
            </div>
          </div>
        </div>
      </div>

      <!-- Middle + Right Wrapper Container -->
      <div class="middle-right-wrapper">
        <!-- Middle Panel: Rules Editor -->
        <div class="mapping-panel rules-panel" v-if="selectedLineIndex !== null">
          <div class="panel-header">
            <div class="header-content">
              <p class="heading is-size-6 mb-0">
                <font-awesome-icon icon="sliders" class="mr-2" />
                Mapping Rules
              </p>
            </div>
            <button class="button is-white is-small" @click="selectedLineIndex = null" title="Close rules editor">
              <span class="icon is-small"><font-awesome-icon icon="times" /></span>
            </button>
          </div>
          <div class="panel-content">
            <div v-if="currentMapping" class="rule-editor">
              <div class="mapping-info mb-4">
                <p class="is-size-7 mb-1"><strong>Source Field:</strong></p>
                <p class="is-size-6 has-text-info has-text-weight-bold">{{ currentMapping.source }}</p>
                <p class="is-size-7 mb-1 mt-2"><strong>Target Field:</strong></p>
                <p class="is-size-6 has-text-success has-text-weight-bold">{{ currentMapping.target }}</p>
              </div>

              <div class="divider"></div>

              <!-- Transformation Rules Section -->
              <div class="field mb-4">
                <label class="label is-size-7">
                  <font-awesome-icon icon="magic" class="mr-1" />
                  Transformation Rule
                </label>
                <div class="select is-fullwidth is-small">
                  <select v-model="fieldTransforms[currentMapping.source]">
                    <option value="direct">Direct (no transformation)</option>
                    <optgroup label="Text Operations">
                      <option value="uppercase">UPPERCASE</option>
                      <option value="lowercase">lowercase</option>
                      <option value="capitalize">Capitalize</option>
                      <option value="trim">Trim whitespace</option>
                      <option value="reverse">Reverse</option>
                      <option value="replace">Find & Replace</option>
                      <option value="regex">Regular Expression</option>
                    </optgroup>
                    <optgroup label="Type Conversion">
                      <option value="tostring">Convert to String</option>
                      <option value="tonumber">Convert to Number</option>
                      <option value="toboolean">Convert to Boolean</option>
                    </optgroup>
                    <optgroup label="Date & Time">
                      <option value="date">Date Format</option>
                      <option value="timestamp">Unix Timestamp</option>
                      <option value="dateparse">Parse Date</option>
                    </optgroup>
                    <optgroup label="Advanced">
                      <option value="concat">Concatenate Fields</option>
                      <option value="substring">Extract Substring</option>
                      <option value="split">Split String</option>
                      <option value="json">JSON Parsing</option>
                      <option value="hash">Hash/Encrypt</option>
                      <option value="custom">Custom JavaScript</option>
                    </optgroup>
                  </select>
                </div>
              </div>

              <!-- Configuration Options Based on Selected Rule -->
              <div v-if="fieldTransforms[currentMapping.source] === 'replace'" class="field mb-3">
                <label class="label is-size-7">Find & Replace</label>
                <div class="field-group">
                  <input 
                    type="text" 
                    class="input is-small mb-2" 
                    placeholder="Find text"
                    :value="ruleConfig[currentMapping.source]?.find || ''"
                    @input="(e) => { ruleConfig[currentMapping.source] = ruleConfig[currentMapping.source] || {}; ruleConfig[currentMapping.source].find = e.target.value }"
                  />
                  <input 
                    type="text" 
                    class="input is-small" 
                    placeholder="Replace with"
                    :value="ruleConfig[currentMapping.source]?.replace || ''"
                    @input="(e) => { ruleConfig[currentMapping.source] = ruleConfig[currentMapping.source] || {}; ruleConfig[currentMapping.source].replace = e.target.value }"
                  />
                </div>
              </div>

              <div v-if="fieldTransforms[currentMapping.source] === 'regex'" class="field mb-3">
                <label class="label is-size-7">Regular Expression</label>
                <input 
                  type="text" 
                  class="input is-small mb-2" 
                  placeholder="Pattern (e.g., /\d+/)"
                  :value="ruleConfig[currentMapping.source]?.pattern || ''"
                  @input="(e) => { ruleConfig[currentMapping.source] = ruleConfig[currentMapping.source] || {}; ruleConfig[currentMapping.source].pattern = e.target.value }"
                />
                <p class="help is-size-7">Use standard JavaScript regex syntax</p>
              </div>

              <div v-if="fieldTransforms[currentMapping.source] === 'date'" class="field mb-3">
                <label class="label is-size-7">Date Format</label>
                <div class="select is-fullwidth is-small">
                  <select>
                    <option>YYYY-MM-DD</option>
                    <option>DD/MM/YYYY</option>
                    <option>MM/DD/YYYY</option>
                    <option>YYYY-MM-DD HH:mm:ss</option>
                    <option>ISO 8601</option>
                  </select>
                </div>
              </div>

              <div v-if="fieldTransforms[currentMapping.source] === 'substring'" class="field mb-3">
                <label class="label is-size-7">Substring Parameters</label>
                <div class="field-group">
                  <input 
                    type="number" 
                    class="input is-small mb-2" 
                    placeholder="Start position (0-based)"
                    min="0"
                  />
                  <input 
                    type="number" 
                    class="input is-small" 
                    placeholder="Length (optional)"
                    min="0"
                  />
                </div>
              </div>

              <div v-if="fieldTransforms[currentMapping.source] === 'concat'" class="field mb-3">
                <label class="label is-size-7">Concatenate Fields</label>
                <textarea 
                  class="textarea is-small" 
                  placeholder="Select fields to concatenate with separator"
                  rows="3"
                ></textarea>
              </div>

              <div v-if="fieldTransforms[currentMapping.source] === 'custom'" class="field mb-3">
                <label class="label is-size-7">Custom JavaScript Expression</label>
                <textarea 
                  class="textarea is-small is-family-monospace" 
                  placeholder="function transform(value, field, allData) {&#10;  return value.toUpperCase();&#10;}"
                  v-model="customRules[currentMapping.source]"
                  rows="5"
                ></textarea>
                <p class="help is-size-7 mt-2">
                  Parameters: <code>value</code> (field value), <code>field</code> (field name), <code>allData</code> (all source data)
                </p>
              </div>

              <!-- Validation Options -->
              <div class="field mb-3">
                <label class="label is-size-7">
                  <font-awesome-icon icon="check-circle" class="mr-1" />
                  Validation Rules
                </label>
                <div class="checkbox">
                  <label>
                    <input 
                      type="checkbox" 
                      :checked="ruleValidation[currentMapping.source]?.required || false"
                      @change="(e) => { ruleValidation[currentMapping.source] = ruleValidation[currentMapping.source] || {}; ruleValidation[currentMapping.source].required = e.target.checked }"
                    />
                    Required field
                  </label>
                </div>
                <div class="checkbox">
                  <label>
                    <input 
                      type="checkbox" 
                      :checked="ruleValidation[currentMapping.source]?.maxLength || false"
                      @change="(e) => { ruleValidation[currentMapping.source] = ruleValidation[currentMapping.source] || {}; ruleValidation[currentMapping.source].maxLength = e.target.checked }"
                    />
                    Max length
                  </label>
                  <input 
                    type="number" 
                    class="input is-small" 
                    placeholder="characters"
                    :value="ruleValidation[currentMapping.source]?.maxLengthValue || ''"
                    @input="(e) => { ruleValidation[currentMapping.source] = ruleValidation[currentMapping.source] || {}; ruleValidation[currentMapping.source].maxLengthValue = e.target.value }"
                    style="width: 100px; margin-left: 0.5rem;"
                  />
                </div>
                <div class="checkbox">
                  <label>
                    <input 
                      type="checkbox" 
                      :checked="ruleValidation[currentMapping.source]?.pattern || false"
                      @change="(e) => { ruleValidation[currentMapping.source] = ruleValidation[currentMapping.source] || {}; ruleValidation[currentMapping.source].pattern = e.target.checked }"
                    />
                    Pattern match
                  </label>
                  <input 
                    type="text" 
                    class="input is-small" 
                    placeholder="regex pattern"
                    :value="ruleValidation[currentMapping.source]?.patternValue || ''"
                    @input="(e) => { ruleValidation[currentMapping.source] = ruleValidation[currentMapping.source] || {}; ruleValidation[currentMapping.source].patternValue = e.target.value }"
                    style="width: 100%; margin-top: 0.25rem;"
                  />
                </div>
              </div>

              <!-- Default Value -->
              <div class="field mb-4">
                <label class="label is-size-7">Default Value (if empty)</label>
                <input 
                  type="text" 
                  class="input is-small" 
                  placeholder="Leave empty to use original value"
                  :value="ruleDefaults[currentMapping.source]?.value || ''"
                  @input="(e) => { ruleDefaults[currentMapping.source] = ruleDefaults[currentMapping.source] || {}; ruleDefaults[currentMapping.source].value = e.target.value }"
                />
              </div>

              <div class="divider"></div>

              <!-- Action Buttons -->
              <div class="buttons are-small">
                <button @click="removeMappingFromRule" class="button is-danger is-fullwidth">
                  <span class="icon is-small"><font-awesome-icon icon="trash" /></span>
                  <span>Remove Mapping</span>
                </button>
              </div>
            </div>
            <div v-else class="has-text-centered has-text-grey mt-5">
              <p class="is-size-7">Click a line to edit its rules</p>
            </div>
          </div>
        </div>

        <!-- Blank Placeholder when no rules selected -->
        <div class="mapping-panel rules-panel blank-placeholder" v-else>
          <div class="panel-header">
            <div class="header-content">
              <p class="heading is-size-6 mb-0">
                <font-awesome-icon icon="sliders" class="mr-2" />
                Mapping Rules
              </p>
            </div>
          </div>
          <div class="panel-content">
            <div class="has-text-centered has-text-grey mt-5">
              <p class="is-size-7">Click a line to edit its rules</p>
            </div>
          </div>
        </div>

        <!-- Right Panel: Westport Required Fields -->
        <div class="mapping-panel target-panel" ref="targetPanel">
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
              :key="`target-${field}`"
              :ref="`target-${field}`"
              class="field-node target-field"
              :class="{ 
                'is-selected': selectedTargetField === field,
                'is-mapped': getMappingSource(field),
                'is-dimmed': shouldDimField(field),
                'is-highlighted': isHighlightedField(field)
              }"
              @click="selectTargetField(field)"
            >
              <div class="field-connector right-connector"></div>
              <div class="field-content">
                <span class="field-segment is-size-7">{{ field.split('.')[0] }}</span>
                <span class="field-name">{{ field.split('.')[1] }}</span>
              </div>
              <div v-if="getMappingSource(field)" class="mapped-from">
                {{ getMappingSource(field) }}
              </div>
            </div>
          </div>
        </div>
      </div>
      </div>
    </div>

    <!-- Instructions -->
    <div class="instruction-box mt-4">
      <p class="is-size-7">
        <strong>How to map:</strong> Click a field on the left, then click a required field on the right to draw a line. 
        Click the line to edit rules or remove the mapping. You can map as many or as few fields as needed before proceeding.
      </p>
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

    <div class="level mt-5">
      <div class="level-left">
        <div class="level-item">
          <button @click="$emit('back')" class="button">
            <span class="icon"><font-awesome-icon icon="arrow-left" /></span>
            <span>Back</span>
          </button>
        </div>
      </div>
      <div class="level-right">
        <div class="level-item">
          <button 
            @click="$emit('next')"
            class="button is-primary"
            :title="mappingProgress === 100 ? 'All fields mapped!' : `${getMappedFieldCount()} of ${getRequiredTargetFields().length} fields mapped`"
          >
            <span class="icon"><font-awesome-icon icon="arrow-right" /></span>
            <span>Next: Test & Export</span>
          </button>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import { mapGetters } from 'vuex'

export default {
  name: 'MappingWidget',
  props: {
    messageTypes: {
      type: Array,
      required: true
    },
    selectedTargetMessageType: {
      type: String,
      required: true
    },
    userFormatFields: {
      type: Array,
      required: true
    },
    uploadedFormatData: {
      type: Object,
      required: false,
      default: () => ({})
    },
    fieldMappings: {
      type: Object,
      required: true
    },
    fieldTransforms: {
      type: Object,
      required: true
    }
  },
  data() {
    return {
      selectedSourceField: null,
      selectedTargetField: null,
      selectedLineIndex: null,
      hoverLineIndex: null,
      mappingLines: [],
      containerWidth: 0,
      containerHeight: 0,
      customRules: {},
      ruleConfig: {},
      ruleValidation: {},
      ruleDefaults: {},
      isLoading: true
    }
  },
  mounted() {
    this.updateContainerSize()
    window.addEventListener('resize', this.updateContainerSize)
    // Use a watcher to initialize lines when DOM is ready
    this.waitForTargetFieldsAndInitialize()
  },
  beforeUnmount() {
    window.removeEventListener('resize', this.updateContainerSize)
  },
  computed: {
    mappingProgress() {
      const requiredFields = this.getRequiredTargetFields()
      if (requiredFields.length === 0) return 0
      const mappedCount = this.getMappedFieldCount()
      return Math.round((mappedCount / requiredFields.length) * 100)
    },
    currentMapping() {
      if (this.selectedLineIndex !== null && this.mappingLines[this.selectedLineIndex]) {
        return this.mappingLines[this.selectedLineIndex]
      }
      return null
    }
  },
  methods: {
    updateContainerSize() {
      this.$nextTick(() => {
        const container = this.$refs.mappingCanvas?.parentElement
        if (container) {
          this.containerWidth = container.offsetWidth
          this.containerHeight = container.offsetHeight
        }
      })
    },
    waitForTargetFieldsAndInitialize() {
      // Poll for target field elements in the DOM
      const maxAttempts = 50 // Try for up to 5 seconds (50 * 100ms)
      let attempts = 0
      
      const checkInterval = setInterval(() => {
        attempts++
        const requiredFields = this.getRequiredTargetFields()
        
        if (requiredFields.length === 0) {
          clearInterval(checkInterval)
          this.isLoading = false
          return
        }
        
        // Check if all target field elements exist in DOM
        let allFieldsPresent = true
        for (const field of requiredFields) {
          const element = this.$refs[`target-${field}`]?.[0]
          if (!element || !element.offsetParent) { // offsetParent check ensures element is visible
            allFieldsPresent = false
            break
          }
        }
        
        if (allFieldsPresent) {
          console.log(`✓ All ${requiredFields.length} target fields are ready in DOM`)
          clearInterval(checkInterval)
          this.$nextTick(() => {
            setTimeout(() => {
              this.initializeMappingLinesFromProps()
              this.isLoading = false
              console.log(`✓ Mapping lines initialized (${this.mappingLines.length} lines)`)
            }, 100)
          })
        } else if (attempts >= maxAttempts) {
          console.warn(`Failed to load all target fields after ${maxAttempts} attempts`)
          clearInterval(checkInterval)
          this.isLoading = false
          this.initializeMappingLinesFromProps() // Try anyway
        }
      }, 100) // Check every 100ms
    },
    initializeMappingLinesFromProps() {
      // Convert pre-configured fieldMappings into visible mappingLines
      if (this.fieldMappings && Object.keys(this.fieldMappings).length > 0) {
        Object.entries(this.fieldMappings).forEach(([sourceField, targetField]) => {
          if (sourceField && targetField) {
            this.drawMappingLine(sourceField, targetField)
          }
        })
        console.log(`Initialized ${this.mappingLines.length} mapping lines from props`)
      }
    },
    getRequiredTargetFields() {
      // Try to get structure from store first
      const messageStructure = this.$store.getters['documents/getMessageStructure'](this.selectedTargetMessageType)
      if (messageStructure) {
        const fields = []
        messageStructure.structure.segments.forEach(segment => {
          segment.fields.forEach(field => {
            // Consider fields in mandatory segments as required
            if (segment.mandatory) {
              fields.push(`${segment.tag}.${field.name}`)
            }
          })
        })
        return fields.sort()
      }

      // Fallback to messageTypes prop if no store structure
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
    // Line Drawing Methods
    selectSourceField(field) {
      this.selectedSourceField = this.selectedSourceField === field ? null : field
      if (this.selectedSourceField && this.selectedTargetField) {
        this.createMapping()
      }
    },
    selectTargetField(field) {
      this.selectedTargetField = this.selectedTargetField === field ? null : field
      if (this.selectedSourceField && this.selectedTargetField) {
        this.createMapping()
      }
    },
    createMapping() {
      const sourceField = this.selectedSourceField
      const targetField = this.selectedTargetField

      if (sourceField && targetField) {
        // Create mapping (Vue 3: direct assignment)
        this.fieldMappings[sourceField] = targetField
        
        // Initialize transformation if not already set
        if (!this.fieldTransforms[sourceField]) {
          this.fieldTransforms[sourceField] = 'direct'
        }

        // Draw the line
        this.drawMappingLine(sourceField, targetField)

        console.log(`✓ Mapped: ${sourceField} → ${targetField}`)

        // Reset selection
        this.selectedSourceField = null
        this.selectedTargetField = null
      }
    },
    drawMappingLine(sourceField, targetField) {
      this.$nextTick(() => {
        try {
          const sourceEl = this.$refs[`source-${sourceField}`]?.[0]
          const targetEl = this.$refs[`target-${targetField}`]?.[0]

          console.log(`Drawing line: ${sourceField} → ${targetField}`)
          console.log(`Source element found:`, !!sourceEl)
          console.log(`Target element found:`, !!targetEl)
          console.log(`Canvas bounds:`, this.$refs.mappingCanvas?.getBoundingClientRect())

          if (sourceEl && targetEl && this.$refs.mappingCanvas) {
            const sourceBounds = sourceEl.getBoundingClientRect()
            const targetBounds = targetEl.getBoundingClientRect()
            const canvasBounds = this.$refs.mappingCanvas.getBoundingClientRect()

            const x1 = sourceBounds.right - canvasBounds.left
            const y1 = sourceBounds.top - canvasBounds.top + sourceBounds.height / 2
            const x2 = targetBounds.left - canvasBounds.left
            const y2 = targetBounds.top - canvasBounds.top + targetBounds.height / 2

            console.log(`Line coordinates: (${x1}, ${y1}) → (${x2}, ${y2})`)

            // Check if line already exists
            const existingLineIndex = this.mappingLines.findIndex(
              line => Math.abs(line.x1 - x1) < 5 && Math.abs(line.y1 - y1) < 5 && 
                       Math.abs(line.x2 - x2) < 5 && Math.abs(line.y2 - y2) < 5
            )

            if (existingLineIndex === -1) {
              // Add new line
              this.mappingLines.push({ x1, y1, x2, y2, source: sourceField, target: targetField })
              console.log(`Line added. Total lines: ${this.mappingLines.length}`)
            }
          } else {
            console.error('Missing elements:', {
              sourceEl: !!sourceEl,
              targetEl: !!targetEl,
              canvas: !!this.$refs.mappingCanvas
            })
            // Retry after a delay if elements not found
            if (!targetEl && !sourceEl) {
              setTimeout(() => {
                this.drawMappingLine(sourceField, targetField)
              }, 200)
            }
          }
        } catch (error) {
          console.error('Error drawing line:', error)
        }
      })
    },
    selectLine(index) {
      // Toggle selection
      this.selectedLineIndex = this.selectedLineIndex === index ? null : index
      console.log(`Line ${index} selected`)
    },
    removeMappingFromRule() {
      if (this.selectedLineIndex !== null) {
        const line = this.mappingLines[this.selectedLineIndex]
        if (line) {
          delete this.fieldMappings[line.source]
          delete this.customRules[line.source]
          this.mappingLines.splice(this.selectedLineIndex, 1)
          this.selectedLineIndex = null
          console.log(`✗ Unmapped: ${line.source}`)
        }
      }
    },
    unmapField(targetField) {
      // Find and remove the mapping for this target field
      for (const [sourceField, target] of Object.entries(this.fieldMappings)) {
        if (target === targetField) {
          delete this.fieldMappings[sourceField]
          // Remove corresponding line
          this.mappingLines = this.mappingLines.filter(
            line => !(line.source === sourceField && line.target === targetField)
          )
          console.log(`✗ Unmapped: ${sourceField}`)
          break
        }
      }
    },
    removeFieldMapping(field) {
      delete this.fieldMappings[field]
      delete this.fieldTransforms[field]
      // Remove corresponding line
      this.mappingLines = this.mappingLines.filter(line => line.source !== field)
    },
    shouldDimField(field) {
      // Dim field if a line is selected and this field is not the target of that line
      if (this.selectedLineIndex !== null && this.currentMapping) {
        return this.currentMapping.target !== field
      }
      return false
    },
    isHighlightedField(field) {
      // Highlight field if it's the target of the currently selected line
      if (this.selectedLineIndex !== null && this.currentMapping) {
        return this.currentMapping.target === field
      }
      return false
    },
    shouldDimSourceField(field) {
      // Dim source field if a line is selected and this field is not the source of that line
      if (this.selectedLineIndex !== null && this.currentMapping) {
        return this.currentMapping.source !== field
      }
      return false
    },
    isHighlightedSourceField(field) {
      // Highlight source field if it's the source of the currently selected line
      if (this.selectedLineIndex !== null && this.currentMapping) {
        return this.currentMapping.source === field
      }
      return false
    },
    shouldDimLine(index) {
      // Dim line if a different line is selected
      if (this.selectedLineIndex !== null && this.selectedLineIndex !== index) {
        return true
      }
      return false
    }
  }
}
</script>

<style scoped>
/* Loading Overlay */
.loading-overlay {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background-color: rgba(255, 255, 255, 0.95);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 9999;
}

.loading-spinner {
  text-align: center;
}

.spinner {
  border: 4px solid #f3f3f3;
  border-top: 4px solid #667eea;
  border-radius: 50%;
  width: 40px;
  height: 40px;
  animation: spin 1s linear infinite;
  margin: 0 auto 1rem;
}

@keyframes spin {
  0% { transform: rotate(0deg); }
  100% { transform: rotate(360deg); }
}

.loading-spinner p {
  color: #667eea;
  font-weight: 600;
  margin: 0;
}

/* Line Drawing Widget Styles */
.mapping-widget-container {
  display: grid;
  grid-template-columns: 1fr 1fr 1fr;
  gap: 0.5rem;
  margin: 2rem 0;
  min-height: 600px;
  position: relative;
}

.source-panel {
  width: 100%;
}

.middle-right-wrapper {
  display: contents;
}

.rules-panel {
  width: 100%;
  z-index: 50;
}

.target-panel {
  width: 100%;
}

.mapping-lines-canvas {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  pointer-events: none;
  z-index: 25;
}

.mapping-lines-canvas line {
  stroke: #667eea;
  stroke-width: 2;
  stroke-linecap: round;
  cursor: pointer;
  transition: stroke 0.2s ease;
  pointer-events: all;
}

.mapping-lines-canvas line:hover {
  stroke: #f5576c;
  stroke-width: 3;
}

.mapping-lines-canvas line.is-dimmed {
  stroke: #ddd;
  opacity: 0.3;
}

.mapping-panel {
  display: flex;
  flex-direction: column;
  border: 2px solid #e9ecef;
  border-radius: 8px;
  background-color: #f8f9fa;
  overflow: hidden;
  position: relative;
  z-index: 15;
}

.panel-header {
  padding: 1rem;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
  border-bottom: 2px solid #e9ecef;
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.panel-header .header-content {
  flex: 1;
}

.source-panel .panel-header {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
}

.target-panel .panel-header {
  background: linear-gradient(135deg, #f093fb 0%, #f5576c 100%);
}

.rules-panel .panel-header {
  background: linear-gradient(135deg, #48c774 0%, #3273dc 100%);
}

.rules-panel.blank-placeholder {
  background-color: #f0f2f5;
  border-style: dashed;
}

.panel-content {
  flex: 1;
  overflow-y: auto;
  padding: 1rem;
}

.divider {
  border-bottom: 1px solid #e9ecef;
  margin: 1rem 0;
}

.rule-editor {
  max-height: 100%;
}

.mapping-info {
  padding: 1rem;
  background: linear-gradient(135deg, rgba(102, 126, 234, 0.1) 0%, rgba(118, 75, 162, 0.1) 100%);
  border-radius: 6px;
  border-left: 4px solid #667eea;
}

.field-group {
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
}

.source-fields,
.target-fields {
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
}

/* Field Node Styles (Line Drawing) */
.field-node {
  padding: 0.75rem;
  background: white;
  border: 2px solid #e9ecef;
  border-radius: 6px;
  cursor: pointer;
  transition: all 0.2s ease;
  user-select: none;
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.field-node:hover {
  border-color: #667eea;
  box-shadow: 0 2px 8px rgba(102, 126, 234, 0.2);
  transform: translateY(-2px);
}

.field-node.is-selected {
  border-color: #667eea;
  background-color: #e8eaf6;
  box-shadow: 0 2px 12px rgba(102, 126, 234, 0.4);
}

.field-node.is-mapped {
  background-color: #e8f5e9;
  border-color: #4caf50;
}

.field-node.is-dimmed {
  opacity: 0.4;
  pointer-events: none;
}

.field-node.is-highlighted {
  background-color: #fff3cd;
  border-color: #ffc107;
  box-shadow: 0 0 12px rgba(255, 193, 7, 0.5);
}

.field-connector {
  width: 12px;
  height: 12px;
  background-color: #667eea;
  border-radius: 50%;
  flex-shrink: 0;
}

.target-panel .field-connector {
  order: -1;
  margin-right: 0.75rem;
  margin-left: 0;
}

.source-panel .field-connector {
  margin-left: 0.75rem;
  margin-right: 0;
}

.field-content {
  flex: 1;
  min-width: 0;
  display: flex;
  flex-direction: column;
}

.field-name {
  font-weight: 600;
  font-size: 0.95rem;
  color: #363636;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.field-value {
  color: #7a7a7a;
  font-style: italic;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  font-size: 0.85rem;
}

.field-segment {
  color: #999;
  font-size: 0.8rem;
  font-weight: 500;
}

.mapped-badge {
  display: inline-block;
  padding: 0.25rem 0.5rem;
  background-color: #4caf50;
  color: white;
  border-radius: 3px;
  font-size: 0.75rem;
  font-weight: 600;
  flex-shrink: 0;
  margin-left: 0.5rem;
}

.mapped-from {
  display: inline-block;
  padding: 0.25rem 0.75rem;
  background-color: #667eea;
  color: white;
  border-radius: 4px;
  font-size: 0.85rem;
  font-weight: 600;
  white-space: nowrap;
  flex-shrink: 0;
  margin-left: 0.5rem;
}

.instruction-box {
  padding: 1rem;
  background-color: #e8eaf6;
  border: 1px solid #667eea;
  border-radius: 6px;
  color: #363636;
  font-size: 0.9rem;
}

.instruction-box strong {
  color: #667eea;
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

.rule-editor {
  padding: 0.5rem 0;
}

.rule-editor .mapping-info {
  background-color: #e8eaf6;
  padding: 0.75rem;
  border-radius: 4px;
  border-left: 4px solid #667eea;
}

.rule-editor .mapping-info p {
  margin: 0.25rem 0;
}

.rule-editor .field {
  margin-bottom: 1rem;
}

.rule-editor .label {
  font-weight: 600;
}

.rule-editor textarea {
  font-family: 'Courier New', monospace;
  font-size: 0.85rem;
}

/* Responsive */
@media (max-width: 1200px) {
  .mapping-widget-container {
    grid-template-columns: 1fr;
    gap: 1rem;
    min-height: auto;
  }

  .field-node {
    min-width: 100%;
  }

  .panel-content {
    min-height: 200px;
  }
}
</style>
