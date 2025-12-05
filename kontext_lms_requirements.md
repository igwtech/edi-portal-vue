# 📘 Kontext Learning Management & Training Module  
**Requirement Specification Document (LMS & Training Capability)**  
_Version 1.0 — January 2025_

---

## 1. 🎯 Overview

Kontext’s platform includes a comprehensive **Learning Management System (LMS)** and **Training Module** designed to support onboarding, continuous learning, and operational excellence for customers implementing Kontext’s EDI, e‑invoicing, and middleware products.  

This LMS capability ensures that **large enterprises, government-linked companies, financial institutions, and port authorities** can adopt the platform at scale with standardized training, automated assessments, and audit-ready learning records.

---

## 2. 🧩 Objectives of the LMS Module

- Ensure **rapid user onboarding** for different roles (Operator, Supervisor, Admin, Auditor).
- Standardize knowledge across multiple departments (IT, Finance, Operations, Logistics).
- Reduce dependency on manual training sessions.
- Provide **self-paced learning**, video tutorials, hands‑on labs, and knowledge checks.
- Support **compliance-driven training** (ISO27001, PDPA, LHDN, EDI messaging standards).
- Provide **audit-ready training logs** for customers undergoing regulatory audits.
- Integrate with the broader Kontext SaaS software for contextual help and guided workflows.

---

## 3. 🧠 Key Features & Functional Requirements

### **3.1 Role-Based Training Programs**
- Tailored learning paths based on user role:
  - **Operator:** Day-to-day tasks (message view, retry, resubmit).
  - **Supervisor:** SLA monitoring, approvals, escalations.
  - **Admin:** Configuration management, mapping, DR drills.
  - **Auditor:** Access to logs, history, reports.
- Automatic assignment of courses upon user creation.

---

### **3.2 Interactive Training Modules**
Each module must support:
- Embedded videos (tutorials, walkthroughs)
- Step-by-step hands‑on labs
- Real system simulations using dummy data
- Quizzes, assessments, and scenario-based evaluations
- Completion certificates (PDF exportable)

Modules may include:
- **EDI 101** – Understanding COPARN, COARRRI, CODECO, IFTMBC  
- **e-Invoicing & Compliance (LHDN, UAE Peppol C5)**  
- **Kontext Product Fundamentals**  
- **Dashboard Operations**  
- **Mapping Studio Training**  
- **SLA Monitoring & Incident Response**  
- **Security & PDPA Compliance**  

---

### **3.3 Learning Portal Interface**
- Single sign-on with Kontext platform  
- Clean dashboard listing:
  - Active courses  
  - Completed courses  
  - Progress tracker  
  - Upcoming assignments  
- Mobile-responsive UI  
- Dark mode support

---

### **3.4 Certification & Compliance**
- Course completion certificates with:
  - User name  
  - Module  
  - Completion timestamp  
  - Unique certificate ID  
- Download in **PDF**  
- Uploaded to employer’s training repository (optional)
- API to integrate certifications into HR systems (SAP, Oracle, Workday)

---

### **3.5 Audit Trail & Training Records**
Every learning action must be logged:
- Module started  
- Module completed  
- Quiz results  
- Re-attempts  
- Certification issuance  

Supports:
- ISO27001 audits  
- Government or financial compliance checks  
- Internal HR/training audits  

---

### **3.6 Real-Time Analytics Dashboard**
Admin users can view:
- Completion rates by department  
- Performance scores  
- Time spent per module  
- Users needing retraining  
- LMS usage trends  
- Training compliance report (weekly/monthly)

---

### **3.7 Contextual Help & Guided Workflows (In-App Training)**
Kontext LMS includes **tooltips, guided tours, and context-sensitive instructions** inside the main product.

Examples:
- “How to retry EDIC message” guide appears on retry button  
- “Add new ISO code” walkthrough appears in config module  
- First-time-user tour triggered on login  

This ensures zero-friction adoption.

---

### **3.8 Custom Course Builder**
Customers can create their own training modules:
- Upload PDFs  
- Upload videos  
- Insert quizzes  
- Insert SOPs (Standard Operating Procedures)  
- Create onboarding workflows specific to their organization  

Supports multi-language content (EN, BM, CN, etc.)

---

### **3.9 Integration with Kontext Support**
LMS links directly to:
- Knowledge Base  
- AI Assistant help chat  
- Ticketing system  
- Release notes & product updates  
- Version-controlled documentation  

This becomes a **single source of truth** for users.

---

## 4. 🏗 Technical Requirements

### **4.1 Hosting & Architecture**
- LMS hosted within Kontext SaaS environment  
- Supports on-prem or hybrid deployment if required  
- Microservices-based (NodeJS/Python backend + VueJS frontend)

---

### **4.2 Storage**
- S3 or equivalent object storage for:
  - Training videos  
  - Module files  
  - Certificates  

Versioned & encrypted.

---

### **4.3 Security**
- MFA & RBAC  
- Encrypted training records  
- Audit logs compliant with ISO27001  
- PDPA-compliant data handling  

---

### **4.4 API Requirements**
- Create / update / delete training modules  
- Track user progress  
- Query audit logs  
- Integrate with HR systems  
- Export data into BI tools  

---

## 5. 📚 Example LMS Course Catalog (For Demo)

1. **Introduction to Kontext EDIC Platform**  
2. **Managing EDI Messages (COPARN/COARRI/CODECO)**  
3. **Using the Real-Time SLA Dashboard**  
4. **Dynamic Mapping Studio – No Code Mapping**  
5. **Configuration Management & Version Control**  
6. **Disaster Recovery Simulation Training**  
7. **Security, MFA & RBAC**  
8. **AI-Assisted Troubleshooting**  
9. **TOS Integration Training**  

---

## 6. 🚀 Benefits for Customers (Wdlndss, Banks, Large Enterprises)

- Faster onboarding & reduced training overhead  
- Standardized knowledge across 200+ users  
- Compliance-ready training logs  
- Lower operational risk due to better-trained staff  
- Zero dependency on Kontext for repeated training  
- Supports 24/7 shifts and large operations teams  

---

## 7. 🏁 Conclusion

Kontext’s LMS and Training Module transforms the onboarding and enablement process into a **scalable, automated, and compliant learning ecosystem**, giving large organizations a consistent and reliable way to operate complex EDI and e‑invoicing workflows with confidence.

---

**Prepared by:** Kontext Solutions  
**Document:** LMS Requirements Specification  
