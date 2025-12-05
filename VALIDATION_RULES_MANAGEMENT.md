# Validation Rules Management System

## Overview

Users can now configure and manage validation rules **by message type** directly through the ValidationConsole UI. Rules are organized by message type (COPARN, CODECO, COARRI), and each rule targets specific fields relevant to that message type.

## How It Works

### 1. **User Sets Rules via UI**
- Navigate to **Validation Console** → **Validation Rules** tab
- Select a message type (COPARN, CODECO, or COARRI)
- View available target fields for that message type
- Add, edit, or delete rules

### 2. **Rules Applied to Messages**
- When a message is ingested via `/api/ingest`:
  - System **detects message type** (COPARN/CODECO/COARRI)
  - System **loads rules for that type** from configuration
  - System **validates message against all rules**
  - System **stores validation results** in messages.json

### 3. **Results Displayed in UI**
- ValidationConsole shows validation status
- Failed fields are listed
- Severity levels indicate importance (critical/high/medium)

---

## User Interface

### Validation Rules Editor Tab

**Tabs by Message Type:**
- COPARN
- CODECO  
- COARRI

**For Each Message Type:**

1. **Available Fields Box** - Shows all target fields available for that message type
   - `containerNumber`, `containerType`, `grossWeight` (COPARN)
   - `equipmentDetails`, `status` (CODECO)
   - `vesselArrivalDate`, `portOfDischarge` (COARRI)

2. **Rules List** - Shows all configured rules for selected message type
   - Rule name, description
   - Severity tag (Critical/High/Medium)
   - Type tag (Mandatory/Format/Business/Validation)
   - Target fields this rule checks

3. **Action Buttons**
   - **Add Rule** - Create new validation rule
   - **Edit** - Modify existing rule
   - **Delete** - Remove rule
   - **Save Changes** - Persist to database
   - **Discard Changes** - Revert unsaved edits

### Add/Edit Rule Modal

When creating or editing a rule, user specifies:

| Field | Type | Required | Description |
|-------|------|----------|-------------|
| Rule Name | Text | ✓ | e.g., "Container Number Required" |
| Description | Text | ✓ | Explains what the rule validates |
| Rule Type | Dropdown | ✓ | mandatory, format, business, validation |
| Severity | Dropdown | ✓ | critical, high, medium |
| Target Fields | Checkboxes | ✓ | Which fields this rule checks (at least 1) |

---

## System Architecture

### Frontend
```
ValidationConsole.vue
  └── ValidationRulesEditor.vue (NEW)
      ├── Loads rules from /api/validation-rules
      ├── Displays by message type
      ├── User edits rules
      └── Saves to /api/validation-rules (POST)
```

### Backend
```
server.js
  ├── GET /api/validation-rules → Returns all rules
  ├── POST /api/validation-rules → Saves all rules
  └── GET /api/validation-rules/:messageType → Returns rules for one type
```

### Storage
```
data/validation-rules.json
  └── Configuration file with all rules by message type
```

### Validation Engine
```
src/services/messageProcessor.js
  ├── Loads rules from validation-rules.json (at startup)
  ├── detectMessageType(content) → identifies COPARN/CODECO/COARRI
  ├── validateMessage(jsonData, messageType)
  │   └── Applies all rules for that message type
  └── validateRule(rule, jsonData)
      └── Tests individual rule against data
```

### State Management
```
src/store/modules/validationRules.js (NEW)
  ├── state: rules by message type, selected type
  ├── mutations: add/update/delete rules
  ├── actions: loadRules(), saveRules(), discardChanges()
  └── getters: getRulesByMessageType(), getFieldsByMessageType()
```

---

## Data Flow

### 1. User Edits Rules in UI

```
User clicks "Add Rule" in ValidationRulesEditor
  ↓
Shows modal with form
  ├── Rule name, description
  ├── Type, severity dropdowns
  └── Target fields checkboxes
  ↓
User clicks "Create Rule"
  ↓
Rule stored in Vuex state (not saved yet)
  ↓
UI shows "Save Changes" button (enabled)
```

### 2. User Saves Rules

```
User clicks "Save Changes"
  ↓
POST /api/validation-rules with all rules
  ↓
Server writes to data/validation-rules.json
  ↓
Server returns success
  ↓
Vuex state cleared (isDirty = false)
  ↓
UI shows success notification
```

### 3. Message Ingestion Uses Rules

```
User uploads message via API or UI
  ↓
POST /api/ingest with message content
  ↓
messageProcessor.detectMessageType()
  └── Identifies "COPARN"
  ↓
messageProcessor.VALIDATION_RULES['COPARN']
  └── Loads all rules for COPARN from config file
  ↓
validateMessage(jsonData, 'COPARN')
  ├── For each rule:
  └── validateRule(rule, jsonData)
  ↓
Returns { isValid, errors, failedFields }
  ↓
Stores message with validation results in messages.json
  ↓
Returns response to client
```

---

## Configuration File

**Location:** `data/validation-rules.json`

**Structure:**
```json
{
  "rules": {
    "COPARN": [
      {
        "id": "container-info-required",
        "name": "Container Information Required",
        "description": "Container details must be present",
        "type": "mandatory",
        "fields": ["containerNumber", "containerType", "grossWeight"],
        "severity": "critical",
        "active": true,
        "order": 1
      }
    ],
    "CODECO": [...],
    "COARRI": [...]
  }
}
```

---

## Field Mapping by Message Type

### COPARN (Container Particulars Notice)
Target fields available:
- `containerNumber`
- `containerType`
- `grossWeight`
- `vesselName`
- `vesselCode`
- `partiesList`
- `loadPort`
- `dischargePort`
- `creationDate`
- `vesselArrivalDate`
- `scn`

### CODECO (Container Discharge Event)
Target fields available:
- `containerNumber`
- `equipmentDetails`
- `status`
- `vesselName`
- `partiesList`
- `location`

### COARRI (Container Arrival Notice)
Target fields available:
- `vesselArrivalDate`
- `portOfDischarge`
- `containerNumber`
- `partiesList`
- `referenceNumber`

---

## API Endpoints

### GET /api/validation-rules
Returns all rules for all message types

**Response:**
```json
{
  "rules": {
    "COPARN": [...],
    "CODECO": [...],
    "COARRI": [...]
  }
}
```

### POST /api/validation-rules
Saves all rules for all message types

**Request:**
```json
{
  "rules": {
    "COPARN": [...],
    "CODECO": [...],
    "COARRI": [...]
  }
}
```

**Response:**
```json
{
  "success": true,
  "message": "Validation rules saved"
}
```

### GET /api/validation-rules/:messageType
Returns rules for specific message type

**Response:**
```json
{
  "messageType": "COPARN",
  "rules": [...]
}
```

---

## Example: Adding a New Rule

**Scenario:** Add rule requiring "Equipment Status" for CODECO messages

### Step 1: Open ValidationConsole
- Navigate to Validation Console
- Click "Validation Rules" tab
- Select "CODECO" message type

### Step 2: Click "Add Rule"
- Modal opens with form

### Step 3: Fill Form
- **Rule Name:** "Equipment Status Required"
- **Description:** "Equipment status must be specified for container tracking"
- **Type:** "mandatory"
- **Severity:** "critical"
- **Target Fields:** Check `status`

### Step 4: Click "Create Rule"
- Rule appears in list
- UI shows yellow "Save Changes" button

### Step 5: Click "Save Changes"
- POST request sent to `/api/validation-rules`
- File `data/validation-rules.json` updated
- Success notification appears

### Step 6: Rules Applied to Messages
- Next CODECO message ingested
- System loads VALIDATION_RULES['CODECO']
- New rule applied to message
- If status missing → validation fails
- Error shown in ValidationConsole

---

## Validation Results

When a message is validated, results include:

```json
{
  "messageId": "MSG-20251105-001",
  "status": "failed|validated",
  "validationErrors": [
    {
      "ruleId": "container-info-required",
      "ruleName": "Container Information Required",
      "severity": "critical",
      "failedFields": ["containerNumber", "containerType", "grossWeight"]
    }
  ],
  "failedFields": ["containerNumber", "containerType", "grossWeight"],
  "criticalFieldsMissing": ["containerNumber", "containerType", "grossWeight"]
}
```

---

## Important Notes

### Rules Apply Immediately
- After saving, new rules apply to **next** message ingested
- No server restart needed
- Configuration file loaded fresh each message

### Field Mapping
- Target fields must match **extracted field names**
- See "Field Mapping by Message Type" section
- Validation logic in `validateRule()` function checks these exact fields

### Severity Levels
- **critical** - Message fails validation, blocks processing
- **high** - Warning, suggests attention needed
- **medium** - Informational, doesn't block processing

### No Code Changes Needed
- Users configure rules via UI
- No need to edit messageProcessor.js
- No need to restart server
- Configuration persists in data/validation-rules.json

---

## Troubleshooting

### Rules Not Being Applied
1. Check that rule is saved (no yellow "Save Changes" button)
2. Verify correct message type is selected
3. Check that rule target fields match actual field names
4. Look at validation error in ValidationConsole

### Changes Lost
1. Click "Save Changes" button (don't just close modal)
2. Wait for success notification
3. Refresh page to verify persistence

### New Rule Not Showing in List
1. Ensure all required fields filled in modal
2. Click "Create Rule" button
3. Check that you're on correct message type tab
4. Rule appears immediately in list (save to persist)

---

## Next Steps

Users can now:
✅ Add validation rules through UI  
✅ Edit existing rules  
✅ Delete rules they don't need  
✅ See which fields each rule checks  
✅ Set severity levels and rule types  
✅ Save changes to configuration  
✅ Watch rules apply to ingested messages  

All without touching code or restarting the server.
