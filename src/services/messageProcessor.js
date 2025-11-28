/**
 * Message Processor Service
 * Handles message type detection, mapping, validation, and storage
 */

import fs from 'fs'
import path from 'path'
import { fileURLToPath } from 'url'

const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)

// Load validation rules from configuration file
let VALIDATION_RULES = {}
try {
  const rulesFile = path.join(__dirname, '../../data/validation-rules.json')
  const rulesContent = fs.readFileSync(rulesFile, 'utf-8')
  const rulesConfig = JSON.parse(rulesContent)
  VALIDATION_RULES = rulesConfig.rules || {}
} catch (error) {
  console.error('Warning: Could not load validation rules:', error.message)
  VALIDATION_RULES = { 'COPARN': [], 'CODECO': [], 'COARRI': [] }
}

// Load message mappings from database files
let MESSAGE_MAPPINGS = {}
export function loadMappings() {
  const mappingsDir = path.join(__dirname, '../../data/mappings')
  
  try {
    // Load COPARN mapping
    try {
      const coparnFile = path.join(mappingsDir, 'coparn_demo_mapping.json')
      if (fs.existsSync(coparnFile)) {
        const coparnContent = fs.readFileSync(coparnFile, 'utf-8')
        const coparnConfig = JSON.parse(coparnContent)
        MESSAGE_MAPPINGS['COPARN'] = coparnConfig.fieldMappings || {}
        console.log('✓ COPARN mapping loaded from database')
      }
    } catch (error) {
      console.warn('Could not load COPARN mapping:', error.message)
    }

    // Load CODECO mapping if exists
    try {
      const codecoFile = path.join(mappingsDir, 'codeco_demo_mapping.json')
      if (fs.existsSync(codecoFile)) {
        const codecoContent = fs.readFileSync(codecoFile, 'utf-8')
        const codecoConfig = JSON.parse(codecoContent)
        MESSAGE_MAPPINGS['CODECO'] = codecoConfig.fieldMappings || {}
        console.log('✓ CODECO mapping loaded from database')
      }
    } catch (error) {
      console.warn('Could not load CODECO mapping:', error.message)
    }

    // Load COARRI mapping if exists
    try {
      const coarriFile = path.join(mappingsDir, 'coarri_demo_mapping.json')
      if (fs.existsSync(coarriFile)) {
        const coarriContent = fs.readFileSync(coarriFile, 'utf-8')
        const coarriConfig = JSON.parse(coarriContent)
        MESSAGE_MAPPINGS['COARRI'] = coarriConfig.fieldMappings || {}
        console.log('✓ COARRI mapping loaded from database')
      }
    } catch (error) {
      console.warn('Could not load COARRI mapping:', error.message)
    }
  } catch (error) {
    console.error('Error loading message mappings:', error.message)
  }

  // If no mappings loaded, use empty defaults
  if (!MESSAGE_MAPPINGS['COPARN']) MESSAGE_MAPPINGS['COPARN'] = {}
  if (!MESSAGE_MAPPINGS['CODECO']) MESSAGE_MAPPINGS['CODECO'] = {}
  if (!MESSAGE_MAPPINGS['COARRI']) MESSAGE_MAPPINGS['COARRI'] = {}

  return MESSAGE_MAPPINGS
}

// Load mappings on startup
loadMappings()

// Message type detection patterns
const MESSAGE_TYPE_PATTERNS = {
  'COPARN': {
    patterns: ['UNH\\+.*\\+COPARN', 'COPARN'],
    segments: ['UNB', 'UNH', 'BGM', 'DTM', 'NAD', 'TDT', 'LOC'],
    requiredFields: ['containerNumber', 'vesselName', 'partiesList']
  },
  'CODECO': {
    patterns: ['UNH\\+.*\\+CODECO', 'CODECO'],
    segments: ['UNB', 'UNH', 'BGM', 'DTM', 'NAD', 'TDT', 'LOC', 'EQD'],
    requiredFields: ['containerNumber', 'equipmentDetails']
  },
  'COARRI': {
    patterns: ['UNH\\+.*\\+COARRI', 'COARRI'],
    segments: ['UNB', 'UNH', 'BGM', 'DTM', 'NAD', 'TDT', 'LOC'],
    requiredFields: ['vesselArrivalDate', 'portOfDischarge']
  }
}

/**
 * Detect message type from content
 */
export function detectMessageType(content) {
  for (const [type, config] of Object.entries(MESSAGE_TYPE_PATTERNS)) {
    for (const pattern of config.patterns) {
      if (new RegExp(pattern).test(content)) {
        return type
      }
    }
  }
  return null
}

/**
 * Parse EDIFACT message to extract key fields
 */
export function parseEDIFACTMessage(content) {
  const lines = content.split('\n').filter(line => line.trim())
  const parsed = {
    raw: content,
    segments: []
  }

  lines.forEach(line => {
    const segment = line.split('+')[0]
    if (segment) {
      parsed.segments.push(segment)
    }
  })

  return parsed
}

/**
 * Transform EDIFACT to JSON using mapping configuration
 */
export function transformToJSON(edifactData, messageType) {
  const mapping = MESSAGE_MAPPINGS[messageType] || {}
  const jsonOutput = {
    messageType: messageType,
    processingTimestamp: new Date().toISOString(),
    status: 'pending',
    validationErrors: [],
    transformedData: {}
  }

  // Basic transformation - parse EDIFACT segments
  const segments = parseEDIFACTMessage(edifactData.raw || edifactData)
  
  // Extract container info (critical field)
  jsonOutput.containerInfo = extractContainerInfo(edifactData)
  jsonOutput.vesselInfo = extractVesselInfo(edifactData)
  jsonOutput.partiesInfo = extractPartiesInfo(edifactData)
  jsonOutput.locationsInfo = extractLocationsInfo(edifactData)

  return jsonOutput
}

/**
 * Extract container information from message
 */
function extractContainerInfo(data) {
  const content = typeof data === 'string' ? data : (data.raw || JSON.stringify(data))
  
  // Look for EQD segment or container number pattern
  const containerPattern = /EQD\+([A-Z0-9]{11,11})/
  const containerMatch = content.match(containerPattern)
  
  return {
    containerNumber: containerMatch ? containerMatch[1] : null,
    containerType: extractFieldValue(content, 'EQD.*?([0-9]{2}[A-Z]{2}[0-9])'),
    grossWeight: extractFieldValue(content, 'MEA.*?KGM:([0-9]+)'),
    available: containerMatch !== null
  }
}

/**
 * Extract vessel information
 */
function extractVesselInfo(data) {
  const content = typeof data === 'string' ? data : (data.raw || JSON.stringify(data))
  
  const vesselPattern = /TDT\+.*?\+([A-Z0-9]+)\+/
  const vesselMatch = content.match(vesselPattern)
  
  return {
    vesselName: vesselMatch ? vesselMatch[1] : null,
    vesselCode: extractFieldValue(content, 'TDT.*?:([A-Z0-9]+)'),
    available: vesselMatch !== null
  }
}

/**
 * Extract parties information
 */
function extractPartiesInfo(data) {
  const content = typeof data === 'string' ? data : (data.raw || JSON.stringify(data))
  
  const nadMatches = content.match(/NAD\+([A-Z]{2})\+/g) || []
  
  return {
    count: nadMatches.length,
    parties: nadMatches.map(match => match.match(/NAD\+([A-Z]{2})/)[1]),
    available: nadMatches.length > 0
  }
}

/**
 * Extract location information
 */
function extractLocationsInfo(data) {
  const content = typeof data === 'string' ? data : (data.raw || JSON.stringify(data))
  
  const locMatches = content.match(/LOC\+([0-9]+)\+([A-Z]{5})/g) || []
  
  return {
    count: locMatches.length,
    locations: locMatches.map(match => {
      const parts = match.match(/LOC\+([0-9]+)\+([A-Z]{5})/)
      return { qualifier: parts[1], code: parts[2] }
    }),
    available: locMatches.length > 0
  }
}

/**
 * Helper to extract field values using regex
 */
function extractFieldValue(content, pattern) {
  const match = content.match(new RegExp(pattern))
  return match ? match[1] : null
}

/**
 * Validate transformed JSON against rules
 */
export function validateMessage(jsonData, messageType) {
  const rules = VALIDATION_RULES[messageType] || []
  const errors = []

  for (const rule of rules) {
    const isValid = validateRule(rule, jsonData)
    
    if (!isValid) {
      errors.push({
        ruleId: rule.id,
        ruleName: rule.name,
        description: rule.description,
        severity: rule.severity,
        failedFields: rule.fields,
        timestamp: new Date().toISOString()
      })
    }
  }

  return {
    isValid: errors.length === 0,
    errors: errors,
    criticalFailures: errors.filter(e => e.severity === 'critical'),
    warningCount: errors.filter(e => e.severity !== 'critical').length
  }
}

/**
 * Apply a validation rule
 */
function validateRule(rule, jsonData) {
  switch (rule.id) {
    case 'container-info-required':
      return jsonData.containerInfo?.containerNumber && 
             jsonData.containerInfo?.containerType && 
             jsonData.containerInfo?.grossWeight
    
    case 'vessel-info-required':
      return jsonData.vesselInfo?.vesselName && 
             jsonData.vesselInfo?.vesselCode
    
    case 'parties-required':
      return jsonData.partiesInfo?.available && 
             jsonData.partiesInfo?.count > 0
    
    case 'location-ports-required':
      return jsonData.locationsInfo?.available && 
             jsonData.locationsInfo?.count >= 2
    
    case 'date-format-iso8601':
      // Check if dates match ISO 8601 format
      const isoPattern = /^\d{4}-\d{2}-\d{2}(T\d{2}:\d{2}:\d{2}Z)?$/
      return isoPattern.test(jsonData.processingTimestamp)
    
    case 'scn-exists':
      // This would connect to database, for now assume valid if SCN field exists
      return jsonData.transformedData?.scn !== undefined
    
    case 'weight-limits':
      const weight = parseInt(jsonData.containerInfo?.grossWeight)
      return weight > 0 && weight < 100000 // Max 100 tons
    
    case 'container-type-valid':
      const validTypes = ['20GP', '20HC', '40GP', '40HC', '45HC']
      return validTypes.includes(jsonData.containerInfo?.containerType)
    
    default:
      return true
  }
}

/**
 * Build processing result object
 */
export function buildProcessingResult(messageData) {
  const messageType = detectMessageType(messageData.content || messageData)
  
  if (!messageType) {
    return {
      success: false,
      messageId: null,
      messageType: null,
      status: 'rejected',
      errors: [{
        code: 'TYPE_DETECTION_FAILED',
        message: 'Unable to detect message type from content'
      }],
      timestamp: new Date().toISOString()
    }
  }

  // Transform to JSON
  const jsonData = transformToJSON(messageData.content || messageData, messageType)

  // Validate
  const validation = validateMessage(jsonData, messageType)

  return {
    success: validation.isValid,
    messageId: messageData.messageId || `MSG-${Date.now()}`,
    partner: messageData.partner || 'Unknown',
    messageType: messageType,
    channel: messageData.channel || 'API',
    status: validation.isValid ? 'validated' : 'failed',
    transformedData: jsonData,
    validation: validation,
    failedFields: validation.errors.flatMap(e => e.failedFields),
    criticalFieldsMissing: validation.criticalFailures.map(e => e.failedFields).flat(),
    timestamp: new Date().toISOString(),
    processingTime: messageData.processingTime || 0
  }
}

export default {
  detectMessageType,
  parseEDIFACTMessage,
  transformToJSON,
  validateMessage,
  buildProcessingResult,
  loadMappings,
  MESSAGE_TYPE_PATTERNS,
  MESSAGE_MAPPINGS,
  VALIDATION_RULES
}
