# DespaQ EDIC 2.0 Integration Platform - Implementation Guide

## Overview

The DespaQ EDIC 2.0 Integration Platform now includes comprehensive message sending capabilities with support for multiple adapters, system integrations, and go-live approval workflows.

## 1. Message Queue System (`src/services/messageQueue.js`)

### Purpose
Manages message routing, queuing, and delivery to various adapters (REST API, SFTP, Email, Database, EDI Network).

### Features

#### Message States
- **PENDING**: Message awaiting processing
- **QUEUED**: Message in queue
- **PROCESSING**: Message being sent
- **SENT**: Message sent successfully
- **DELIVERED**: Delivery confirmed
- **FAILED**: Permanent delivery failure
- **ACKNOWLEDGED**: Functional acknowledgment received

#### Core Methods

```javascript
// Enqueue a message
const message = messageQueue.enqueueMessage({
  sourceFormat: 'JSON',
  targetFormat: 'COPARN',
  data: { /* your data */ },
  adapter: 'api',
  endpoint: 'https://api.westport.io/messages',
  credentials: { /* adapter-specific creds */ },
  systemTarget: 'OPUS',
  priority: 'normal',
  acknowledgmentRequired: true
})

// Process queue
await messageQueue.processQueue()

// Send specific message
await messageQueue.sendMessage(message)

// Record acknowledgment
messageQueue.recordAcknowledgment(correlationId, {
  code: 'ACK',
  timestamp: new Date().toISOString()
})

// Get statistics
const stats = messageQueue.getQueueStats()
// Returns: { total, pending, processing, sent, delivered, failed, avgProcessTime }

// Archive old messages
const archivedCount = messageQueue.archiveMessages()
```

### Supported Adapters

#### 1. REST API Adapter
- **Use Case**: Modern, real-time integrations
- **Endpoint Format**: `https://api.westport.io/messages`
- **Authentication**: Bearer token (API key)
- **Payload**: JSON with message metadata
- **Response**: Tracking ID, timestamp

```javascript
const result = await messageQueue.sendViaAPI({
  endpoint: 'https://api.westport.io/messages',
  credentials: { apiKey: 'xxx', partnerId: 'partner123' },
  data: { /* message data */ }
})
// Returns: { success: true, trackingId: 'TRK-xxx', timestamp }
```

#### 2. SFTP Adapter
- **Use Case**: Batch file transfers, legacy systems
- **Directory**: `/inbox/messages/`
- **File Format**: `{MESSAGETYPE}_{TIMESTAMP}_{MESSAGEID}.json`
- **Authentication**: SSH key or password
- **Credentials Needed**: host, username, password/key, directory

```javascript
const result = await messageQueue.sendViaSFTP({
  credentials: {
    host: 'sftp.westport.io',
    username: 'partner',
    password: 'pwd',
    directory: '/inbox/messages/'
  }
})
// Returns: { success: true, filename, path, trackingId }
```

#### 3. Email Adapter
- **Use Case**: Manual workflows, document delivery
- **Format**: HTML email with JSON attachment
- **Attachment**: `{MESSAGETYPE}_{TIMESTAMP}.json`
- **Credentials Needed**: senderEmail, recipientEmail

```javascript
const result = await messageQueue.sendViaEmail({
  credentials: {
    senderEmail: 'noreply@westport.io',
    recipientEmail: 'partner@company.com'
  }
})
// Returns: { success: true, recipient, trackingId }
```

#### 4. Database Adapter
- **Use Case**: Direct database insertion, internal systems
- **Table Schema**: message_id, correlation_id, message_type, payload, status, created_at
- **Credentials Needed**: database, table, schema

```javascript
const result = await messageQueue.sendViaDatabase({
  credentials: {
    database: 'westport_edic',
    table: 'messages',
    schema: 'public'
  }
})
// Returns: { success: true, database, table, trackingId }
```

#### 5. EDI Network Adapter
- **Use Case**: Traditional EDI/VAN exchanges
- **VAN Providers**: Ebridge, Inovis, Sitel, etc.
- **Protocols**: AS2, AS3, X.400
- **Features**: Functional acknowledgments, EDI validation
- **Credentials Needed**: ediId, vanProvider, protocol, senderCode, receiverCode

```javascript
const result = await messageQueue.sendViaEDI({
  credentials: {
    ediId: 'MYEDI123456',
    vanProvider: 'Ebridge',
    protocol: 'AS2',
    senderCode: 'SENDER001',
    receiverCode: 'RECEIVER001'
  }
})
// Returns: { success: true, ediId, vanProvider, trackingId, requiresFA }
```

### Message Transformation

Transformations are automatically applied to data based on mapping configuration:

```javascript
const transformations = {
  'partnerName': {
    textOps: ['uppercase', 'trim'],
    defaultValue: 'UNKNOWN'
  },
  'containerNumber': {
    regex: '^[A-Z]{4}[0-9]{7}$',
    replacement: '$&'
  },
  'quantity': {
    typeConversion: 'number'
  }
}

const transformed = messageQueue.applyTransformations(data, transformations)
```

### Retry Logic
- **Max Retries**: 3 attempts
- **Backoff Strategy**: Exponential (1s, 2s, 4s)
- **On Failure**: Message status set to FAILED with error details

### Queue Management
```javascript
// Get queue stats
const stats = messageQueue.getQueueStats()
// { total: 150, pending: 5, processing: 2, sent: 100, failed: 0, avgProcessTime: 250 }

// Archive processed messages
const archived = messageQueue.archiveMessages()

// Get message status
const msg = messageQueue.getMessageStatus('MSG-xxx')

// Retrieve by correlation ID
const msg = messageQueue.getMessageByCorrelationId('CORR-xxx')
```

---

## 2. Message Sender Component (`src/components/MessageSender.vue`)

### Purpose
UI component for partners to send mapped messages to Westport through their configured adapters.

### Features

#### Message Input
- JSON format validation
- Real-time error feedback
- JSON prettification support

#### Configuration Options
- **System Target**: OPUS, SCSS, ETP 3.0, Custom
- **Message Format**: COPARN, CODECO, COARRI, CUSDEC
- **Delivery Method**: REST API, SFTP, Email, Database, EDI
- **Priority**: Low, Normal, High
- **Correlation ID**: Auto-generated or custom
- **Batch Size**: For SFTP/Database (1-1000)
- **Acknowledgment**: Toggle for FA/delivery confirmation

#### Validation
```javascript
validateMessage() {
  // Checks:
  // 1. Valid JSON format
  // 2. Required fields selected
  // 3. System target configured
  // 4. Delivery method configured
}
```

#### Message Sending
```javascript
// Retrieves configuration from localStorage
// - mappingDraft: field mappings and transformations
// - connectivityConfigs: delivery credentials
// Creates message object and enqueues it
// Updates queue monitor
```

#### Queue Monitor
Real-time statistics displayed:
- Total messages
- Pending (awaiting processing)
- Processing (being sent)
- Sent successfully
- Failed
- Average processing time

### Integration with Mapping
- Automatically applies field transformations from mapping configuration
- Uses mapping rules from `localStorage['mappingDraft']`
- Respects connectivity settings from `localStorage['connectivityConfigs']`

---

## 3. System Integration Setup Page (`src/pages/SystemIntegration.vue`)

### Purpose
Configure message delivery to target systems (OPUS, SCSS, ETP 3.0, Custom integrations).

### Features

#### System Configuration
Each system can be enabled/disabled with specific settings:

**OPUS (Port Operations)**
- API Endpoint
- API Key
- System ID
- Supports: COPARN, CODECO, BAPLIE

**SCSS (Shipping/Container)**
- API Endpoint
- API Key
- Facility Code
- Supports: COARRI, IFTMIN, CUSDEC

**ETP 3.0 (Enterprise)**
- Web Service URL
- Username/Password
- Supports: All message types with enterprise context

**Custom Integration**
- System Name
- Integration Protocol (REST, SOAP, SFTP, DB, EDI)
- Endpoint/Connection String
- Dynamic authentication fields

#### Message Routing Rules
Configure which message types route to which systems:
- COPARN → OPUS, ETP
- CODECO → OPUS, ETP
- COARRI → SCSS, ETP
- CUSDEC → SCSS, Custom
- BAPLIE → OPUS
- IFTMIN → SCSS, Custom

#### Priority Assignment
Per message type: Low, Normal, High

#### Connection Testing
Built-in test feature to validate system connectivity:
```
Test Results:
✓ OPUS: Successfully connected to OPUS
✓ SCSS: Successfully connected to SCSS
✓ ETP 3.0: Successfully connected to ETP 3.0
```

#### Configuration Persistence
Saves to `localStorage['systemIntegrationConfig']`:
```javascript
{
  systemTargets: { /* system configs */ },
  messageRouting: { /* message → system mappings */ },
  messagePriority: { /* message priorities */ },
  savedAt: ISO timestamp
}
```

---

## 4. Go-Live Approval Workflow

### Workflow Overview

```
Partner completes all tests
         ↓
   "Request Go-Live Approval" button enabled
         ↓
Partner fills out Go-Live Request modal
         ↓
Email sent to admin with:
- Partner name & info
- Test results (success rate, details)
- Mapping configuration summary
- Comments and attachments
         ↓
Admin sees pending request in Partners page
         ↓
Admin reviews mapping and test results
         ↓
Admin takes action:
  ├─ Approve & Activate → Partner promoted to production
  ├─ Request Clarification → Partner provides more info
  └─ Request Re-Testing → Partner reruns failed tests
         ↓
Partner receives email with decision
```

### Implementation in IntegrationTesting.vue

**Data Properties**:
```javascript
showGoLiveModal: false,
submittingGoLive: false,
goLiveRequest: {
  comments: '',
  attachmentName: null,
  attachmentData: null
}
```

**Computed Properties**:
```javascript
allTestsPassed() {
  // Returns true only if all 6 tests passed
  return Object.values(testResults).every(r => r?.passed === true)
}
```

**Methods**:
```javascript
async submitGoLiveRequest() {
  // 1. Validates all tests passed
  // 2. Creates GoLiveRequest object
  // 3. Saves to localStorage['goLiveRequests']
  // 4. Sends admin notification email
  // 5. Clears form and redirects
}

handleGoLiveAttachment(event) {
  // Handles file selection for supporting docs
}

sendGoLiveNotificationEmail(goLiveData) {
  // Simulates email to admin@westport.io
  // Stores in localStorage for demo
}
```

**Go-Live Request Modal**:
- Summary of test results
- Comments field (optional)
- Attachment upload (optional)
- Confirmation with warnings

### Admin Review in PartnerOnboarding.vue

**New Section**: "Pending Go-Live Approval Requests"

**Display**:
- Partner name and request ID
- Test results summary (% pass rate, bar chart)
- Configuration summary (mapped fields, transformations)
- Action buttons: Review, Approve, Request Info, Request Re-Test

**Computed Property**:
```javascript
pendingGoLiveRequests() {
  const requests = JSON.parse(localStorage.getItem('goLiveRequests') || '[]')
  return requests.filter(r => r.status === 'Pending Review')
}
```

**Methods**:
```javascript
viewGoLiveDetails(request) {
  // Opens detailed review modal with:
  // - Partner info
  // - Test results per scenario
  // - Configuration details
  // - Comments and attachments
}

approveGoLive(request) {
  // 1. Updates partner status to 'Active'/'Production'
  // 2. Marks partner for production capability
  // 3. Sends confirmation email to partner
  // 4. Updates partner auditTrail
}

requestGoLiveClarification(request) {
  // Opens response modal
  // Admin types clarification questions
  // Sends email back to partner
}

requestGoLiveRetesting(request) {
  // Opens response modal
  // Admin specifies which tests to re-run
  // Sends email back to partner
}
```

**Response Modal**:
- Dynamic title/label based on response type
- Textarea for message
- Checkbox for document request
- Color-coded buttons (green for approve, yellow for clarify, red for retest)

### Partner Status Management

After approval, partner record is updated:
```javascript
{
  status: 'Active', // UAT Testing → Active
  goLiveStatus: 'Approved',
  productionCapability: true,
  promotedAt: ISO timestamp,
  auditTrail: [
    {
      action: 'Go-Live Approved',
      timestamp: ISO,
      user: 'admin@westport.io'
    }
  ]
}
```

---

## 5. Integration Architecture

### Message Flow

```
┌─────────────────────────────────────────────────────────┐
│ Partner System (Source)                                 │
└─────────────────┬───────────────────────────────────────┘
                  │
                  ↓
        ┌─────────────────────┐
        │ Self-Service Mapping│
        │  Upload & Configure │
        └─────────┬───────────┘
                  │
                  ↓
        ┌─────────────────────┐
        │ Canonical Layer     │
        │ Normalize Source    │
        └─────────┬───────────┘
                  │
                  ↓
        ┌─────────────────────┐
        │ Mapping Layer       │
        │ Apply Rules & Xforms│
        └─────────┬───────────┘
                  │
                  ↓
        ┌─────────────────────┐
        │ Validation Layer    │
        │ Check Requirements  │
        └─────────┬───────────┘
                  │
                  ↓
        ┌─────────────────────┐
        │ Message Queue       │
        │ Priority & Retry    │
        └─────────┬───────────┘
                  │
                  ├─────────────────────────────────────────────┐
                  ↓                                             ↓
        ┌──────────────────┐                        ┌─────────────────┐
        │ Adapter Layer    │                        │ Adapter Layer   │
        ├──────────────────┤                        ├─────────────────┤
        │ REST API         │                        │ SFTP            │
        │ Database         │                        │ Email           │
        │ EDI Network      │                        │ Custom          │
        └────┬─────────────┘                        └────┬────────────┘
             │                                           │
             ├────────────────┬──────────────────────────┤
             ↓                ↓                          ↓
        ┌─────────┐      ┌─────────┐             ┌────────────┐
        │ OPUS    │      │ SCSS    │             │ ETP 3.0    │
        │ (Port   │      │(Shipping│             │(Enterprise)│
        │ Ops)    │      │/Ctnr)   │             │            │
        └─────────┘      └─────────┘             └────────────┘
             │                ↓                          │
             └────────────────┼──────────────────────────┘
                              ↓
                    ┌──────────────────────┐
                    │ Acknowledgments (997) │
                    │ Delivery Confirmation │
                    └──────────┬───────────┘
                               │
                               ↓
                    ┌──────────────────────┐
                    │ Partner Notification │
                    │ Email/API Response   │
                    └──────────────────────┘
```

### Data Persistence

**localStorage Keys**:
- `mappingDraft`: Current mapping configuration (auto-saved every 30s)
- `connectivityConfigs`: Connectivity method settings
- `testingConfig`: Integration test results
- `goLiveRequests`: Go-Live approval requests
- `systemIntegrationConfig`: System integration settings
- `messageQueue`: Active message queue

**Backend Integration Points** (for production):
- `/api/messages/send` - Enqueue messages
- `/api/messages/status/{id}` - Get message status
- `/api/messages/acknowledge` - Record acknowledgments
- `/api/partners/{id}/go-live` - Approve go-live
- `/api/systems/test` - Test system connections

---

## 6. Usage Examples

### Sending a Message via REST API

```javascript
import messageQueue from '@/services/messageQueue'

const message = messageQueue.enqueueMessage({
  sourceFormat: 'JSON',
  targetFormat: 'COPARN',
  data: {
    containerNumber: 'MAEU1234567',
    vesselName: 'MSC Gülsün',
    arrival: '2025-01-15'
  },
  mappingConfig: { /* from mapping */ },
  transformations: { /* from mapping */ },
  adapter: 'api',
  endpoint: 'https://api.westport.io/messages',
  credentials: {
    apiKey: 'sk_test_xxx',
    partnerId: 'partner_001'
  },
  systemTarget: 'OPUS',
  priority: 'high',
  acknowledgmentRequired: true
})

const result = await messageQueue.sendMessage(message)
// result: { success: true, trackingId: 'TRK-xxx', timestamp: '...' }
```

### Batch Processing SFTP

```javascript
const messages = [
  { /* message 1 */ },
  { /* message 2 */ },
  { /* message 3 */ }
]

for (const msg of messages) {
  const queued = messageQueue.enqueueMessage({
    ...msg,
    adapter: 'sftp',
    credentials: {
      host: 'sftp.westport.io',
      username: 'partner',
      password: 'pwd',
      directory: '/inbox/messages/'
    }
  })
}

await messageQueue.processQueue()
const stats = messageQueue.getQueueStats()
console.log(`Sent ${stats.sent}/${stats.total} messages`)
```

### Monitoring Message Status

```javascript
// Poll for updates
setInterval(() => {
  const message = messageQueue.getMessageStatus('MSG-xxx')
  console.log(`Status: ${message.status}`)
  console.log(`Tracking: ${message.trackingId}`)
  
  if (message.status === 'FAILED') {
    console.error(`Error: ${message.errorDetails}`)
  }
}, 2000)

// Get overall queue health
const stats = messageQueue.getQueueStats()
const healthPercent = (stats.sent / stats.total) * 100
console.log(`Queue Health: ${healthPercent}%`)
```

---

## 7. Configuration Examples

### API Adapter Configuration
```json
{
  "adapter": "api",
  "endpoint": "https://opus-api.westport.io/v1/messages",
  "credentials": {
    "apiKey": "sk_live_abc123def456",
    "partnerId": "WP-MAERSK-001"
  },
  "headers": {
    "X-API-Version": "2.0",
    "X-Request-Timeout": "30000"
  }
}
```

### SFTP Configuration
```json
{
  "adapter": "sftp",
  "credentials": {
    "host": "sftp.westport.io",
    "port": 22,
    "username": "maersk_partner",
    "authMethod": "ssh-key",
    "privateKeyPath": "/home/partner/.ssh/id_rsa",
    "directory": "/inbox/2024/partner-messages"
  }
}
```

### EDI Configuration
```json
{
  "adapter": "edi",
  "credentials": {
    "ediId": "MAERSK123456789",
    "vanProvider": "Ebridge",
    "protocol": "AS2",
    "senderCode": "MAERSK",
    "receiverCode": "WESTPORT",
    "exchangeMode": "FULL_DUPLEX"
  }
}
```

### System Routing
```json
{
  "COPARN": ["OPUS", "ETP"],
  "CODECO": ["OPUS"],
  "COARRI": ["SCSS", "ETP"],
  "CUSDEC": ["SCSS"],
  "BAPLIE": ["OPUS"],
  "IFTMIN": ["SCSS", "Custom"]
}
```

---

## 8. Routes Added

```javascript
{
  path: '/system-integration',
  name: 'SystemIntegration',
  component: SystemIntegration,
  meta: { requiresAuth: true }
}
```

---

## 9. Next Steps for Production

1. **Backend Integration**
   - Replace localStorage with actual database
   - Implement real email service (SendGrid, AWS SES)
   - Connect SFTP/EDI adapters to actual servers
   - Create API endpoints for message sending

2. **Security**
   - Encrypt credentials in transit/storage
   - Implement API key rotation
   - Add audit logging for all operations
   - Rate limiting for message endpoints

3. **Monitoring**
   - Real-time dashboard for message throughput
   - Alert system for failures
   - Message tracking UI
   - Performance metrics (latency, success rate)

4. **Compliance**
   - Message retention policies
   - EDI/EDIFACT validation rules
   - Audit trail for all approvals
   - Regulatory reporting

5. **Advanced Features**
   - Message scheduling
   - Conditional routing rules
   - Custom transformation engine
   - Webhook callbacks
   - Message deduplication

---

## 10. Support & Documentation

- **Technical Docs**: In-app help sections
- **Message Types**: `/src/data/messageTypes.json`
- **API Reference**: Included in component comments
- **Error Handling**: Comprehensive try-catch with user-friendly messages

