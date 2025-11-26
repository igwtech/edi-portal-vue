<template>
  <div class="message-mapping-hub">
    <nav class="breadcrumb mt-5" aria-label="breadcrumbs">
      <ul>
        <li><router-link to="/dashboard">Dashboard</router-link></li>
        <li class="is-active"><router-link to="/mapping" aria-current="true">Message Mapping</router-link></li>
      </ul>
    </nav>

    <div class="columns is-multiline">
      <div class="column is-12">
        <h1 class="title">Message Mapping Hub</h1>
        <p class="subtitle">Download standardized templates or create custom field mappings</p>
      </div>
    </div>

    <!-- Main Options -->
    <div class="columns is-multiline">
      <!-- Message Templates Card -->
      <div class="column is-6">
        <div class="card mapping-card">
          <div class="card-header">
            <p class="card-header-title">
              <font-awesome-icon icon="envelope-open" class="mr-2" />
              Message Templates
            </p>
          </div>
          <div class="card-content">
            <div class="level mb-4">
              <div class="level-left">
                <span class="icon is-large has-text-info">
                  <font-awesome-icon icon="file-alt" size="3x" />
                </span>
              </div>
            </div>
            
            <p class="mb-4">
              Download standardized UN/EDIFACT message templates for the 4 supported message types:
              <strong>COPARN, CODECO, COARRI, CUSDEC</strong>
            </p>

            <div class="box has-background-light mb-4">
              <p class="is-size-7">
                <strong>Includes:</strong>
              </p>
              <ul class="is-size-7 ml-3">
                <li>✓ Message structure definitions</li>
                <li>✓ Field specifications</li>
                <li>✓ Mapping rules</li>
                <li>✓ Sample data & examples</li>
                <li>✓ Multiple export formats (JSON, CSV, PDF)</li>
              </ul>
            </div>

            <router-link to="/templates" class="button is-info is-fullwidth">
              <span class="icon"><font-awesome-icon icon="download" /></span>
              <span>Download Templates</span>
            </router-link>
          </div>
        </div>
      </div>

      <!-- Self-Service Mapping Card -->
      <div class="column is-6">
        <div class="card mapping-card">
          <div class="card-header">
            <p class="card-header-title">
              <font-awesome-icon icon="tools" class="mr-2" />
              Self-Service Mapping
            </p>
          </div>
          <div class="card-content">
            <div class="level mb-4">
              <div class="level-left">
                <span class="icon is-large has-text-success">
                  <font-awesome-icon icon="cogs" size="3x" />
                </span>
              </div>
            </div>
            
            <p class="mb-4">
              Create custom field mappings by uploading your message format and mapping it to Westport's standardized formats.
            </p>

            <div class="box has-background-light mb-4">
              <p class="is-size-7">
                <strong>Features:</strong>
              </p>
              <ul class="is-size-7 ml-3">
                <li>✓ Upload your format (JSON, CSV, TXT)</li>
                <li>✓ Interactive field mapping wizard</li>
                <li>✓ Data transformation rules</li>
                <li>✓ Test with sample data</li>
                <li>✓ Save & export configurations</li>
              </ul>
            </div>

            <router-link to="/self-service-mapping" class="button is-success is-fullwidth">
              <span class="icon"><font-awesome-icon icon="arrow-right" /></span>
              <span>Create Custom Mapping</span>
            </router-link>
          </div>
        </div>
      </div>
    </div>

    <!-- Overview -->
    <div class="columns is-multiline mt-5">
      <div class="column is-12">
        <div class="card">
          <header class="card-header">
            <p class="card-header-title">
              <font-awesome-icon icon="info-circle" class="mr-2" />
              Integration Workflow
            </p>
          </header>
          <div class="card-content">
            <div class="columns">
              <div class="column is-3 has-text-centered">
                <div class="box">
                  <p class="heading is-size-6 mb-3">
                    <font-awesome-icon icon="1" class="mr-2" />
                    Download Templates
                  </p>
                  <p class="is-size-7 has-text-grey">Review Westport's standardized message formats</p>
                </div>
              </div>
              <div class="column is-3 has-text-centered">
                <div class="box">
                  <p class="heading is-size-6 mb-3">
                    <font-awesome-icon icon="2" class="mr-2" />
                    Create Mapping
                  </p>
                  <p class="is-size-7 has-text-grey">Upload your format and map to standards</p>
                </div>
              </div>
              <div class="column is-3 has-text-centered">
                <div class="box">
                  <p class="heading is-size-6 mb-3">
                    <font-awesome-icon icon="3" class="mr-2" />
                    Test & Validate
                  </p>
                  <p class="is-size-7 has-text-grey">Test mappings with sample data</p>
                </div>
              </div>
              <div class="column is-3 has-text-centered">
                <div class="box">
                  <p class="heading is-size-6 mb-3">
                    <font-awesome-icon icon="4" class="mr-2" />
                    Deploy Integration
                  </p>
                  <p class="is-size-7 has-text-grey">Export config and enable production</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- Supported Message Types -->
    <div class="columns is-multiline mt-5">
      <div class="column is-12">
        <div class="card">
          <header class="card-header">
            <p class="card-header-title">
              <font-awesome-icon icon="cube" class="mr-2" />
              Supported Message Types
            </p>
          </header>
          <div class="card-content">
            <div class="columns">
              <div class="column is-3">
                <div class="box">
                  <p class="heading">COPARN</p>
                  <p class="title is-6">Container Announcement</p>
                  <p class="is-size-7 has-text-grey">
                    Equipment/container announcement message for dispatch of an empty container, 
                    a full container or a container-load.
                  </p>
                </div>
              </div>
              <div class="column is-3">
                <div class="box">
                  <p class="heading">CODECO</p>
                  <p class="title is-6">Container Gate Movement</p>
                  <p class="is-size-7 has-text-grey">
                    Message to report movements of containers at a port or terminal. 
                    Used for gate entry/exit tracking.
                  </p>
                </div>
              </div>
              <div class="column is-3">
                <div class="box">
                  <p class="heading">COARRI</p>
                  <p class="title is-6">Container Arrival Notice</p>
                  <p class="is-size-7 has-text-grey">
                    Message to report the arrival of a container or equipment at a place 
                    of delivery or a port.
                  </p>
                </div>
              </div>
              <div class="column is-3">
                <div class="box">
                  <p class="heading">CUSDEC</p>
                  <p class="title is-6">Customs Declaration</p>
                  <p class="is-size-7 has-text-grey">
                    Message to declare goods for customs purposes, including details of 
                    items in containers.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: 'MessageMapping',
  data() {
    return {}
  }
}
</script>

<style scoped>
.message-mapping-hub {
  padding: 2rem 1rem;
}

.mapping-card {
  transition: all 0.3s ease;
  height: 100%;
  cursor: pointer;
}

.mapping-card:hover {
  box-shadow: 0 8px 24px rgba(0, 0, 0, 0.15);
  transform: translateY(-4px);
}

.mapping-card .card-header {
  background-color: #f8f9fa;
  border-bottom: 2px solid #e9ecef;
}

.box {
  border: 1px solid #e9ecef;
  transition: all 0.3s ease;
}

.box:hover {
  border-color: #3273dc;
  box-shadow: 0 2px 8px rgba(50, 115, 220, 0.1);
}

.button {
  margin-top: auto;
}

.columns {
  margin-bottom: 0;
}

.level {
  margin-bottom: 1rem;
}

ul {
  list-style: none;
  line-height: 1.8;
}

ul li {
  margin-bottom: 0.5rem;
}

.card-content {
  display: flex;
  flex-direction: column;
}
</style>

