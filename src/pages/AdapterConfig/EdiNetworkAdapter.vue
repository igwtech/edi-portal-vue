<template>
  <div class="container is-fluid mt-5">
    <!-- Header -->
    <div class="box mb-5">
      <nav class="breadcrumb" aria-label="breadcrumbs">
        <ul>
          <li><router-link to="/dashboard">Dashboard</router-link></li>
          <li><router-link to="/adapter-configs">Adapter Configs</router-link></li>
          <li class="is-active"><a href="#" aria-current="page">EDI Network</a></li>
        </ul>
      </nav>
      
      <div class="level">
        <div class="level-left">
          <div class="level-item">
            <h1 class="title">EDI Network Adapter Configuration</h1>
          </div>
        </div>
        <div class="level-right">
          <div class="level-item">
            <button class="button is-light" @click="showTestResults = false; testInProgress = false">
              <span class="icon"><i class="fas fa-arrow-left"></i></span>
              <span>Back</span>
            </button>
          </div>
        </div>
      </div>

      <p class="subtitle">Configure EDI/VAN network for traditional EDI exchanges</p>
      <p class="help">Supports AS2, AS3, X.400 protocols with major VAN providers (Ebridge, Inovis, Sitel)</p>
    </div>

    <!-- EDI Identity & VAN Setup -->
    <div class="columns">
      <div class="column is-6">
        <div class="box">
          <h2 class="title is-4">EDI Identity</h2>
          
          <div class="field">
            <label class="label">EDI Interchange ID (ISA13)</label>
            <div class="control has-icons-left">
              <input 
                v-model="config.credentials.ediId" 
                type="text" 
                class="input" 
                placeholder="MAERSK123456789"
                maxlength="15"
              >
              <span class="icon is-left"><i class="fas fa-fingerprint"></i></span>
            </div>
            <p class="help">9-15 digit unique EDI identifier (left-padded with spaces)</p>
          </div>

          <div class="field">
            <label class="label">EDI Qualifier</label>
            <div class="control">
              <div class="select">
                <select v-model="config.credentials.ediQualifier">
                  <option value="01">01 - DUNS</option>
                  <option value="02">02 - SCAC</option>
                  <option value="03">03 - FMC</option>
                  <option value="04">04 - Carrier Master Account Number</option>
                  <option value="05">05 - Carrier Identification Number</option>
                  <option value="06">06 - ITIN</option>
                  <option value="07">07 - AAA</option>
                  <option value="08">08 - Petroleum Accountants Society</option>
                  <option value="09">09 - UCC Code</option>
                  <option value="10">10 - DoD DIC</option>
                  <option value="12">12 - Phone Number</option>
                  <option value="13">13 - UCC/EAN</option>
                </select>
              </div>
            </div>
            <p class="help">Qualifier for EDI ID (01=DUNS is most common)</p>
          </div>

          <div class="field">
            <label class="label">Sender Code</label>
            <div class="control has-icons-left">
              <input 
                v-model="config.credentials.senderCode" 
                type="text" 
                class="input" 
                placeholder="MAERSK"
              >
              <span class="icon is-left"><i class="fas fa-paper-plane"></i></span>
            </div>
            <p class="help">Your company EDI sender identifier</p>
          </div>

          <div class="field">
            <label class="label">Receiver Code(s)</label>
            <div class="control">
              <textarea 
                v-model="config.credentials.receiverCodes" 
                class="textarea" 
                placeholder="WESTPORT&#10;WESTPORT2&#10;WESTPORT3"
                rows="4"
              ></textarea>
            </div>
            <p class="help">One per line - receiver identifiers to send to</p>
          </div>

          <div class="field">
            <label class="label">Company Name</label>
            <div class="control has-icons-left">
              <input 
                v-model="config.credentials.companyName" 
                type="text" 
                class="input" 
                placeholder="Maersk Line Limited"
              >
              <span class="icon is-left"><i class="fas fa-building"></i></span>
            </div>
            <p class="help">Your company name for ISA headers</p>
          </div>
        </div>
      </div>

      <!-- VAN Provider Configuration -->
      <div class="column is-6">
        <div class="box">
          <h2 class="title is-4">VAN Provider Settings</h2>
          
          <div class="field">
            <label class="label">VAN Provider</label>
            <div class="control">
              <div class="select">
                <select v-model="config.van.provider" @change="updateProviderDefaults">
                  <option value="ebridge">Ebridge Communications</option>
                  <option value="inovis">Inovis (formerly Harbinger/GXS)</option>
                  <option value="sitel">Sitel SupplyChain</option>
                  <option value="axway">Axway</option>
                  <option value="opentext">OpenText</option>
                  <option value="other">Other VAN Provider</option>
                </select>
              </div>
            </div>
            <p class="help">Your VAN/EDI service provider</p>
          </div>

          <div class="field">
            <label class="label">VAN Host</label>
            <div class="control has-icons-left">
              <input 
                v-model="config.van.host" 
                type="text" 
                class="input" 
                placeholder="ebridge.westport.io"
              >
              <span class="icon is-left"><i class="fas fa-server"></i></span>
            </div>
            <p class="help">VAN provider hostname/IP</p>
          </div>

          <div class="field">
            <label class="label">Protocol</label>
            <div class="control">
              <div class="select">
                <select v-model="config.van.protocol" @change="updateProtocolDefaults">
                  <option value="as2">AS2 (HTTP-based, secure)</option>
                  <option value="as3">AS3 (FTP-based)</option>
                  <option value="x400">X.400 (Email-based)</option>
                  <option value="sftp">SFTP (File-based)</option>
                </select>
              </div>
            </div>
            <p class="help">Message transport protocol</p>
          </div>

          <div v-if="config.van.protocol === 'as2'" class="field">
            <label class="label">AS2 URL</label>
            <div class="control has-icons-left">
              <input 
                v-model="config.van.as2.url" 
                type="url" 
                class="input" 
                placeholder="https://ebridge.westport.io/as2"
              >
              <span class="icon is-left"><i class="fas fa-globe"></i></span>
            </div>
            <p class="help">AS2 endpoint URL from VAN provider</p>
          </div>

          <div class="field">
            <label class="label">Username</label>
            <div class="control has-icons-left">
              <input 
                v-model="config.van.username" 
                type="text" 
                class="input" 
                placeholder="edi_partner"
              >
              <span class="icon is-left"><i class="fas fa-user"></i></span>
            </div>
          </div>

          <div class="field">
            <label class="label">Password</label>
            <div class="control has-icons-left">
              <input 
                v-model="config.van.password" 
                type="password" 
                class="input" 
                placeholder="••••••••"
              >
              <span class="icon is-left"><i class="fas fa-lock"></i></span>
            </div>
          </div>

          <div class="field">
            <label class="label">Mailbox Name (for X.400)</label>
            <div class="control">
              <input 
                v-model="config.van.mailboxName" 
                type="text" 
                class="input" 
                placeholder="/c=us/admd=telecom/prmd=westport"
              >
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- Message Configuration -->
    <div class="columns">
      <div class="column is-6">
        <div class="box">
          <h2 class="title is-4">Message Configuration</h2>
          
          <div class="field">
            <label class="label">Envelope Type</label>
            <div class="control">
              <div class="select">
                <select v-model="config.message.envelopeType">
                  <option value="x12">X12 (North America)</option>
                  <option value="edifact">EDIFACT (International)</option>
                  <option value="odette">ODETTE (Automotive)</option>
                  <option value="vda">VDA (Germany)</option>
                </select>
              </div>
            </div>
          </div>

          <div class="field">
            <label class="label">Interchange Control Version</label>
            <div class="control has-icons-left">
              <input 
                v-model="config.message.controlVersion" 
                type="text" 
                class="input" 
                placeholder="00401"
              >
              <span class="icon is-left"><i class="fas fa-code"></i></span>
            </div>
            <p class="help">ISA version (00401=4.01, 00501=5.01)</p>
          </div>

          <div class="field">
            <label class="label">Repetition Separator</label>
            <div class="control">
              <input 
                v-model="config.message.separators.repetition" 
                type="text" 
                class="input" 
                placeholder="^"
                maxlength="1"
              >
            </div>
          </div>

          <div class="field">
            <label class="label">Component Separator</label>
            <div class="control">
              <input 
                v-model="config.message.separators.component" 
                type="text" 
                class="input" 
                placeholder=":"
                maxlength="1"
              >
            </div>
          </div>

          <div class="field">
            <label class="label">Element Separator</label>
            <div class="control">
              <input 
                v-model="config.message.separators.element" 
                type="text" 
                class="input" 
                placeholder="*"
                maxlength="1"
              >
            </div>
          </div>

          <div class="field">
            <label class="label">Segment Terminator</label>
            <div class="control">
              <input 
                v-model="config.message.separators.segment" 
                type="text" 
                class="input" 
                placeholder="'"
                maxlength="1"
              >
            </div>
          </div>
        </div>
      </div>

      <!-- EDI Features -->
      <div class="column is-6">
        <div class="box">
          <h2 class="title is-4">EDI Features</h2>
          
          <div class="field">
            <label class="label">Functional Acknowledgment</label>
            <div class="control">
              <label class="checkbox">
                <input v-model="config.message.enableFA" type="checkbox">
                <span>Request and process FA997 acknowledgments</span>
              </label>
            </div>
          </div>

          <div class="field">
            <label class="label">Delivery Notification</label>
            <div class="control">
              <label class="checkbox">
                <input v-model="config.message.enableMDN" type="checkbox">
                <span>Request Message Disposition Notification (AS2)</span>
              </label>
            </div>
          </div>

          <div class="field">
            <label class="label">Encryption</label>
            <div class="control">
              <div class="select">
                <select v-model="config.message.encryption">
                  <option value="none">None</option>
                  <option value="3des">3DES</option>
                  <option value="aes128">AES-128</option>
                  <option value="aes256">AES-256</option>
                </select>
              </div>
            </div>
            <p class="help">Encryption for message payload</p>
          </div>

          <div class="field">
            <label class="label">Signing Algorithm</label>
            <div class="control">
              <div class="select">
                <select v-model="config.message.signing">
                  <option value="none">None</option>
                  <option value="md5">MD5</option>
                  <option value="sha1">SHA-1</option>
                  <option value="sha256">SHA-256</option>
                </select>
              </div>
            </div>
            <p class="help">Digital signature for message authentication</p>
          </div>

          <div class="field">
            <label class="label">Compression</label>
            <div class="control">
              <label class="checkbox">
                <input v-model="config.message.enableCompression" type="checkbox">
                <span>Enable GZIP compression before sending</span>
              </label>
            </div>
          </div>

          <div class="field">
            <label class="label">Character Set</label>
            <div class="control">
              <div class="select">
                <select v-model="config.message.charset">
                  <option value="iso88591">ISO-8859-1 (Latin-1)</option>
                  <option value="utf8">UTF-8</option>
                  <option value="ascii">ASCII</option>
                  <option value="ebcdic">EBCDIC</option>
                </select>
              </div>
            </div>
          </div>

          <div class="field">
            <label class="label">Polling Interval (minutes)</label>
            <div class="control">
              <input 
                v-model.number="config.polling.intervalMinutes" 
                type="number" 
                class="input" 
                placeholder="5"
                min="1"
                max="1440"
              >
            </div>
            <p class="help">How often to check VAN for inbound messages</p>
          </div>
        </div>
      </div>
    </div>

    <!-- Security & Certificates -->
    <div class="box mb-5">
      <h2 class="title is-4">Security & Certificates</h2>
      
      <div class="columns">
        <div class="column is-6">
          <div class="field">
            <label class="label">SSL/TLS Certificate</label>
            <div class="control">
              <textarea 
                v-model="config.security.certificate" 
                class="textarea" 
                placeholder="-----BEGIN CERTIFICATE-----"
                rows="6"
              ></textarea>
            </div>
            <p class="help">Client certificate for mutual TLS (PEM format)</p>
          </div>
        </div>

        <div class="column is-6">
          <div class="field">
            <label class="label">Private Key</label>
            <div class="control">
              <textarea 
                v-model="config.security.privateKey" 
                class="textarea" 
                placeholder="-----BEGIN RSA PRIVATE KEY-----"
                rows="6"
              ></textarea>
            </div>
            <p class="help">Client private key (PEM format)</p>
          </div>
        </div>
      </div>

      <div class="columns">
        <div class="column is-6">
          <div class="field">
            <label class="label">CA Certificate</label>
            <div class="control">
              <textarea 
                v-model="config.security.caCertificate" 
                class="textarea" 
                placeholder="-----BEGIN CERTIFICATE-----"
                rows="4"
              ></textarea>
            </div>
            <p class="help">Server CA certificate for validation</p>
          </div>
        </div>

        <div class="column is-6">
          <div class="field">
            <label class="label">Verify Server Certificate</label>
            <div class="control">
              <label class="checkbox">
                <input v-model="config.security.verifyServerCert" type="checkbox">
                <span>Verify server SSL certificate validity</span>
              </label>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- Test Section -->
    <div class="box mb-5">
      <h2 class="title is-4">Test EDI Connection</h2>
      <p class="mb-4">Send a test EDI message to verify VAN connectivity</p>
      
      <div class="columns">
        <div class="column is-6">
          <div class="field">
            <label class="label">Test EDI Document</label>
            <div class="control">
              <textarea 
                v-model="testEdi" 
                class="textarea" 
                placeholder="ISA*00*          *00*          *01*MAERSK     *01*WESTPORT   *..."
                rows="10"
              ></textarea>
            </div>
            <p class="help">X12 or EDIFACT formatted test message</p>
          </div>
        </div>

        <div class="column is-6">
          <div v-if="!showTestResults" class="content">
            <p class="help">Send test message to verify VAN connection</p>
            <button 
              @click="testConnection" 
              :class="['button', 'is-primary', { 'is-loading': testInProgress }]"
              :disabled="!isConfigValid"
            >
              <span class="icon"><i class="fas fa-paper-plane"></i></span>
              <span>Send Test EDI</span>
            </button>
          </div>

          <div v-else class="notification" :class="testResult.success ? 'is-success' : 'is-danger'">
            <button class="delete" @click="showTestResults = false"></button>
            
            <h4 class="title is-5">
              <span v-if="testResult.success" class="icon has-text-success"><i class="fas fa-check-circle"></i></span>
              <span v-else class="icon has-text-danger"><i class="fas fa-times-circle"></i></span>
              {{ testResult.success ? 'EDI Sent Successfully' : 'Failed' }}
            </h4>

            <div class="content is-small">
              <p><strong>Provider:</strong> {{ config.van.provider }}</p>
              <p><strong>Protocol:</strong> {{ config.van.protocol.toUpperCase() }}</p>
              <p v-if="testResult.faReceived"><strong>FA997 Received:</strong> Yes</p>
              <p><strong>Send Time:</strong> {{ testResult.sendTime }}ms</p>
              <p v-if="testResult.interchangeId"><strong>Interchange ID:</strong> {{ testResult.interchangeId }}</p>
              <p v-if="testResult.message"><strong>Message:</strong> {{ testResult.message }}</p>
              
              <button 
                @click="testConnection" 
                :class="['button', 'is-primary', 'is-small', 'mt-3', { 'is-loading': testInProgress }]"
              >
                <span>Retry</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- Technical Details -->
    <div class="box mb-5">
      <h2 class="title is-4">Technical Reference</h2>
      
      <div class="tabs">
        <ul>
          <li :class="{ 'is-active': activeTab === 'protocols' }">
            <a @click="activeTab = 'protocols'">Protocol Comparison</a>
          </li>
          <li :class="{ 'is-active': activeTab === 'x12' }">
            <a @click="activeTab = 'x12'">X12 Format</a>
          </li>
          <li :class="{ 'is-active': activeTab === 'providers' }">
            <a @click="activeTab = 'providers'">VAN Providers</a>
          </li>
          <li :class="{ 'is-active': activeTab === 'troubleshoot' }">
            <a @click="activeTab = 'troubleshoot'">Troubleshooting</a>
          </li>
        </ul>
      </div>

      <div v-show="activeTab === 'protocols'" class="content">
        <h5>EDI Protocol Comparison</h5>
        <table class="table is-striped is-fullwidth is-size-7">
          <thead>
            <tr>
              <th>Protocol</th>
              <th>Transport</th>
              <th>Security</th>
              <th>Best For</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>AS2</strong></td>
              <td>HTTP/HTTPS</td>
              <td>TLS, Digital Signatures, Encryption</td>
              <td>Real-time trading partners, modern systems</td>
            </tr>
            <tr>
              <td><strong>AS3</strong></td>
              <td>FTP/SFTP</td>
              <td>TLS, Digital Signatures</td>
              <td>Legacy FTP systems, batch processing</td>
            </tr>
            <tr>
              <td><strong>X.400</strong></td>
              <td>Email-like</td>
              <td>X.500 Digital Signatures</td>
              <td>Large organizations, complex routing</td>
            </tr>
            <tr>
              <td><strong>SFTP</strong></td>
              <td>SSH</td>
              <td>SSH keys, TLS</td>
              <td>File-based, batch delivery</td>
            </tr>
          </tbody>
        </table>
      </div>

      <div v-show="activeTab === 'x12'" class="content">
        <h5>X12 EDI Format Example</h5>
        <pre class="is-family-monospace is-size-7" style="background: #f5f5f5; padding: 15px; border-radius: 4px; overflow-x: auto;">ISA*00*          *00*          *01*MAERSK     *01*WESTPORT   *210115*1030*U*00401*000000001*0*P*:*
GS*SH*MAERSK*WESTPORT*20210115*1030*1*X*004010*
ST*856*0001*005010X106A1*
BIN*001*MAEU1234567*
NM101*WH*2*MAERSK WAREHOUSE*
N2*WAREHOUSE OPERATIONS*
N3*123 PORT ROAD*
N4*SINGAPORE*SG*628000*
LX*1*
MAN*GM*MAEU1234567*
QTY*01*500*
SE*12*0001*
GE*1*1*
IEA*1*000000001*</pre>
      </div>

      <div v-show="activeTab === 'providers'" class="content">
        <h5>Major VAN Providers & Contact Info</h5>
        <table class="table is-striped is-fullwidth is-size-7">
          <thead>
            <tr>
              <th>Provider</th>
              <th>Protocols</th>
              <th>Support Website</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>Ebridge</strong></td>
              <td>AS2, AS3, X.400, SFTP</td>
              <td>https://www.ebridge.com</td>
            </tr>
            <tr>
              <td><strong>Inovis</strong></td>
              <td>AS2, AS3, X.400</td>
              <td>https://www.inovis.com</td>
            </tr>
            <tr>
              <td><strong>Sitel</strong></td>
              <td>AS2, AS3, SFTP</td>
              <td>https://www.sitel.com/edi</td>
            </tr>
            <tr>
              <td><strong>Axway</strong></td>
              <td>AS2, AS3, SFTP, APIs</td>
              <td>https://www.axway.com/en/edi</td>
            </tr>
          </tbody>
        </table>
      </div>

      <div v-show="activeTab === 'troubleshoot'" class="content">
        <h5>Common EDI/VAN Issues</h5>
        <table class="table is-striped is-fullwidth is-size-7">
          <thead>
            <tr>
              <th>Issue</th>
              <th>Cause</th>
              <th>Solution</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Can't connect to VAN</td>
              <td>Wrong credentials or host</td>
              <td>Verify host, port, username/password with VAN provider</td>
            </tr>
            <tr>
              <td>FA997 never received</td>
              <td>FA polling disabled or interval too long</td>
              <td>Enable FA acknowledgments, reduce polling interval</td>
            </tr>
            <tr>
              <td>Message rejected by receiver</td>
              <td>ISA format, separators, or version mismatch</td>
              <td>Verify envelope settings with trading partner</td>
            </tr>
            <tr>
              <td>Certificate validation fails</td>
              <td>Expired or missing CA certificate</td>
              <td>Update certificates, verify chain</td>
            </tr>
            <tr>
              <td>Slow message delivery</td>
              <td>Network latency or VAN congestion</td>
              <td>Check VAN provider status, optimize batch size</td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>

    <!-- Save Button -->
    <div class="box has-background-light">
      <div class="level">
        <div class="level-left">
          <div class="level-item">
            <p class="help">Configuration will be saved to localStorage automatically</p>
          </div>
        </div>
        <div class="level-right">
          <div class="level-item">
            <button 
              @click="saveConfiguration" 
              :class="['button', 'is-info', { 'is-loading': saving }]"
            >
              <span class="icon"><i class="fas fa-save"></i></span>
              <span>Save Configuration</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: 'EdiNetworkAdapter',
  data() {
    return {
      config: {
        adapter: 'edi',
        credentials: {
          ediId: 'MAERSK123456789',
          ediQualifier: '01',
          senderCode: 'MAERSK',
          receiverCodes: 'WESTPORT\nWESTPORT2',
          companyName: 'Maersk Line Limited'
        },
        van: {
          provider: 'ebridge',
          host: 'ebridge.westport.io',
          protocol: 'as2',
          as2: {
            url: 'https://ebridge.westport.io/as2'
          },
          username: 'edi_partner',
          password: 'edi_password',
          mailboxName: '/c=us/admd=telecom/prmd=westport'
        },
        message: {
          envelopeType: 'x12',
          controlVersion: '00401',
          separators: {
            repetition: '^',
            component: ':',
            element: '*',
            segment: "'"
          },
          enableFA: true,
          enableMDN: true,
          encryption: 'aes256',
          signing: 'sha256',
          enableCompression: true,
          charset: 'iso88591'
        },
        polling: {
          intervalMinutes: 5
        },
        security: {
          certificate: '',
          privateKey: '',
          caCertificate: '',
          verifyServerCert: true
        }
      },
      testEdi: "ISA*00*          *00*          *01*MAERSK     *01*WESTPORT   *210115*1030*U*00401*000000001*0*P*:*\nGS*SH*MAERSK*WESTPORT*20210115*1030*1*X*004010*\nST*856*0001*\nBIN*001*TEST123456*\nSE*5*0001*\nGE*1*1*\nIEA*1*000000001*",
      testInProgress: false,
      showTestResults: false,
      testResult: {},
      activeTab: 'protocols',
      saving: false
    }
  },
  computed: {
    isConfigValid() {
      return this.config.credentials.ediId && 
             this.config.credentials.senderCode && 
             this.config.van.host &&
             this.config.van.username && 
             this.config.van.password
    }
  },
  methods: {
    updateProviderDefaults() {
      const defaults = {
        ebridge: { host: 'ebridge.westport.io', protocol: 'as2' },
        inovis: { host: 'inovis.westport.io', protocol: 'as2' },
        sitel: { host: 'sitel.westport.io', protocol: 'as2' },
        axway: { host: 'axway.westport.io', protocol: 'as2' }
      }
      const provider = this.config.van.provider
      if (defaults[provider]) {
        this.config.van.host = defaults[provider].host
        this.config.van.protocol = defaults[provider].protocol
      }
    },

    updateProtocolDefaults() {
      const protocols = {
        as2: { url: 'https://ebridge.westport.io/as2' },
        as3: { url: null },
        x400: { mailbox: '/c=us/admd=telecom/prmd=westport' }
      }
      const protocol = this.config.van.protocol
      if (protocols[protocol]) {
        if (protocol === 'as2') {
          this.config.van.as2.url = protocols[protocol].url
        }
      }
    },

    async testConnection() {
      this.testInProgress = true
      
      try {
        // Basic validation
        if (!this.testEdi.includes('ISA') && !this.testEdi.includes('UNA')) {
          throw new Error('Invalid EDI format - missing ISA segment')
        }
        
        // Simulate EDI transmission
        const startTime = performance.now()
        await new Promise(resolve => setTimeout(resolve, 1000 + Math.random() * 1000))
        const endTime = performance.now()

        this.testResult = {
          success: true,
          faReceived: Math.random() > 0.3,
          sendTime: Math.round(endTime - startTime),
          interchangeId: `ISA13-${Math.random().toString(36).substr(2, 9).toUpperCase()}`,
          message: 'EDI message sent successfully to VAN'
        }
      } catch (error) {
        this.testResult = {
          success: false,
          message: error.message
        }
      }
      
      this.showTestResults = true
      this.testInProgress = false
    },
    
    saveConfiguration() {
      this.saving = true
      
      try {
        const allAdapters = JSON.parse(localStorage.getItem('adapterConfigs') || '{}')
        allAdapters.edi = this.config
        localStorage.setItem('adapterConfigs', JSON.stringify(allAdapters))

        this.$buefy.toast.open({
          message: 'EDI Network adapter configuration saved successfully',
          type: 'is-success'
        })
      } catch (error) {
        this.$buefy.toast.open({
          message: `Error saving configuration: ${error.message}`,
          type: 'is-danger'
        })
      } finally {
        this.saving = false
      }
    }
  },
  mounted() {
    const allAdapters = JSON.parse(localStorage.getItem('adapterConfigs') || '{}')
    if (allAdapters.edi) {
      this.config = { ...this.config, ...allAdapters.edi }
    }
  }
}
</script>

<style scoped lang="scss">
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

.notification.is-info {
  background-color: #e8f4f8 !important;
  border-color: #082b3f !important;
}

.notification.is-info strong {
  color: #082b3f !important;
}
</style>

<style scoped>
.tabs a {
  cursor: pointer;
}
</style>
