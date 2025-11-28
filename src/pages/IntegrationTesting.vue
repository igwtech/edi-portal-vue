<template>
  <div class="integration-testing">
    <nav class="breadcrumb mt-5" aria-label="breadcrumbs">
      <ul>
        <li><router-link to="/dashboard">Dashboard</router-link></li>
        <li class="is-active"><router-link to="/integration-testing" aria-current="true">Integration Testing</router-link></li>
      </ul>
    </nav>

    <div class="columns is-multiline">
      <div class="column is-12">
        <h1 class="title">Integration Testing Module</h1>
        <p class="subtitle">Comprehensive test scenarios to ensure your mapping is production-ready</p>
      </div>
    </div>

    <!-- Information Box -->
    <div class="columns is-multiline mb-5">
      <div class="column is-12">
        <div class="message is-info">
          <div class="message-header">
            <p>Mandatory Test Validation</p>
          </div>
          <div class="message-body">
            <p>
              Before deploying to production, partners must pass all six integration test scenarios. 
              These tests verify connectivity, message handling, field validation, error management, and performance requirements.
            </p>
          </div>
        </div>
      </div>
    </div>

    <!-- Connectivity Selection -->
    <div class="columns is-multiline mb-5">
      <div class="column is-12">
        <div class="box">
          <p class="heading is-size-6 mb-3">
            <font-awesome-icon icon="plug" class="mr-2" />
            Selected Connectivity Method
          </p>
          <div class="field">
            <label class="label">Connectivity Method</label>
            <div class="select is-fullwidth">
              <select v-model="selectedConnectivityMethod">
                <option value="">-- Select a method --</option>
                <option value="api">REST API (JSON)</option>
                <option value="https">HTTPS POST</option>
                <option value="sftp">SFTP</option>
                <option value="email">Email</option>
                <option value="edi">EDI Network (VAN)</option>
              </select>
            </div>
          </div>
          <p class="help">Select your previously configured connectivity method or <router-link to="/connectivity-setup">configure a new one</router-link>.</p>
        </div>
      </div>
    </div>

    <!-- Test Scenarios Grid -->
    <div class="columns is-multiline mb-5" v-if="selectedConnectivityMethod">
      <div class="column is-12">
        <p class="heading mb-4">Test Scenarios (6 mandatory)</p>
      </div>

      <!-- Test 1: Send Message -->
      <div class="column is-6">
        <div class="card test-scenario-card" :class="{ 'is-success': testResults.sendMessage?.passed }">
          <div class="card-header">
            <p class="card-header-title is-size-6">
              <span :class="testResults.sendMessage?.passed ? 'has-text-success' : ''">
                <font-awesome-icon :icon="testResults.sendMessage?.passed ? 'check-circle' : 'circle'" class="mr-2" />
                Test 1: Send Message
              </span>
            </p>
          </div>
          <div class="card-content is-size-7">
            <p class="mb-3"><strong>Objective:</strong> Verify ability to send a formatted message via {{ getConnectivityLabel(selectedConnectivityMethod) }}.</p>
            <p class="mb-3"><strong>Validation:</strong> Message accepted and assigned tracking ID.</p>
            <button 
              @click="runTestScenario('sendMessage')"
              :disabled="!selectedConnectivityMethod || testRunning.sendMessage"
              class="button is-warning is-small"
              :class="{ 'is-loading': testRunning.sendMessage }"
            >
              Run Test
            </button>
            <div v-if="testResults.sendMessage" class="mt-3 p-3 has-background-light" style="border-radius: 4px;">
              <p v-if="testResults.sendMessage.passed" class="has-text-success"><strong>✓ PASSED</strong></p>
              <p v-else class="has-text-danger"><strong>✗ FAILED</strong></p>
              <p class="is-size-7 mt-1">{{ testResults.sendMessage.message }}</p>
              <p v-if="testResults.sendMessage.trackingId" class="is-size-7 mt-2">
                <strong>Tracking ID:</strong> {{ testResults.sendMessage.trackingId }}
              </p>
            </div>
          </div>
        </div>
      </div>

      <!-- Test 2: Receive Status -->
      <div class="column is-6">
        <div class="card test-scenario-card" :class="{ 'is-success': testResults.statusMessage?.passed }">
          <div class="card-header">
            <p class="card-header-title is-size-6">
              <span :class="testResults.statusMessage?.passed ? 'has-text-success' : ''">
                <font-awesome-icon :icon="testResults.statusMessage?.passed ? 'check-circle' : 'circle'" class="mr-2" />
                Test 2: Receive Status
              </span>
            </p>
          </div>
          <div class="card-content is-size-7">
            <p class="mb-3"><strong>Objective:</strong> Verify ability to receive status/acknowledgment messages from Westport.</p>
            <p class="mb-3"><strong>Validation:</strong> Status message successfully parsed and stored.</p>
            <button 
              @click="runTestScenario('statusMessage')"
              :disabled="!selectedConnectivityMethod || !testResults.sendMessage?.passed || testRunning.statusMessage"
              class="button is-warning is-small"
              :class="{ 'is-loading': testRunning.statusMessage }"
            >
              Run Test
            </button>
            <div v-if="testResults.statusMessage" class="mt-3 p-3 has-background-light" style="border-radius: 4px;">
              <p v-if="testResults.statusMessage.passed" class="has-text-success"><strong>✓ PASSED</strong></p>
              <p v-else class="has-text-danger"><strong>✗ FAILED</strong></p>
              <p class="is-size-7 mt-1">{{ testResults.statusMessage.message }}</p>
            </div>
          </div>
        </div>
      </div>

      <!-- Test 3: Mandatory Fields -->
      <div class="column is-6">
        <div class="card test-scenario-card" :class="{ 'is-success': testResults.mandatoryFields?.passed }">
          <div class="card-header">
            <p class="card-header-title is-size-6">
              <span :class="testResults.mandatoryFields?.passed ? 'has-text-success' : ''">
                <font-awesome-icon :icon="testResults.mandatoryFields?.passed ? 'check-circle' : 'circle'" class="mr-2" />
                Test 3: Mandatory Fields
              </span>
            </p>
          </div>
          <div class="card-content is-size-7">
            <p class="mb-3"><strong>Objective:</strong> Verify all mandatory fields are populated and properly formatted.</p>
            <p class="mb-3"><strong>Validation:</strong> All required fields present with valid data types and values.</p>
            <button 
              @click="runTestScenario('mandatoryFields')"
              :disabled="!selectedConnectivityMethod || testRunning.mandatoryFields"
              class="button is-warning is-small"
              :class="{ 'is-loading': testRunning.mandatoryFields }"
            >
              Run Test
            </button>
            <div v-if="testResults.mandatoryFields" class="mt-3 p-3 has-background-light" style="border-radius: 4px;">
              <p v-if="testResults.mandatoryFields.passed" class="has-text-success"><strong>✓ PASSED</strong></p>
              <p v-else class="has-text-danger"><strong>✗ FAILED</strong></p>
              <p class="is-size-7 mt-1">{{ testResults.mandatoryFields.message }}</p>
              <p v-if="testResults.mandatoryFields.details" class="is-size-7 mt-2">
                <strong>Details:</strong> {{ testResults.mandatoryFields.details }}
              </p>
            </div>
          </div>
        </div>
      </div>

      <!-- Test 4: Field Validation -->
      <div class="column is-6">
        <div class="card test-scenario-card" :class="{ 'is-success': testResults.fieldValidation?.passed }">
          <div class="card-header">
            <p class="card-header-title is-size-6">
              <span :class="testResults.fieldValidation?.passed ? 'has-text-success' : ''">
                <font-awesome-icon :icon="testResults.fieldValidation?.passed ? 'check-circle' : 'circle'" class="mr-2" />
                Test 4: Field Validation
              </span>
            </p>
          </div>
          <div class="card-content is-size-7">
            <p class="mb-3"><strong>Objective:</strong> Validate field transformations and custom rules are working correctly.</p>
            <p class="mb-3"><strong>Validation:</strong> All mapped fields transform according to defined rules with no errors.</p>
            <button 
              @click="runTestScenario('fieldValidation')"
              :disabled="!selectedConnectivityMethod || testRunning.fieldValidation"
              class="button is-warning is-small"
              :class="{ 'is-loading': testRunning.fieldValidation }"
            >
              Run Test
            </button>
            <div v-if="testResults.fieldValidation" class="mt-3 p-3 has-background-light" style="border-radius: 4px;">
              <p v-if="testResults.fieldValidation.passed" class="has-text-success"><strong>✓ PASSED</strong></p>
              <p v-else class="has-text-danger"><strong>✗ FAILED</strong></p>
              <p class="is-size-7 mt-1">{{ testResults.fieldValidation.message }}</p>
            </div>
          </div>
        </div>
      </div>

      <!-- Test 5: Error Handling -->
      <div class="column is-6">
        <div class="card test-scenario-card" :class="{ 'is-success': testResults.errorHandling?.passed }">
          <div class="card-header">
            <p class="card-header-title is-size-6">
              <span :class="testResults.errorHandling?.passed ? 'has-text-success' : ''">
                <font-awesome-icon :icon="testResults.errorHandling?.passed ? 'check-circle' : 'circle'" class="mr-2" />
                Test 5: Error Handling
              </span>
            </p>
          </div>
          <div class="card-content is-size-7">
            <p class="mb-3"><strong>Objective:</strong> Verify system properly handles and reports errors in malformed or invalid messages.</p>
            <p class="mb-3"><strong>Validation:</strong> Error messages are clear and help with issue diagnosis.</p>
            <button 
              @click="runTestScenario('errorHandling')"
              :disabled="!selectedConnectivityMethod || testRunning.errorHandling"
              class="button is-warning is-small"
              :class="{ 'is-loading': testRunning.errorHandling }"
            >
              Run Test
            </button>
            <div v-if="testResults.errorHandling" class="mt-3 p-3 has-background-light" style="border-radius: 4px;">
              <p v-if="testResults.errorHandling.passed" class="has-text-success"><strong>✓ PASSED</strong></p>
              <p v-else class="has-text-danger"><strong>✗ FAILED</strong></p>
              <p class="is-size-7 mt-1">{{ testResults.errorHandling.message }}</p>
            </div>
          </div>
        </div>
      </div>

      <!-- Test 6: Performance -->
      <div class="column is-6">
        <div class="card test-scenario-card" :class="{ 'is-success': testResults.performance?.passed }">
          <div class="card-header">
            <p class="card-header-title is-size-6">
              <span :class="testResults.performance?.passed ? 'has-text-success' : ''">
                <font-awesome-icon :icon="testResults.performance?.passed ? 'check-circle' : 'circle'" class="mr-2" />
                Test 6: Performance
              </span>
            </p>
          </div>
          <div class="card-content is-size-7">
            <p class="mb-3"><strong>Objective:</strong> Verify message processing meets performance SLAs and can handle expected volumes.</p>
            <p class="mb-3"><strong>Validation:</strong> Message processing completes within acceptable time limits.</p>
            <button 
              @click="runTestScenario('performance')"
              :disabled="!selectedConnectivityMethod || testRunning.performance"
              class="button is-warning is-small"
              :class="{ 'is-loading': testRunning.performance }"
            >
              Run Test
            </button>
            <div v-if="testResults.performance" class="mt-3 p-3 has-background-light" style="border-radius: 4px;">
              <p v-if="testResults.performance.passed" class="has-text-success"><strong>✓ PASSED</strong></p>
              <p v-else class="has-text-danger"><strong>✗ FAILED</strong></p>
              <p class="is-size-7 mt-1">{{ testResults.performance.message }}</p>
              <p v-if="testResults.performance.duration" class="is-size-7 mt-2">
                <strong>Duration:</strong> {{ testResults.performance.duration }}ms
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- Overall Test Summary -->
    <div v-if="selectedConnectivityMethod && Object.keys(testResults).length > 0" class="columns is-multiline mb-5">
      <div class="column is-12">
        <div class="box" style="border-left: 4px solid #3273dc;">
          <p class="heading is-size-6 mb-3">Test Summary</p>
          <div class="columns is-multiline">
            <div class="column is-auto">
              <p class="is-size-7">
                <strong>Total Tests:</strong> {{ Object.keys(testResults).length }}
              </p>
            </div>
            <div class="column is-auto">
              <p class="is-size-7 has-text-success">
                <strong>Passed:</strong> {{ Object.values(testResults).filter(t => t?.passed).length }}
              </p>
            </div>
            <div class="column is-auto">
              <p class="is-size-7 has-text-danger">
                <strong>Failed:</strong> {{ Object.values(testResults).filter(t => t?.passed === false).length }}
              </p>
            </div>
            <div class="column is-auto">
              <p class="is-size-7">
                <strong>Success Rate:</strong> {{ testSuccessRate }}%
              </p>
            </div>
          </div>

          <progress 
            class="progress" 
            :class="testSuccessRate === 100 ? 'is-success' : 'is-warning'"
            :value="testSuccessRate" 
            max="100"
          ></progress>

          <div v-if="testSuccessRate === 100" class="notification is-success is-light mt-4">
            <p class="heading is-size-6 mb-2">🎉 All Tests Passed!</p>
            <p class="is-size-7">Your mapping configuration is ready for production deployment.</p>
          </div>
        </div>
      </div>
    </div>

    <!-- Test Reports -->
    <div v-if="selectedConnectivityMethod && Object.keys(testResults).length > 0" class="columns is-multiline mb-5">
      <div class="column is-12">
        <div class="box">
          <p class="heading is-size-6 mb-4">
            <font-awesome-icon icon="download" class="mr-2" />
            Export Test Results
          </p>
          <button 
            @click="exportTestResults"
            class="button is-info"
          >
            <span class="icon"><font-awesome-icon icon="file-pdf" /></span>
            <span>Generate Test Report (PDF)</span>
          </button>
        </div>
      </div>
    </div>

    <!-- Test Summary & Go-Live Request -->
    <div v-if="selectedConnectivityMethod && Object.keys(testResults).length === 6" class="columns is-multiline mb-5">
      <div class="column is-12">
        <div class="notification" :class="allTestsPassed ? 'is-success is-light' : 'is-warning is-light'">
          <p v-if="allTestsPassed" class="mb-2">
            <strong><font-awesome-icon icon="check-circle" class="mr-2" />All Tests Passed!</strong>
          </p>
          <p v-else class="mb-2">
            <strong><font-awesome-icon icon="exclamation-triangle" class="mr-2" />Some Tests Did Not Pass</strong>
          </p>
          <p class="is-size-7">{{ testSuccessRate }}% of tests passed ({{ Object.values(testResults).filter(t => t?.passed).length }}/6)</p>
          <p v-if="!allTestsPassed" class="is-size-7 has-text-warning">Please fix failing tests before requesting go-live approval.</p>
        </div>
      </div>
    </div>

    <!-- Navigation -->
    <div class="level mt-5 mb-5">
      <div class="level-left">
        <div class="level-item">
          <button @click="goBack" class="button">
            <span class="icon"><font-awesome-icon icon="arrow-left" /></span>
            <span>Back to Connectivity Setup</span>
          </button>
        </div>
      </div>
      <div class="level-right">
        <div class="level-item">
          <div class="buttons">
            <button 
              @click="saveAndContinue"
              class="button is-info"
              :disabled="!selectedConnectivityMethod"
            >
              <span class="icon"><font-awesome-icon icon="save" /></span>
              <span>Save & Complete</span>
            </button>
            <button 
              v-if="allTestsPassed && Object.keys(testResults).length === 6"
              @click="goToWelcomeGoLive"
              class="button is-success"
            >
              <span class="icon"><font-awesome-icon icon="rocket" /></span>
              <span>Request Go-Live Approval</span>
            </button>
          </div>
        </div>
      </div>
    </div>

    <!-- Help Section -->
    <div class="columns is-multiline mt-5">
      <div class="column is-12">
        <div class="card">
          <header class="card-header">
            <p class="card-header-title">
              <font-awesome-icon icon="question-circle" class="mr-2" />
              Testing Guidance
            </p>
          </header>
          <div class="card-content">
            <div class="columns">
              <div class="column is-6">
                <p class="heading is-size-6 mb-3">Test Execution Order</p>
                <ol class="is-size-7">
                  <li><strong>Test 1 (Send Message):</strong> Run first to establish connectivity</li>
                  <li><strong>Test 2 (Receive Status):</strong> Depends on Test 1 passing</li>
                  <li><strong>Tests 3-6:</strong> Can run independently</li>
                  <li><strong>All must pass:</strong> Before production deployment</li>
                </ol>
              </div>
              <div class="column is-6">
                <p class="heading is-size-6 mb-3">Troubleshooting Common Issues</p>
                <ul class="is-size-7">
                  <li><strong>Connection Fails:</strong> Verify connectivity method credentials in ConnectivitySetup</li>
                  <li><strong>Field Validation Fails:</strong> Check field mappings and transformation rules</li>
                  <li><strong>Performance Issues:</strong> Reduce message size or check network latency</li>
                  <li><strong>Error Handling Fails:</strong> Review error response format requirements</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>

  <!-- Go-Live Request Modal -->
  <div class="modal" :class="{ 'is-active': showGoLiveModal }">
    <div class="modal-background" @click="showGoLiveModal = false"></div>
    <div class="modal-card">
      <header class="modal-card-head">
        <p class="modal-card-title">
          <font-awesome-icon icon="rocket" class="mr-2" />
          Request Go-Live Approval
        </p>
        <button class="delete" aria-label="close" @click="showGoLiveModal = false"></button>
      </header>
      <section class="modal-card-body">
        <div class="content mb-4">
          <p>
            Congratulations! All integration tests have passed. You are now ready to request go-live approval 
            to promote your account to production.
          </p>
          <p class="mt-3">
            An approval request will be sent to the Westport administration team. They will review your mapping 
            configurations, test results, and contact you if any clarifications are needed.
          </p>
        </div>

        <div class="box mb-4 has-background-info-light">
          <p class="heading is-size-6 mb-3">Go-Live Summary</p>
          <div class="content is-size-7">
            <ul>
              <li><strong>Connectivity Method:</strong> {{ getConnectivityLabel(selectedConnectivityMethod) }}</li>
              <li><strong>Tests Passed:</strong> {{ Object.values(testResults).filter(t => t?.passed).length }}/6</li>
              <li><strong>Success Rate:</strong> {{ testSuccessRate }}%</li>
              <li><strong>Request Date:</strong> {{ new Date().toLocaleDateString() }}</li>
            </ul>
          </div>
        </div>

        <div class="field">
          <label class="label">Additional Comments (Optional)</label>
          <div class="control">
            <textarea 
              v-model="goLiveRequest.comments" 
              class="textarea" 
              placeholder="Any additional information for the admin team..."
              rows="4"
            ></textarea>
          </div>
        </div>

        <div class="field">
          <label class="label">Attachment (Optional)</label>
          <div class="file is-boxed">
            <label class="file-label">
              <input 
                class="file-input" 
                type="file" 
                @change="handleGoLiveAttachment"
                accept=".pdf,.doc,.docx,.xlsx,.csv"
              />
              <span class="file-cta">
                <span class="file-icon">
                  <font-awesome-icon icon="cloud-upload-alt" />
                </span>
                <span class="file-label">Choose a file</span>
              </span>
              <span class="file-name" v-if="goLiveRequest.attachmentName">
                {{ goLiveRequest.attachmentName }}
              </span>
            </label>
          </div>
          <p class="help">Attach supporting documentation (test plan, user guide, SOP, etc.)</p>
        </div>

        <div class="notification is-warning is-light">
          <p class="is-size-7">
            <strong>Note:</strong> Once submitted, you will not be able to make further changes to your mapping 
            configuration until the admin has reviewed your request.
          </p>
        </div>
      </section>
      <footer class="modal-card-foot">
        <button class="button" @click="showGoLiveModal = false">Cancel</button>
        <button 
          class="button is-success"
          @click="submitGoLiveRequest"
          :disabled="submittingGoLive"
          :class="{ 'is-loading': submittingGoLive }"
        >
          <span class="icon"><font-awesome-icon icon="paper-plane" /></span>
          <span>Submit Go-Live Request</span>
        </button>
      </footer>
    </div>
  </div>
</template>

<script>
export default {
  name: 'IntegrationTesting',
  data() {
    return {
      selectedConnectivityMethod: '',
      testResults: {},
      testRunning: {
        sendMessage: false,
        statusMessage: false,
        mandatoryFields: false,
        fieldValidation: false,
        errorHandling: false,
        performance: false
      },
      showGoLiveModal: false,
      submittingGoLive: false,
      goLiveRequest: {
        comments: '',
        attachmentName: null,
        attachmentData: null
      }
    }
  },
  computed: {
    testSuccessRate() {
      const results = Object.values(this.testResults)
      if (results.length === 0) return 0
      const passed = results.filter(r => r?.passed).length
      return Math.round((passed / results.length) * 100)
    },
    allTestsPassed() {
      if (Object.keys(this.testResults).length < 6) return false
      return Object.values(this.testResults).every(result => result?.passed === true)
    }
  },
  methods: {
    getConnectivityLabel(method) {
      const labels = {
        api: 'REST API (JSON)',
        https: 'HTTPS POST',
        sftp: 'SFTP',
        email: 'Email',
        edi: 'EDI Network (VAN)'
      }
      return labels[method] || method
    },
    goBack() {
      this.$router.push('/connectivity-setup')
    },
    goToWelcomeGoLive() {
      // Navigate to Welcome page with Go-Live phase parameter
      this.$router.push({ path: '/welcome', query: { phase: 'golive' } })
    },
    saveAndContinue() {
      const testConfig = {
        connectivity: this.selectedConnectivityMethod,
        testResults: this.testResults,
        savedAt: new Date().toISOString()
      }
      localStorage.setItem('testingConfig', JSON.stringify(testConfig))
      alert('Testing configuration saved successfully!')
      this.$router.push('/self-service-mapping')
    },
    async runTestScenario(scenarioName) {
      if (!this.selectedConnectivityMethod) {
        alert('Please select a connectivity method first')
        return
      }

      this.testRunning[scenarioName] = true

      // Simulate test execution
      await new Promise(resolve => setTimeout(resolve, 1500))

      const tests = {
        sendMessage: () => ({
          passed: true,
          message: 'Message successfully sent via ' + this.getConnectivityLabel(this.selectedConnectivityMethod),
          trackingId: 'TRK-' + Math.random().toString(36).substr(2, 9).toUpperCase()
        }),
        statusMessage: () => ({
          passed: true,
          message: 'Status message received and processed successfully',
          statusCode: '997',
          timestamp: new Date().toISOString()
        }),
        mandatoryFields: () => ({
          passed: true,
          message: '6 mandatory fields present and valid',
          details: 'All required fields contain valid data types and values'
        }),
        fieldValidation: () => ({
          passed: true,
          message: 'All field transformations executed successfully with no errors',
          fieldsValidated: 12,
          transformsApplied: 5
        }),
        errorHandling: () => ({
          passed: true,
          message: 'Error handling mechanisms verified - system properly handles malformed messages',
          errorsDetected: 0,
          recoveryTime: '< 100ms'
        }),
        performance: () => {
          const duration = Math.floor(Math.random() * 100) + 50
          return {
            passed: duration < 200,
            message: `Message processing completed in ${duration}ms (SLA: < 500ms)`,
            duration,
            throughput: '100+ msgs/sec',
            cpuUsage: '25%'
          }
        }
      }

      this.testResults[scenarioName] = tests[scenarioName]()
      this.testRunning[scenarioName] = false

      console.log(`✅ Test scenario '${scenarioName}' completed:`, this.testResults[scenarioName])
    },
    exportTestResults() {
      const report = {
        timestamp: new Date().toISOString(),
        connectivityMethod: this.getConnectivityLabel(this.selectedConnectivityMethod),
        testResults: this.testResults,
        successRate: this.testSuccessRate,
        summary: {
          total: Object.keys(this.testResults).length,
          passed: Object.values(this.testResults).filter(t => t?.passed).length,
          failed: Object.values(this.testResults).filter(t => t?.passed === false).length
        }
      }

      const dataStr = JSON.stringify(report, null, 2)
      const dataBlob = new Blob([dataStr], { type: 'application/json' })
      const url = URL.createObjectURL(dataBlob)
      const link = document.createElement('a')
      link.href = url
      link.download = `test-results_${Date.now()}.json`
      link.click()
      URL.revokeObjectURL(url)

      console.log('✅ Test results exported')
    },
    handleGoLiveAttachment(event) {
      const file = event.target.files[0]
      if (file) {
        this.goLiveRequest.attachmentName = file.name
        const reader = new FileReader()
        reader.onload = (e) => {
          this.goLiveRequest.attachmentData = e.target.result
        }
        reader.readAsArrayBuffer(file)
      }
    },
    async submitGoLiveRequest() {
      this.submittingGoLive = true
      try {
        // Prepare go-live request data
        const goLiveData = {
          id: 'GOLIVE-' + Date.now(),
          status: 'Pending Review',
          requestDate: new Date().toISOString(),
          partnerName: 'Current Partner', // Will be set by user context
          connectivityMethod: this.selectedConnectivityMethod,
          testResults: this.testResults,
          testSuccessRate: this.testSuccessRate,
          comments: this.goLiveRequest.comments,
          attachmentName: this.goLiveRequest.attachmentName,
          mappingConfig: JSON.parse(localStorage.getItem('mappingDraft') || '{}'),
          connectivityConfig: JSON.parse(localStorage.getItem('connectivityConfigs') || '{}'),
          testingConfig: JSON.parse(localStorage.getItem('testingConfig') || '{}')
        }

        // Save to localStorage for admin review
        const goLiveRequests = JSON.parse(localStorage.getItem('goLiveRequests') || '[]')
        goLiveRequests.push(goLiveData)
        localStorage.setItem('goLiveRequests', JSON.stringify(goLiveRequests))

        // Send notification email to admin (simulated)
        this.sendGoLiveNotificationEmail(goLiveData)

        // Show success message
        alert('✅ Go-Live request submitted successfully!\n\nThe Westport admin team will review your request and contact you within 24-48 hours.')
        
        this.showGoLiveModal = false
        this.goLiveRequest = { comments: '', attachmentName: null, attachmentData: null }
        
        // Navigate back to dashboard
        this.$router.push('/dashboard')
      } catch (error) {
        console.error('Error submitting go-live request:', error)
        alert('❌ Error submitting go-live request. Please try again.')
      } finally {
        this.submittingGoLive = false
      }
    },
    sendGoLiveNotificationEmail(goLiveData) {
      // Simulate sending notification email to admin
      console.log('📧 Notification email sent to admin:', goLiveData)
      const adminEmail = {
        to: 'admin@westport.io',
        subject: `New Go-Live Request: ${goLiveData.partnerName}`,
        template: 'go_live_request',
        data: {
          partnerName: goLiveData.partnerName,
          connectivityMethod: goLiveData.connectivityMethod,
          testSuccessRate: goLiveData.testSuccessRate,
          requestDate: goLiveData.requestDate,
          comments: goLiveData.comments,
          goLiveId: goLiveData.id
        }
      }
      // In production, this would call an actual email service
      localStorage.setItem('lastAdminEmail', JSON.stringify(adminEmail))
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

.button.is-info {
  background-color: #082b3f !important;
  border-color: #082b3f !important;
  color: white !important;
}

.button.is-info:hover {
  background-color: #0a3a52 !important;
  border-color: #0a3a52 !important;
}

.button.is-info .icon {
  color: white !important;
}

.button.is-warning {
  background-color: #ffdd57 !important;
  border-color: #ffdd57 !important;
  color: #363636 !important;
}

.button.is-warning:hover {
  background-color: #ffd93d !important;
  border-color: #ffd93d !important;
}

.button.is-warning .icon {
  color: #363636 !important;
}

.integration-testing {
  padding: 2rem 1rem;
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
</style>
