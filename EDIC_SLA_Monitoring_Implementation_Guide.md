# 🧭 EDIC SLA Monitoring & Operations Dashboard  
**Implementation Guide (Based on Appendix Excel 2 – SLA by Messages EDIC Dashboard Monitoring Guide)**  
_Last Updated: 27 Nov 2025_

---

## 1. 🎯 Objective

To design and implement a **real-time SLA Monitoring and Analytics Dashboard** for Westports’ EDIC 2.0 ecosystem that provides:
- End-to-end visibility of all message interfaces (COPARN, COARRI, CODECO, etc.).
- Poller and connector status with threshold alerts.
- SLA-driven color-coded health checks.
- Automated alerts, escalation logging, and analytics reporting.

This guide consolidates monitoring logic, thresholds, and corrective actions from Appendix Excel 2 and aligns with RFP Sections **2.3.1**, **2.3.7**, **2.3.8**, and **2.6.5**.

---

## 2. ⚙️ Core Components

| Component | Description | Source |
|------------|--------------|--------|
| **Pollers** | Email, FTP, GCS, HTTPS, UCUSTOMS, Hauler, EDI/VERMAS monitoring | Rows 1–7 |
| **Messages** | EDI Message types (COPARN, COARRI, CODECO, IFTMBC, etc.) with SLA thresholds | Rows 8–25 |
| **SLA Matrix** | Office hours vs Out-of-hours thresholds for each component | Rows 1–25 |
| **Escalation Actions** | Immediate operational recovery instructions | Rows 26–33 |
| **Alert Categories** | Warning (threshold near breach), Critical (breach) | All |
| **Reporting Layer** | Daily and Weekly compliance trend analysis | Derived section |

---

## 3. 🧱 Dashboard Architecture (Conceptual Layout)

### **Top Navigation**
- Tabs:  
  `Dashboard | Messages | Pollers | Alerts | Reports | Settings`
- Live clock + SLA compliance rate (%)
- “Export” & “Acknowledge All” buttons.

---

### **A. SLA Overview Cards**

| Card | Example Data | Logic |
|------|---------------|--------|
| 🟢 **Overall SLA Compliance** | 96.4% | % of components below SLA threshold |
| ⚠️ **Pending Alerts** | 4 | count(status='warning') |
| 🔴 **Critical Breaches** | 1 | count(status='critical') |
| 🕒 **Avg Response Time** | 1.8s | rolling average of message processing time |

Each card pulls live metrics from `SLA_MONITOR` table.

---

### **B. Message SLA Table**

Display all message types with SLA thresholds and latest activity.

| Message Type | Last Processed | Office Hours SLA | OOH SLA | Status | Action |
|---------------|----------------|------------------|----------|--------|--------|
| COPARN | 14:02 | 30 min | 60 min | 🟢 | — |
| COARRI | 12:45 | 60 min | 120 min | 🔴 Breach | Investigate |
| CODECO | 13:58 | 60 min | 120 min | 🟢 | — |
| IFTMBC | 14:10 | 30 min | 60 min | 🟢 | — |
| VERMAS | 13:20 | 30 min | 60 min | ⚠️ | Check log |

#### Features:
- Color-coded SLA breach highlight.
- Hover → shows “Last Alert Time” and “Assigned To”.
- Clicking a row opens a **log drawer** (timestamped activities).

---

### **C. Poller & Connector Status View**

Each poller from the guide (EMAIL, FTP, GCS, HTTPS, etc.) gets a tile with health metrics.

| Poller | Protocol | Path / Host | Last Ping | SLA | Status | Next Check | Notes |
|---------|-----------|-------------|------------|------|----------|-------------|--------|
| Email Poller | IMAP | outlook.office.com | 13:25 | 30 min | ⚠️ | 13:55 | Restart JAR if >30m |
| FTP Poller | FTP | 172.21.30.56:/COPARN | 13:40 | 30 min | 🟢 | 14:10 | OK |
| GCS Poller | SFTP | 10.31.5.14:/gcstoopr | 13:35 | 30 min | ⚠️ | 14:05 | Ping 10.31.5.14 |
| HTTPS Poller | HTTPS | etrade.dagangnet.com.my | 13:50 | 60 min | 🟢 | 14:50 | OK |

#### Interactivity:
- Toggle to “Simulate Failure” for demo (force threshold breach).
- Show “Auto-Recovering in 5 min” badge (matches RFP 2.3.7 auto retry).

---

### **D. SLA Breach Timeline**

Chronological view of alerts and actions.

| Time | Component | Severity | Description | Assigned To | Status |
|------|------------|-----------|--------------|--------------|---------|
| 13:55 | COARRI | 🔴 | Delay >120 mins | App Team | Resolved |
| 14:05 | GCS Poller | ⚠️ | Delay >30 mins | Server Ops | Investigating |

Visual:  
`Critical (red)` nodes on a horizontal timeline with tooltip logs.

---

### **E. Alert & Action Feed (Right Sidebar)**

Live event stream:
```
[14:21] COARRI SLA Breach – Delay 125 mins.
[14:22] Auto retry initiated for COARRI queue.
[14:25] GCS Poller latency >30 mins (Warning).
[14:27] COARRI restored – latency 3 mins.
```

Features:
- “Acknowledge” and “Assign” options.
- Sound notification for critical events.
- Alerts cleared automatically after SLA recovery.

---

### **F. Weekly SLA Analytics**

Graph + table summarizing compliance per component.

| Component | Avg SLA Compliance | Breach Count | Avg Resolution | Trend |
|------------|--------------------|---------------|----------------|--------|
| COPARN | 99.2% | 0 | 3 min | ↗ |
| COARRI | 93.5% | 3 | 17 min | ↘ |
| GCS Poller | 95.8% | 2 | 12 min | → |

**Charts:**
- Line chart: daily SLA compliance %
- Pie chart: breaches by root cause
- Heatmap: time vs frequency of SLA incidents

---

### **G. Escalation Workflow**

Triggered when SLA exceeds threshold (data from Appendix actions section).

**Example: COARRI Breach**
1. System detects delay >120 mins.  
2. Auto email to `AppSupport@westports.com.my`.  
3. Telegram alert to Ops group.  
4. Log created in “Incident Register”.  
5. Once resolved → status auto-updated to “Recovered”.  

Display escalation rule in modal:
```
If Delay > 60 mins (Office) or 120 mins (OOH)
→ Notify App Team
→ Escalate to IT Infra after 30 mins if unresolved
```

---

### **H. Export & Integration**

- **Download Excel:** all SLA events + timestamps.
- **Download PDF:** formatted weekly report.
- **API Endpoints:**
  ```
  GET /api/v1/sla?type=COARRI
  GET /api/v1/poller/status
  GET /api/v1/alerts/today
  ```
- **Power BI Connector:** JSON endpoint for direct import.

---

## 4. 🧠 Data Model (Backend Perspective)

| Table | Description | Key Fields |
|--------|--------------|------------|
| `sla_monitor` | Real-time poller & message metrics | component_id, last_checked, sla_limit, status, next_check |
| `sla_thresholds` | Office vs OOH rules | component_id, office_limit, ooh_limit |
| `sla_alerts` | Logged alerts with escalation level | alert_id, component_id, severity, assigned_to, timestamp |
| `sla_audit` | User acknowledgment log | alert_id, user, action, datetime |
| `sla_history` | Historical compliance data | date, component, compliance_pct, breaches, avg_resolution |

---

## 5. 🔐 Security & Audit Features

- RBAC control: Only users with `ROLE_ADMIN` can edit thresholds or restart pollers.
- Audit trail for SLA edits.
- Encrypted data export (AES-256).
- Multi-factor login simulation for admin users.
- Auto-backup of dashboard config to S3 (daily).

---

## 6. 📅 Automation & Scheduling

| Job | Frequency | Action |
|------|------------|---------|
| Poller Health Check | Every 5 mins | ping() + SLA evaluation |
| Message Queue Monitor | Every 2 mins | check EDI timestamp deltas |
| SLA Breach Detection | Continuous | alert trigger + escalation |
| Daily Report Builder | 12:00 AM | generate XLSX + email summary |
| Weekly Analytics Summary | Sunday 00:00 | trend aggregation |
| S3 Config Backup | Daily | encrypt + upload backup file |

---

## 7. 🧩 User Roles & Permissions

| Role | Capabilities |
|------|---------------|
| **Operator** | View dashboard, acknowledge alerts |
| **Supervisor** | Assign alerts, run manual checks |
| **Admin** | Modify SLA thresholds, export data, manage pollers |
| **Auditor** | Read-only access + download reports |

---

## 8. 🧾 Sample SLA Rules (from Appendix)

| Component | Office Hours | OOH | Escalation Action |
|------------|---------------|------|------------------|
| Email Poller | 30 min | 60 min | Restart mail poller; verify mailbox count |
| FTP Poller | 30 min | 60 min | Restart poller JAR |
| COARRI | 60 min | 120 min | Check log path `/data/COARRI/logs/` |
| CODECO | 60 min | 120 min | Verify EDI message queue |
| GCS Poller | 30 min | 60 min | Ping IP `10.31.5.14`; restart service |
| HTTPS Poller | 60 min | 120 min | Check connection to DagangNet API |

---

## 9. 🧮 Predictive Analytics (Optional Enhancement)

Integrate rolling averages and anomaly detection:
- **Expected Volume Forecast**:  
  Predict # of messages per hour/day based on historical patterns.  
- **Early Warning System:**  
  Alert when “time since last message” exceeds rolling mean by 2σ.  
- **SLA Breach Prediction Model:**  
  Train simple regression on time-of-day, message load, and network latency.

---

## 10. 🧾 Reporting Templates

### Daily Summary (Auto-generated)
```
Date: 27-Nov-2025
Total Components: 18
SLA Compliance: 96.4%
Breach Count: 3
Fastest Component: COPARN (3 mins)
Slowest Component: COARRI (124 mins)
```

### Weekly Summary (for PDF/Excel Export)
- SLA trend line
- Breach histogram
- Top 5 offenders
- Average MTTR (Mean Time to Recovery)
- Uptime %

---

## 11. 🧰 Tech Stack (for Demo Implementation)

| Layer | Technology |
|-------|-------------|
| Frontend | Vue 3 (Vite) + Chart.js + TailwindCSS |
| Backend | Node.js (Express) / Django (optional) |
| DB | SQLite / PostgreSQL |
| Messaging | Socket.io for real-time updates |
| Scheduler | node-cron / Celery beat equivalent |
| Storage | AWS S3 for backup & exports |
| Security | AES-256 encryption, JWT auth, MFA |

---

## 12. ✅ Expected Demo Flow Summary

1. Load the **Dashboard Overview** → SLA cards animate into view.  
2. Click a **Poller tile** → details & last log entry.  
3. Trigger a **Simulated Breach** (e.g. COARRI delay >120 min).  
4. Watch alert appear → “Auto Retry Scheduled”.  
5. Acknowledge alert, then show “Weekly Report” with breach analytics.  
6. End with **PDF export** → open the report snapshot.

---

## 13. 🏁 Conclusion

This EDIC SLA Dashboard fully demonstrates:
- Real-time visibility of message performance.
- SLA tracking by message type and poller.
- Automatic breach alerts with escalation.
- Predictive analytics & exportable reports.
- ISO 27001-compliant audit and configuration traceability.

It fulfills **Appendix Excel 2** requirements across operational, analytical, and governance dimensions — positioning DespaQ’s platform as a complete, intelligent monitoring hub for Westports.

---

**Author:** DespaQ Solutions Team  
**Version:** 1.0  
**Reference:** Appendix Excel 2 – SLA by Messages EDIC Dashboard Monitoring Guide  
**Compliance:** RFP Section 2.3.1, 2.3.7, 2.3.8, 2.6.4, 2.6.5
