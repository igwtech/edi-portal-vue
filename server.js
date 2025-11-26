import express from 'express'
import cors from 'cors'
import fs from 'fs'
import path from 'path'
import { fileURLToPath } from 'url'
import nodemailer from 'nodemailer'

const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)

const app = express()
const PORT = 3001

// Email transporter configuration (using Gmail SMTP)
const transporter = nodemailer.createTransport({
  host: 'smtp.gmail.com',
  port: 587,
  secure: false, // Use TLS
  auth: {
    user: 'aaron@despaq.com',
    pass: 'ijmg avei yeyu zmvp'
  }
})

// Test email connection
transporter.verify((error, success) => {
  if (error) {
    console.log('❌ Email service connection failed')
    console.log(`   Error: ${error.message}`)
  } else {
    console.log('✅ Email service connected and ready')
    console.log(`   Sending emails from: aaron@despaq.com`)
  }
})

// Middleware
app.use(cors())
app.use(express.json())

// Data directory
const dataDir = path.join(__dirname, 'data')
const logsDir = path.join(__dirname, 'logs')

// Ensure directories exist
if (!fs.existsSync(dataDir)) {
  fs.mkdirSync(dataDir)
}
if (!fs.existsSync(logsDir)) {
  fs.mkdirSync(logsDir)
}

// Email notification function
const sendEmailNotification = async (type, data) => {
  const timestamp = new Date().toISOString()
  const emailLog = {
    timestamp,
    type,
    to: 'aaron@despaq.com',
    data
  }
  
  // Log to file
  const logFile = path.join(logsDir, 'emails.json')
  let emails = []
  if (fs.existsSync(logFile)) {
    const content = fs.readFileSync(logFile, 'utf-8')
    emails = content ? JSON.parse(content) : []
  }
  emails.push(emailLog)
  fs.writeFileSync(logFile, JSON.stringify(emails, null, 2))
  
  // Prepare email content based on type
  let subject = ''
  let htmlContent = ''
  
  if (type === 'new_registration') {
    subject = `New Partner Registration: ${data.companyName}`
    htmlContent = `
      <h2>New Partner Registration Submitted</h2>
      <p><strong>Company:</strong> ${data.companyName}</p>
      <p><strong>Contact:</strong> ${data.contactName}</p>
      <p><strong>Email:</strong> ${data.contactEmail}</p>
      <p><strong>Message Types:</strong> ${data.selectedMessageTypes.join(', ')}</p>
      <p>Action Required: Please review and approve/reject this registration in the admin panel.</p>
    `
  } else if (type === 'approval_confirmed') {
    subject = `Partner Registration Approved: ${data.companyName}`
    htmlContent = `
      <h2>Partner Registration Approved</h2>
      <p><strong>Company:</strong> ${data.companyName}</p>
      <p><strong>Contact Email:</strong> ${data.contactEmail}</p>
      <p><strong>Approved Message Types:</strong> ${data.approvedMessageTypes.join(', ')}</p>
      <p>The partner has been activated in the system.</p>
    `
  } else if (type === 'rejection_notice') {
    subject = `Partner Registration Rejected: ${data.companyName}`
    htmlContent = `
      <h2>Partner Registration Rejected</h2>
      <p><strong>Company:</strong> ${data.companyName}</p>
      <p><strong>Contact Email:</strong> ${data.contactEmail}</p>
      <p><strong>Reason:</strong> ${data.rejectionReason}</p>
    `
  }
  
  // Send email
  try {
    const mailOptions = {
      from: 'aaron@despaq.com',
      to: 'aaron@despaq.com',
      subject: subject,
      html: htmlContent
    }
    
    const info = await transporter.sendMail(mailOptions)
    console.log(`📧 EMAIL SENT to aaron@despaq.com`)
    console.log(`   Message ID: ${info.messageId}`)
    console.log(`   Type: ${type}`)
    console.log(`   Time: ${timestamp}`)
    if (type === 'new_registration') {
      console.log(`   Company: ${data.companyName}`)
      console.log(`   Contact: ${data.contactEmail}`)
    } else if (type === 'approval_confirmed') {
      console.log(`   Company: ${data.companyName}`)
      console.log(`   Approved Types: ${data.approvedMessageTypes.join(', ')}`)
    } else if (type === 'rejection_notice') {
      console.log(`   Company: ${data.companyName}`)
      console.log(`   Reason: ${data.rejectionReason}`)
    }
    console.log('---')
    
    emailLog.sent = true
    emailLog.messageId = info.messageId
  } catch (error) {
    console.log(`❌ EMAIL FAILED to aaron@despaq.com`)
    console.log(`   Error: ${error.message}`)
    console.log(`   Type: ${type}`)
    console.log('   Note: Configure EMAIL_USER and EMAIL_PASSWORD to send real emails')
    console.log('---')
    emailLog.sent = false
    emailLog.error = error.message
  }
  
  return emailLog
}

// Helper functions
const readData = (filename) => {
  const filePath = path.join(dataDir, filename)
  if (!fs.existsSync(filePath)) {
    return []
  }
  const data = fs.readFileSync(filePath, 'utf-8')
  return data ? JSON.parse(data) : []
}

const writeData = (filename, data) => {
  const filePath = path.join(dataDir, filename)
  fs.writeFileSync(filePath, JSON.stringify(data, null, 2))
}

// Initialize sample data if database is empty
const initializeSampleData = () => {
  const samplePartners = [
    { 
      id: 1, 
      name: "Maersk Line", 
      status: "Active", 
      contactName: "John Smith",
      contactEmail: "john.smith@maersk.com",
      accessRole: "Admin",
      subscriptions: [
        { messageType: "COPARN", status: "Active", dateSubscribed: "2024-01-15" },
        { messageType: "CODECO", status: "Active", dateSubscribed: "2024-01-15" }
      ],
      uatProgress: { completed: 4, required: 4, percentage: 100 },
      goLiveStatus: "Approved",
      dateRegistered: "2024-01-15",
      auditTrail: [
        { action: "Registration Submitted", timestamp: "2024-01-15T09:00:00Z", user: "System" },
        { action: "UAT Completed", timestamp: "2024-01-20T14:30:00Z", user: "John Smith" },
        { action: "Go-Live Approved", timestamp: "2024-01-22T10:15:00Z", user: "Admin" }
      ]
    }
  ]
  
  const partners = readData('partners.json')
  if (partners.length === 0) {
    writeData('partners.json', samplePartners)
    console.log('📋 Sample partner data initialized')
  }
}

// API Routes

// Registration Requests
app.get('/api/registrations', (req, res) => {
  const registrations = readData('registrations.json')
  res.json(registrations)
})

app.post('/api/registrations', async (req, res) => {
  try {
    const registrations = readData('registrations.json')
    const newRegistration = {
      id: Date.now(),
      ...req.body,
      status: 'Pending Approval',
      submittedAt: new Date().toISOString(),
      approvedAt: null,
      rejectedAt: null,
      adminNotes: null,
      approvedMessageTypes: null
    }
    registrations.push(newRegistration)
    writeData('registrations.json', registrations)
    
    // Send email notification to admin
    await sendEmailNotification('new_registration', {
      companyName: newRegistration.companyName,
      contactEmail: newRegistration.contactEmail,
      contactName: `${newRegistration.contactFirstName} ${newRegistration.contactLastName}`,
      selectedMessageTypes: newRegistration.selectedMessageTypes
    })
    
    res.status(201).json(newRegistration)
  } catch (error) {
    res.status(500).json({ error: error.message })
  }
})

app.put('/api/registrations/:id', async (req, res) => {
  try {
    const registrations = readData('registrations.json')
    const index = registrations.findIndex(r => r.id === parseInt(req.params.id))
    
    if (index === -1) {
      return res.status(404).json({ error: 'Registration not found' })
    }
    
    const oldStatus = registrations[index].status
    registrations[index] = { ...registrations[index], ...req.body }
    writeData('registrations.json', registrations)
    
    const registration = registrations[index]
    
    // Send email notification for approval or rejection
    if (oldStatus === 'Pending Approval' && req.body.status === 'Approved') {
      // Also create partner account when registration is approved
      const partners = readData('partners.json')
      const newPartner = {
        id: partners.length + 1,
        name: registration.companyName,
        status: 'Active',
        registrationDate: new Date().toISOString(),
        contactName: registration.contactName,
        contactEmail: registration.contactEmail,
        contactPhone: registration.contactPhone,
        messageTypes: req.body.approvedMessageTypes || [],
        approvalDate: new Date().toISOString()
      }
      partners.push(newPartner)
      writeData('partners.json', partners)
      
      await sendEmailNotification('approval_confirmed', {
        companyName: registration.companyName,
        contactEmail: registration.contactEmail,
        approvedMessageTypes: req.body.approvedMessageTypes || []
      })
    } else if (oldStatus === 'Pending Approval' && req.body.status === 'Rejected') {
      await sendEmailNotification('rejection_notice', {
        companyName: registration.companyName,
        contactEmail: registration.contactEmail,
        rejectionReason: req.body.adminNotes || 'No reason provided'
      })
    }
    
    res.json(registration)
  } catch (error) {
    res.status(500).json({ error: error.message })
  }
})

// Partners
app.get('/api/partners', (req, res) => {
  const partners = readData('partners.json')
  res.json(partners)
})

app.post('/api/partners', (req, res) => {
  try {
    const partners = readData('partners.json')
    const newPartner = {
      id: Date.now(),
      ...req.body,
      dateRegistered: new Date().toISOString(),
      auditTrail: [{
        action: 'Partner created',
        timestamp: new Date().toISOString(),
        user: 'System'
      }]
    }
    partners.push(newPartner)
    writeData('partners.json', partners)
    
    res.status(201).json(newPartner)
  } catch (error) {
    res.status(500).json({ error: error.message })
  }
})

app.put('/api/partners/:id', (req, res) => {
  try {
    const partners = readData('partners.json')
    const index = partners.findIndex(p => p.id === parseInt(req.params.id))
    
    if (index === -1) {
      return res.status(404).json({ error: 'Partner not found' })
    }
    
    partners[index] = { ...partners[index], ...req.body }
    writeData('partners.json', partners)
    
    res.json(partners[index])
  } catch (error) {
    res.status(500).json({ error: error.message })
  }
})

app.delete('/api/partners/:id', (req, res) => {
  try {
    const partners = readData('partners.json')
    const filtered = partners.filter(p => p.id !== parseInt(req.params.id))
    writeData('partners.json', filtered)
    
    res.json({ success: true })
  } catch (error) {
    res.status(500).json({ error: error.message })
  }
})

// Messages
app.get('/api/messages', (req, res) => {
  const messages = readData('messages.json')
  res.json(messages)
})

app.post('/api/messages', (req, res) => {
  try {
    const messages = readData('messages.json')
    const newMessage = {
      id: 'MSG' + String(Date.now()).slice(-9),
      ...req.body,
      timestamp: new Date().toISOString()
    }
    messages.push(newMessage)
    writeData('messages.json', messages)
    
    res.status(201).json(newMessage)
  } catch (error) {
    res.status(500).json({ error: error.message })
  }
})

// Mappings
app.get('/api/mappings/templates', (req, res) => {
  const mappings = readData('mappings.json')
  res.json(mappings.mappingTemplates)
})

app.get('/api/mappings/rules', (req, res) => {
  const mappings = readData('mappings.json')
  res.json(mappings.mappingRules)
})

app.get('/api/mappings/workflows', (req, res) => {
  const mappings = readData('mappings.json')
  res.json(mappings.approvalWorkflows)
})

app.get('/api/mappings/audit', (req, res) => {
  const mappings = readData('mappings.json')
  res.json(mappings.auditTrail)
})

app.get('/api/mappings/variations', (req, res) => {
  const mappings = readData('mappings.json')
  res.json(mappings.partnerVariations)
})

app.put('/api/mappings/templates/:id', (req, res) => {
  try {
    const mappings = readData('mappings.json')
    const index = mappings.mappingTemplates.findIndex(t => t.id === parseInt(req.params.id))
    
    if (index === -1) {
      return res.status(404).json({ error: 'Template not found' })
    }
    
    mappings.mappingTemplates[index] = { ...mappings.mappingTemplates[index], ...req.body }
    writeData('mappings.json', mappings)
    
    res.json(mappings.mappingTemplates[index])
  } catch (error) {
    res.status(500).json({ error: error.message })
  }
})

// Message Types & Templates
app.get('/api/messageTypes', (req, res) => {
  const messageTypes = readData('messageTypes.json')
  res.json(messageTypes.messageTypes)
})

app.get('/api/messageTypes/:code', (req, res) => {
  const messageTypes = readData('messageTypes.json')
  const messageType = messageTypes.messageTypes.find(m => m.code === req.params.code)
  
  if (!messageType) {
    return res.status(404).json({ error: 'Message type not found' })
  }
  
  res.json(messageType)
})

app.get('/api/templates', (req, res) => {
  const templates = readData('messageTypes.json')
  res.json(templates.downloadableTemplates)
})

app.get('/api/templates/:messageCode/download', (req, res) => {
  const format = req.query.format || 'json'
  const messageCode = req.params.messageCode
  const templates = readData('messageTypes.json')
  
  const template = templates.downloadableTemplates.find(t => t.messageCode === messageCode)
  if (!template) {
    return res.status(404).json({ error: 'Template not found' })
  }
  
  // Generate appropriate file based on format
  let content, contentType, filename
  const messageType = templates.messageTypes.find(m => m.code === messageCode)
  
  if (format === 'json') {
    content = JSON.stringify(messageType, null, 2)
    contentType = 'application/json'
    filename = `${template.fileName}_v${template.version}.json`
  } else if (format === 'csv') {
    // Generate CSV with mapping template
    content = generateCSVTemplate(messageType)
    contentType = 'text/csv'
    filename = `${template.fileName}_v${template.version}.csv`
  } else if (format === 'pdf') {
    // For now, return JSON (in production, would generate PDF)
    content = JSON.stringify(messageType, null, 2)
    contentType = 'application/pdf'
    filename = `${template.fileName}_v${template.version}.pdf`
  } else {
    content = JSON.stringify(messageType, null, 2)
    contentType = 'application/json'
    filename = `${template.fileName}_v${template.version}.json`
  }
  
  res.setHeader('Content-Type', contentType)
  res.setHeader('Content-Disposition', `attachment; filename="${filename}"`)
  res.send(content)
})

// Helper function to generate CSV template
function generateCSVTemplate(messageType) {
  let csv = `Message Type,${messageType.code}\nStandard,${messageType.standardBody}\nVersion,${messageType.version}\n\n`
  csv += `Segment,Tag,Mandatory,Field Position,Field Name,Format,Length,Example\n`
  
  if (messageType.structure && messageType.structure.segments) {
    messageType.structure.segments.forEach(segment => {
      segment.fields.forEach((field, idx) => {
        csv += `${idx === 0 ? segment.tag : ''},${idx === 0 ? segment.name : ''},${idx === 0 ? segment.mandatory : ''},`
        csv += `${field.position},${field.name},${field.format},${field.length},"${field.example || ''}"\n`
      })
    })
  }
  
  csv += `\nMapping Rules\n`
  csv += `ID,Type,Source Field,Target Field,Description,Lookup Table,Condition\n`
  
  if (messageType.mappingRules) {
    messageType.mappingRules.forEach(rule => {
      csv += `${rule.id},${rule.type},"${rule.sourceField || ''}","${rule.targetField || ''}",`
      csv += `"${rule.description || ''}","${rule.lookupTable || ''}","${rule.condition || ''}"\n`
    })
  }
  
  return csv
}

// Health check
app.get('/api/health', (req, res) => {
  res.json({ status: 'Server running', timestamp: new Date().toISOString() })
})

// Start server
app.listen(PORT, () => {
  console.log(`\n✅ API Server running on http://localhost:${PORT}`)
  console.log(`📁 Data stored in: ${dataDir}\n`)
  initializeSampleData()
})
