# Quick Start: Setting Validation Rules by Message Type

## 5-Minute Setup

### 1. Open Validation Rules Editor
```
Go to: Validation Console → Validation Rules Tab
```

### 2. Select Message Type
Click on one of the tabs:
- **COPARN** - Container Particulars  
- **CODECO** - Container Discharge  
- **COARRI** - Container Arrival

### 3. View Available Fields
See the gray box showing all fields you can validate:
```
containerNumber | containerType | grossWeight | vesselName | vesselCode | ...
```

### 4. Add a Rule
Click **"Add Rule"** button → Fill the form:

| Field | Example |
|-------|---------|
| Rule Name | `Container Number Required` |
| Description | `Validates that container number is present` |
| Type | `mandatory` |
| Severity | `critical` |
| Target Fields | ☑ `containerNumber` |

Click **"Create Rule"**

### 5. Save Changes
Click **"Save Changes"** button → See success notification

### Done ✓
Your rule is now saved and will apply to all messages of that type.

---

## Common Tasks

### Edit a Rule
1. Find rule in list
2. Click **"Edit"** (pencil icon)
3. Modify form
4. Click **"Update Rule"**
5. Click **"Save Changes"**

### Delete a Rule
1. Find rule in list
2. Click **"Delete"** (trash icon)
3. Confirm deletion
4. Click **"Save Changes"**

### Copy Rule to Another Message Type
1. Select message type with rule
2. Note rule details
3. Switch to different message type tab
4. Click "Add Rule"
5. Fill same details
6. Click "Create Rule"

### View What Fields a Rule Checks
Rule card shows: `Target Fields: containerNumber, containerType`

---

## Rule Types Explained

| Type | Purpose | Example |
|------|---------|---------|
| **mandatory** | Field must exist | Container number required |
| **format** | Field format must match | ISO 8601 date format |
| **business** | Business logic check | Weight within limits |
| **validation** | General validation | Valid container type |

## Severity Explained

| Level | Impact | Use When |
|-------|--------|----------|
| **critical** | Blocks message | Essential field missing |
| **high** | Warns user | Important but not blocking |
| **medium** | Info only | Nice to have |

---

## Message Type Fields Reference

### COPARN Fields
```
containerNumber      - 11-digit container code
containerType        - 20GP, 40HC, etc
grossWeight          - Container weight in KG
vesselName           - Ship name
vesselCode           - IMO/Ship ID
partiesList          - Sender/receiver identities
loadPort             - Where loaded
dischargePort        - Where unloaded
creationDate         - Message creation date
vesselArrivalDate    - Expected arrival
scn                  - Service Contract Number
```

### CODECO Fields
```
containerNumber      - Container identifier
equipmentDetails     - Seals, condition, etc
status               - Empty, Full, Damaged
vesselName           - Carrying vessel
partiesList          - Involved parties
location             - Current location
```

### COARRI Fields
```
vesselArrivalDate    - When ship arrived
portOfDischarge      - Where container unloaded
containerNumber      - Container identifier
partiesList          - Receivers/handlers
referenceNumber      - Booking/reference ID
```

---

## Tips & Best Practices

✅ **DO:**
- Use clear rule names (e.g., "Container Type Must Be Valid")
- Set `critical` for essential fields
- Group related fields in one rule
- Save after each batch of changes

❌ **DON'T:**
- Leave "Target Fields" empty
- Forget to click "Save Changes"
- Delete rules you might need later
- Duplicate rules across message types

---

## Troubleshooting Quick Fixes

| Problem | Solution |
|---------|----------|
| Button grayed out | Click "Save Changes" first |
| Rule not appearing | Refresh page, check message type tab |
| "Required fields" error | Fill Rule Name, Description, pick fields |
| Changes don't persist | Watch for green success notification |

---

## Behind the Scenes

When you save rules:
1. ✓ Rules written to `data/validation-rules.json`
2. ✓ API endpoint `/api/validation-rules` updated
3. ✓ Next message ingestion loads new rules
4. ✓ Messages validated against your rules
5. ✓ Results shown in ValidationConsole

No code changes. No server restart. Just save and go.

---

## Examples

### Example 1: Require Container Info for COPARN
```
Name: Container Information Complete
Description: All container details must be provided
Type: mandatory
Severity: critical
Target Fields: 
  ☑ containerNumber
  ☑ containerType  
  ☑ grossWeight
```

### Example 2: Validate Date Format for COARRI
```
Name: Arrival Date Format Valid
Description: Date must be in ISO 8601 format
Type: format
Severity: high
Target Fields:
  ☑ vesselArrivalDate
```

### Example 3: Check Equipment Status for CODECO
```
Name: Equipment Status Required
Description: Status must be specified
Type: mandatory
Severity: high
Target Fields:
  ☑ status
```

---

## Next: View Validation Results

After configuring rules, check how they work:
1. Go to **Message Ingestion** page
2. Upload a test message
3. View results in **Recent Message Ingestion Log**
4. Check **ValidationConsole → Errors & Alerts** for failed messages

Your rules are now active and protecting data quality! 🎉
