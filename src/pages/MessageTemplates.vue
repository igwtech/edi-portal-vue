<template>
  <div class="message-templates">
    <nav class="breadcrumb mt-5" aria-label="breadcrumbs">
      <ul>
        <li><router-link to="/dashboard">Dashboard</router-link></li>
        <li class="is-active"><router-link to="/templates" aria-current="true">Message Templates</router-link></li>
      </ul>
    </nav>

    <div class="columns is-multiline">
      <div class="column is-12">
        <h1 class="title">Message Templates & Downloads</h1>
      </div>
    </div>

    <!-- Information Box -->
    <div class="columns is-multiline mb-5">
      <div class="column is-12">
        <div class="message is-info">
          <div class="message-header">
            <p>Standardized Message Templates</p>
          </div>
          <div class="message-body">
            <p>
              Westport uses standardized UN/EDIFACT message formats for all EDI communications. Partners can download these templates 
              to understand the required message structure and integrate with our systems. Each template includes field mappings, examples, and implementation guides.
            </p>
            <p class="mt-3">
              <strong>Supported Message Types:</strong> COPARN (Container Announcement), CODECO (Container Gate Movement), 
              COARRI (Container Arrival Notice), CUSDEC (Customs Declaration)
            </p>
          </div>
        </div>
      </div>
    </div>

    <!-- Message Types Library -->
    <div class="columns is-multiline">
      <div class="column is-12">
        <div class="card">
          <header class="card-header">
            <p class="card-header-title">
              <font-awesome-icon icon="envelope-open" class="mr-2" />
              Available Message Templates
            </p>
          </header>
          <div class="card-content">
            <div class="columns is-multiline">
              <div v-for="messageType in messageTypes" :key="messageType.code" class="column is-6">
                <div class="box message-template-card">
                  <div class="level">
                    <div class="level-left">
                      <div>
                        <p class="heading">{{ messageType.code }}</p>
                        <p class="title is-5">{{ messageType.name }}</p>
                        <p class="subtitle is-6 has-text-grey">{{ messageType.standardBody }} {{ messageType.version }}</p>
                      </div>
                    </div>
                    <div class="level-right">
                      <span class="icon is-large has-text-info">
                        <font-awesome-icon icon="file-alt" size="2x" />
                      </span>
                    </div>
                  </div>
                  
                  <p class="mb-4">{{ messageType.description }}</p>
                  
                  <!-- Structure Overview -->
                  <div class="mb-4">
                    <p class="heading is-size-7">Message Structure</p>
                    <p class="is-size-7 has-text-grey">
                      {{ messageType.structure.segments.length }} segments, 
                      {{ getTotalFields(messageType) }} fields
                    </p>
                  </div>

                  <!-- Download Templates -->
                  <div class="mb-4">
                    <p class="heading is-size-7">Download Template</p>
                    <div class="buttons are-small">
                      <button 
                        @click="downloadTemplate(messageType.code, 'json')" 
                        class="button is-small is-info is-light"
                        title="JSON Schema"
                      >
                        <span class="icon"><font-awesome-icon icon="code" /></span>
                        <span>JSON</span>
                      </button>
                      <button 
                        @click="downloadTemplate(messageType.code, 'csv')" 
                        class="button is-small is-warning is-light"
                        title="CSV Mapping Table"
                      >
                        <span class="icon"><font-awesome-icon icon="table" /></span>
                        <span>CSV</span>
                      </button>
                      <button 
                        @click="downloadTemplate(messageType.code, 'pdf')" 
                        class="button is-small is-danger is-light"
                        title="PDF Documentation"
                      >
                        <span class="icon"><font-awesome-icon icon="file-pdf" /></span>
                        <span>PDF</span>
                      </button>
                    </div>
                  </div>

                  <!-- View Details -->
                  <button 
                    @click="viewMessageDetails(messageType.code)"
                    class="button is-small is-fullwidth is-outlined"
                  >
                    <span class="icon"><font-awesome-icon icon="eye" /></span>
                    <span>View Full Structure</span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- Message Details Modal -->
    <div class="modal" :class="{ 'is-active': showDetailsModal }">
      <div class="modal-background" @click="showDetailsModal = false"></div>
      <div class="modal-card" style="width: 90%; max-width: 1200px;">
        <header class="modal-card-head">
          <p class="modal-card-title">
            <font-awesome-icon icon="file-alt" class="mr-2" />
            {{ selectedMessageType?.code }} - Message Structure & Mapping Rules
          </p>
          <button class="delete" @click="showDetailsModal = false"></button>
        </header>
        <section class="modal-card-body" v-if="selectedMessageType">
          <!-- Tabs -->
          <div class="tabs">
            <ul>
              <li :class="{ 'is-active': detailsTab === 'structure' }">
                <a @click="detailsTab = 'structure'">Message Structure</a>
              </li>
              <li :class="{ 'is-active': detailsTab === 'mappings' }">
                <a @click="detailsTab = 'mappings'">Mapping Rules</a>
              </li>
              <li :class="{ 'is-active': detailsTab === 'examples' }">
                <a @click="detailsTab = 'examples'">Sample Data</a>
              </li>
            </ul>
          </div>

          <!-- Structure Tab -->
          <div v-if="detailsTab === 'structure'" class="tab-content mt-4">
            <div class="table-container">
              <table class="table is-fullwidth is-striped">
                <thead>
                  <tr>
                    <th>Segment</th>
                    <th>Tag</th>
                    <th>Description</th>
                    <th>Mandatory</th>
                    <th>Fields</th>
                  </tr>
                </thead>
                <tbody>
                  <tr v-for="segment in selectedMessageType.structure.segments" :key="segment.tag">
                    <td><strong>{{ segment.name }}</strong></td>
                    <td><code>{{ segment.tag }}</code></td>
                    <td>{{ segment.description }}</td>
                    <td>
                      <span class="tag" :class="segment.mandatory ? 'is-success' : 'is-light'">
                        {{ segment.mandatory ? 'Yes' : 'No' }}
                      </span>
                    </td>
                    <td>{{ segment.fields.length }}</td>
                  </tr>
                </tbody>
              </table>
            </div>

            <!-- Segment Fields Detail -->
            <div class="mt-5">
              <p class="heading mb-3">Segment Field Details</p>
              <div v-for="segment in selectedMessageType.structure.segments" :key="segment.tag" class="box mb-4">
                <p class="has-text-weight-bold mb-2">{{ segment.tag }} - {{ segment.name }}</p>
                <div class="table-container">
                  <table class="table is-fullwidth is-size-7">
                    <thead>
                      <tr>
                        <th>Position</th>
                        <th>Field Name</th>
                        <th>Format</th>
                        <th>Length</th>
                        <th>Example</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr v-for="field in segment.fields" :key="field.position">
                        <td>{{ field.position }}</td>
                        <td>{{ field.name }}</td>
                        <td><code>{{ field.format }}</code></td>
                        <td>{{ field.length }}</td>
                        <td><code>{{ field.example }}</code></td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          </div>

          <!-- Mappings Tab -->
          <div v-if="detailsTab === 'mappings'" class="tab-content mt-4">
            <div class="table-container">
              <table class="table is-fullwidth is-striped">
                <thead>
                  <tr>
                    <th>ID</th>
                    <th>Type</th>
                    <th>Source Field</th>
                    <th>Target Field</th>
                    <th>Description</th>
                  </tr>
                </thead>
                <tbody>
                  <tr v-for="rule in selectedMessageType.mappingRules" :key="rule.id">
                    <td>{{ rule.id }}</td>
                    <td><span class="tag is-light">{{ rule.type }}</span></td>
                    <td><code>{{ rule.sourceField || 'N/A' }}</code></td>
                    <td><code>{{ rule.targetField || 'N/A' }}</code></td>
                    <td>{{ rule.description }}</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

          <!-- Examples Tab -->
          <div v-if="detailsTab === 'examples'" class="tab-content mt-4">
            <p class="heading mb-3">EDIFACT Format Example</p>
            <div class="box has-background-dark">
              <pre class="is-size-7 has-text-white"><code>{{ selectedMessageType.sampleData.edifact }}</code></pre>
            </div>

            <p class="heading mt-5 mb-3">Westport JSON Format</p>
            <div class="box has-background-dark">
              <pre class="is-size-7 has-text-white"><code>{{ JSON.stringify(selectedMessageType.sampleData.json, null, 2) }}</code></pre>
            </div>
          </div>
        </section>
        <footer class="modal-card-foot">
          <button class="button" @click="showDetailsModal = false">Close</button>
        </footer>
      </div>
    </div>

    <!-- Quick Reference -->
    <div class="columns is-multiline mt-5">
      <div class="column is-12">
        <div class="card">
          <header class="card-header">
            <p class="card-header-title">
              <font-awesome-icon icon="book" class="mr-2" />
              Quick Reference
            </p>
          </header>
          <div class="card-content">
            <div class="columns">
              <div class="column is-6">
                <p class="heading">Getting Started</p>
                <ol class="ml-3">
                  <li>1. Select a message type from the available templates above</li>
                  <li>2. Download the template in your preferred format (JSON, CSV, or PDF)</li>
                  <li>3. Review the message structure and field mappings</li>
                  <li>4. Use our Self-Service Mapping Tool to create custom mappings</li>
                  <li>5. Test your mappings with sample data</li>
                  <li>6. Contact Westport support to enable production integration</li>
                </ol>
              </div>
              <div class="column is-6">
                <p class="heading">Template Format Guide</p>
                <div class="mb-3">
                  <p class="has-text-weight-bold">
                    <font-awesome-icon icon="code" class="mr-2" />
                    JSON
                  </p>
                  <p class="is-size-7">Complete message structure in JSON schema format. Best for programmatic integration and API-based systems.</p>
                </div>
                <div class="mb-3">
                  <p class="has-text-weight-bold">
                    <font-awesome-icon icon="table" class="mr-2" />
                    CSV
                  </p>
                  <p class="is-size-7">Spreadsheet-friendly format with all segments, fields, and mapping rules. Easy to review and modify in Excel.</p>
                </div>
                <div class="mb-3">
                  <p class="has-text-weight-bold">
                    <font-awesome-icon icon="file-pdf" class="mr-2" />
                    PDF
                  </p>
                  <p class="is-size-7">Comprehensive documentation including message structure, examples, and implementation guidelines.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- Next Steps -->
    <div class="columns is-multiline mt-5">
      <div class="column is-12">
        <div class="card">
          <header class="card-header">
            <p class="card-header-title">
              <font-awesome-icon icon="arrow-right" class="mr-2" />
              Next Steps
            </p>
          </header>
          <div class="card-content">
            <p class="mb-4">Once you've reviewed the templates, use our Self-Service Mapping Tool to create custom field mappings specific to your system.</p>
            <router-link to="/self-service-mapping" class="button is-primary">
              <span class="icon"><font-awesome-icon icon="tools" /></span>
              <span>Go to Self-Service Mapping Tool</span>
            </router-link>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import { mapState } from 'vuex'

export default {
  name: 'MessageTemplates',
  data() {
    return {
      showDetailsModal: false,
      detailsTab: 'structure',
      selectedMessageTypeCode: null,
      isDownloading: false
    }
  },
  computed: {
    ...mapState('messages', ['messageTypes']),
    selectedMessageType() {
      return this.messageTypes.find(m => m.code === this.selectedMessageTypeCode)
    }
  },
  methods: {
    getTotalFields(messageType) {
      return messageType.structure.segments.reduce((sum, seg) => sum + seg.fields.length, 0)
    },
    async downloadTemplate(messageCode, format) {
      try {
        this.isDownloading = true
        console.log(`📥 Downloading template: ${messageCode} in ${format} format`)
        const result = await this.$store.dispatch('messages/downloadTemplate', {
          messageCode,
          format
        })
        if (result.success) {
          console.log(`✅ Template downloaded successfully`)
        }
      } catch (error) {
        console.error('Error downloading template:', error)
        alert(`Failed to download template: ${error.message}`)
      } finally {
        this.isDownloading = false
      }
    },
    viewMessageDetails(messageCode) {
      this.selectedMessageTypeCode = messageCode
      this.detailsTab = 'structure'
      this.showDetailsModal = true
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
  }
}
</script>

<style scoped>
.message-templates {
  padding: 2rem 1rem;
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

.message-template-card .icon.has-text-info {
  color: #082b3f !important;
}

.button.is-info {
  background-color: #0a1821 !important;
  border-color: #0a1821 !important;
  color: white !important;
}

.button.is-info:hover {
  background-color: #0d2332 !important;
  border-color: #0d2332 !important;
}

.button.is-info.is-light {
  background-color: #0a1821 !important;
  border-color: #0a1821 !important;
  color: white !important;
}

.button.is-info.is-light:hover {
  background-color: #0d2332 !important;
}

.button.is-warning {
  background-color: #0a1821 !important;
  border-color: #0a1821 !important;
  color: white !important;
}

.button.is-warning.is-light {
  background-color: #0a1821 !important;
  border-color: #0a1821 !important;
  color: white !important;
}

.button.is-warning.is-light:hover {
  background-color: #0d2332 !important;
}

.button.is-danger {
  background-color: #0a1821 !important;
  border-color: #0a1821 !important;
  color: white !important;
}

.button.is-danger.is-light {
  background-color: #0a1821 !important;
  border-color: #0a1821 !important;
  color: white !important;
}

.button.is-danger.is-light:hover {
  background-color: #0d2332 !important;
}

.button.is-primary {
  background-color: #082b3f !important;
  border-color: #082b3f !important;
  color: white !important;
}

.button.is-primary:hover {
  background-color: #0a3a52 !important;
  border-color: #0a3a52 !important;
}

.button.is-primary .icon {
  color: white !important;
}

.message-template-card {
  transition: all 0.3s ease;
  border: 2px solid #f0f0f0;
  cursor: pointer;
}

.message-template-card:hover {
  border-color: #3273dc;
  box-shadow: 0 4px 12px rgba(50, 115, 220, 0.15);
  transform: translateY(-2px);
}

.tab-content {
  animation: fadeIn 0.3s ease-in;
}

@keyframes fadeIn {
  from {
    opacity: 0;
    transform: translateY(-10px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

.buttons.are-small {
  display: flex;
  gap: 0.5rem;
  flex-wrap: wrap;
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
  max-height: 400px;
}

ol {
  list-style-position: inside;
  line-height: 1.8;
}

ol li {
  margin-bottom: 0.5rem;
}

.tabs a {
  cursor: pointer;
}
</style>
