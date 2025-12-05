# Configuration Management System - User Guide

## Overview

The Configuration Management system provides **governed, audited master data management** for the EDI Onboarding Portal. All changes are tracked with immutable audit trails, version control, and restoration capabilities.

**Access**: Admin users only (Dashboard → Admin → Configuration Management)

---

## Quick Start Guide

### 1. **Viewing Configurations**

All configurations are organized into 4 tabs:

| Tab | Purpose | Key Fields |
|-----|---------|-----------|
| **ISO Container Codes** | Shipping container types | Code, Description, Status |
| **Port Codes** | Shipping port identifiers | Port Code, Port Name, Country |
| **Currency Codes** | Financial transaction currencies | Currency Code, Name, Symbol |
| **Tax Mappings** | Tax calculation rules | Tax Type, Description, Rate (%) |

Each tab displays a searchable, sortable grid with complete audit trail visibility.

---

### 2. **Adding a New Configuration**

**Steps:**
1. Navigate to the desired tab (e.g., ISO Container Codes)
2. Click the **"Add"** button above the grid
3. Fill in the required fields in the modal:
   - **Code**: Unique identifier (e.g., "20GP", "SGP")
   - **Description**: Human-readable name
   - **Effective Date**: When this becomes active (optional)
   - **Remarks**: Additional notes (optional)
   - **Status**: Active/Inactive
4. Click **"Save"**

**Validation:**
- Duplicate codes are automatically detected and prevented
- A notification banner appears with the action result
- New records automatically get version v1.0 and audit trail

---

### 3. **Editing an Existing Configuration**

**Steps:**
1. Find the record in the grid
2. Click the **"Edit"** button on the row
3. Modify fields in the modal
4. Click **"Save"**

**What Happens:**
- Previous values are captured in audit trail
- A new version is created (v1.1, v1.2, etc.)
- Change timestamp and user are recorded
- Original version remains immutable

---

### 4. **Viewing Audit Trail & Version History** ⭐ **KEY FEATURE**

This is the most important feature for understanding configuration changes.

**Steps:**
1. Find the record in the grid
2. Click the **"Version History"** button on the row
3. Two panels open simultaneously:
   - **Right Drawer**: Complete audit trail with timeline
   - **Left Panel**: Version lineage with restore buttons

**What You See:**

**Audit Trail (Right Side):**
- Timeline of all actions (CREATE, UPDATE, DELETE, RESTORE)
- Field-level changes showing:
  - Old value → New value
  - Who made the change (user email)
  - When the change occurred (timestamp)
  - Which version it belongs to

**Version History (Left Side):**
- List of all versions (v1.0, v1.1, v1.2, etc.)
- Current version highlighted in blue
- Each version shows:
  - Creation date and user
  - Quick summary of changes
  - **Restore button** to revert to that version

---

### 5. **Restoring a Previous Version** 🔄 **UNDO CAPABILITY**

This allows you to revert to any previous state without losing history.

**Steps:**
1. Click **"Version History"** button on the record
2. Left panel opens showing version list
3. Find the version you want to restore (e.g., v1.0)
4. Click the **"Restore"** button next to that version
5. Confirm the restoration dialog

**Important - How Restore Works:**
- ✅ Creates a NEW version (e.g., v1.3) with the restored content
- ✅ Previous versions remain intact and immutable
- ✅ Restore action is logged in audit trail as "RESTORE" action
- ❌ Does NOT overwrite or delete any history
- ❌ Does NOT create gaps in version numbering

**Example:**
```
Original Flow:
v1.0 (20GP - "20' General Purpose") [CURRENT]
v1.1 (20GP - "20 Foot Container") 
v1.2 (20GP - "20-foot GP")

You restore v1.0:
v1.0 (20GP - "20' General Purpose")
v1.1 (20GP - "20 Foot Container")
v1.2 (20GP - "20-foot GP")
v1.3 (20GP - "20' General Purpose") ← NEW VERSION [CURRENT]

All history preserved, restore logged in audit trail
```

---

### 6. **Backing Up Configurations** ☁️ **CLOUD BACKUP**

Create a snapshot of all configurations to cloud storage.

**Steps:**
1. Click the **"Backup to Cloud"** button in the page header
2. A modal appears showing backup progress
3. Once complete, you'll see:
   - Success message
   - Cloud storage location (e.g., `aws://config-backup/2025-10-01.zip`)
   - Timestamp of backup

**What's Included:**
- All configurations from all 4 tabs
- Complete version history
- Complete audit trail
- All metadata

**Use Cases:**
- Regular backup before major changes
- Disaster recovery preparation
- Compliance requirement fulfillment
- Archive snapshots for regulatory audits

---

### 7. **Exporting Audit Reports** 📊 **CSV EXPORT**

Download a CSV file containing all audit trail information.

**Steps:**
1. Click the **"Export Audit Report"** button in the page header
2. A CSV file downloads automatically
   - Filename: `audit-report-YYYY-MM-DD.csv`
   - Location: Default Downloads folder

**CSV Contents:**
- Item ID and Code
- Action (CREATE, UPDATE, DELETE, RESTORE)
- Field name
- Old value → New value
- User who made change
- Timestamp
- Version number

**Use Cases:**
- Regulatory compliance reporting
- Change management documentation
- Audit trail verification
- Excel analysis and filtering
- Email to auditors or compliance teams

**Example CSV Output:**
```
ItemId,Code,Action,Field,OldValue,NewValue,User,Timestamp,Version
iso-20gp-001,20GP,CREATE,code,,20GP,admin@KontextSystems.com,2025-10-01T09:33:00Z,v1.0
iso-20gp-001,20GP,CREATE,description,,20' General Purpose,admin@KontextSystems.com,2025-10-01T09:33:00Z,v1.0
iso-20gp-001,20GP,UPDATE,description,20' General Purpose,20-foot Container,admin@KontextSystems.com,2025-10-01T10:15:00Z,v1.1
iso-20gp-001,20GP,RESTORE,description,20-foot Container,20' General Purpose,admin@KontextSystems.com,2025-10-01T11:00:00Z,v1.2
```

---

## Key Features Summary

### ✅ Complete Audit Trail
- Every change captured with timestamp and user
- Field-level delta tracking (old value → new value)
- Immutable once recorded
- Searchable and filterable

### ✅ Version Control
- Automatic versioning (v1.0, v1.1, v1.2, etc.)
- Version lineage tracking
- One-click restore to any previous version
- Restores create new versions (no history loss)

### ✅ Role-Based Access Control (RBAC)
- Admin users: Full access (add, edit, delete, restore, backup, export)
- Non-admin users: Read-only view (buttons disabled with tooltips)
- Access enforced on both frontend and backend

### ✅ Validation & Duplicate Detection
- Code uniqueness enforced per configuration type
- Format validation for numeric fields (rates, etc.)
- Effective date validation
- Prevents invalid state transitions

### ✅ Cloud Backup & Export
- One-click backup to cloud storage
- CSV export for compliance and reporting
- Timestamped snapshots for disaster recovery
- Complete traceability

---

## Common Workflows

### Workflow 1: Correct a Typo in a Configuration

1. Find the record with typo
2. Click **"Edit"** button
3. Fix the typo
4. Click **"Save"**
5. New version created automatically
6. Audit trail shows the correction

### Workflow 2: Approve Changes Before Rollout

1. Have test team make changes in DEV
2. Review audit trail to confirm what changed
3. In PROD: Manually replicate the changes (or restore if they existed before)
4. Export audit report for approval documentation

### Workflow 3: Investigate Who Changed What

1. Click **"Version History"** on suspicious record
2. Review audit trail timeline (right drawer)
3. See exact field changes, who made them, and when
4. Use this for compliance investigation

### Workflow 4: Undo a Batch of Changes

1. Find the version you want to revert to (e.g., v1.0)
2. Click **"Restore"** for that version
3. A new version created with previous state
4. Changes documented in audit trail

### Workflow 5: Monthly Compliance Backup

1. Click **"Backup to Cloud"** button
2. Note the cloud snapshot location
3. Click **"Export Audit Report"** button
4. Email CSV to compliance team
5. Retain cloud backup for required retention period

---

## FAQ

**Q: Can I delete the audit trail?**  
A: No. The audit trail is immutable and cannot be deleted. This is by design for compliance and traceability.

**Q: What happens if I restore an old version?**  
A: A new version is created with the restored content. All previous versions remain intact. Nothing is deleted or overwritten.

**Q: Can non-admin users edit configurations?**  
A: No. Non-admin users see the grid in read-only mode. Edit, delete, restore, backup, and export buttons are disabled with a "Admin Only" tooltip.

**Q: How often should I backup configurations?**  
A: Backup:
- Before major changes
- Weekly as standard practice
- Before system migrations
- Before significant updates

**Q: Can I restore multiple versions in sequence?**  
A: Yes. Each restore creates a new version, so you can restore v1.0, then restore v1.2, etc. All actions are logged.

**Q: What if I accidentally restore the wrong version?**  
A: No problem. Simply find the correct version in the Version History panel and restore that one. The incorrect restoration is logged in the audit trail as proof of the correction.

---

## Technical Details

### Data Structure
Each configuration record contains:
```
{
  id: "unique-identifier",
  code: "unique-code",
  description: "human-readable",
  createdBy: "admin@KontextSystems.com",
  createdAt: "2025-10-01T09:33:00Z",
  lastModifiedBy: "user@email.com",
  lastModifiedAt: "2025-10-01T10:15:00Z",
  status: "Active|Inactive",
  versions: 1,
  versionHistory: [{versionId, versionNumber, createdAt, createdBy, isCurrent, changes}],
  auditTrail: [{action, field, oldValue, newValue, user, timestamp, version}]
}
```

### API Endpoints (Backend)
- `GET /api/config/:configType` - Retrieve all
- `POST /api/config/:configType` - Create
- `PATCH /api/config/:configType/:id` - Update
- `DELETE /api/config/:configType/:id` - Delete
- `GET /api/audit/logs/:itemId` - Get audit trail & versions
- `POST /api/config/:configType/:id/restore` - Restore version
- `GET /api/audit/export-csv` - Export audit report
- `POST /api/config/backup` - Backup to cloud
- `GET /api/audit/daily-summary` - Daily change statistics

---

## Support

For questions or issues with Configuration Management:
1. Check this guide for common workflows
2. Review the Quick Start section in the UI (blue info box at top of page)
3. Click "Version History" to investigate any configuration
4. Review audit trail timeline for complete change history
5. Contact your system administrator for access issues

---

**Last Updated:** October 1, 2025  
**Version:** 1.0  
**Compliance:** Aligns with RFP 2.3.3 (Governed Change Management) and 2.6.5 (Backup & SLA Requirements)
