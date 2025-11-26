/**
 * Message Queue Service
 * Handles message routing, queuing, and delivery to various adapters
 */

const messageStates = {
  PENDING: 'pending',
  QUEUED: 'queued',
  PROCESSING: 'processing',
  SENT: 'sent',
  DELIVERED: 'delivered',
  FAILED: 'failed',
  ACKNOWLEDGED: 'acknowledged'
}

class MessageQueue {
  constructor() {
    this.queue = []
    this.messageHistory = []
    this.correlationMap = new Map()
    this.maxRetries = 3
    this.retryDelay = 1000 // ms
  }

  /**
   * Enqueue a message for sending
   */
  enqueueMessage(message) {
    const queuedMessage = {
      id: `MSG-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
      correlationId: message.correlationId || `CORR-${Date.now()}`,
      sourceFormat: message.sourceFormat,
      targetFormat: message.targetFormat,
      data: message.data,
      mappingConfig: message.mappingConfig,
      transformations: message.transformations,
      adapter: message.adapter, // 'api', 'sftp', 'email', 'db', 'edi'
      endpoint: message.endpoint,
      credentials: message.credentials,
      status: messageStates.PENDING,
      priority: message.priority || 'normal', // 'high', 'normal', 'low'
      retryCount: 0,
      timestamps: {
        enqueued: new Date().toISOString(),
        processing: null,
        sent: null,
        delivered: null,
        failed: null
      },
      trackingId: null,
      systemTarget: message.systemTarget, // e.g., 'OPUS', 'SCSS', 'ETP', 'Custom'
      acknowledgmentRequired: message.acknowledgmentRequired !== false,
      errorDetails: null
    }

    this.queue.push(queuedMessage)
    this.correlationMap.set(queuedMessage.correlationId, queuedMessage.id)
    
    console.log(`📨 Message enqueued: ${queuedMessage.id} (${queuedMessage.correlationId})`)
    return queuedMessage
  }

  /**
   * Process the message queue
   */
  async processQueue() {
    // Sort by priority and enqueue time
    this.queue.sort((a, b) => {
      const priorityOrder = { high: 0, normal: 1, low: 2 }
      const priorityDiff = priorityOrder[a.priority] - priorityOrder[b.priority]
      if (priorityDiff !== 0) return priorityDiff
      return new Date(a.timestamps.enqueued) - new Date(b.timestamps.enqueued)
    })

    for (let message of this.queue.filter(m => m.status === messageStates.PENDING)) {
      await this.sendMessage(message)
    }
  }

  /**
   * Send a message through the appropriate adapter
   */
  async sendMessage(message) {
    message.status = messageStates.PROCESSING
    message.timestamps.processing = new Date().toISOString()

    try {
      let result

      // Route to appropriate adapter
      switch (message.adapter) {
        case 'api':
          result = await this.sendViaAPI(message)
          break
        case 'sftp':
          result = await this.sendViaSFTP(message)
          break
        case 'email':
          result = await this.sendViaEmail(message)
          break
        case 'db':
          result = await this.sendViaDatabase(message)
          break
        case 'edi':
          result = await this.sendViaEDI(message)
          break
        default:
          throw new Error(`Unknown adapter: ${message.adapter}`)
      }

      message.status = messageStates.SENT
      message.timestamps.sent = new Date().toISOString()
      message.trackingId = result.trackingId
      
      console.log(`✅ Message sent: ${message.id} -> Tracking: ${result.trackingId}`)
      return result
    } catch (error) {
      console.error(`❌ Error sending message ${message.id}:`, error.message)
      
      if (message.retryCount < this.maxRetries) {
        message.retryCount++
        message.status = messageStates.PENDING
        console.log(`🔄 Retrying message ${message.id} (Attempt ${message.retryCount}/${this.maxRetries})`)
        
        // Exponential backoff
        await this.delay(this.retryDelay * Math.pow(2, message.retryCount - 1))
        return this.sendMessage(message)
      } else {
        message.status = messageStates.FAILED
        message.timestamps.failed = new Date().toISOString()
        message.errorDetails = error.message
        console.error(`💥 Message failed permanently: ${message.id}`)
        throw error
      }
    }
  }

  /**
   * Send via REST API
   */
  async sendViaAPI(message) {
    const transformedData = this.applyTransformations(message.data, message.transformations)
    
    const payload = {
      messageId: message.id,
      correlationId: message.correlationId,
      messageType: message.targetFormat,
      data: transformedData,
      timestamp: new Date().toISOString(),
      source: 'DespaQ EDIC 2.0'
    }

    try {
      const response = await fetch(message.endpoint, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${message.credentials.apiKey}`,
          'X-Correlation-ID': message.correlationId,
          'X-Partner-ID': message.credentials.partnerId || ''
        },
        body: JSON.stringify(payload)
      })

      if (!response.ok) {
        throw new Error(`API returned ${response.status}: ${response.statusText}`)
      }

      const result = await response.json()
      return {
        success: true,
        adapter: 'api',
        trackingId: result.trackingId || message.correlationId,
        timestamp: new Date().toISOString(),
        systemTarget: message.systemTarget,
        acknowledgedAt: result.timestamp || null
      }
    } catch (error) {
      throw new Error(`API Adapter Error: ${error.message}`)
    }
  }

  /**
   * Send via SFTP
   */
  async sendViaSFTP(message) {
    // Simulate SFTP file upload
    const timestamp = Date.now()
    const filename = `${message.targetFormat.toUpperCase()}_${timestamp}_${message.id}.json`
    const transformedData = this.applyTransformations(message.data, message.transformations)

    const sftpPayload = {
      filename,
      path: `${message.credentials.directory}/${filename}`,
      data: transformedData,
      metadata: {
        messageId: message.id,
        correlationId: message.correlationId,
        sourceFormat: message.sourceFormat,
        targetFormat: message.targetFormat,
        uploadTime: new Date().toISOString()
      }
    }

    // In production, use actual SFTP library (e.g., ssh2-sftp-client)
    console.log(`📁 SFTP Transfer: ${sftpPayload.path}`)
    
    return {
      success: true,
      adapter: 'sftp',
      trackingId: `SFTP-${timestamp}`,
      filename,
      path: sftpPayload.path,
      timestamp: new Date().toISOString(),
      systemTarget: message.systemTarget
    }
  }

  /**
   * Send via Email
   */
  async sendViaEmail(message) {
    const transformedData = this.applyTransformations(message.data, message.transformations)
    const timestamp = Date.now()

    const emailPayload = {
      to: message.credentials.recipientEmail,
      from: message.credentials.senderEmail || 'noreply@westport.io',
      subject: `${message.targetFormat.toUpperCase()} Message: ${message.correlationId}`,
      body: `
        <p>Message Type: <strong>${message.targetFormat}</strong></p>
        <p>Correlation ID: <strong>${message.correlationId}</strong></p>
        <p>System Target: <strong>${message.systemTarget}</strong></p>
        <p>Sent: ${new Date().toISOString()}</p>
        <pre>${JSON.stringify(transformedData, null, 2)}</pre>
      `,
      attachments: [
        {
          filename: `${message.targetFormat.toUpperCase()}_${timestamp}.json`,
          content: JSON.stringify(transformedData, null, 2)
        }
      ]
    }

    // In production, integrate with email service (SendGrid, AWS SES, etc.)
    console.log(`📧 Email sent to: ${emailPayload.to}`)
    
    return {
      success: true,
      adapter: 'email',
      trackingId: `EMAIL-${timestamp}`,
      recipient: emailPayload.to,
      timestamp: new Date().toISOString(),
      systemTarget: message.systemTarget
    }
  }

  /**
   * Send to Database
   */
  async sendViaDatabase(message) {
    const transformedData = this.applyTransformations(message.data, message.transformations)
    const timestamp = Date.now()

    const dbRecord = {
      message_id: message.id,
      correlation_id: message.correlationId,
      message_type: message.targetFormat,
      source_format: message.sourceFormat,
      target_system: message.systemTarget,
      payload: JSON.stringify(transformedData),
      status: 'inserted',
      created_at: new Date().toISOString(),
      credentials: {
        database: message.credentials.database,
        table: message.credentials.table,
        schema: message.credentials.schema
      }
    }

    // In production, execute actual database insert
    console.log(`💾 Database record inserted: ${message.credentials.table}`)
    
    return {
      success: true,
      adapter: 'db',
      trackingId: `DB-${timestamp}`,
      database: message.credentials.database,
      table: message.credentials.table,
      timestamp: new Date().toISOString(),
      systemTarget: message.systemTarget
    }
  }

  /**
   * Send via EDI Network (VAN)
   */
  async sendViaEDI(message) {
    const transformedData = this.applyTransformations(message.data, message.transformations)
    const timestamp = Date.now()

    const ediPayload = {
      ediId: message.credentials.ediId,
      vanProvider: message.credentials.vanProvider,
      protocol: message.credentials.protocol, // AS2, AS3, X.400
      messageType: message.targetFormat,
      functionalAcknowledgment: message.acknowledgmentRequired,
      data: transformedData,
      metadata: {
        messageId: message.id,
        correlationId: message.correlationId,
        senderCode: message.credentials.senderCode,
        receiverCode: message.credentials.receiverCode
      }
    }

    // In production, integrate with VAN provider (Ebridge, Inovis, etc.)
    console.log(`🌐 EDI message queued for ${ediPayload.vanProvider}`)
    
    return {
      success: true,
      adapter: 'edi',
      trackingId: `EDI-${message.credentials.ediId}-${timestamp}`,
      ediId: message.credentials.ediId,
      vanProvider: message.credentials.vanProvider,
      timestamp: new Date().toISOString(),
      systemTarget: message.systemTarget,
      requiresFA: message.acknowledgmentRequired
    }
  }

  /**
   * Apply transformations to data
   */
  applyTransformations(data, transformations) {
    if (!transformations || Object.keys(transformations).length === 0) {
      return data
    }

    let transformed = JSON.parse(JSON.stringify(data))

    for (const [fieldName, rules] of Object.entries(transformations)) {
      if (transformed[fieldName] === undefined) continue

      // Apply text operations
      if (rules.textOps) {
        for (const op of rules.textOps) {
          switch (op) {
            case 'uppercase':
              transformed[fieldName] = String(transformed[fieldName]).toUpperCase()
              break
            case 'lowercase':
              transformed[fieldName] = String(transformed[fieldName]).toLowerCase()
              break
            case 'capitalize':
              transformed[fieldName] = String(transformed[fieldName]).charAt(0).toUpperCase() + 
                                      String(transformed[fieldName]).slice(1).toLowerCase()
              break
            case 'trim':
              transformed[fieldName] = String(transformed[fieldName]).trim()
              break
            case 'reverse':
              transformed[fieldName] = String(transformed[fieldName]).split('').reverse().join('')
              break
          }
        }
      }

      // Apply type conversions
      if (rules.typeConversion) {
        switch (rules.typeConversion) {
          case 'string':
            transformed[fieldName] = String(transformed[fieldName])
            break
          case 'number':
            transformed[fieldName] = Number(transformed[fieldName])
            break
          case 'boolean':
            transformed[fieldName] = Boolean(transformed[fieldName])
            break
        }
      }

      // Apply default value
      if (rules.defaultValue && !transformed[fieldName]) {
        transformed[fieldName] = rules.defaultValue
      }

      // Apply regex/find-replace
      if (rules.regex && rules.replacement) {
        try {
          const regexPattern = new RegExp(rules.regex, 'g')
          transformed[fieldName] = String(transformed[fieldName]).replace(regexPattern, rules.replacement)
        } catch (e) {
          console.error(`Regex error for field ${fieldName}:`, e.message)
        }
      }
    }

    return transformed
  }

  /**
   * Record message acknowledgment
   */
  recordAcknowledgment(correlationId, acknowledgment) {
    const messageId = this.correlationMap.get(correlationId)
    const message = this.queue.find(m => m.id === messageId) || 
                   this.messageHistory.find(m => m.id === messageId)

    if (message) {
      message.status = messageStates.ACKNOWLEDGED
      message.timestamps.delivered = acknowledgment.timestamp || new Date().toISOString()
      message.acknowledgmentCode = acknowledgment.code || 'ACK'
      message.functionalAcknowledgment = acknowledgment.fa || null

      console.log(`✔️ Acknowledgment received: ${messageId} (${acknowledgment.code})`)
      return message
    }

    return null
  }

  /**
   * Get message status
   */
  getMessageStatus(messageId) {
    const message = this.queue.find(m => m.id === messageId) || 
                   this.messageHistory.find(m => m.id === messageId)
    return message || null
  }

  /**
   * Get message by correlation ID
   */
  getMessageByCorrelationId(correlationId) {
    const messageId = this.correlationMap.get(correlationId)
    return this.getMessageStatus(messageId)
  }

  /**
   * Get queue statistics
   */
  getQueueStats() {
    const allMessages = [...this.queue, ...this.messageHistory]
    return {
      total: allMessages.length,
      pending: allMessages.filter(m => m.status === messageStates.PENDING).length,
      processing: allMessages.filter(m => m.status === messageStates.PROCESSING).length,
      sent: allMessages.filter(m => m.status === messageStates.SENT).length,
      delivered: allMessages.filter(m => m.status === messageStates.DELIVERED).length,
      acknowledged: allMessages.filter(m => m.status === messageStates.ACKNOWLEDGED).length,
      failed: allMessages.filter(m => m.status === messageStates.FAILED).length,
      avgProcessTime: this.calculateAvgProcessTime()
    }
  }

  /**
   * Calculate average processing time
   */
  calculateAvgProcessTime() {
    const processed = [...this.queue, ...this.messageHistory].filter(
      m => m.timestamps.processing && m.timestamps.sent
    )
    
    if (processed.length === 0) return 0
    
    const totalTime = processed.reduce((sum, m) => {
      const processTime = new Date(m.timestamps.sent) - new Date(m.timestamps.processing)
      return sum + processTime
    }, 0)
    
    return Math.round(totalTime / processed.length)
  }

  /**
   * Archive processed messages
   */
  archiveMessages() {
    const processed = this.queue.filter(m => 
      m.status === messageStates.DELIVERED || 
      m.status === messageStates.ACKNOWLEDGED || 
      m.status === messageStates.FAILED
    )

    this.messageHistory.push(...processed)
    this.queue = this.queue.filter(m => !processed.includes(m))
    
    return processed.length
  }

  /**
   * Utility delay function
   */
  delay(ms) {
    return new Promise(resolve => setTimeout(resolve, ms))
  }
}

export default new MessageQueue()
