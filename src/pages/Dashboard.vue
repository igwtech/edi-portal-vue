<template>
  <div class="dashboard">
    <nav class="breadcrumb mt-5" aria-label="breadcrumbs">
      <ul>
        <li class="is-active"><router-link to="/dashboard" aria-current="true">Dashboard</router-link></li>
      </ul>
    </nav>

    <!-- Header with Title and Date Range -->
    <div class="columns is-multiline mt-4">
      <div class="column is-12">
        <div class="level">
          <div class="level-left">
            <div class="level-item">
              <div>
                <h1 class="title mb-0">EDI Cockpit</h1>
              </div>
            </div>
          </div>
          <div class="level-right">
            <div class="level-item">
              <div class="field has-addons">
                <p class="control">
                  <span class="select">
                    <select v-model="dateRange" @change="updateDateRange">
                      <option value="week">This Week</option>
                      <option value="7days">Last 7 Days</option>
                      <option value="30days">Last 30 Days</option>
                      <option value="custom">Custom Range</option>
                    </select>
                  </span>
                </p>
                <p class="control">
                  <button class="button is-info blue-button" @click="refreshData">
                    <span class="icon">
                      <font-awesome-icon icon="sync" />
                    </span>
                    <span>Refresh</span>
                  </button>
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- Tabbed Navigation - Hidden for Partner role -->
    <div v-if="!isPartnerRole" class="columns is-multiline">
      <div class="column is-12">
        <div class="tabs is-boxed">
          <ul>
            <li :class="{ 'is-active': activeTab === 'overview' }">
              <a @click="activeTab = 'overview'">
                <span class="icon"><font-awesome-icon icon="chart-bar" /></span>
                <span>Overview</span>
              </a>
            </li>
            <li :class="{ 'is-active': activeTab === 'analytics' }">
              <a @click="activeTab = 'analytics'">
                <span class="icon"><font-awesome-icon icon="chart-line" /></span>
                <span>Analytics</span>
              </a>
            </li>
            <li :class="{ 'is-active': activeTab === 'forecast' }">
              <a @click="activeTab = 'forecast'">
                <span class="icon"><font-awesome-icon icon="star" /></span>
                <span>Predictive Analytics</span>
              </a>
            </li>
            <li :class="{ 'is-active': activeTab === 'api' }">
              <a @click="activeTab = 'api'">
                <span class="icon"><font-awesome-icon icon="code" /></span>
                <span>API Integration</span>
              </a>
            </li>
            <li :class="{ 'is-active': activeTab === 'monitoring' }">
              <a @click="activeTab = 'monitoring'">
                <span class="icon"><font-awesome-icon icon="video" /></span>
                <span>Live Monitoring</span>
              </a>
            </li>
          </ul>
        </div>
      </div>
    </div>

    <!-- TAB 1: OVERVIEW - Shown for all users -->
    <div v-if="activeTab === 'overview' || isPartnerRole">
      <!-- KPI Cards Section -->
      <section class="section pt-3">
        <div class="container">
          <h2 class="title is-5 mb-4">
            <font-awesome-icon icon="tachometer-alt" class="mr-2" />
            KPI Snapshot – Real-Time Metrics
          </h2>
          <div class="columns is-multiline">
            <!-- Total Messages Processed -->
            <div class="column is-one-quarter">
              <div class="card kpi-card gradient-blue-primary">
                <div class="card-content">
                  <div class="media">
                    <div class="media-left">
                      <span class="icon is-large has-text-white">
                        <font-awesome-icon icon="check-circle" size="2x" />
                      </span>
                    </div>
                    <div class="media-content">
                      <p class="title is-3 has-text-white mb-0">{{ formatNumber(kpiData.totalMessages) }}</p>
                      <p class="subtitle is-6 has-text-white-bis">Total Messages Processed</p>
                    </div>
                  </div>
                  <div class="progress-section">
                    <small class="has-text-white-bis">↑ 12.5% from last period</small>
                  </div>
                </div>
              </div>
            </div>

            <!-- Success Rate -->
            <div class="column is-one-quarter">
              <div class="card kpi-card gradient-blue-secondary">
                <div class="card-content">
                  <div class="media">
                    <div class="media-left">
                      <span class="icon is-large has-text-white">
                        <font-awesome-icon icon="arrow-up" size="2x" />
                      </span>
                    </div>
                    <div class="media-content">
                      <p class="title is-3 has-text-white mb-0">{{ kpiData.successRate }}%</p>
                      <p class="subtitle is-6 has-text-white-bis">Success Rate</p>
                    </div>
                  </div>
                  <div class="progress-bar" :style="{ width: kpiData.successRate + '%' }"></div>
                </div>
              </div>
            </div>

            <!-- Average Processing Time -->
            <div class="column is-one-quarter">
              <div class="card kpi-card gradient-blue-tertiary">
                <div class="card-content">
                  <div class="media">
                    <div class="media-left">
                      <span class="icon is-large has-text-white">
                        <font-awesome-icon icon="clock" size="2x" />
                      </span>
                    </div>
                    <div class="media-content">
                      <p class="title is-3 has-text-white mb-0">{{ kpiData.avgProcessTime }}s</p>
                      <p class="subtitle is-6 has-text-white-bis">Avg Processing Time</p>
                    </div>
                  </div>
                  <small class="has-text-white-bis">Median end-to-end latency</small>
                </div>
              </div>
            </div>

            <!-- SLA Breaches -->
            <div class="column is-one-quarter">
              <div class="card kpi-card gradient-yellow">
                <div class="card-content">
                  <div class="media">
                    <div class="media-left">
                      <span class="icon is-large has-text-dark-blue">
                        <font-awesome-icon icon="exclamation-triangle" size="2x" />
                      </span>
                    </div>
                    <div class="media-content">
                      <p class="title is-3 has-text-dark-blue mb-0">{{ kpiData.slaBreaches }}</p>
                      <p class="subtitle is-6 has-text-dark-blue-bis">SLA Breaches (Week)</p>
                    </div>
                  </div>
                  <small class="has-text-dark-blue-bis">Threshold breaches under SLA</small>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <!-- Partner Success Rate Chart - Hidden for Partner role -->
      <section v-if="!isPartnerRole" class="section">
        <div class="container">
          <div class="columns">
            <div class="column is-8">
              <div class="card">
                <header class="card-header" style="background-color: #e8f4f8; border-bottom: 2px solid #082b3f;">
                  <p class="card-header-title" style="color: #082b3f; font-weight: bold;">
                    <font-awesome-icon icon="chart-bar" class="mr-2" />
                    Success Rate by Partner
                  </p>
                  <p class="card-header-icon heading is-6">Heatmap View</p>
                </header>
                <div class="card-content">
                  <div class="partner-chart">
                    <div v-for="partner in partnerMetrics" :key="partner.name" class="partner-row">
                      <div class="partner-name">{{ partner.name }}</div>
                      <div class="partner-bar-container">
                        <div class="partner-bar" :style="{ width: partner.successRate + '%', backgroundColor: getPartnerColor(partner.successRate) }">
                          <span class="bar-label">{{ partner.successRate }}%</span>
                        </div>
                      </div>
                      <div class="partner-stats">
                        <small>✓ {{ partner.successful }} | ✗ {{ partner.failed }}</small>
                      </div>
                    </div>
                  </div>
                  <p class="help mt-4">
                    <strong>Tooltip:</strong> Success vs Failures by Partner — Click to drill down into partner detail table
                  </p>
                </div>
              </div>
            </div>

            <!-- Message Type Breakdown -->
            <div class="column is-4">
              <div class="card">
                <header class="card-header" style="background-color: #e8f4f8; border-bottom: 2px solid #082b3f;">
                  <p class="card-header-title" style="color: #082b3f; font-weight: bold;">
                    <font-awesome-icon icon="pie-chart" class="mr-2" />
                    Message Types Distribution
                  </p>
                </header>
                <div class="card-content">
                  <div class="message-type-list">
                    <div v-for="msg in messageTypeStats" :key="msg.type" class="message-type-item">
                      <div class="level">
                        <div class="level-left">
                          <div class="level-item">
                            <span class="tag" :style="{ backgroundColor: msg.color }">{{ msg.type }}</span>
                          </div>
                        </div>
                        <div class="level-right">
                          <div class="level-item">
                            <strong>{{ msg.count }}</strong>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <!-- Failure Cause Distribution - Hidden for Partner role -->
      <section v-if="!isPartnerRole" class="section">
        <div class="container">
          <div class="columns">
            <div class="column is-6">
              <div class="card">
                <header class="card-header" style="background-color: #e8f4f8; border-bottom: 2px solid #082b3f;">
                  <p class="card-header-title" style="color: #082b3f; font-weight: bold;">
                    <font-awesome-icon icon="bug" class="mr-2" />
                    Failure Cause Distribution
                  </p>
                </header>
                <div class="card-content">
                  <div class="failure-causes">
                    <div v-for="cause in failureCauses" :key="cause.name" class="failure-item">
                      <div class="level">
                        <div class="level-left">
                          <div class="level-item">
                            <div class="failure-indicator" :style="{ backgroundColor: cause.color }"></div>
                            <span>{{ cause.name }}</span>
                          </div>
                        </div>
                        <div class="level-right">
                          <div class="level-item">
                            <strong>{{ cause.percentage }}%</strong>
                          </div>
                        </div>
                      </div>
                      <progress class="progress" :value="cause.percentage" max="100" :style="{ accentColor: cause.color }"></progress>
                      <small class="has-text-grey">{{ cause.count }} occurrences | Codes: {{ cause.codes }}</small>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <!-- SLA Trend -->
            <div class="column is-6">
              <div class="card">
                <header class="card-header" style="background-color: #e8f4f8; border-bottom: 2px solid #082b3f;">
                  <p class="card-header-title" style="color: #082b3f; font-weight: bold;">
                    <font-awesome-icon icon="chart-line" class="mr-2" />
                    Weekly SLA Compliance
                  </p>
                </header>
                <div class="card-content">
                  <div class="sla-trend">
                    <div v-for="day in slaByDay" :key="day.date" class="sla-day">
                      <div class="day-header">
                        <strong>{{ day.date }}</strong>
                        <span class="tag is-small" :class="day.compliant ? 'is-success' : 'is-danger'">
                          {{ day.compliance }}%
                        </span>
                      </div>
                      <div class="day-breaches">
                        <span v-if="day.breaches > 0" class="tag is-warning">{{ day.breaches }} breaches</span>
                        <small class="has-text-grey">Avg resolution: {{ day.avgResolution }}</small>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <!-- Performance Detail Table -->
      <section class="section">
        <div class="container">
          <div class="card">
            <header class="card-header" style="background-color: #e8f4f8; border-bottom: 2px solid #082b3f;">
              <p class="card-header-title" style="color: #082b3f; font-weight: bold;">
                <font-awesome-icon icon="table" class="mr-2" />
                Message Performance Detail
              </p>
              <div class="card-header-icon">
                <div class="field has-addons">
                  <p class="control">
                    <input class="input" type="text" placeholder="Filter..." v-model="filterText">
                  </p>
                  <p class="control">
                    <button class="button is-info blue-button" @click="exportReport">
                      <span class="icon">
                        <font-awesome-icon icon="download" />
                      </span>
                      <span>Export</span>
                    </button>
                  </p>
                </div>
              </div>
            </header>
            <div class="card-content">
              <div class="table-container">
                <table class="table is-striped is-hoverable is-fullwidth">
                  <thead>
                    <tr>
                      <th @click="sortBy('partner')" class="sortable">Partner</th>
                      <th @click="sortBy('msgType')" class="sortable">Message Type</th>
                      <th @click="sortBy('total')" class="sortable">Total</th>
                      <th @click="sortBy('success')" class="sortable">Success</th>
                      <th @click="sortBy('failed')" class="sortable">Failed</th>
                      <th @click="sortBy('avgProc')" class="sortable">Avg Proc (s)</th>
                      <th @click="sortBy('slaStatus')" class="sortable">SLA Status</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr v-for="row in filteredPerformanceData" :key="row.id">
                      <td><strong>{{ row.partner }}</strong></td>
                      <td><span class="tag" style="background-color: #e8f4f8; color: #082b3f; font-weight: bold;">{{ row.msgType }}</span></td>
                      <td>{{ row.total }}</td>
                      <td><span class="has-text-success" style="font-weight: bold;">{{ row.success }}</span></td>
                      <td><span class="has-text-danger" style="font-weight: bold;">{{ row.failed }}</span></td>
                      <td>{{ row.avgProc }}</td>
                      <td>
                        <span v-if="row.slaStatus === 'Compliant'" class="tag" style="background-color: #082b3f; color: white; font-weight: bold;">
                          ✅ Compliant
                        </span>
                        <span v-else class="tag" style="background-color: #ffdd57; color: #0a1821; font-weight: bold;">
                          ⚠️ {{ row.slaStatus }}
                        </span>
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>

    <!-- TAB 2: ANALYTICS - Hidden for Partner role -->
    <div v-if="!isPartnerRole && activeTab === 'analytics'">
      <section class="section pt-3">
        <div class="container">
          <h2 class="title is-5 mb-4">
            <font-awesome-icon icon="chart-line" class="mr-2" />
            Processing Time Trend by Message Type
          </h2>
          <div class="card">
            <div class="card-content">
              <div class="analytics-chart">
                <p class="help mb-4">This chart tracks processing latency by message type, showing throughput consistency — a core KPI for operational efficiency. <strong>COPARN (Red)</strong>, <strong>COARRI (Blue)</strong>, <strong>CODECO (Green)</strong>.</p>
                <div class="chart-placeholder">
                  <svg viewBox="0 0 800 400" class="time-series-chart">
                    <!-- Grid lines -->
                    <line x1="50" y1="50" x2="50" y2="350" stroke="#ddd" stroke-width="1"/>
                    <line x1="50" y1="350" x2="750" y2="350" stroke="#ddd" stroke-width="1"/>
                    
                    <!-- Y-axis labels (seconds) -->
                    <text x="35" y="55" font-size="12" text-anchor="end">3.0s</text>
                    <text x="35" y="155" font-size="12" text-anchor="end">2.0s</text>
                    <text x="35" y="255" font-size="12" text-anchor="end">1.0s</text>
                    <text x="35" y="355" font-size="12" text-anchor="end">0.0s</text>
                    
                    <!-- COPARN (Red) -->
                    <polyline points="50,300 100,280 150,270 200,260 250,250 300,240 350,230 400,220 450,210 500,200 550,190 600,185 650,180 700,178 750,175" 
                              fill="none" stroke="#ff4757" stroke-width="2"/>
                    
                    <!-- COARRI (Blue) -->
                    <polyline points="50,280 100,270 150,255 200,245 250,235 300,225 350,215 400,205 450,195 500,185 550,175 600,170 650,165 700,160 750,158" 
                              fill="none" stroke="#2196F3" stroke-width="2"/>
                    
                    <!-- CODECO (Green) -->
                    <polyline points="50,310 100,290 150,280 200,270 250,260 300,250 350,240 400,230 450,220 500,210 550,200 600,195 650,190 700,185 750,180" 
                              fill="none" stroke="#4CAF50" stroke-width="2"/>
                    
                    <!-- X-axis labels (dates) -->
                    <text x="50" y="370" font-size="12">Nov 20</text>
                    <text x="200" y="370" font-size="12">Nov 22</text>
                    <text x="400" y="370" font-size="12">Nov 24</text>
                    <text x="600" y="370" font-size="12">Nov 26</text>
                    <text x="750" y="370" font-size="12">Nov 27</text>
                    
                    <!-- Legend -->
                    <line x1="500" y1="20" x2="520" y2="20" stroke="#ff4757" stroke-width="2"/>
                    <text x="530" y="25" font-size="12">COPARN</text>
                    
                    <line x1="600" y1="20" x2="620" y2="20" stroke="#2196F3" stroke-width="2"/>
                    <text x="630" y="25" font-size="12">COARRI</text>
                    
                    <line x1="700" y1="20" x2="720" y2="20" stroke="#4CAF50" stroke-width="2"/>
                    <text x="730" y="25" font-size="12">CODECO</text>
                  </svg>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <!-- Message Volume Distribution -->
      <section class="section">
        <div class="container">
          <h2 class="title is-5 mb-4">
            <font-awesome-icon icon="chart-bar" class="mr-2" />
            Message Volume by Type (7-Day Snapshot)
          </h2>
          <div class="columns is-multiline">
            <div class="column is-6">
              <div class="card">
                <div class="card-content">
                  <p class="heading mb-3">Daily Message Count by Type</p>
                  <div class="volume-chart">
                    <svg viewBox="0 0 700 300" class="bar-chart">
                      <!-- Gridlines -->
                      <line x1="50" y1="20" x2="50" y2="250" stroke="#ddd" stroke-width="1"/>
                      <line x1="50" y1="250" x2="700" y2="250" stroke="#ddd" stroke-width="1"/>
                      
                      <!-- Y-axis labels -->
                      <text x="40" y="25" font-size="11" text-anchor="end">2000</text>
                      <text x="40" y="105" font-size="11" text-anchor="end">1500</text>
                      <text x="40" y="185" font-size="11" text-anchor="end">1000</text>
                      <text x="40" y="255" font-size="11" text-anchor="end">0</text>
                      
                      <!-- Bars for Nov 21-27 -->
                      <!-- Nov 21 -->
                      <rect x="60" y="180" width="15" height="70" fill="#ff4757"/>
                      <rect x="77" y="190" width="15" height="60" fill="#2196F3"/>
                      <rect x="94" y="175" width="15" height="75" fill="#4CAF50"/>
                      
                      <!-- Nov 22 -->
                      <rect x="115" y="170" width="15" height="80" fill="#ff4757"/>
                      <rect x="132" y="185" width="15" height="65" fill="#2196F3"/>
                      <rect x="149" y="165" width="15" height="85" fill="#4CAF50"/>
                      
                      <!-- Nov 23 -->
                      <rect x="170" y="160" width="15" height="90" fill="#ff4757"/>
                      <rect x="187" y="175" width="15" height="75" fill="#2196F3"/>
                      <rect x="204" y="155" width="15" height="95" fill="#4CAF50"/>
                      
                      <!-- Nov 24 -->
                      <rect x="225" y="150" width="15" height="100" fill="#ff4757"/>
                      <rect x="242" y="170" width="15" height="80" fill="#2196F3"/>
                      <rect x="259" y="145" width="15" height="105" fill="#4CAF50"/>
                      
                      <!-- Nov 25 -->
                      <rect x="280" y="165" width="15" height="85" fill="#ff4757"/>
                      <rect x="297" y="180" width="15" height="70" fill="#2196F3"/>
                      <rect x="314" y="160" width="15" height="90" fill="#4CAF50"/>
                      
                      <!-- Nov 26 -->
                      <rect x="335" y="155" width="15" height="95" fill="#ff4757"/>
                      <rect x="352" y="175" width="15" height="75" fill="#2196F3"/>
                      <rect x="369" y="150" width="15" height="100" fill="#4CAF50"/>
                      
                      <!-- Nov 27 -->
                      <rect x="390" y="170" width="15" height="80" fill="#ff4757"/>
                      <rect x="407" y="185" width="15" height="65" fill="#2196F3"/>
                      <rect x="424" y="165" width="15" height="85" fill="#4CAF50"/>
                      
                      <!-- X-axis labels -->
                      <text x="77" y="270" font-size="11" text-anchor="middle">Nov 21</text>
                      <text x="132" y="270" font-size="11" text-anchor="middle">Nov 22</text>
                      <text x="187" y="270" font-size="11" text-anchor="middle">Nov 23</text>
                      <text x="242" y="270" font-size="11" text-anchor="middle">Nov 24</text>
                      <text x="297" y="270" font-size="11" text-anchor="middle">Nov 25</text>
                      <text x="352" y="270" font-size="11" text-anchor="middle">Nov 26</text>
                      <text x="407" y="270" font-size="11" text-anchor="middle">Nov 27</text>
                      
                      <!-- Legend -->
                      <rect x="450" y="10" width="10" height="10" fill="#ff4757"/>
                      <text x="465" y="19" font-size="11">COPARN</text>
                      
                      <rect x="580" y="10" width="10" height="10" fill="#2196F3"/>
                      <text x="595" y="19" font-size="11">COARRI</text>
                      
                      <rect x="650" y="10" width="10" height="10" fill="#4CAF50"/>
                      <text x="665" y="19" font-size="11">CODECO</text>
                    </svg>
                  </div>
                </div>
              </div>
            </div>

            <div class="column is-6">
              <div class="card">
                <div class="card-content">
                  <p class="heading mb-3">Message Type Distribution (Pie Chart)</p>
                  <div class="pie-chart">
                    <svg viewBox="0 0 300 300" class="pie-chart-svg">
                      <!-- COPARN: 40% (144 degrees) -->
                      <circle cx="150" cy="150" r="80" fill="none" stroke="#ff4757" stroke-width="25" stroke-dasharray="201 502" stroke-dashoffset="0" opacity="0.8"/>
                      
                      <!-- COARRI: 25% (90 degrees) -->
                      <circle cx="150" cy="150" r="80" fill="none" stroke="#2196F3" stroke-width="25" stroke-dasharray="126 502" stroke-dashoffset="-201" opacity="0.8"/>
                      
                      <!-- CODECO: 20% (72 degrees) -->
                      <circle cx="150" cy="150" r="80" fill="none" stroke="#4CAF50" stroke-width="25" stroke-dasharray="100 502" stroke-dashoffset="-327" opacity="0.8"/>
                      
                      <!-- IFTMBC: 10% (36 degrees) -->
                      <circle cx="150" cy="150" r="80" fill="none" stroke="#ff9800" stroke-width="25" stroke-dasharray="50 502" stroke-dashoffset="-427" opacity="0.8"/>
                      
                      <!-- Others: 5% (18 degrees) -->
                      <circle cx="150" cy="150" r="80" fill="none" stroke="#9c27b0" stroke-width="25" stroke-dasharray="25 502" stroke-dashoffset="-477" opacity="0.8"/>
                      
                      <!-- Center circle for donut effect -->
                      <circle cx="150" cy="150" r="50" fill="white"/>
                      
                      <!-- Text labels -->
                      <text x="150" y="145" font-size="20" font-weight="bold" text-anchor="middle">40%</text>
                      <text x="150" y="165" font-size="12" text-anchor="middle">COPARN</text>
                    </svg>
                  </div>
                  <div class="mt-4">
                    <p class="mb-2"><strong>Distribution Summary:</strong></p>
                    <ul style="margin-left: 1.5rem;">
                      <li><span style="color: #ff4757;">●</span> COPARN: 2,050 (40%)</li>
                      <li><span style="color: #2196F3;">●</span> COARRI: 1,281 (25%)</li>
                      <li><span style="color: #4CAF50;">●</span> CODECO: 1,025 (20%)</li>
                      <li><span style="color: #ff9800;">●</span> IFTMBC: 512 (10%)</li>
                      <li><span style="color: #9c27b0;">●</span> Others: 256 (5%)</li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <!-- Channel Performance Breakdown -->
      <section class="section">
        <div class="container">
          <h2 class="title is-5 mb-4" style="color: #082b3f;">
            <font-awesome-icon icon="exchange-alt" class="mr-2" />
            Channel Performance Metrics
          </h2>
          <div class="columns is-multiline">
            <div class="column is-3" v-for="channel in analyticsChannels" :key="channel.id">
              <div class="card" style="border-top: 3px solid #082b3f;">
                <div class="card-content">
                  <p class="heading" style="color: #082b3f; font-weight: bold;">{{ channel.name }}</p>
                  <p class="title is-5 mb-2" style="color: #0a3a52;">{{ channel.volume }}</p>
                  <div class="metrics-list">
                    <div class="metric-row">
                      <small style="color: #082b3f;">Success Rate:</small>
                      <strong class="has-text-success" style="font-weight: bold;">{{ channel.successRate }}%</strong>
                    </div>
                    <div class="metric-row">
                      <small style="color: #082b3f;">Avg Latency:</small>
                      <strong style="color: #0a3a52; font-weight: bold;">{{ channel.avgLatency }}ms</strong>
                    </div>
                    <div class="metric-row">
                      <small style="color: #082b3f;">Peak TPS:</small>
                      <strong>{{ channel.peakTps }}</strong>
                    </div>
                    <div class="metric-row">
                      <small>Uptime:</small>
                      <strong class="has-text-info">{{ channel.uptime }}%</strong>
                    </div>
                  </div>
                  <progress class="progress is-small is-success mt-3" :value="channel.successRate" max="100"></progress>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <!-- Detailed Analytics by Partner -->
      <section class="section">
        <div class="container">
          <h2 class="title is-5 mb-4" style="color: #082b3f;">
            <font-awesome-icon icon="users" class="mr-2" />
            Partner Performance Analytics (Top 10 Partners)
          </h2>
          <div class="columns">
            <div class="column is-12">
              <div class="card">
                <div class="card-content">
                  <div class="partner-analytics">
                    <div v-for="partner in analyticsPartners" :key="partner.id" class="partner-analytics-row" style="border-left: 4px solid #082b3f; background-color: #f8fbfc;">
                      <div class="partner-info">
                        <strong style="color: #082b3f;">{{ partner.name }}</strong>
                        <div class="partner-metrics">
                          <span class="metric">
                            <small class="has-text-grey">Success Rate:</small>
                            <span class="tag is-light">{{ partner.successRate }}%</span>
                          </span>
                          <span class="metric">
                            <small class="has-text-grey">Messages:</small>
                            <span class="tag is-light">{{ partner.throughput }}</span>
                          </span>
                          <span class="metric">
                            <small class="has-text-grey">Avg Latency:</small>
                            <span class="tag is-light">{{ partner.latency }}ms</span>
                          </span>
                          <span class="metric">
                            <small class="has-text-grey">Trend:</small>
                            <span class="tag is-light">{{ partner.trend }}</span>
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>

    <!-- TAB 3: PREDICTIVE ANALYTICS - Hidden for Partner role -->
    <div v-if="!isPartnerRole && activeTab === 'forecast'">
      <section class="section pt-3">
        <div class="container">
          <div class="notification" style="background-color: #e8f4f8; border-left: 4px solid #082b3f; color: #082b3f;">
            <button class="delete"></button>
            <strong>Predictive Analytics Preview:</strong> The model forecasts throughput and potential failures using rolling 7-day averages — enabling proactive resource allocation.
          </div>

          <!-- Forecast Cards -->
          <div class="columns is-multiline mb-5">
            <div class="column is-6">
              <div class="card forecast-card" style="border-top: 3px solid #082b3f;">
                <div class="card-content">
                  <div class="level">
                    <div class="level-left">
                      <div class="level-item">
                        <div>
                          <p class="heading" style="color: #082b3f;">Predicted Failure Rate (Next 7 Days)</p>
                          <p class="title" style="color: #082b3f;">0.9%</p>
                          <small style="color: #0a3a52; font-weight: bold;">±0.2% confidence interval</small>
                        </div>
                      </div>
                    </div>
                    <div class="level-right">
                      <div class="level-item">
                        <span class="icon is-large has-text-success">
                          <font-awesome-icon icon="arrow-down" size="2x" />
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div class="column is-6">
              <div class="card forecast-card" style="border-top: 3px solid #082b3f;">
                <div class="card-content">
                  <div class="level">
                    <div class="level-left">
                      <div class="level-item">
                        <div>
                          <p class="heading" style="color: #082b3f;">Predicted Success Rate (Next 7 Days)</p>
                          <p class="title" style="color: #082b3f;">99.1%</p>
                          <small style="color: #0a3a52; font-weight: bold;">Based on 30-day trend analysis</small>
                        </div>
                      </div>
                    </div>
                    <div class="level-right">
                      <div class="level-item">
                        <span class="icon is-large has-text-success">
                          <font-awesome-icon icon="arrow-up" size="2x" />
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <!-- Risk Heatmap -->
          <h2 class="title is-5 mb-4">
            <font-awesome-icon icon="fire" class="mr-2" />
            Partner SLA Breach Risk Forecast
          </h2>
          <div class="card">
            <div class="card-content">
              <p class="help mb-4" style="color: #082b3f; font-weight: bold;">Heatmap highlights partners likely to breach SLA in the next 7 days based on current trends.</p>
              <div class="forecast-heatmap">
                <div v-for="partner in forecastRisks" :key="partner.name" class="risk-row">
                  <div class="risk-label" style="color: #082b3f; font-weight: bold;">{{ partner.name }}</div>
                  <div class="risk-bar" :style="{ backgroundColor: getRiskColor(partner.riskLevel) }">
                    <span class="risk-value" style="font-weight: bold; color: white;">{{ partner.riskLevel }}% Risk</span>
                  </div>
                  <div class="risk-status">
                    <span :class="['tag']" :style="{ backgroundColor: partner.riskLevel > 50 ? '#ffdd57' : '#082b3f', color: partner.riskLevel > 50 ? '#0a1821' : 'white', fontWeight: 'bold' }">
                      {{ partner.riskLevel > 50 ? '⚠️ High Risk' : '✅ Low Risk' }}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <!-- Forecast Models -->
          <section class="section">
            <div class="columns">
              <div class="column is-6">
                <div class="card">
                  <header class="card-header" style="background-color: #e8f4f8; border-bottom: 2px solid #082b3f;">
                    <p class="card-header-title" style="color: #082b3f; font-weight: bold;">
                      <font-awesome-icon icon="brain" class="mr-2" />
                      Model Details
                    </p>
                  </header>
                  <div class="card-content">
                    <div class="content">
                      <ul style="color: #0a3a52;">
                        <li><strong style="color: #082b3f;">Algorithm:</strong> Exponential Smoothing (ETS)</li>
                        <li><strong style="color: #082b3f;">Training Period:</strong> Last 60 days</li>
                        <li><strong style="color: #082b3f;">Forecast Horizon:</strong> 7 days</li>
                        <li><strong style="color: #082b3f;">Confidence Level:</strong> 95%</li>
                        <li><strong style="color: #082b3f;">Last Updated:</strong> {{ currentTime }}</li>
                      </ul>
                    </div>
                  </div>
                </div>
              </div>

              <div class="column is-6">
                <div class="card">
                  <header class="card-header" style="background-color: #e8f4f8; border-bottom: 2px solid #082b3f;">
                    <p class="card-header-title" style="color: #082b3f; font-weight: bold;">

                      <font-awesome-icon icon="check-circle" class="mr-2" />
                      Key Insights
                    </p>
                  </header>
                  <div class="card-content">
                    <div class="content">
                      <ul>
                        <li>Throughput stable, trending +2.1% week-over-week</li>
                        <li>Latency spikes detected on SFTP integrations</li>
                        <li>No critical partner degradation forecasted</li>
                        <li>Recommended: Increase buffer for SFTP timeouts</li>
                        <li>Alert: Monitor MSC for potential SLA breach</li>
                      </ul>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>
        </div>
      </section>
    </div>

    <!-- TAB 4: API INTEGRATION - Hidden for Partner role -->
    <div v-if="!isPartnerRole && activeTab === 'api'">
      <section class="section pt-3">
        <div class="container">
          <div class="notification" style="background-color: #e8f4f8; border-left: 4px solid #082b3f; color: #082b3f;">
            <button class="delete"></button>
            <strong>API Integration:</strong> Every metric here is available through API.
          </div>

          <!-- API Endpoints -->
          <h2 class="title is-5 mb-4" style="color: #082b3f;">
            <font-awesome-icon icon="code" class="mr-2" />
            Available API Endpoints
          </h2>

          <div class="columns is-multiline">
            <div class="column is-6" v-for="endpoint in apiEndpoints" :key="endpoint.id">
              <div class="card">
                <header class="card-header" style="background-color: #e8f4f8; border-bottom: 2px solid #082b3f;">
                  <p class="card-header-title" style="color: #082b3f; font-weight: bold;">{{ endpoint.name }}</p>
                  <p class="card-header-icon">
                    <span class="tag" :class="'is-' + endpoint.method.toLowerCase()">{{ endpoint.method }}</span>
                  </p>
                </header>
                <div class="card-content">
                  <div class="content">
                    <p><strong>Endpoint:</strong></p>
                    <code class="api-endpoint">{{ endpoint.endpoint }}</code>
                    <p class="mt-3"><strong>Description:</strong></p>
                    <p>{{ endpoint.description }}</p>
                    <p class="mt-3"><strong>Example:</strong></p>
                    <code class="api-example">{{ endpoint.example }}</code>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <!-- BI Tool Integration -->
          <section class="section">
            <h2 class="title is-5 mb-4" style="color: #082b3f;">
              <font-awesome-icon icon="puzzle-piece" class="mr-2" />
              Embed in BI Tools
            </h2>
            <div class="columns">
              <div class="column is-4">
                <div class="card" style="border-top: 3px solid #082b3f;">
                  <header class="card-header" style="background-color: #e8f4f8; border-bottom: 2px solid #082b3f;">
                    <p class="card-header-title" style="color: #082b3f; font-weight: bold;">Power BI</p>
                  </header>
                  <div class="card-content">
                    <div class="bi-integration">
                      <p class="heading" style="color: #082b3f; font-weight: bold;">Integration Steps</p>
                      <ol style="color: #0a3a52;">
                        <li>Open Power BI Desktop</li>
                        <li>Select "Get Data" → "Web"</li>
                        <li>Enter API endpoint URL</li>
                        <li>Configure authentication</li>
                        <li>Build custom visuals</li>
                      </ol>
                      <button class="button is-info blue-button is-fullwidth mt-3">
                        <span class="icon">
                          <font-awesome-icon icon="external-link-alt" />
                        </span>
                        <span>Power BI Docs</span>
                      </button>
                    </div>
                  </div>
                </div>
              </div>

              <div class="column is-4">
                <div class="card" style="border-top: 3px solid #082b3f;">
                  <header class="card-header" style="background-color: #e8f4f8; border-bottom: 2px solid #082b3f;">
                    <p class="card-header-title" style="color: #082b3f; font-weight: bold;">Grafana</p>
                  </header>
                  <div class="card-content">
                    <div class="bi-integration">
                      <p class="heading">Integration Steps</p>
                      <ol>
                        <li>Install Grafana</li>
                        <li>Add Data Source → Custom API</li>
                        <li>Configure JSON API</li>
                        <li>Create dashboard panels</li>
                        <li>Set refresh intervals</li>
                      </ol>
                      <button class="button is-warning is-fullwidth mt-3">
                        <span class="icon">
                          <font-awesome-icon icon="external-link-alt" />
                        </span>
                        <span>Grafana Docs</span>
                      </button>
                    </div>
                  </div>
                </div>
              </div>

              <div class="column is-4">
                <div class="card" style="border-top: 3px solid #082b3f;">
                  <header class="card-header" style="background-color: #e8f4f8; border-bottom: 2px solid #082b3f;">
                    <p class="card-header-title" style="color: #082b3f; font-weight: bold;">Tableau</p>
                  </header>
                  <div class="card-content">
                    <div class="bi-integration">
                      <p class="heading">Integration Steps</p>
                      <ol>
                        <li>Open Tableau Desktop</li>
                        <li>Connect to Web Data Connector</li>
                        <li>Input API credentials</li>
                        <li>Map data dimensions</li>
                        <li>Publish to Tableau Server</li>
                      </ol>
                      <button class="button is-success is-fullwidth mt-3">
                        <span class="icon">
                          <font-awesome-icon icon="external-link-alt" />
                        </span>
                        <span>Tableau Docs</span>
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>

          <!-- Export Options -->
          <section class="section">
            <h2 class="title is-5 mb-4" style="color: #082b3f;">
              <font-awesome-icon icon="download" class="mr-2" />
              Export & Distribution
            </h2>
            <div class="card">
              <div class="card-content">
                <div class="columns">
                  <div class="column is-6">
                    <button class="button is-info blue-button is-fullwidth mb-2">
                      <span class="icon">
                        <font-awesome-icon icon="file-excel" />
                      </span>
                      <span>Export to Excel</span>
                    </button>
                    <p class="help" style="color: #082b3f; font-weight: bold;">Includes charts, raw data, and pivot tables</p>
                  </div>
                  <div class="column is-6">
                    <button class="button is-fullwidth mb-2" style="background-color: #f14668; color: white; border-color: #f14668; font-weight: bold;">
                      <span class="icon">
                        <font-awesome-icon icon="file-pdf" />
                      </span>
                      <span>Export to PDF</span>
                    </button>
                    <p class="help" style="color: #082b3f; font-weight: bold;">Professional report format for stakeholders</p>
                  </div>
                </div>
                <div class="divider mt-4 mb-4"></div>
                <p class="mb-3" style="color: #082b3f; font-weight: bold;"><strong>Schedule Automated Reports:</strong></p>
                <div class="field">
                  <label class="label" style="color: #082b3f; font-weight: bold;">Email Recipients (comma-separated)</label>
                  <div class="control">
                    <input class="input" type="email" placeholder="user@example.com" v-model="emailRecipients">
                  </div>
                </div>
                <div class="field">
                  <label class="label" style="color: #082b3f; font-weight: bold;">Frequency</label>
                  <div class="control">
                    <div class="select is-fullwidth">
                      <select v-model="reportFrequency">
                        <option value="daily">Daily</option>
                        <option value="weekly">Weekly</option>
                        <option value="monthly">Monthly</option>
                      </select>
                    </div>
                  </div>
                </div>
                <button class="button is-info blue-button is-fullwidth" @click="scheduleReport">
                  <span class="icon">
                    <font-awesome-icon icon="clock" />
                  </span>
                  <span>Schedule Report</span>
                </button>
                <p class="help mt-3" style="color: #082b3f; font-weight: bold;">💾 Sample file: <code style="background-color: #e8f4f8; color: #082b3f; padding: 0.25rem 0.5rem; border-radius: 3px;">weekly_report_edic_westports_2025-11-27.xlsx</code></p>
              </div>
            </div>
          </section>
        </div>
      </section>
    </div>

    <!-- TAB 5: LIVE MONITORING - Hidden for Partner role -->
    <div v-if="!isPartnerRole && activeTab === 'monitoring'">
      <section class="section pt-3">
        <div class="container">
          <!-- Control Panel -->
          <div class="columns is-multiline mb-5">
            <div class="column is-12">
              <div class="card" style="background-color: #f8fbfc;">
                <div class="card-content">
                  <div class="columns">
                    <!-- Filters -->
                    <div class="column is-9">
                      <div class="columns is-multiline">
                        <div class="column is-3">
                          <div class="field">
                            <label class="label" style="color: #082b3f; font-weight: bold;">Partner</label>
                            <div class="control">
                              <div class="select is-fullwidth">
                                <select v-model="monitoringFilters.partner" style="border-color: #082b3f;">
                                  <option value="">All Partners</option>
                                  <option value="Maersk">Maersk</option>
                                  <option value="CMA CGM">CMA CGM</option>
                                  <option value="MSC">MSC</option>
                                  <option value="Hapag-Lloyd">Hapag-Lloyd</option>
                                </select>
                              </div>
                            </div>
                          </div>
                        </div>
                        <div class="column is-3">
                          <div class="field">
                            <label class="label" style="color: #082b3f; font-weight: bold;">Message Type</label>
                            <div class="control">
                              <div class="select is-fullwidth">
                                <select v-model="monitoringFilters.messageType" style="border-color: #082b3f;">
                                  <option value="">All Types</option>
                                  <option value="COPARN">COPARN</option>
                                  <option value="COARRI">COARRI</option>
                                  <option value="CODECO">CODECO</option>
                                </select>
                              </div>
                            </div>
                          </div>
                        </div>
                        <div class="column is-3">
                          <div class="field">
                            <label class="label" style="color: #082b3f; font-weight: bold;">Status</label>
                            <div class="control">
                              <div class="select is-fullwidth">
                                <select v-model="monitoringFilters.status" style="border-color: #082b3f;">
                                  <option value="">All Statuses</option>
                                  <option value="Validated">Validated</option>
                                  <option value="Failed">Failed</option>
                                  <option value="Processing">Processing</option>
                                </select>
                              </div>
                            </div>
                          </div>
                        </div>
                        <div class="column is-3">
                          <div class="field">
                            <label class="label" style="color: #082b3f; font-weight: bold;">Time Range</label>
                            <div class="control">
                              <div class="select is-fullwidth">
                                <select v-model="monitoringFilters.timeRange" style="border-color: #082b3f;">
                                  <option value="1h">Last Hour</option>
                                  <option value="24h">Last 24 Hours</option>
                                  <option value="7d">Last 7 Days</option>
                                  <option value="all">All Time</option>
                                </select>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                    
                    <!-- Control Buttons -->
                    <div class="column is-3">
                      <div class="buttons are-small">
                        <button class="button is-info blue-button" @click="refreshData">
                          <font-awesome-icon icon="sync" class="mr-1" />
                          Refresh
                        </button>
                      </div>
                    </div>
                  </div>

                  <!-- Failure Simulation Toggle -->
                  <div class="columns mt-3">
                    <div class="column is-12">
                      <div class="level">
                        <div class="level-left">
                          <div class="level-item">
                            <label class="checkbox">
                              <input type="checkbox" v-model="monitoringFailureSimulation">
                              <strong class="ml-2" :style="{ color: monitoringFailureSimulation ? '#f14668' : '#082b3f', fontWeight: 'bold' }">
                                <font-awesome-icon :icon="monitoringFailureSimulation ? 'times-circle' : 'check-circle'" class="mr-1" />
                                Failure Simulation: {{ monitoringFailureSimulation ? 'ON' : 'OFF' }}
                              </strong>
                            </label>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <!-- Live Counters by Type -->
          <div class="columns is-multiline mb-5">
            <div class="column is-4">
              <div class="card monitoring-stat-card" style="background: linear-gradient(135deg, #082b3f 0%, #0a3a52 100%);">
                <div class="card-content has-text-white">
                  <p class="heading has-text-white" style="font-weight: bold;">
                    <font-awesome-icon icon="file-invoice" class="mr-2" />
                    COPARN Messages
                  </p>
                  <p class="title is-3 has-text-white mb-2" style="font-weight: bold;">{{ countMonitoringByType('COPARN') }}</p>
                  <div class="is-size-7 has-text-white-bis" style="font-weight: bold;">
                    <span>✓ {{ countMonitoringByTypeAndStatus('COPARN', 'Validated') }} | </span>
                    <span>✗ {{ countMonitoringByTypeAndStatus('COPARN', 'Failed') }}</span>
                  </div>
                </div>
              </div>
            </div>
            <div class="column is-4">
              <div class="card monitoring-stat-card" style="background: linear-gradient(135deg, #0a3a52 0%, #082b3f 100%);">

                <div class="card-content has-text-white">
                  <p class="heading has-text-white" style="font-weight: bold;">
                    <font-awesome-icon icon="ship" class="mr-2" />
                    COARRI Messages
                  </p>
                  <p class="title is-3 has-text-white mb-2" style="font-weight: bold;">{{ countMonitoringByType('COARRI') }}</p>
                  <div class="is-size-7 has-text-white-bis" style="font-weight: bold;">
                    <span>✓ {{ countMonitoringByTypeAndStatus('COARRI', 'Validated') }} | </span>
                    <span>✗ {{ countMonitoringByTypeAndStatus('COARRI', 'Failed') }}</span>
                  </div>
                </div>
              </div>
            </div>
            <div class="column is-4">
              <div class="card monitoring-stat-card" style="background: linear-gradient(135deg, #ffdd57 0%, #ffd93d 100%);">
                <div class="card-content" style="color: #0a1821;">
                  <p class="heading" style="color: #0a1821; font-weight: bold;">

                    <font-awesome-icon icon="boxes" class="mr-2" />
                    CODECO Messages
                  </p>
                  <p class="title is-3" style="color: #0a1821; font-weight: bold;">{{ countMonitoringByType('CODECO') }}</p>
                  <div class="is-size-7" style="color: #0a1821; font-weight: bold;">
                    <span>✓ {{ countMonitoringByTypeAndStatus('CODECO', 'Validated') }} | </span>
                    <span>✗ {{ countMonitoringByTypeAndStatus('CODECO', 'Failed') }}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <!-- Message Groups by Type -->
          <div class="columns is-multiline">
            <div class="column is-12">
              <div v-for="messageType in ['COPARN', 'COARRI', 'CODECO']" :key="messageType" class="mb-6">
                <div class="card">
                  <header class="card-header" style="background-color: #e8f4f8; border-bottom: 2px solid #082b3f;">
                    <p class="card-header-title" style="color: #082b3f; font-weight: bold;">
                      <font-awesome-icon :icon="getMonitoringTypeIcon(messageType)" class="mr-2" />
                      {{ messageType }} Messages ({{ countMonitoringByType(messageType) }})
                    </p>
                  </header>
                  <div class="card-content">
                    <div class="table-container">
                      <table class="table is-fullwidth is-hoverable is-striped">
                        <thead>
                          <tr>
                            <th style="width: 8%;">ID</th>
                            <th style="width: 15%;">Partner</th>
                            <th style="width: 12%;">Status</th>
                            <th style="width: 12%;">Channel</th>
                            <th style="width: 12%;">Processing</th>
                            <th style="width: 18%;">Timestamp</th>
                            <th style="width: 13%;">Size</th>
                          </tr>
                        </thead>
                        <tbody>
                          <tr v-for="message in getMonitoringMessagesByType(messageType)" :key="message.id" :class="getMonitoringMessageRowClass(message)">
                            <td>
                              <span class="tag is-light">{{ message.id.substring(0, 6) }}</span>
                            </td>
                            <td>
                              <strong>{{ message.partner }}</strong>
                            </td>
                            <td>
                              <span class="tag" :class="'is-' + getMonitoringStatusTagClass(message.status)">
                                {{ message.status }}
                              </span>
                            </td>
                            <td>
                              <small>{{ message.channel }}</small>
                            </td>
                            <td>
                              <small>{{ message.processingTime }}</small>
                            </td>
                            <td>
                              <small>{{ formatMonitoringTime(message.timestamp) }}</small>
                            </td>
                            <td>
                              <small>{{ message.size }}</small>
                            </td>
                          </tr>
                          <tr v-if="getMonitoringMessagesByType(messageType).length === 0">
                            <td colspan="7" class="has-text-centered has-text-grey py-5">
                              <font-awesome-icon icon="inbox" class="mr-2" />
                              No messages found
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
        </div>
      </section>
    </div>
  </div>
</template>

<script>
import { mapState, mapGetters } from 'vuex'

export default {
  name: 'Dashboard',
  data() {
    return {
      activeTab: 'overview',
      dateRange: '7days',
      filterText: '',
      sortColumn: 'partner',
      sortDirection: 'asc',
      emailRecipients: '',
      reportFrequency: 'weekly',
      currentTime: new Date().toLocaleString(),
      
      // Monitoring Tab Data
      monitoringFilters: {
        partner: '',
        messageType: '',
        status: '',
        timeRange: '24h'
      },
      monitoringFailureSimulation: false,
      
      // KPI Data
      kpiData: {
        totalMessages: 18245,
        successRate: 98.4,
        avgProcessTime: 1.8,
        slaBreaches: 3
      },
      
      // Partner Metrics
      partnerMetrics: [
        { name: 'MAERSK', successRate: 99.2, successful: 1185, failed: 15 },
        { name: 'MSC', successRate: 97.8, successful: 955, failed: 25 },
        { name: 'CMA CGM', successRate: 98.1, successful: 1112, failed: 28 },
        { name: 'COSCO', successRate: 98.9, successful: 892, failed: 12 },
        { name: 'Evergreen', successRate: 97.2, successful: 756, failed: 45 }
      ],
      
      // Message Type Stats
      messageTypeStats: [
        { type: 'COPARN', count: 4500, color: '#ff4757' },
        { type: 'COARRI', count: 3800, color: '#2196F3' },
        { type: 'CODECO', count: 5200, color: '#4CAF50' },
        { type: 'BAPLIE', count: 2450, color: '#ff9800' },
        { type: 'IFTMIN', count: 2295, color: '#9c27b0' }
      ],
      
      // Failure Causes
      failureCauses: [
        { name: 'Network / SFTP timeout', percentage: 35, count: 87, codes: 'TIMEOUT-001, TIMEOUT-002', color: '#ff4757' },
        { name: 'Invalid mapping', percentage: 28, count: 70, codes: 'MAPPING-INVALID', color: '#ff9800' },
        { name: 'Missing mandatory field', percentage: 22, count: 55, codes: 'VALIDATION-001', color: '#ffc107' },
        { name: 'System timeout', percentage: 10, count: 25, codes: 'SYS-TIMEOUT', color: '#f44336' },
        { name: 'Other', percentage: 5, count: 13, codes: 'MISC-001', color: '#999' }
      ],
      
      // SLA by Day
      slaByDay: [
        { date: 'Nov 21', compliance: 100, breaches: 0, compliant: true, avgResolution: 'N/A' },
        { date: 'Nov 22', compliance: 98, breaches: 1, compliant: true, avgResolution: '2h 30m' },
        { date: 'Nov 23', compliance: 99, breaches: 0, compliant: true, avgResolution: 'N/A' },
        { date: 'Nov 24', compliance: 97, breaches: 1, compliant: true, avgResolution: '1h 45m' },
        { date: 'Nov 25', compliance: 96, breaches: 3, compliant: true, avgResolution: '3h 42m' },
        { date: 'Nov 26', compliance: 99, breaches: 0, compliant: true, avgResolution: 'N/A' },
        { date: 'Nov 27', compliance: 98, breaches: 1, compliant: true, avgResolution: '2h 15m' }
      ],
      
      // Performance Detail Data
      performanceData: [
        { id: 1, partner: 'MAERSK', msgType: 'COPARN', total: 1200, success: 1185, failed: 15, avgProc: 1.6, slaStatus: 'Compliant' },
        { id: 2, partner: 'MSC', msgType: 'CODECO', total: 980, success: 955, failed: 25, avgProc: 1.9, slaStatus: '1 Breach' },
        { id: 3, partner: 'CMA CGM', msgType: 'COARRI', total: 1140, success: 1112, failed: 28, avgProc: 1.7, slaStatus: 'Compliant' },
        { id: 4, partner: 'COSCO', msgType: 'BAPLIE', total: 904, success: 892, failed: 12, avgProc: 1.5, slaStatus: 'Compliant' },
        { id: 5, partner: 'Evergreen', msgType: 'IFTMIN', total: 801, success: 756, failed: 45, avgProc: 2.1, slaStatus: '2 Breaches' },
        { id: 6, partner: 'ONE', msgType: 'COPARN', total: 720, success: 698, failed: 22, avgProc: 1.8, slaStatus: 'Compliant' }
      ],
      
      // Analytics Partners
      analyticsPartners: [
        { id: 1, name: 'MAERSK', successRate: 99.2, throughput: 245, latency: 1200, trend: '↑ +5.2%' },
        { id: 2, name: 'MSC', successRate: 97.8, throughput: 198, latency: 1450, trend: '→ 0.3%' },
        { id: 3, name: 'CMA CGM', successRate: 98.1, throughput: 228, latency: 1320, trend: '↑ +2.1%' },
        { id: 4, name: 'COSCO', successRate: 98.9, throughput: 182, latency: 1180, trend: '↓ -1.5%' },
        { id: 5, name: 'Evergreen', successRate: 97.2, throughput: 152, latency: 1680, trend: '↑ +3.8%' },
        { id: 6, name: 'Hapag-Lloyd', successRate: 98.6, throughput: 167, latency: 1245, trend: '↑ +2.9%' },
        { id: 7, name: 'ONE', successRate: 97.5, throughput: 134, latency: 1520, trend: '→ 0.1%' },
        { id: 8, name: 'ZIM', successRate: 96.8, throughput: 98, latency: 1890, trend: '↓ -2.3%' },
        { id: 9, name: 'Yang Ming', successRate: 98.3, throughput: 176, latency: 1365, trend: '↑ +1.7%' },
        { id: 10, name: 'Seatrade', successRate: 97.9, throughput: 142, latency: 1430, trend: '→ 0.5%' }
      ],
      
      // Analytics Channels
      analyticsChannels: [
        { id: 1, name: 'FTP Upload', volume: '1,847 msgs', successRate: 99.1, avgLatency: 1150, peakTps: '25/s', uptime: 99.8 },
        { id: 2, name: 'REST API', volume: '2,342 msgs', successRate: 98.7, avgLatency: 1280, peakTps: '32/s', uptime: 99.5 },
        { id: 3, name: 'Email', volume: '845 msgs', successRate: 97.2, avgLatency: 2450, peakTps: '12/s', uptime: 98.9 },
        { id: 4, name: 'Database', volume: '1,211 msgs', successRate: 99.3, avgLatency: 890, peakTps: '18/s', uptime: 99.9 }
      ],
      
      // Forecast Risks
      forecastRisks: [
        { name: 'MAERSK', riskLevel: 5 },
        { name: 'MSC', riskLevel: 65 },
        { name: 'CMA CGM', riskLevel: 15 },
        { name: 'COSCO', riskLevel: 10 },
        { name: 'Evergreen', riskLevel: 45 }
      ],
      
      // API Endpoints
      apiEndpoints: [
        {
          id: 1,
          name: 'Get Success Rate by Partner',
          method: 'GET',
          endpoint: 'GET /api/v1/reports?partner=MAERSK&metric=success_rate',
          description: 'Retrieves the success rate for a specific partner over the selected date range.',
          example: 'GET /api/v1/reports?partner=MAERSK&metric=success_rate&from=2025-11-21&to=2025-11-27'
        },
        {
          id: 2,
          name: 'Get Processing Time Trend',
          method: 'GET',
          endpoint: 'GET /api/v1/analytics/processing-time',
          description: 'Returns processing time trends aggregated by message type and date.',
          example: 'GET /api/v1/analytics/processing-time?granularity=hourly&msg_type=COPARN'
        },
        {
          id: 3,
          name: 'Get SLA Metrics',
          method: 'GET',
          endpoint: 'GET /api/v1/sla/compliance',
          description: 'Fetches SLA compliance metrics and breach counts by priority level.',
          example: 'GET /api/v1/sla/compliance?period=weekly&include_breaches=true'
        },
        {
          id: 4,
          name: 'Get Forecast Data',
          method: 'GET',
          endpoint: 'GET /api/v1/forecast/failures',
          description: 'Provides predictive failure rates and confidence intervals for the next 7 days.',
          example: 'GET /api/v1/forecast/failures?confidence=95&horizon=7'
        },
        {
          id: 5,
          name: 'Export Report',
          method: 'POST',
          endpoint: 'POST /api/v1/reports/export',
          description: 'Generates and exports a comprehensive report in Excel or PDF format.',
          example: 'POST /api/v1/reports/export?format=xlsx&period=weekly'
        },
        {
          id: 6,
          name: 'Schedule Report Distribution',
          method: 'POST',
          endpoint: 'POST /api/v1/reports/schedule',
          description: 'Schedules automated report generation and email distribution.',
          example: 'POST /api/v1/reports/schedule?frequency=weekly&recipients=user@example.com'
        }
      ]
    }
  },
  computed: {
    ...mapState('sla', ['slaMetrics']),
    ...mapState('messages', ['messages']),
    ...mapState('partners', ['partners']),
    ...mapGetters('sla', ['complianceRate']),
    
    isPartnerRole() {
      return this.$store.state.viewAs === 'partner-live'
    },
    
    filteredPerformanceData() {
      let filtered = this.performanceData
      
      if (this.filterText) {
        const search = this.filterText.toLowerCase()
        filtered = filtered.filter(row => 
          row.partner.toLowerCase().includes(search) ||
          row.msgType.toLowerCase().includes(search)
        )
      }
      
      // Sort
      filtered.sort((a, b) => {
        const aVal = a[this.sortColumn]
        const bVal = b[this.sortColumn]
        const direction = this.sortDirection === 'asc' ? 1 : -1
        
        if (typeof aVal === 'number') {
          return (aVal - bVal) * direction
        }
        return aVal.toString().localeCompare(bVal.toString()) * direction
      })
      
      return filtered
    },
    
    recentMessages() {
      return this.messages.slice(0, 5)
    }
  },
  methods: {
    getStatusClass(status) {
      switch (status) {
        case 'Validated': 
        case 'Completed': 
        case 'Green': return 'has-background-success has-text-white'
        case 'Failed': 
        case 'Red': return 'has-background-danger has-text-white'
        case 'Processing': 
        case 'Amber': return 'has-background-warning has-text-dark'
        default: return 'has-background-light has-text-dark'
      }
    },
    getPartnerStatusClass(status) {
      switch (status) {
        case 'Active': return 'has-background-success has-text-white'
        case 'Pending Approval': return 'has-background-warning has-text-dark'
        case 'UAT': return 'has-background-info has-text-white'
        default: return 'has-background-light has-text-dark'
      }
    },
    formatTime(timestamp) {
      return new Date(timestamp).toLocaleTimeString()
    },
    getPartnerSubscriptions(partner) {
      if (!partner || !partner.subscriptions || !Array.isArray(partner.subscriptions)) {
        return 'No subscriptions'
      }
      
      const messageTypes = partner.subscriptions
        .filter(sub => sub && sub.messageType)
        .map(sub => sub.messageType)
      
      return messageTypes.length > 0 ? messageTypes.join(', ') : 'No subscriptions'
    },
    formatNumber(num) {
      return num.toLocaleString()
    },
    getPartnerColor(rate) {
      if (rate >= 99) return '#4CAF50'
      if (rate >= 98) return '#8BC34A'
      if (rate >= 97) return '#FFC107'
      return '#FF5722'
    },
    getRiskColor(riskLevel) {
      if (riskLevel <= 20) return '#4CAF50'
      if (riskLevel <= 50) return '#FFC107'
      return '#FF5722'
    },
    sortBy(column) {
      if (this.sortColumn === column) {
        this.sortDirection = this.sortDirection === 'asc' ? 'desc' : 'asc'
      } else {
        this.sortColumn = column
        this.sortDirection = 'asc'
      }
    },
    updateDateRange() {
      this.refreshData()
    },
    refreshData() {
      // Simulate data refresh
      this.$forceUpdate()
    },
    exportReport() {
      alert('Exporting report: weekly_report_edic_westports_2025-11-27.xlsx')
      // Implement actual export logic
    },
    scheduleReport() {
      if (this.emailRecipients && this.reportFrequency) {
        alert(`Report scheduled! Will be sent ${this.reportFrequency} to: ${this.emailRecipients}`)
      } else {
        alert('Please fill in all fields before scheduling.')
      }
    },
    
    // Monitoring Methods
    getMonitoringMessagesByType(type) {
      const filtered = this.messages.filter(msg => {
        if (this.monitoringFilters.partner && msg.partner !== this.monitoringFilters.partner) return false
        if (this.monitoringFilters.messageType && msg.type !== this.monitoringFilters.messageType) return false
        if (this.monitoringFilters.status && msg.status !== this.monitoringFilters.status) return false
        return msg.type === type
      })
      return filtered
    },
    
    countMonitoringByType(type) {
      return this.messages.filter(msg => msg.type === type).length
    },
    
    countMonitoringByTypeAndStatus(type, status) {
      return this.messages.filter(msg => msg.type === type && msg.status === status).length
    },
    
    getMonitoringTypeColor(type) {
      const colors = {
        'COPARN': 'has-background-primary',
        'COARRI': 'has-background-info',
        'CODECO': 'has-background-warning'
      }
      return colors[type] || 'has-background-light'
    },
    
    getMonitoringTypeIcon(type) {
      const icons = {
        'COPARN': 'file-invoice',
        'COARRI': 'ship',
        'CODECO': 'boxes'
      }
      return icons[type] || 'file'
    },
    
    getMonitoringStatusTagClass(status) {
      const classes = {
        'Success': 'success',
        'Validated': 'success',
        'Failed': 'danger',
        'Processing': 'info',
        'Retrying': 'warning'
      }
      return classes[status] || 'light'
    },
    
    getMonitoringMessageRowClass(message) {
      if (message.status === 'Failed') return 'has-background-danger-light'
      if (message.status === 'Processing') return 'has-background-info-light'
      return ''
    },
    
    formatMonitoringTime(timestamp) {
      if (!timestamp) return '—'
      return new Date(timestamp).toLocaleTimeString()
    }
  },
  async mounted() {
    // Load dashboard data
    await Promise.all([
      this.$store.dispatch('sla/fetchSLAMetrics'),
      this.$store.dispatch('messages/fetchMessages'),
      this.$store.dispatch('partners/fetchPartners')
    ])
    
    // Update current time periodically
    setInterval(() => {
      this.currentTime = new Date().toLocaleString()
    }, 60000)
  }
}
</script>

<style scoped>
/* KPI Cards */
.has-text-dark-blue {
  color: #082b3f !important;
}

.has-text-dark-blue-bis {
  color: #0a3a52 !important;
}

.button.is-info.blue-button {
  background-color: #082b3f !important;
  border-color: #082b3f !important;
  color: white !important;
}

.button.is-info.blue-button:hover {
  background-color: #0a3a52 !important;
  border-color: #0a3a52 !important;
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

.kpi-card {
  height: 100%;
  transition: transform 0.2s, box-shadow 0.2s;
  border: none;
}

.kpi-card:hover {
  transform: translateY(-4px);
  box-shadow: 0 8px 16px rgba(0, 0, 0, 0.1);
}

.gradient-blue {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
}

.gradient-blue-primary {
  background: linear-gradient(135deg, #082b3f 0%, #0a3a52 100%);
  color: white;
}

.gradient-blue-secondary {
  background: linear-gradient(135deg, #0a3a52 0%, #082b3f 100%);
  color: white;
}

.gradient-blue-tertiary {
  background: linear-gradient(135deg, #0a3a52 0%, #0a1821 100%);
  color: white;
}

.gradient-yellow {
  background: linear-gradient(135deg, #ffdd57 0%, #ffd93d 100%);
  color: #0a1821;
}

.gradient-green {
  background: linear-gradient(135deg, #f093fb 0%, #f5576c 100%);
  color: white;
}

.gradient-purple {
  background: linear-gradient(135deg, #4facfe 0%, #00f2fe 100%);
  color: white;
}

.gradient-orange {
  background: linear-gradient(135deg, #fa709a 0%, #fee140 100%);
  color: white;
}

.progress-bar {
  height: 4px;
  background-color: rgba(255, 255, 255, 0.5);
  margin-top: 0.5rem;
  border-radius: 2px;
}

.progress-section {
  margin-top: 1rem;
}

/* Partner Chart */
.partner-chart {
  display: flex;
  flex-direction: column;
  gap: 1rem;
}

.partner-row {
  display: grid;
  grid-template-columns: 120px 1fr 150px;
  gap: 1rem;
  align-items: center;
}

.partner-name {
  font-weight: bold;
  font-size: 0.95rem;
}

.partner-bar-container {
  background-color: #f5f5f5;
  border-radius: 4px;
  height: 30px;
  overflow: hidden;
  position: relative;
}

.partner-bar {
  height: 100%;
  display: flex;
  align-items: center;
  justify-content: flex-end;
  padding-right: 8px;
  transition: width 0.3s ease;
}

.bar-label {
  color: white;
  font-weight: bold;
  font-size: 0.85rem;
  text-shadow: 1px 1px 2px rgba(0, 0, 0, 0.2);
}

.partner-stats {
  text-align: right;
  color: #666;
}

/* Message Type List */
.message-type-list {
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
}

.message-type-item {
  padding: 0.75rem;
  background-color: #f9f9f9;
  border-radius: 4px;
  border-left: 4px solid #ddd;
}

.tag {
  color: white;
  padding: 0.5rem 0.75rem;
  font-size: 0.85rem;
  font-weight: bold;
}

/* Failure Causes */
.failure-causes {
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
}

.failure-item {
  padding: 1rem;
  background-color: #f9f9f9;
  border-radius: 4px;
}

.failure-indicator {
  display: inline-block;
  width: 12px;
  height: 12px;
  border-radius: 50%;
  margin-right: 0.5rem;
}

.progress {
  margin-top: 0.5rem;
}

/* SLA Trend */
.sla-trend {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(120px, 1fr));
  gap: 1rem;
}

.sla-day {
  padding: 1rem;
  background-color: #f9f9f9;
  border-radius: 4px;
  text-align: center;
}

.day-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 0.5rem;
}

.day-breaches {
  margin-top: 0.5rem;
}

/* Performance Table */
.table-container {
  overflow-x: auto;
}

.table thead tr {
  background-color: #f5f5f5;
}

.table tbody tr:hover {
  background-color: #fafafa;
}

.sortable {
  cursor: pointer;
  user-select: none;
}

.sortable:hover {
  background-color: #efefef;
}

/* Analytics */
.analytics-chart {
  min-height: 500px;
}

.time-series-chart {
  width: 100%;
  height: auto;
}

.chart-placeholder {
  background-color: #f9f9f9;
  border-radius: 4px;
  padding: 1rem;
  border: 1px solid #e0e0e0;
}

.partner-analytics {
  display: flex;
  flex-direction: column;
  gap: 1rem;
}

.partner-analytics-row {
  padding: 1.5rem;
  background-color: #f9f9f9;
  border-radius: 4px;
  border-left: 4px solid #667eea;
}

.partner-info strong {
  display: block;
  font-size: 1.1rem;
  margin-bottom: 0.5rem;
}

.partner-metrics {
  display: flex;
  gap: 1rem;
  margin-top: 0.75rem;
  flex-wrap: wrap;
}

.metric {
  display: inline-block;
}

.metric small {
  display: block;
  margin-bottom: 0.25rem;
}

/* Forecast */
.forecast-card {
  border: 2px solid #f0f0f0;
  transition: all 0.3s ease;
}

.forecast-card:hover {
  border-color: #667eea;
  box-shadow: 0 4px 12px rgba(102, 126, 234, 0.2);
}

.forecast-heatmap {
  display: flex;
  flex-direction: column;
  gap: 1rem;
}

.risk-row {
  display: grid;
  grid-template-columns: 100px 1fr 120px;
  gap: 1rem;
  align-items: center;
}

.risk-label {
  font-weight: bold;
}

.risk-bar {
  border-radius: 4px;
  padding: 0.75rem;
  color: white;
  font-weight: bold;
  text-align: center;
  min-height: 40px;
  display: flex;
  align-items: center;
  justify-content: center;
}

.risk-value {
  font-size: 0.9rem;
}

.risk-status {
  text-align: center;
}

/* API Integration */
.api-endpoint {
  display: block;
  background-color: #f5f5f5;
  padding: 0.75rem;
  border-radius: 4px;
  font-family: 'Courier New', monospace;
  font-size: 0.85rem;
  overflow-x: auto;
  color: #d63384;
}

.api-example {
  display: block;
  background-color: #f5f5f5;
  padding: 0.75rem;
  border-radius: 4px;
  font-family: 'Courier New', monospace;
  font-size: 0.8rem;
  overflow-x: auto;
  color: #0c5460;
}

.bi-integration ol {
  margin-left: 1.5rem;
  line-height: 1.8;
}

.bi-integration li {
  margin-bottom: 0.5rem;
}

/* Tabs */
.tabs {
  margin-bottom: 2rem;
}

.tabs ul li a {
  border-bottom: 3px solid transparent;
  transition: all 0.3s ease;
}

.tabs ul li.is-active a {
  border-bottom-color: #082b3f;
  color: #082b3f;
}

/* Messages and Items */
.message-item, .partner-item {
  padding: 0.75rem 0;
  border-bottom: 1px solid #f5f5f5;
}

.message-item:last-child, .partner-item:last-child {
  border-bottom: none;
}

.divider {
  height: 1px;
  background-color: #e0e0e0;
}

/* Responsive */
@media (max-width: 768px) {
  .partner-row {
    grid-template-columns: 1fr;
    gap: 0.5rem;
  }
  
  .risk-row {
    grid-template-columns: 1fr;
  }
  
  .sla-trend {
    grid-template-columns: repeat(auto-fit, minmax(100px, 1fr));
  }
}

/* Monitoring Tab Styles */
.monitoring-stat-card {
  height: 100%;
  transition: transform 0.2s, box-shadow 0.2s;
  border: none;
}

.monitoring-stat-card:hover {
  transform: translateY(-2px);
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
}

.monitoring-stat-card.has-background-primary {
  background: linear-gradient(135deg, #0d47a1 0%, #1565c0 100%) !important;
}

.monitoring-stat-card.has-background-info {
  background: linear-gradient(135deg, #0047ab 0%, #1976d2 100%) !important;
}

.monitoring-stat-card.has-background-warning {
  background: linear-gradient(135deg, #ff9800 0%, #ffa500 100%) !important;
}

/* Card headers for monitoring tables */
.card-header.has-background-primary {
  background: linear-gradient(135deg, #0d47a1 0%, #1565c0 100%) !important;
}

.card-header.has-background-info {
  background: linear-gradient(135deg, #0047ab 0%, #1976d2 100%) !important;
}

.card-header.has-background-warning {
  background: linear-gradient(135deg, #ff9800 0%, #ffa500 100%) !important;
}

/* Table row highlighting */
.has-background-danger-light {
  background-color: #ffe5e5 !important;
}

.has-background-info-light {
  background-color: #e5f1ff !important;
}

/* Tag styles for monitoring */
.tag {
  font-weight: 600;
}

.tag.is-success {
  background-color: #082b3f !important;
  color: white !important;
  font-weight: bold !important;
}

.tag.is-danger {
  background-color: #f14668 !important;
  color: white !important;
  font-weight: bold !important;
}

.tag.is-info {
  background-color: #3273dc !important;
  color: white !important;
  font-weight: bold !important;
}

.tag.is-light {
  background-color: #f5f5f5 !important;
  color: #363636 !important;
  border: 1px solid #dbdbdb !important;
  font-weight: 600 !important;
}

.tag.is-warning {
  background-color: #ffdd57 !important;
  color: #363636 !important;
  font-weight: bold !important;
}

/* Analytics Chart Styles */
.volume-chart {
  display: flex;
  justify-content: center;
  padding: 1rem 0;
}

.bar-chart {
  width: 100%;
  height: auto;
  min-height: 300px;
}

.pie-chart {
  display: flex;
  justify-content: center;
  padding: 1rem 0;
}

.pie-chart-svg {
  width: 250px;
  height: 250px;
}

.time-series-chart {
  width: 100%;
  height: auto;
  min-height: 400px;
}

/* Partner Analytics */
.partner-analytics {
  display: flex;
  flex-direction: column;
  gap: 1rem;
}

.partner-analytics-row {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 1rem;
  border: 1px solid #f0f0f0;
  border-radius: 4px;
  transition: background-color 0.2s;
}

.partner-analytics-row:hover {
  background-color: #f9f9f9;
}

.partner-info {
  flex: 1;
}

.partner-metrics {
  display: flex;
  gap: 1.5rem;
  margin-top: 0.5rem;
  flex-wrap: wrap;
}

.metric {
  display: flex;
  align-items: center;
  gap: 0.5rem;
}

.metric-row {
  display: flex;
  justify-content: space-between;
  padding: 0.5rem 0;
  border-bottom: 1px solid #f0f0f0;
  font-size: 0.9rem;
}

.metric-row:last-child {
  border-bottom: none;
}

.metrics-list {
  margin-top: 1rem;
}

/* Additional styling for tab content */
.card-header {
  transition: all 0.3s ease;
}

.card-header:hover {
  box-shadow: 0 2px 4px rgba(8, 43, 63, 0.1);
}

.card {
  transition: all 0.2s ease;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
}

.card:hover {
  box-shadow: 0 4px 8px rgba(8, 43, 63, 0.15);
}

/* Status tag styling */
.tag[style*="background-color: #082b3f"] {
  font-weight: bold;
  padding: 0.5rem 0.75rem;
  border-radius: 4px;
}

.tag[style*="background-color: #ffdd57"] {
  font-weight: bold;
  padding: 0.5rem 0.75rem;
  border-radius: 4px;
}

/* Select styling */
.select select {
  border-radius: 4px;
  padding-left: 0.75rem;
}

/* Input styling */
.input {
  border-radius: 4px;
  border-color: #ddd;
  transition: border-color 0.3s ease;
}

.input:focus {
  border-color: #082b3f;
  box-shadow: 0 0 0 0.125rem rgba(8, 43, 63, 0.25);
}

/* Label styling for consistency */
.label {
  font-weight: 600;
  margin-bottom: 0.5rem;
}

/* Section backgrounds */
.section {
  background-color: transparent;
}

/* Notification styling */
.notification {
  border-radius: 4px;
  margin-bottom: 1.5rem;
}

/* Progress bar styling */
.progress {
  border-radius: 4px;
  height: 8px;
}

.progress.is-small {
  height: 4px;
}
</style>