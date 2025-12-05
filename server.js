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
    user: 'aaron@KontextSystems.com',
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
    console.log(`   Sending emails from: aaron@KontextSystems.com`)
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
const getNewRegistrationTemplate = (data) => {
  return `
    <!DOCTYPE html>
    <html>
    <head>
      <meta charset="UTF-8">
      <meta name="viewport" content="width=device-width, initial-scale=1.0">
      <style>
        body { font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif; line-height: 1.6; color: #333; }
        .container { max-width: 600px; margin: 0 auto; background: #ffffff; }
        .header { background: linear-gradient(135deg, #0a1821 0%, #0a3954 100%); padding: 40px 20px; text-align: center; }
        .header-logo { font-size: 24px; color: #ffffff; font-weight: bold; margin-bottom: 10px; }
        .header-title { color: #ffffff; margin: 0; font-size: 28px; }
        .content { padding: 40px; }
        .section { margin-bottom: 30px; }
        .section-title { color: #0a3954; font-size: 18px; font-weight: 600; margin-bottom: 15px; border-bottom: 2px solid #485fc7; padding-bottom: 10px; }
        .info-box { background: #f8f9fa; padding: 15px; border-left: 4px solid #485fc7; margin: 10px 0; border-radius: 4px; }
        .info-row { margin: 8px 0; }
        .info-label { color: #0a3954; font-weight: 600; display: inline-block; width: 120px; }
        .info-value { color: #555; }
        .action-box { background: #e8f4f8; padding: 20px; border-radius: 6px; text-align: center; margin: 20px 0; }
        .btn { background: #082b3f; color: #ffffff; padding: 12px 30px; text-decoration: none; border-radius: 4px; display: inline-block; font-weight: 600; }
        .btn:hover { background: #0a3a52; }
        .footer { background: #f5f5f5; padding: 20px; text-align: center; font-size: 12px; color: #666; border-top: 1px solid #ddd; }
        .footer-text { margin: 5px 0; }
        .message-tag { display: inline-block; background: #485fc7; color: white; padding: 4px 12px; border-radius: 20px; margin-right: 8px; margin-bottom: 8px; font-size: 12px; }
      </style>
    </head>
    <body>
      <div class="container">
        <div class="header">
          <div class="header-logo">Kontext</div>
          <h1 class="header-title">Wdlnds EDI Portal</h1>
        </div>

        <div class="content">
          <div class="section">
            <h2 style="color: #0a3954; margin-top: 0;">New Partner Registration Submitted</h2>
            <p>A new trading partner has submitted a registration request that requires your review and approval.</p>
          </div>

          <div class="section">
            <div class="section-title">📋 Company Information</div>
            <div class="info-box">
              <div class="info-row">
                <span class="info-label">Company:</span>
                <span class="info-value">${data.companyName}</span>
              </div>
              <div class="info-row">
                <span class="info-label">Email:</span>
                <span class="info-value">${data.companyEmail || 'N/A'}</span>
              </div>
              <div class="info-row">
                <span class="info-label">Phone:</span>
                <span class="info-value">${data.companyPhone || 'N/A'}</span>
              </div>
            </div>
          </div>

          <div class="section">
            <div class="section-title">👤 Contact Information</div>
            <div class="info-box">
              <div class="info-row">
                <span class="info-label">Name:</span>
                <span class="info-value">${data.contactName}</span>
              </div>
              <div class="info-row">
                <span class="info-label">Email:</span>
                <span class="info-value">${data.contactEmail}</span>
              </div>
              <div class="info-row">
                <span class="info-label">Phone:</span>
                <span class="info-value">${data.contactPhone || 'N/A'}</span>
              </div>
              <div class="info-row">
                <span class="info-label">Title:</span>
                <span class="info-value">${data.jobTitle || 'N/A'}</span>
              </div>
            </div>
          </div>

          <div class="section">
            <div class="section-title">📦 Requested Message Types</div>
            <div class="info-box">
              ${(data.selectedMessageTypes || []).map(type => `<span class="message-tag">${type}</span>`).join('')}
            </div>
          </div>

          <div class="action-box">
            <p style="margin-top: 0; color: #0a3954; font-weight: 600;">⚡ Action Required</p>
            <p>Please review this registration in the admin panel and approve or reject the request.</p>
            <a href="https://Wdlnds-dev.KontextSystems.com/admin-approvals" class="btn">Review Registration</a>
          </div>

          <div class="section">
            <p style="color: #666; font-size: 14px; margin: 0;">
              <strong>Submission Time:</strong> ${new Date(data.submittedAt || Date.now()).toLocaleString()}<br>
              <strong>Status:</strong> <span style="color: #ff6b3d; font-weight: 600;">Pending Approval</span>
            </p>
          </div>
        </div>

        <div class="footer">
          <div class="footer-text"><strong>Wdlnds EDI Portal</strong></div>
          <div class="footer-text">For support, contact <a href="mailto:support@kontextsystems.com" style="color: #485fc7; text-decoration: none;">support@kontextsystems.com</a></div>
          <div class="footer-text">© 2025 Kontext Systems. All rights reserved.</div>
        </div>
      </div>
    </body>
    </html>
  `
}

const getApprovalConfirmedTemplate = (data) => {
  return `
    <!DOCTYPE html>
    <html>
    <head>
      <meta charset="UTF-8">
      <meta name="viewport" content="width=device-width, initial-scale=1.0">
      <style>
        body { font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif; line-height: 1.6; color: #333; }
        .container { max-width: 600px; margin: 0 auto; background: #ffffff; }
        .header { background: linear-gradient(135deg, #0a1821 0%, #0a3954 100%); padding: 40px 20px; text-align: center; }
        .header-logo { font-size: 24px; color: #ffffff; font-weight: bold; margin-bottom: 10px; }
        .header-title { color: #ffffff; margin: 0; font-size: 28px; }
        .success-badge { background: #48c774; color: white; padding: 15px 20px; border-radius: 6px; text-align: center; margin: 20px 0; font-weight: 600; font-size: 16px; }
        .content { padding: 40px; }
        .section { margin-bottom: 30px; }
        .section-title { color: #0a3954; font-size: 18px; font-weight: 600; margin-bottom: 15px; border-bottom: 2px solid #48c774; padding-bottom: 10px; }
        .info-box { background: #f0fdf4; padding: 15px; border-left: 4px solid #48c774; margin: 10px 0; border-radius: 4px; }
        .info-row { margin: 8px 0; }
        .info-label { color: #0a3954; font-weight: 600; display: inline-block; width: 140px; }
        .info-value { color: #555; }
        .action-box { background: #e8f4f8; padding: 25px; border-radius: 6px; text-align: center; margin: 25px 0; }
        .btn { background: #082b3f; color: #ffffff; padding: 12px 30px; text-decoration: none; border-radius: 4px; display: inline-block; font-weight: 600; margin: 10px 5px; }
        .btn:hover { background: #0a3a52; }
        .next-steps { background: #f8f9fa; padding: 20px; border-radius: 6px; }
        .step { margin-bottom: 15px; padding-bottom: 15px; border-bottom: 1px solid #ddd; }
        .step:last-child { border-bottom: none; }
        .step-number { display: inline-block; background: #485fc7; color: white; width: 30px; height: 30px; border-radius: 50%; text-align: center; line-height: 30px; font-weight: bold; margin-right: 10px; }
        .step-text { display: inline-block; vertical-align: middle; }
        .footer { background: #f5f5f5; padding: 20px; text-align: center; font-size: 12px; color: #666; border-top: 1px solid #ddd; }
        .footer-text { margin: 5px 0; }
        .message-tag { display: inline-block; background: #48c774; color: white; padding: 4px 12px; border-radius: 20px; margin-right: 8px; margin-bottom: 8px; font-size: 12px; }
        .feature-list { list-style: none; padding: 0; margin: 15px 0; }
        .feature-list li { padding: 8px 0; padding-left: 25px; position: relative; }
        .feature-list li:before { content: "✓"; position: absolute; left: 0; color: #48c774; font-weight: bold; }
      </style>
    </head>
    <body>
      <div class="container">
        <div class="header">
          <div class="header-logo">Kontext</div>
          <h1 class="header-title">Wdlnds EDI Portal</h1>
        </div>

        <div class="success-badge">
          ✓ Your Registration Has Been Approved!
        </div>

        <div class="content">
          <div class="section">
            <h2 style="color: #0a3954; margin-top: 0;">Welcome to the Wdlnds EDI Portal</h2>
            <p>Your account has been successfully activated. You can now access the portal and begin your UAT journey.</p>
          </div>

          <div class="section">
            <div class="section-title">👋 Account Details</div>
            <div class="info-box">
              <div class="info-row">
                <span class="info-label">Company:</span>
                <span class="info-value">${data.companyName}</span>
              </div>
              <div class="info-row">
                <span class="info-label">Contact Email:</span>
                <span class="info-value">${data.contactEmail}</span>
              </div>
              <div class="info-row">
                <span class="info-label">Account Status:</span>
                <span class="info-value" style="color: #48c774; font-weight: 600;">✓ Active</span>
              </div>
            </div>
          </div>

          <div class="section">
            <div class="section-title">📦 Approved Message Types</div>
            <div class="info-box">
              ${(data.approvedMessageTypes || []).map(type => `<span class="message-tag">${type}</span>`).join('')}
            </div>
          </div>

          <div class="action-box">
            <p style="margin-top: 0; color: #0a3954; font-weight: 600; font-size: 16px;">Get Started</p>
            <p>Access your dashboard to review documentation and start testing your integrations.</p>
            <a href="https://Wdlnds-dev.KontextSystems.com/login" class="btn">Login to Portal</a>
            <a href="https://Wdlnds-dev.KontextSystems.com/documentation" class="btn" style="background: #485fc7;">View Documentation</a>
          </div>

          <div class="section">
            <div class="section-title">📚 Next Steps</div>
            <div class="next-steps">
              <div class="step">
                <span class="step-number">1</span>
                <span class="step-text"><strong>Review Documentation</strong> - Access guides and integration specifications</span>
              </div>
              <div class="step">
                <span class="step-number">2</span>
                <span class="step-text"><strong>Run UAT Tests</strong> - Test your message types in our sandbox environment</span>
              </div>
              <div class="step">
                <span class="step-number">3</span>
                <span class="step-text"><strong>Complete Verification</strong> - Verify all message types are working correctly</span>
              </div>
              <div class="step">
                <span class="step-number">4</span>
                <span class="step-text"><strong>Request Go-Live</strong> - Submit your request to move to production</span>
              </div>
            </div>
          </div>

          <div class="section">
            <h3 style="color: #0a3954; margin-top: 0;">Your Account Includes:</h3>
            <ul class="feature-list">
              <li>Access to UAT environment with full sandbox capabilities</li>
              <li>Integration templates for all approved message types</li>
              <li>Detailed technical documentation and mapping guides</li>
              <li>Access to support team for integration assistance</li>
              <li>Real-time validation and error reporting tools</li>
            </ul>
          </div>

          <div class="section" style="background: #f8f9fa; padding: 20px; border-radius: 6px;">
            <h3 style="color: #0a3954; margin-top: 0;">📞 Need Help?</h3>
            <p>Our integration team is here to assist you throughout your UAT journey.</p>
            <ul class="feature-list">
              <li><strong>Email:</strong> <a href="mailto:aaron@despq.com" style="color: #485fc7; text-decoration: none;">aaron@despq.com</a></li>
              <li><strong>Technical Support:</strong> Available Monday-Friday, 9 AM - 5 PM EST</li>
            </ul>
          </div>

          <div class="section">
            <p style="color: #666; font-size: 14px; margin: 0;">
              <strong>Approval Date:</strong> ${new Date().toLocaleString()}<br>
              <strong>Account Status:</strong> <span style="color: #48c774; font-weight: 600;">✓ Ready for Testing</span>
            </p>
          </div>
        </div>

        <div class="footer">
          <div class="footer-text"><strong>Wdlnds EDI Portal</strong></div>
          <div class="footer-text">For support, contact <a href="mailto:support@kontextsystems.com" style="color: #485fc7; text-decoration: none;">support@kontextsystems.com</a></div>
          <div class="footer-text">© 2025 Kontext Systems. All rights reserved.</div>
        </div>
      </div>
    </body>
    </html>
  `
}

const getRejectionNoticeTemplate = (data) => {
  return `
    <!DOCTYPE html>
    <html>
    <head>
      <meta charset="UTF-8">
      <meta name="viewport" content="width=device-width, initial-scale=1.0">
      <style>
        body { font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif; line-height: 1.6; color: #333; }
        .container { max-width: 600px; margin: 0 auto; background: #ffffff; }
        .header { background: linear-gradient(135deg, #0a1821 0%, #0a3954 100%); padding: 40px 20px; text-align: center; }
        .header-logo { font-size: 24px; color: #ffffff; font-weight: bold; margin-bottom: 10px; }
        .header-title { color: #ffffff; margin: 0; font-size: 28px; }
        .alert-badge { background: #ffb700; color: #333; padding: 15px 20px; border-radius: 6px; text-align: center; margin: 20px 0; font-weight: 600; font-size: 16px; }
        .content { padding: 40px; }
        .section { margin-bottom: 30px; }
        .section-title { color: #0a3954; font-size: 18px; font-weight: 600; margin-bottom: 15px; border-bottom: 2px solid #ffb700; padding-bottom: 10px; }
        .info-box { background: #fffbf0; padding: 15px; border-left: 4px solid #ffb700; margin: 10px 0; border-radius: 4px; }
        .info-row { margin: 8px 0; }
        .info-label { color: #0a3954; font-weight: 600; display: inline-block; width: 140px; }
        .info-value { color: #555; }
        .reason-box { background: #fff3cd; padding: 20px; border-radius: 6px; border-left: 4px solid #ff6b3d; margin: 20px 0; }
        .action-box { background: #e8f4f8; padding: 25px; border-radius: 6px; text-align: center; margin: 25px 0; }
        .btn { background: #082b3f; color: #ffffff; padding: 12px 30px; text-decoration: none; border-radius: 4px; display: inline-block; font-weight: 600; margin: 10px 5px; }
        .btn:hover { background: #0a3a52; }
        .footer { background: #f5f5f5; padding: 20px; text-align: center; font-size: 12px; color: #666; border-top: 1px solid #ddd; }
        .footer-text { margin: 5px 0; }
        .feature-list { list-style: none; padding: 0; margin: 15px 0; }
        .feature-list li { padding: 8px 0; padding-left: 25px; position: relative; }
        .feature-list li:before { content: "•"; position: absolute; left: 0; color: #485fc7; font-weight: bold; }
      </style>
    </head>
    <body>
      <div class="container">
        <div class="header">
          <div class="header-logo">Kontext</div>
          <h1 class="header-title">Wdlnds EDI Portal</h1>
        </div>

        <div class="alert-badge">
          📋 Registration Review Update
        </div>

        <div class="content">
          <div class="section">
            <h2 style="color: #0a3954; margin-top: 0;">Registration Status Update</h2>
            <p>Thank you for your interest in the Wdlnds EDI Portal. After careful review of your registration application, we are unable to approve it at this time.</p>
          </div>

          <div class="section">
            <div class="section-title">📌 Application Details</div>
            <div class="info-box">
              <div class="info-row">
                <span class="info-label">Company:</span>
                <span class="info-value">${data.companyName}</span>
              </div>
              <div class="info-row">
                <span class="info-label">Contact Email:</span>
                <span class="info-value">${data.contactEmail}</span>
              </div>
              <div class="info-row">
                <span class="info-label">Status:</span>
                <span class="info-value" style="color: #ff6b3d; font-weight: 600;">Not Approved</span>
              </div>
            </div>
          </div>

          <div class="section">
            <div class="section-title">⚠️ Reason for Review</div>
            <div class="reason-box">
              <p style="margin: 0; line-height: 1.8;">${data.rejectionReason || 'The application did not meet our current requirements.'}</p>
            </div>
          </div>

          <div class="section">
            <h3 style="color: #0a3954; margin-top: 0;">What Happens Next?</h3>
            <ul class="feature-list">
              <li>Review the reason for the decision carefully</li>
              <li>Address any identified issues or requirements</li>
              <li>Resubmit your application when ready</li>
              <li>Our team will review within 24-48 hours</li>
            </ul>
          </div>

          <div class="action-box">
            <p style="margin-top: 0; color: #0a3954; font-weight: 600;">Next Steps</p>
            <p>We encourage you to address the feedback and resubmit your application. Our team is here to help you succeed.</p>
            <a href="https://Wdlnds-dev.KontextSystems.com/registration" class="btn">Resubmit Application</a>
            <a href="https://Wdlnds-dev.KontextSystems.com" class="btn" style="background: #485fc7;">Back to Home</a>
          </div>

          <div class="section" style="background: #f8f9fa; padding: 20px; border-radius: 6px;">
            <h3 style="color: #0a3954; margin-top: 0;">📞 Have Questions?</h3>
            <p>Please don't hesitate to reach out to our team. We're happy to discuss your application and provide guidance on how to address the feedback.</p>
            <p style="margin: 10px 0;">
              <strong>Email:</strong> <a href="mailto:aaron@despq.com" style="color: #485fc7; text-decoration: none;">aaron@despq.com</a><br>
              <strong>Response Time:</strong> Usually within 24 hours
            </p>
          </div>

          <div class="section">
            <p style="color: #666; font-size: 14px; margin: 0;">
              <strong>Review Date:</strong> ${new Date().toLocaleString()}<br>
              <strong>Application Status:</strong> <span style="color: #ff6b3d; font-weight: 600;">Under Review (Resubmit Requested)</span>
            </p>
          </div>
        </div>

        <div class="footer">
          <div class="footer-text"><strong>Wdlnds EDI Portal</strong></div>
          <div class="footer-text">For support, contact <a href="mailto:aaron@despq.com" style="color: #485fc7; text-decoration: none;">aaron@despq.com</a></div>
          <div class="footer-text">© 2025 Kontext. All rights reserved.</div>
        </div>
      </div>
    </body>
    </html>
  `
}

// Email notification function
const sendEmailNotification = async (type, data) => {
  const timestamp = new Date().toISOString()
  const emailLog = {
    timestamp,
    type,
    to: 'aaron@KontextSystems.com',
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
    subject = `New Partner Registration Submitted - Wdlnds EDI Portal`
    htmlContent = getNewRegistrationTemplate(data)
  } else if (type === 'approval_confirmed') {
    subject = `Welcome! Your Account is Ready - Wdlnds EDI Portal`
    htmlContent = getApprovalConfirmedTemplate(data)
  } else if (type === 'rejection_notice') {
    subject = `Registration Review Update - Wdlnds EDI Portal`
    htmlContent = getRejectionNoticeTemplate(data)
  }
  
  // Send email
  try {
    const mailOptions = {
      from: 'aaron@KontextSystems.com',
      to: 'aaron@KontextSystems.com',
      subject: subject,
      html: htmlContent
    }
    
    const info = await transporter.sendMail(mailOptions)
    console.log(`📧 EMAIL SENT to aaron@KontextSystems.com`)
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
    console.log(`❌ EMAIL FAILED to aaron@KontextSystems.com`)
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
        { messageType: "COPARN", status: "Active", dateSubscribed: "2025-01-15" },
        { messageType: "CODECO", status: "Active", dateSubscribed: "2025-01-15" }
      ],
      uatProgress: { completed: 4, required: 4, percentage: 100 },
      goLiveStatus: "Approved",
      dateRegistered: "2025-01-15",
      auditTrail: [
        { action: "Registration Submitted", timestamp: "2025-01-15T09:00:00Z", user: "System" },
        { action: "UAT Completed", timestamp: "2025-01-20T14:30:00Z", user: "John Smith" },
        { action: "Go-Live Approved", timestamp: "2025-01-22T10:15:00Z", user: "Admin" }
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

app.patch('/api/messages/:messageId', (req, res) => {
  try {
    const messages = readData('messages.json')
    const messageIndex = messages.findIndex(m => m.id === req.params.messageId)
    
    if (messageIndex === -1) {
      return res.status(404).json({ error: 'Message not found' })
    }
    
    // Update the message with new status
    messages[messageIndex] = {
      ...messages[messageIndex],
      ...req.body,
      updatedAt: new Date().toISOString()
    }
    
    writeData('messages.json', messages)
    res.json({ success: true, message: messages[messageIndex] })
  } catch (error) {
    res.status(500).json({ error: error.message })
  }
})

// Message Processing API - Process and validate COPARN and other EDI messages
app.post('/api/ingest', async (req, res) => {
  try {
    const { content, partner, channel, fileName } = req.body
    
    if (!content) {
      return res.status(400).json({ 
        error: 'Message content is required',
        success: false 
      })
    }

    // Import message processor dynamically
    const messageProcessor = await import('./src/services/messageProcessor.js')
    
    // Build processing data
    const messageData = {
      content: content,
      messageId: `MSG-${Date.now()}`,
      partner: partner || 'Unknown',
      channel: channel || 'Unknown',
      fileName: fileName || null
    }
    
    // Process the message
    const processingResult = messageProcessor.buildProcessingResult(messageData)
    
    // Store the result in messages database
    const messages = readData('messages.json')
    const validationErrors = processingResult.validation && processingResult.validation.errors ? processingResult.validation.errors : []
    const storedMessage = {
      id: processingResult.messageId,
      partner: processingResult.partner,
      messageType: processingResult.messageType,
      channel: processingResult.channel,
      fileName: fileName || null,
      status: processingResult.status,
      validationErrors: validationErrors,
      failedFields: processingResult.failedFields || [],
      criticalFieldsMissing: processingResult.criticalFieldsMissing || [],
      transformedData: processingResult.transformedData,
      rawContent: content,
      timestamp: processingResult.timestamp,
      processingTime: processingResult.processingTime,
      size: (content.length / 1024).toFixed(2) + ' KB'
    }
    
    messages.push(storedMessage)
    writeData('messages.json', messages)
    
    // Log processing result
    console.log(`\n📨 MESSAGE INGESTION RESULT`)
    console.log(`   Message ID: ${processingResult.messageId}`)
    console.log(`   Partner: ${processingResult.partner}`)
    console.log(`   Channel: ${processingResult.channel}`)
    console.log(`   Type: ${processingResult.messageType}`)
    console.log(`   Status: ${processingResult.status}`)
    
    const errors = processingResult.validation && processingResult.validation.errors ? processingResult.validation.errors : []
    if (errors.length > 0) {
      console.log(`   ❌ Validation Errors: ${errors.length}`)
      errors.forEach(err => {
        console.log(`      - ${err.ruleName} (${err.severity}): ${err.failedFields.join(', ')}`)
      })
    } else {
      console.log(`   ✅ Validation Passed`)
    }
    console.log('---\n')
    
    // Return complete result
    res.status(processingResult.success ? 201 : 400).json({
      success: processingResult.success,
      messageId: processingResult.messageId,
      partner: processingResult.partner,
      messageType: processingResult.messageType,
      channel: processingResult.channel,
      status: processingResult.status,
      validationErrors: errors,
      failedFields: processingResult.failedFields || [],
      criticalFieldsMissing: processingResult.criticalFieldsMissing || [],
      transformedData: processingResult.transformedData,
      timestamp: processingResult.timestamp,
      processingTime: processingResult.processingTime
    })
  } catch (error) {
    console.error('Message Ingestion Error:', error)
    res.status(500).json({ 
      error: error.message,
      success: false 
    })
  }
})

// Legacy endpoint for compatibility
// Message Processing API - Process and validate COPARN and other EDI messages
app.post('/api/messages/process', async (req, res) => {
  try {
    const { content, messageId, partner, channel } = req.body
    
    if (!content) {
      return res.status(400).json({ 
        error: 'Message content is required',
        success: false 
      })
    }

    // Import message processor dynamically
    const messageProcessor = await import('./src/services/messageProcessor.js')
    
    // Build processing data
    const messageData = {
      content: content,
      messageId: messageId || `MSG-${Date.now()}`,
      partner: partner || 'Unknown',
      channel: channel || 'API'
    }
    
    // Process the message
    const processingResult = messageProcessor.buildProcessingResult(messageData)
    
    // Store the result in messages database
    const messages = readData('messages.json')
    const validationErrors = processingResult.validation && processingResult.validation.errors ? processingResult.validation.errors : []
    const storedMessage = {
      id: processingResult.messageId,
      partner: processingResult.partner,
      messageType: processingResult.messageType,
      channel: processingResult.channel,
      status: processingResult.status,
      validationErrors: validationErrors,
      failedFields: processingResult.failedFields || [],
      criticalFieldsMissing: processingResult.criticalFieldsMissing || [],
      transformedData: processingResult.transformedData,
      rawContent: content,
      timestamp: processingResult.timestamp,
      processingTime: processingResult.processingTime
    }
    
    messages.push(storedMessage)
    writeData('messages.json', messages)
    
    // Log processing result
    console.log(`\n📨 MESSAGE PROCESSING RESULT`)
    console.log(`   Message ID: ${processingResult.messageId}`)
    console.log(`   Partner: ${processingResult.partner}`)
    console.log(`   Type: ${processingResult.messageType}`)
    console.log(`   Status: ${processingResult.status}`)
    
    const errors = processingResult.validation && processingResult.validation.errors ? processingResult.validation.errors : []
    if (errors.length > 0) {
      console.log(`   ❌ Validation Errors: ${errors.length}`)
      errors.forEach(err => {
        console.log(`      - ${err.ruleName} (${err.severity}): ${err.failedFields.join(', ')}`)
      })
    } else {
      console.log(`   ✅ Validation Passed`)
    }
    console.log('---\n')
    
    res.status(processingResult.success ? 201 : 400).json({
      success: processingResult.success,
      messageId: processingResult.messageId,
      partner: processingResult.partner,
      messageType: processingResult.messageType,
      channel: processingResult.channel,
      status: processingResult.status,
      validationErrors: errors,
      failedFields: processingResult.failedFields || [],
      criticalFieldsMissing: processingResult.criticalFieldsMissing || [],
      transformedData: processingResult.transformedData,
      timestamp: processingResult.timestamp,
      processingTime: processingResult.processingTime
    })
  } catch (error) {
    console.error('Message Processing Error:', error)
    res.status(500).json({ 
      error: error.message,
      success: false 
    })
  }
})

// Validation Rules Management
app.get('/api/validation-rules', (req, res) => {
  try {
    const rulesFile = path.join(dataDir, 'validation-rules.json')
    if (!fs.existsSync(rulesFile)) {
      return res.status(404).json({ error: 'Validation rules not found' })
    }
    const rules = JSON.parse(fs.readFileSync(rulesFile, 'utf-8'))
    res.json(rules)
  } catch (error) {
    console.error('Error loading validation rules:', error)
    res.status(500).json({ error: error.message })
  }
})

app.post('/api/validation-rules', (req, res) => {
  try {
    const { rules } = req.body
    if (!rules) {
      return res.status(400).json({ error: 'Rules data is required' })
    }
    
    const rulesFile = path.join(dataDir, 'validation-rules.json')
    fs.writeFileSync(rulesFile, JSON.stringify({ rules }, null, 2))
    
    console.log('✅ Validation rules updated successfully')
    res.json({ success: true, message: 'Validation rules saved', rules })
  } catch (error) {
    console.error('Error saving validation rules:', error)
    res.status(500).json({ error: error.message })
  }
})

app.get('/api/validation-rules/:messageType', (req, res) => {
  try {
    const rulesFile = path.join(dataDir, 'validation-rules.json')
    if (!fs.existsSync(rulesFile)) {
      return res.status(404).json({ error: 'Validation rules not found' })
    }
    const data = JSON.parse(fs.readFileSync(rulesFile, 'utf-8'))
    const rules = data.rules[req.params.messageType] || []
    res.json({ messageType: req.params.messageType, rules })
  } catch (error) {
    console.error('Error loading validation rules:', error)
    res.status(500).json({ error: error.message })
  }
})

// EDIFACT Field Mappings Management
app.get('/api/edifact-mappings', (req, res) => {
  try {
    const mappingsDir = path.join(dataDir, 'mappings')
    const messageTypes = ['COPARN', 'CODECO', 'COARRI']
    const mappings = {}

    for (const msgType of messageTypes) {
      const mappingFile = path.join(mappingsDir, `${msgType.toLowerCase()}_demo_mapping.json`)
      if (fs.existsSync(mappingFile)) {
        const content = fs.readFileSync(mappingFile, 'utf-8')
        const config = JSON.parse(content)
        mappings[msgType] = {
          id: config.id,
          name: config.name,
          description: config.description,
          version: config.version,
          status: config.status,
          fieldCount: config.fieldCount,
          fieldMappings: config.fieldMappings,
          fieldTransforms: config.fieldTransforms,
          validationRules: config.validationRules
        }
      }
    }

    res.json({ success: true, mappings })
  } catch (error) {
    console.error('Error loading EDIFACT mappings:', error)
    res.status(500).json({ success: false, error: error.message })
  }
})

app.get('/api/edifact-mappings/:messageType', (req, res) => {
  try {
    const mappingsDir = path.join(dataDir, 'mappings')
    const messageType = req.params.messageType.toUpperCase()
    const mappingFile = path.join(mappingsDir, `${messageType.toLowerCase()}_demo_mapping.json`)

    if (!fs.existsSync(mappingFile)) {
      return res.status(404).json({ 
        success: false, 
        error: `Mapping for ${messageType} not found` 
      })
    }

    const content = fs.readFileSync(mappingFile, 'utf-8')
    const config = JSON.parse(content)
    res.json({ success: true, messageType, mapping: config })
  } catch (error) {
    console.error(`Error loading ${req.params.messageType} mapping:`, error)
    res.status(500).json({ success: false, error: error.message })
  }
})

app.post('/api/edifact-mappings/:messageType', async (req, res) => {
  try {
    const mappingsDir = path.join(dataDir, 'mappings')
    const messageType = req.params.messageType.toUpperCase()
    const mappingFile = path.join(mappingsDir, `${messageType.toLowerCase()}_demo_mapping.json`)

    // Ensure mappings directory exists
    if (!fs.existsSync(mappingsDir)) {
      fs.mkdirSync(mappingsDir, { recursive: true })
    }

    // Write the mapping configuration
    const mappingData = {
      ...req.body,
      exportedAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    }

    fs.writeFileSync(mappingFile, JSON.stringify(mappingData, null, 2))

    // Reload mappings in memory
    const messageProcessor = await import('./src/services/messageProcessor.js')
    messageProcessor.default.loadMappings()

    res.status(200).json({ 
      success: true, 
      message: `Mapping for ${messageType} saved successfully`,
      messageType,
      mapping: mappingData
    })
  } catch (error) {
    console.error(`Error saving ${req.params.messageType} mapping:`, error)
    res.status(500).json({ success: false, error: error.message })
  }
})

// Reload all mappings in memory
app.post('/api/edifact-mappings/reload', async (req, res) => {
  try {
    const messageProcessor = await import('./src/services/messageProcessor.js')
    messageProcessor.default.loadMappings()
    res.json({ success: true, message: 'All mappings reloaded successfully' })
  } catch (error) {
    console.error('Error reloading mappings:', error)
    res.status(500).json({ success: false, error: error.message })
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

// Live Monitoring: Seed demo messages
let failureSimulationEnabled = false

app.post('/api/seed-messages', (req, res) => {
  const { count = 20, failureSimulationEnabled: failureEnabled = false } = req.body
  failureSimulationEnabled = failureEnabled
  
  const messageTypes = ['COPARN', 'COARRI', 'CODECO']
  const partners = ['MAERSK', 'CMA-CGM', 'MSC', 'HAPAG']
  const channels = ['FTP', 'SFTP', 'FTPS', 'REST API', 'Email', 'Database']
  const statuses = ['Success', 'Failed', 'Retrying', 'Processing', 'Queued']
  
  let messages = readData('messages.json')
  const seedCount = count || 20
  const seedMessages = []
  
  for (let i = 0; i < seedCount; i++) {
    const messageType = messageTypes[Math.floor(Math.random() * messageTypes.length)]
    const partner = partners[Math.floor(Math.random() * partners.length)]
    const channel = channels[Math.floor(Math.random() * channels.length)]
    
    // Determine status: if failure simulation enabled, 30% fail; otherwise, 90% success
    let status
    if (failureSimulationEnabled && Math.random() < 0.3) {
      status = 'Failed'
    } else if (!failureSimulationEnabled && Math.random() < 0.1) {
      status = 'Retrying'
    } else {
      status = 'Success'
    }
    
    const createdAt = new Date(Date.now() - Math.random() * 3600000).toISOString()
    const nextRetryTime = status === 'Retrying' 
      ? new Date(Date.now() + 300000).toISOString()
      : null
    
    const messageId = `MSG-${Date.now()}-${Math.random().toString(36).substring(7)}`
    const message = {
      id: messageId,
      messageType,
      partner,
      channel,
      status,
      attemptCount: status === 'Failed' ? Math.floor(Math.random() * 3) + 1 : 1,
      createdAt,
      updatedAt: createdAt,
      nextRetryTime,
      content: `EDI ${messageType} message from ${partner} via ${channel}`,
      logs: [
        {
          attemptNumber: 1,
          status: status === 'Success' ? 'Success' : 'Failed',
          timestamp: createdAt,
          channel,
          errorCode: status === 'Failed' ? 'E_SFTP_CONNECT' : null,
          errorMessage: status === 'Failed' ? 'SFTP connection timeout' : null,
          nextRetry: status === 'Retrying' ? nextRetryTime : null
        }
      ],
      auditTrail: [],
      errorTrace: status === 'Failed' ? 'Connection refused at 192.168.1.100:22' : null
    }
    
    messages.push(message)
    seedMessages.push(message)
  }
  
  writeData('messages.json', messages)
  
  res.json({
    success: true,
    seedCount: seedCount,
    failureSimulationEnabled,
    messages: seedMessages.map(m => ({
      id: m.id,
      type: m.messageType,
      partner: m.partner,
      status: m.status
    }))
  })
  
  console.log(`[SEED] Generated ${seedCount} demo messages with failure simulation: ${failureEnabled}`)
})

// Live Monitoring: Set failure simulation
app.post('/api/failure-simulation', (req, res) => {
  const { enabled } = req.body
  failureSimulationEnabled = enabled
  
  res.json({
    success: true,
    failureSimulationEnabled: enabled,
    message: `Failure simulation ${enabled ? 'enabled' : 'disabled'}`
  })
  
  console.log(`[SIMULATION] Failure simulation ${enabled ? 'ENABLED' : 'DISABLED'}`)
})

// Live Monitoring: Resend message
app.post('/api/messages/:messageId/resend', (req, res) => {
  const { messageId } = req.params
  const { userId, reason } = req.body
  
  let messages = readData('messages.json')
  const messageIndex = messages.findIndex(m => m.id === messageId)
  
  if (messageIndex === -1) {
    return res.status(404).json({ error: 'Message not found' })
  }
  
  const message = messages[messageIndex]
  
  // Update message
  message.status = 'Queued'
  message.attemptCount = (message.attemptCount || 0) + 1
  message.updatedAt = new Date().toISOString()
  message.nextRetryTime = new Date(Date.now() + 300000).toISOString()
  
  // Add audit trail
  if (!message.auditTrail) {
    message.auditTrail = []
  }
  message.auditTrail.push({
    action: 'Manual Resend',
    timestamp: new Date().toISOString(),
    user: userId,
    reason: reason || 'Manual resend from dashboard'
  })
  
  // Add log entry
  if (!message.logs) {
    message.logs = []
  }
  message.logs.unshift({
    attemptNumber: message.attemptCount,
    status: 'Queued',
    timestamp: new Date().toISOString(),
    channel: message.channel,
    userId: userId
  })
  
  messages[messageIndex] = message
  writeData('messages.json', messages)
  
  // Simulate processing after 1 second
  setTimeout(() => {
    let updatedMessages = readData('messages.json')
    const msgIndex = updatedMessages.findIndex(m => m.id === messageId)
    if (msgIndex !== -1) {
      updatedMessages[msgIndex].status = failureSimulationEnabled && Math.random() < 0.3 ? 'Failed' : 'Success'
      updatedMessages[msgIndex].updatedAt = new Date().toISOString()
      writeData('messages.json', updatedMessages)
      
      console.log(`[RESEND] Message ${messageId} processed: ${updatedMessages[msgIndex].status}`)
    }
  }, 1000)
  
  res.json({
    success: true,
    message: message,
    message_text: `Message queued for reprocessing`
  })
  
  console.log(`[RESEND] Message ${messageId} requeued by ${userId}`)
})

// ========== CONFIGURATION MANAGEMENT ENDPOINTS ==========

// Get all configurations by type
app.get('/api/config/:configType', (req, res) => {
  const { configType } = req.params
  const fileMapping = {
    'iso-codes': 'iso-container-codes.json',
    'port-codes': 'port-codes.json',
    'currency-codes': 'currency-codes.json',
    'tax-mappings': 'tax-mappings.json'
  }
  
  const filename = fileMapping[configType]
  if (!filename) {
    return res.status(400).json({ error: 'Invalid configuration type' })
  }
  
  const data = readData(filename)
  res.json(data)
  console.log(`[CONFIG] Retrieved ${configType}: ${data.length} records`)
})

// Create new configuration
app.post('/api/config/:configType', (req, res) => {
  const { configType } = req.params
  const { code, description, effectiveDate, remarks, status, user, country, name, symbol, rate, taxType } = req.body
  
  const fileMapping = {
    'iso-codes': 'iso-container-codes.json',
    'port-codes': 'port-codes.json',
    'currency-codes': 'currency-codes.json',
    'tax-mappings': 'tax-mappings.json'
  }
  
  const filename = fileMapping[configType]
  if (!filename) {
    return res.status(400).json({ error: 'Invalid configuration type' })
  }
  
  const data = readData(filename)
  const id = `${configType}-${code}-${Date.now()}`
  const now = new Date().toISOString()
  
  const newItem = {
    id,
    code: code || taxType,
    description,
    effectiveDate: effectiveDate || null,
    remarks: remarks || null,
    name,
    country,
    symbol,
    rate,
    taxType,
    createdBy: user || 'system',
    createdAt: now,
    lastModifiedBy: null,
    lastModifiedAt: null,
    status: status || 'Active',
    versions: 1,
    versionHistory: [
      {
        versionId: 'v1.0',
        versionNumber: 'v1.0',
        createdAt: now,
        createdBy: user || 'system',
        isCurrent: true,
        changes: Object.entries({
          code: [null, code || taxType],
          description: [null, description],
          ...(country && { country: [null, country] }),
          ...(symbol && { symbol: [null, symbol] }),
          ...(rate !== undefined && { rate: [null, rate] })
        }).map(([field, [oldVal, newVal]]) => ({
          field,
          oldValue: oldVal,
          newValue: newVal
        }))
      }
    ],
    auditTrail: [
      {
        action: 'CREATE',
        field: 'code',
        oldValue: null,
        newValue: code || taxType,
        user: user || 'system',
        timestamp: now,
        version: 'v1.0'
      },
      {
        action: 'CREATE',
        field: 'description',
        oldValue: null,
        newValue: description,
        user: user || 'system',
        timestamp: now,
        version: 'v1.0'
      }
    ]
  }
  
  data.push(newItem)
  writeData(filename, data)
  
  res.status(201).json({
    success: true,
    item: newItem,
    auditLog: newItem.auditTrail
  })
  
  console.log(`[CONFIG] Created new ${configType}: ${code || taxType} by ${user}`)
})

// Update configuration
app.patch('/api/config/:configType/:id', (req, res) => {
  const { configType, id } = req.params
  const { code, description, effectiveDate, remarks, status, user } = req.body
  
  const fileMapping = {
    'iso-codes': 'iso-container-codes.json',
    'port-codes': 'port-codes.json',
    'currency-codes': 'currency-codes.json',
    'tax-mappings': 'tax-mappings.json'
  }
  
  const filename = fileMapping[configType]
  if (!filename) {
    return res.status(400).json({ error: 'Invalid configuration type' })
  }
  
  const data = readData(filename)
  const itemIndex = data.findIndex(item => item.id === id)
  if (itemIndex === -1) {
    return res.status(404).json({ error: 'Configuration not found' })
  }
  
  const item = data[itemIndex]
  const now = new Date().toISOString()
  const newVersion = `v${item.versions + 1}.0`
  
  // Track changes
  const changes = []
  if (item.description !== description) {
    changes.push({
      field: 'description',
      oldValue: item.description,
      newValue: description
    })
    item.auditTrail.push({
      action: 'UPDATE',
      field: 'description',
      oldValue: item.description,
      newValue: description,
      user: user || 'system',
      timestamp: now,
      version: newVersion
    })
  }
  
  // Update item
  item.description = description
  item.remarks = remarks || item.remarks
  item.status = status || item.status
  item.lastModifiedBy = user || 'system'
  item.lastModifiedAt = now
  item.versions++
  
  // Add to version history
  item.versionHistory.forEach(v => v.isCurrent = false)
  item.versionHistory.push({
    versionId: newVersion,
    versionNumber: newVersion,
    createdAt: now,
    createdBy: user || 'system',
    isCurrent: true,
    changes
  })
  
  data[itemIndex] = item
  writeData(filename, data)
  
  res.json({
    success: true,
    item,
    auditLog: item.auditTrail
  })
  
  console.log(`[CONFIG] Updated ${configType}: ${code} by ${user}`)
})

// Delete configuration
app.delete('/api/config/:configType/:id', (req, res) => {
  const { configType, id } = req.params
  const { user } = req.body
  
  const fileMapping = {
    'iso-codes': 'iso-container-codes.json',
    'port-codes': 'port-codes.json',
    'currency-codes': 'currency-codes.json',
    'tax-mappings': 'tax-mappings.json'
  }
  
  const filename = fileMapping[configType]
  if (!filename) {
    return res.status(400).json({ error: 'Invalid configuration type' })
  }
  
  const data = readData(filename)
  const itemIndex = data.findIndex(item => item.id === id)
  if (itemIndex === -1) {
    return res.status(404).json({ error: 'Configuration not found' })
  }
  
  const item = data[itemIndex]
  data.splice(itemIndex, 1)
  writeData(filename, data)
  
  res.json({
    success: true,
    message: 'Configuration deleted'
  })
  
  console.log(`[CONFIG] Deleted ${configType}: ${item.code} by ${user}`)
})

// Get audit logs for configuration
app.get('/api/audit/logs/:itemId', (req, res) => {
  const { itemId } = req.params
  
  // Search across all config types
  const configTypes = [
    'iso-container-codes.json',
    'port-codes.json',
    'currency-codes.json',
    'tax-mappings.json'
  ]
  
  for (const filename of configTypes) {
    const data = readData(filename)
    const item = data.find(i => i.id === itemId)
    if (item) {
      return res.json({
        logs: item.auditTrail || [],
        versions: item.versionHistory || []
      })
    }
  }
  
  res.status(404).json({ error: 'Item not found' })
})

// Restore configuration version
app.post('/api/config/:configType/:id/restore', (req, res) => {
  const { configType, id } = req.params
  const { versionId, user } = req.body
  
  const fileMapping = {
    'iso-codes': 'iso-container-codes.json',
    'port-codes': 'port-codes.json',
    'currency-codes': 'currency-codes.json',
    'tax-mappings': 'tax-mappings.json'
  }
  
  const filename = fileMapping[configType]
  if (!filename) {
    return res.status(400).json({ error: 'Invalid configuration type' })
  }
  
  const data = readData(filename)
  const itemIndex = data.findIndex(item => item.id === id)
  if (itemIndex === -1) {
    return res.status(404).json({ error: 'Configuration not found' })
  }
  
  const item = data[itemIndex]
  const targetVersion = item.versionHistory.find(v => v.versionId === versionId)
  if (!targetVersion) {
    return res.status(404).json({ error: 'Version not found' })
  }
  
  const now = new Date().toISOString()
  const newVersion = `v${item.versions + 1}.0`
  
  // Restore from version
  targetVersion.changes.forEach(change => {
    item[change.field] = change.newValue
  })
  
  // Mark old versions as not current
  item.versionHistory.forEach(v => v.isCurrent = false)
  
  // Add restore audit log
  item.auditTrail.push({
    action: 'RESTORE',
    field: 'all',
    oldValue: null,
    newValue: versionId,
    user: user || 'system',
    timestamp: now,
    version: newVersion
  })
  
  // Create new version
  item.versionHistory.push({
    versionId: newVersion,
    versionNumber: newVersion,
    createdAt: now,
    createdBy: user || 'system',
    isCurrent: true,
    changes: targetVersion.changes
  })
  
  item.versions++
  item.lastModifiedBy = user || 'system'
  item.lastModifiedAt = now
  
  data[itemIndex] = item
  writeData(filename, data)
  
  res.json({
    success: true,
    item,
    message: `Restored to ${versionId}`
  })
  
  console.log(`[CONFIG] Restored ${configType}: ${item.code} to ${versionId} by ${user}`)
})

// Get daily audit summary
app.get('/api/audit/daily-summary', (req, res) => {
  const configTypes = [
    'iso-container-codes.json',
    'port-codes.json',
    'currency-codes.json',
    'tax-mappings.json'
  ]
  
  let total = 0, creates = 0, updates = 0, rollbacks = 0
  const today = new Date().toDateString()
  
  configTypes.forEach(filename => {
    const data = readData(filename)
    data.forEach(item => {
      if (item.auditTrail) {
        item.auditTrail.forEach(log => {
          if (new Date(log.timestamp).toDateString() === today) {
            total++
            if (log.action === 'CREATE') creates++
            else if (log.action === 'UPDATE') updates++
            else if (log.action === 'RESTORE') rollbacks++
          }
        })
      }
    })
  })
  
  res.json({ total, creates, updates, rollbacks })
})

// Export audit report as CSV
app.get('/api/audit/export-csv', (req, res) => {
  const configTypes = [
    'iso-container-codes.json',
    'port-codes.json',
    'currency-codes.json',
    'tax-mappings.json'
  ]
  
  let csv = 'Item ID,Code,Action,Field,Old Value,New Value,User,Timestamp\n'
  
  configTypes.forEach(filename => {
    const data = readData(filename)
    data.forEach(item => {
      if (item.auditTrail) {
        item.auditTrail.forEach(log => {
          csv += `"${item.id}","${item.code || ''}","${log.action}","${log.field}","${log.oldValue || ''}","${log.newValue || ''}","${log.user}","${log.timestamp}"\n`
        })
      }
    })
  })
  
  res.header('Content-Type', 'text/csv')
  res.header('Content-Disposition', 'attachment; filename=audit-report.csv')
  res.send(csv)
})

// Backup configuration to cloud (simulated S3)
app.post('/api/config/backup', (req, res) => {
  const { user } = req.body
  const timestamp = new Date().toISOString().split('T')[0]
  const snapshot = `aws://config-backup/${timestamp}.zip`
  
  // In production, this would actually backup to S3
  console.log(`[BACKUP] Configuration backed up to ${snapshot} by ${user}`)
  
  res.json({
    success: true,
    snapshot,
    message: 'Configuration backed up successfully'
  })
})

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
