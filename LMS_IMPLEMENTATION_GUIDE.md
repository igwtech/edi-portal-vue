# 🎓 Kontext Learning Management System (LMS) - Complete Guide

**Version 1.0** | Generated: October 2025

---

## 📋 Table of Contents

1. [Overview](#overview)
2. [Architecture](#architecture)
3. [Features](#features)
4. [Users & Roles](#users--roles)
5. [Course Catalog](#course-catalog)
6. [Learning Paths](#learning-paths)
7. [User Guide](#user-guide)
8. [Admin Guide](#admin-guide)
9. [Technical Implementation](#technical-implementation)
10. [API Reference](#api-reference)
11. [Configuration](#configuration)
12. [Compliance & Audit](#compliance--audit)

---

## Overview

The Kontext Learning Management System (LMS) is a comprehensive training platform designed to onboard and continuously educate users on the Kontext EDIC 2.0 EDI processing platform. The system supports:

- **Self-paced learning** with role-based course assignments
- **Interactive training modules** (videos, documents, labs, quizzes)
- **Progress tracking** and performance analytics
- **Certification management** with downloadable credentials
- **Compliance reporting** for regulatory audits
- **Custom course creation** for organization-specific training

### Key Benefits

✅ **Rapid Onboarding** - Get users productive faster with structured training  
✅ **Reduced Support Burden** - Self-service knowledge base reduces support tickets  
✅ **Compliance Ready** - Complete audit trails for regulatory requirements  
✅ **Measurable Performance** - Track learning outcomes and competency levels  
✅ **Scalable** - Support 10s to 1000s of users across departments  

---

## Architecture

### System Components

```
┌─────────────────────────────────────────────────────────┐
│                   LMS Portal UI Layer                   │
│  ┌──────────────┬──────────────┬───────────────────┐   │
│  │   Learning   │Course Detail │ Training Mgmt     │   │
│  │   Portal     │   Page       │ (Admin)           │   │
│  └──────────────┴──────────────┴───────────────────┘   │
└─────────────────────────────────────────────────────────┘
                         ↓
┌─────────────────────────────────────────────────────────┐
│              Vuex State Management (LMS)                │
│  ┌──────────────┬──────────────┬───────────────────┐   │
│  │  Courses &   │   User       │ Certifications &  │   │
│  │  Modules     │ Enrollments  │ Audit Logs        │   │
│  └──────────────┴──────────────┴───────────────────┘   │
└─────────────────────────────────────────────────────────┘
                         ↓
┌─────────────────────────────────────────────────────────┐
│                 Mock API Service Layer                  │
│  ┌──────────────┬──────────────┬───────────────────┐   │
│  │getCourses()  │getUserEnroll │getAdminStats()    │   │
│  │getAuditLog() │getAnalytics()│exportCertificate()│   │
│  └──────────────┴──────────────┴───────────────────┘   │
└─────────────────────────────────────────────────────────┘
```

### Technology Stack

- **Frontend**: Vue 3 with Composition API
- **State Management**: Vuex 4
- **CSS Framework**: Bulma
- **Icons**: FontAwesome 6
- **Styling**: Scoped SCSS
- **API Integration**: Axios (mock for demo)

---

## Features

### 1. Learning Portal (User-Facing)

**Route**: `/learning`  
**Component**: `src/pages/LearningPortal.vue`

#### Features
- Browse all available courses
- Filter courses by role (Operator, Supervisor, Admin)
- Enroll in courses with one click
- Track progress across active courses
- View and download certificates
- Review recent learning activity timeline

**Course Card Display**:
```
┌─────────────────────────┐
│   Course Thumbnail      │
├─────────────────────────┤
│ Course Title            │
│ Description             │
│                         │
│ [Level] [Duration: 2h]  │
│                         │
│ Progress: ████░░ 65%    │
│                         │
│ [Enroll Now Button]     │
└─────────────────────────┘
```

#### Tabs

**All Courses**
- Browse complete course catalog
- Filter by role/level
- See enrollment status
- One-click enrollment

**My Progress**
- View enrolled courses
- See progress per course
- Continue learning button
- Time invested tracking

**Certificates**
- View all earned certificates
- Download as PDF
- Share with others
- Certificate details and IDs

**Activity**
- Timeline of recent activity
- Course completions
- Quiz scores
- Module milestones

### 2. Course Detail Page

**Route**: `/course/:id`  
**Component**: `src/pages/CourseDetail.vue`

#### Course Structure
```
Course (e.g., "Introduction to Kontext EDIC Platform")
├── Module 1: Platform Overview
│   ├── Lesson 1: What is Kontext EDIC? (Video - 5 min)
│   ├── Lesson 2: Key Features Tour (Video - 8 min)
│   └── Lesson 3: Dashboard Walkthrough (Interactive - 10 min)
├── Module 2: Your First Steps
│   ├── Lesson 1: Logging In & Navigation (Video - 4 min)
│   ├── Lesson 2: User Roles & Permissions (Document - 5 min)
│   └── Lesson 3: Quick Quiz (Quiz - 5 questions)
└── Module 3: System Configuration (Optional)
```

#### Lesson Types

1. **Video Lessons**
   - Embedded video player
   - Duration tracking
   - Playback controls
   - Mark as complete

2. **Interactive Lessons**
   - Hands-on demonstrations
   - System simulations
   - Real-world scenarios
   - Guided workflows

3. **Document Lessons**
   - Reading materials
   - PDFs or HTML content
   - References and links
   - Print-friendly format

4. **Lab Lessons**
   - Practical exercises
   - Step-by-step instructions
   - Task checklists
   - Real system sandbox

5. **Quiz Lessons**
   - Multiple choice questions
   - Timed assessments
   - Instant grading
   - Pass/fail feedback
   - Retake capabilities

#### Navigation
- Left sidebar shows course structure
- Expandable modules
- Current lesson highlighting
- Module completion indicators
- Previous/Next lesson buttons

#### Progress Tracking
- Overall course progress bar (top)
- Module progress indicators
- Completion checkmarks
- Time spent tracking
- Quiz scores recorded

### 3. Training Management (Admin)

**Route**: `/training-management`  
**Component**: `src/pages/TrainingManagement.vue`  
**Access**: Admin role only

#### Dashboard Sections

**Overview Tab**
- KPI cards showing key metrics
- Average score distribution
- Top performing courses
- Enrollment trends

**Departments Tab**
- Department-level compliance breakdown
- Training completion rates by department
- Staff trained vs total staff
- Department-specific analytics

**Course Analytics Tab**
- Course enrollment numbers
- Performance by course
- Completion rates
- Popular vs underutilized courses

**Compliance Tab**
- Organization-wide compliance status
- Training requirements checklist
- Non-compliant users list
- Export compliance reports

**Audit Log Tab**
- Complete training activity log
- Timestamps and user actions
- Course enrollments, completions, quiz attempts
- Filterable by date, user, course, action

#### Admin KPI Metrics

| Metric | Purpose | Target |
|--------|---------|--------|
| Total Users | Count of active personnel | 100-500+ |
| Training Enrollment | % users enrolled | >90% |
| Completion Rate | % courses finished | >75% |
| Average Score | Mean quiz score | >80% |
| Compliance Rate | Training requirements met | >95% |

---

## Users & Roles

### Role-Based Access Control

#### 1. **Operator** (Frontline Users)
- **Access**: Learning Portal
- **Required Training**:
  - Introduction to Kontext EDIC Platform (Mandatory)
  - Managing EDI Messages (Mandatory)
- **Duration**: ~5 hours
- **Certification**: Basic Operator Certificate

#### 2. **Supervisor** (Team Leads)
- **Access**: Learning Portal + Training Management (read-only)
- **Required Training**:
  - All Operator courses
  - Using the Real-Time SLA Dashboard (Mandatory)
  - Team Management Module (Mandatory)
- **Duration**: ~8 hours
- **Certification**: Supervisor Certificate

#### 3. **Administrator** (System Admins)
- **Access**: Full LMS including Training Management
- **Required Training**:
  - All Operator courses
  - All Supervisor courses
  - Dynamic Mapping Studio (Mandatory)
  - Configuration Management & Version Control (Mandatory)
  - Security, MFA & RBAC (Mandatory)
- **Duration**: ~12 hours
- **Certification**: Administrator Certificate

#### 4. **Auditor** (Compliance Officers)
- **Access**: Training Management (audit log and analytics)
- **Required Training**:
  - Governance & Compliance Module
  - Audit & Reporting
- **Certification**: Auditor Certificate

---

## Course Catalog

### Available Courses

#### Course 1: **Introduction to Kontext EDIC Platform**
- **ID**: `course-001`
- **Duration**: 2 hours
- **Level**: Beginner
- **Target Roles**: Operator, Supervisor, Admin
- **Modules**: 2
- **Learning Outcomes**:
  - Understand Kontext EDIC platform capabilities
  - Navigate the user interface
  - Access key features and dashboards
  - Understand your role in the system

#### Course 2: **Managing EDI Messages (COPARN/COARRI/CODECO)**
- **ID**: `course-002`
- **Duration**: 3 hours
- **Level**: Intermediate
- **Target Roles**: Operator, Supervisor, Admin
- **Modules**: 2
- **Learning Outcomes**:
  - Understand different EDI message types
  - Upload and ingest messages
  - Validate messages and handle errors
  - Process messages end-to-end

#### Course 3: **Using the Real-Time SLA Dashboard**
- **ID**: `course-003`
- **Duration**: 2 hours
- **Level**: Intermediate
- **Target Roles**: Supervisor, Admin
- **Modules**: 2
- **Learning Outcomes**:
  - Monitor SLA metrics
  - Configure alerts
  - Manage proactive operations
  - Escalate issues

#### Course 4: **Dynamic Mapping Studio – No Code Mapping**
- **ID**: `course-004`
- **Duration**: 4 hours
- **Level**: Advanced
- **Target Roles**: Admin, Supervisor
- **Modules**: 2
- **Learning Outcomes**:
  - Master visual mapping interface
  - Create field mappings
  - Define transformation rules
  - Test and validate mappings

#### Course 5: **Configuration Management & Version Control**
- **ID**: `course-005`
- **Duration**: 3 hours
- **Level**: Advanced
- **Target Roles**: Admin
- **Modules**: 1
- **Learning Outcomes**:
  - Manage system configurations
  - Implement version control
  - Perform rollback procedures
  - Ensure governance

#### Course 6: **Security, MFA & RBAC**
- **ID**: `course-006`
- **Duration**: 2.5 hours
- **Level**: Intermediate
- **Target Roles**: Admin
- **Modules**: 1
- **Learning Outcomes**:
  - Implement multi-factor authentication
  - Configure role-based access
  - Manage user permissions
  - Enforce security policies

---

## Learning Paths

### Recommended Learning Paths by Role

#### Operator Learning Path (5 hours)
```
Start Here
    ↓
Course 1: Introduction to Kontext EDIC Platform (2h)
    ↓
    ├─→ Quiz: Platform Basics
    ├─→ Certificate: Operator Ready
    ↓
Course 2: Managing EDI Messages (3h)
    ├─→ Lab: Upload Sample Message
    ├─→ Lab: Validate Message
    ├─→ Quiz: EDI Messaging
    ├─→ Certificate: EDI Operator
    ↓
Certification Earned ✓
```

#### Supervisor Learning Path (8 hours)
```
Complete Operator Path (5h)
    ↓
Course 3: Using the Real-Time SLA Dashboard (2h)
    ├─→ Lab: Configure Alerts
    ├─→ Lab: Monitor SLA
    ├─→ Quiz: SLA Management
    ├─→ Certificate: SLA Manager
    ↓
Course X: Team Management (1h)
    ├─→ Quiz: Leadership Basics
    ├─→ Certificate: Supervisor
    ↓
Certification Earned ✓
```

#### Administrator Learning Path (12 hours)
```
Complete Supervisor Path (8h)
    ↓
Course 4: Dynamic Mapping Studio (4h)
    ├─→ Lab: Create Field Mapping
    ├─→ Lab: Define Transformation Rules
    ├─→ Lab: Test Mapping
    ├─→ Quiz: Mapping Engine
    ├─→ Certificate: Mapping Specialist
    ↓
Course 5: Configuration Management (3h)
    ├─→ Lab: Version Control
    ├─→ Quiz: Configuration
    ├─→ Certificate: Configuration Manager
    ↓
Course 6: Security & RBAC (2.5h)
    ├─→ Lab: MFA Setup
    ├─→ Lab: RBAC Configuration
    ├─→ Quiz: Security
    ├─→ Certificate: Security Officer
    ↓
Certification Earned ✓
```

---

## User Guide

### Getting Started with Learning Portal

#### Step 1: Access the Learning Portal
```
1. Log into Kontext portal
2. Navigate to main menu
3. Click "Learning Portal" → Learning Management
4. Or use route: https://your-portal/learning
```

#### Step 2: Browse Courses
```
1. See "All Courses" tab
2. View available courses in card format
3. Read course description
4. Check duration and level
5. Filter by role if needed
```

#### Step 3: Enroll in a Course
```
1. Click "Enroll Now" button on course card
2. Confirm enrollment
3. Course added to "My Progress" tab
4. Green checkmark shows enrollment status
```

#### Step 4: Start Learning
```
1. Click "Continue Learning" button
2. Course detail page opens
3. Left sidebar shows course structure
4. Select first lesson to begin
5. Complete lesson content
```

#### Step 5: Complete Lessons
```
For Video Lessons:
1. Watch video content
2. Click "Mark as Complete"
3. Move to next lesson

For Interactive Lessons:
1. Follow on-screen instructions
2. Complete interactive demo
3. Click "Mark as Complete"

For Document Lessons:
1. Read material
2. Optional: Print or save
3. Click "Mark as Complete"

For Lab Lessons:
1. Follow step-by-step tasks
2. Check off completed tasks
3. Click "Mark as Complete"

For Quiz Lessons:
1. Answer all questions
2. Click "Submit Quiz"
3. See results and score
4. If passed (70%+), continue
5. If failed, retake allowed
```

#### Step 6: Earn Certificates
```
1. Complete all course modules
2. Pass all quizzes (70%+ score)
3. Certification auto-issued
4. View in "Certificates" tab
5. Click "Download PDF"
6. Share certificate via link
```

### Progress Tracking

#### Understanding Your Progress

**Course-Level Progress**
- Progress bar shows % completion
- Calculation: (Completed Lessons / Total Lessons) × 100
- Updated real-time as you complete lessons

**Overall Dashboard Stats**
- **Courses Completed**: Total finished courses
- **Certifications**: Total earned certificates
- **Average Score**: Mean quiz performance
- **Compliance Status**: Training requirement status

#### Viewing Your Progress
```
1. Go to Learning Portal
2. Click "My Progress" tab
3. See all enrolled courses
4. Progress bar shows completion %
5. "Continue" button to resume
6. Time invested shown
```

### Quiz & Assessment

#### Taking a Quiz
```
1. Open quiz lesson
2. See all questions
3. Select answer for each
4. Questions: Multiple choice
5. Review answers before submit
6. Click "Submit Quiz"
```

#### Quiz Scoring
- **Calculation**: (Correct Answers / Total Questions) × 100
- **Passing Score**: 70% or higher
- **Results**: Instant feedback
- **Retakes**: Allowed unlimited times
- **Certificate**: Awarded on first pass

#### Performance Metrics
```
Quiz Results Show:
- Your score (%)
- Number correct
- Pass/Fail status
- Time taken
- Correct answer review (if provided)
```

### Certificate Management

#### Downloading Your Certificate
```
1. Go to Learning Portal
2. Click "Certificates" tab
3. See all earned certificates
4. Click "Download PDF" button
5. PDF saved to your downloads
6. Contains: Name, Course, Date, ID
```

#### Sharing Your Certificate
```
1. Click "Share" button
2. Unique shareable link generated
3. Copy link to clipboard
4. Share via email/LinkedIn/etc
5. Others can verify certificate
```

#### Certificate Details
```
Certificate includes:
- Your full name
- Course name and ID
- Completion date
- Unique certificate ID
- Kontext official seal
- Digital signature
```

---

## Admin Guide

### Training Management Dashboard

#### Accessing Training Management
```
Route: /training-management
Required: Admin role
Navigation: Menu → Training Mgmt (Wdlnds admins only)
```

#### Dashboard Overview

**KPI Metrics** (Top of page)
- Total Users: 150
- Training Enrollment: 145 (96.7%)
- Completion Rate: 78.5%
- Compliance Rate: 95.2%

#### Overview Tab

**Purpose**: High-level training metrics

**Sections**:
1. **Average Score Distribution**
   - Visual breakdown of quiz scores
   - 90-100%: Excellent (65 users)
   - 80-89%: Good (25 users)
   - 70-79%: Satisfactory (8 users)
   - Below 70%: Needs Improvement (2 users)

2. **Top Performing Courses**
   - Ranked by enrollment
   - Shows enrollment count
   - Completion rate per course

#### Departments Tab

**Purpose**: Department-level compliance tracking

**Table Shows**:
| Department | Total Staff | Trained | Rate | Compliance |
|------------|------------|---------|------|-----------|
| Operations | 60 | 58 | 96.7% | ✓ 96.7% |
| Finance | 30 | 28 | 93.3% | ⚠ 93.3% |
| IT | 40 | 40 | 100% | ✓ 100% |
| Management | 20 | 19 | 95% | ✓ 95% |

**Actions**:
- Click "View" to see department details
- Drill down to individual users
- Identify non-compliant staff

#### Course Analytics Tab

**Purpose**: Monitor course performance

**Shows per course**:
- Enrollment numbers
- Completion rate
- Average quiz score
- Popular vs underutilized courses
- Engagement metrics

#### Compliance Tab

**Purpose**: Regulatory compliance reporting

**Compliance Status**:
- Overall % (e.g., 95.2%)
- Users trained vs total
- Requirements met
- Compliance requirements checklist

**Actions**:
- Export compliance report (PDF)
- Date range selection
- Department filtering

#### Audit Log Tab

**Purpose**: Complete training activity trail

**Columns**:
- Timestamp (date/time)
- User ID
- Action (enroll, complete, quiz, etc)
- Course/Details
- Status (Passed/Failed/Recorded)

**Filters**:
- Date range
- User
- Action type
- Course
- Status

**Use Cases**:
- ISO27001 audit compliance
- Financial audits
- Internal training audits
- HR verification

### Reporting & Analytics

#### Generating Reports

**Compliance Report**
1. Go to Compliance tab
2. Click "Export Compliance Report"
3. PDF downloads with:
   - Overall compliance status
   - Department breakdown
   - User training status
   - Non-compliant users
   - Recommendations

**Training Analytics**
1. Go to Overview tab
2. See dashboard metrics
3. Export option (future)
4. Department-level details

#### Using Audit Logs

**For Compliance Audits**:
1. Go to Audit Log tab
2. Filter by date range
3. Verify all users trained
4. Check completion dates
5. Export CSV for records

**For Performance Analysis**:
1. Identify popular courses
2. See quiz pass rates
3. Track engagement over time
4. Identify struggling learners
5. Recommend interventions

---

## Technical Implementation

### File Structure
```
src/
├── store/
│   └── modules/
│       └── lms.js                    # LMS Vuex store
├── pages/
│   ├── LearningPortal.vue            # Learning portal (user-facing)
│   ├── CourseDetail.vue              # Course detail with lessons
│   └── TrainingManagement.vue        # Admin analytics dashboard
├── components/
│   ├── VideoPlayer.vue               # (Future) Video lesson player
│   ├── QuizComponent.vue             # (Future) Quiz assessment
│   ├── ProgressTracker.vue           # (Future) Progress visualization
│   └── CertificateView.vue           # (Future) Certificate display
├── services/
│   └── mockAPI.js                    # LMS API endpoints
├── router/
│   └── index.js                      # LMS route definitions
└── App.vue                           # Updated with LMS menu items
```

### Vuex Store Module (lms.js)

**State Structure**:
```javascript
state: {
  courses: [],                         // Course catalog
  currentCourse: null,                // Currently viewing course
  userEnrollments: [],                // User's enrolled courses
  userProgress: {},                   // Progress per course
  completedModules: [],               // Completed modules
  userCertificates: [],               // Earned certificates
  currentLesson: null,                // Current lesson
  quizResults: [],                    // Quiz attempt records
  customCourses: [],                  // Organization-specific courses
  trainingAuditLog: []                // Complete audit trail
}
```

**Key Mutations**:
```javascript
SET_COURSES(state, courses)           // Load course catalog
ENROLL_IN_COURSE(state, {...})        // Add enrollment
UPDATE_PROGRESS(state, {...})         // Update progress
MARK_MODULE_COMPLETE(state, {...})    // Mark module done
SAVE_QUIZ_RESULT(state, {...})        // Record quiz
ISSUE_CERTIFICATE(state, {...})       // Award certificate
ADD_AUDIT_LOG(state, entry)           // Log action
```

**Key Actions**:
```javascript
enrollCourse({...})                   // Enroll user
completeModule({...})                 // Complete module
submitQuiz({...})                     // Submit quiz
completeCourse({...})                 // Finish course
createCustomCourse({...})             // Create custom
exportCertificate(certificateId)      // Download cert
getComplianceAuditLog({...})          // Get audit log
```

### Mock API Endpoints

**Learning Portal API Calls**:
```javascript
// Get all courses
GET /api/lms/courses
Response: {courses: [...]}

// Get user enrollments
GET /api/lms/enrollments/:userId
Response: {enrollments: [...]}

// Get user certificates
GET /api/lms/certificates/:userId
Response: {certificates: [...]}

// Get training analytics
GET /api/lms/analytics/:userId
Response: {analytics: {...}}

// Admin training statistics
GET /api/lms/admin/stats/:orgId
Response: {stats: {...}}

// Get audit log
GET /api/lms/admin/audit-log
Response: {log: [...]}
```

### Vue Components

**LearningPortal.vue** (Main portal)
- Tab interface (All Courses, My Progress, Certificates, Activity)
- Course cards with enrollment
- Progress tracking
- Certificate management

**CourseDetail.vue** (Course content)
- Left sidebar navigation
- Lesson content display
- Video/document/lab/quiz support
- Progress tracking
- Module completion

**TrainingManagement.vue** (Admin dashboard)
- KPI cards
- Overview analytics
- Department breakdown
- Course analytics
- Compliance reporting
- Audit logging

---

## API Reference

### Public API (User-facing)

#### `getCourses()`
```javascript
// Get all available courses
await mockAPI.getCourses()

// Returns:
{
  data: [
    {
      id: 'course-001',
      title: 'Introduction to Kontext EDIC Platform',
      description: '...',
      targetRoles: ['Operator', 'Supervisor', 'Admin'],
      duration: 2,
      level: 'Beginner',
      thumbnail: 'url',
      modules: [...]
    },
    ...
  ]
}
```

#### `getUserEnrollments(userId)`
```javascript
// Get user's course enrollments
await mockAPI.getUserEnrollments('user-123')

// Returns:
{
  data: [
    {
      courseId: 'course-001',
      userId: 'user-123',
      enrolledDate: '2025-09-15',
      status: 'completed',
      progress: 100,
      completedDate: '2025-10-01'
    },
    ...
  ]
}
```

#### `getUserCertificates(userId)`
```javascript
// Get user's earned certificates
await mockAPI.getUserCertificates('user-123')

// Returns:
{
  data: [
    {
      certificateId: 'CERT-...',
      courseId: 'course-001',
      courseName: '...',
      userId: 'user-123',
      issuedDate: '2025-10-01',
      expiryDate: '2025-10-01',
      status: 'valid'
    },
    ...
  ]
}
```

#### `getTrainingAnalytics(userId)`
```javascript
// Get user's training statistics
await mockAPI.getTrainingAnalytics('user-123')

// Returns:
{
  data: {
    totalCoursesEnrolled: 3,
    completedCourses: 1,
    inProgressCourses: 2,
    certificates: 1,
    hoursSpent: 5.5,
    averageScore: 87.5,
    complianceStatus: 'On Track',
    courseProgress: [...],
    recentActivity: [...]
  }
}
```

### Admin API

#### `getAdminTrainingStats(orgId)`
```javascript
// Get organizational training metrics
await mockAPI.getAdminTrainingStats('org-123')

// Returns:
{
  data: {
    totalUsers: 150,
    enrolledInTraining: 145,
    completionRate: 78.5,
    averageScore: 82.3,
    complianceRate: 95.2,
    topCourses: [...],
    departmentBreakdown: [...]
  }
}
```

#### `getTrainingAuditLog(filters)`
```javascript
// Get audit log with optional filters
await mockAPI.getTrainingAuditLog({
  startDate: '2025-01-01',
  endDate: '2025-12-31',
  courseId: 'course-001'
})

// Returns:
{
  data: [
    {
      id: 'LOG-1',
      timestamp: '2025-10-05T10:30:00Z',
      userId: 'user-123',
      action: 'enroll',
      courseId: 'course-002',
      details: '...'
    },
    ...
  ]
}
```

### Vuex Store Actions

#### `enrollCourse(courseId, userId, roleContext)`
```javascript
await store.dispatch('lms/enrollCourse', {
  courseId: 'course-001',
  userId: 'user-123',
  roleContext: 'Operator'
})
```

#### `submitQuiz(quizData)`
```javascript
await store.dispatch('lms/submitQuiz', {
  courseId: 'course-001',
  moduleId: 'module-001',
  quizId: 'quiz-001',
  userId: 'user-123',
  answers: [...],
  score: 85
})
// Returns: {passed: true/false, score: 85}
```

#### `completeCourse(courseId, userId)`
```javascript
await store.dispatch('lms/completeCourse', {
  courseId: 'course-001',
  userId: 'user-123'
})
// Issues certificate automatically
```

---

## Configuration

### Role-Based Course Assignment

**Operator Role**:
```javascript
requiredCourses: ['course-001', 'course-002']
optionalCourses: []
minimumScore: 70
```

**Supervisor Role**:
```javascript
requiredCourses: ['course-001', 'course-002', 'course-003']
optionalCourses: []
minimumScore: 70
```

**Admin Role**:
```javascript
requiredCourses: [
  'course-001', 'course-002', 'course-003',
  'course-004', 'course-005', 'course-006'
]
optionalCourses: []
minimumScore: 75
```

### Customization Points

**Add New Courses**:
1. Add course object to mockAPI.getCourses()
2. Update targetRoles array
3. Add modules and lessons
4. Reference in role configuration

**Modify Quiz Questions**:
1. Edit quizQuestions array in CourseDetail.vue
2. Update question text and options
3. Create answer key mapping

**Change Compliance Requirements**:
1. Update requiredCourses arrays
2. Modify minimumScore thresholds
3. Update audit log logic

---

## Compliance & Audit

### Audit Trail

**Every Action Logged**:
- User enrollments
- Course completions
- Module completions
- Quiz attempts and scores
- Certificate issuance
- Custom course creation
- Admin actions

**Audit Log Fields**:
- Timestamp (ISO 8601)
- User ID
- Action type
- Course/Module/Lesson ID
- Details
- Status (success/failure)
- Unique log ID

**Query Examples**:
```javascript
// Get all training actions for user
logs.filter(l => l.userId === 'user-123')

// Get all quiz attempts
logs.filter(l => l.action === 'quiz_passed' || l.action === 'quiz_failed')

// Get actions in date range
logs.filter(l => 
  l.timestamp >= startDate && 
  l.timestamp <= endDate
)

// Get course completions
logs.filter(l => l.action === 'course_completed')
```

### Compliance Reports

**Standard Report Includes**:
- Organization training metrics
- Department breakdown
- User-level status
- Non-compliance list
- Training hours
- Certification status
- Recommendations

**Export Formats**:
- PDF (formatted report)
- CSV (for analysis)
- JSON (for integration)

### Regulatory Alignment

**ISO 27001 (Information Security)**:
- Security training logged
- Completion verification
- Audit trail evidence
- Compliance reporting

**PDPA (Data Protection)**:
- Privacy training tracked
- Consent documentation
- Audit trail for authorities

**General Compliance**:
- Training requirement verification
- Competency assessment via quizzes
- Performance tracking
- Non-compliant identification

---

## Future Enhancements

### Planned Features

✅ **Interactive Components**
- VideoPlayer component with progress
- QuizComponent with timer
- ProgressTracker visualization
- CertificateView generator

✅ **Advanced Features**
- Course Builder (custom course creation)
- Guided Tours & Contextual Help
- Integration with HR systems
- Learning Paths (recommended sequences)
- Competency Frameworks

✅ **Analytics**
- Advanced reporting dashboard
- Department-level performance
- Individual learner analytics
- Trend analysis over time

✅ **Integrations**
- SSO/LDAP integration
- HR system connectors (SAP, Oracle)
- Email notifications
- Calendar integration

---

## Support & Troubleshooting

### Common Issues

**Q: Can't enroll in course**
A: Ensure you have an active account and proper role assigned

**Q: Quiz not saving**
A: Clear browser cache, ensure JavaScript enabled

**Q: Certificate not downloading**
A: Try different browser, check internet connection

**Q: Can't see Training Mgmt**
A: Admin role required, contact system administrator

### Contact Support

**For LMS Questions**:
- Email: lms-support@KontextSystems.com
- Phone: +1-800-Kontext-1
- Hours: Monday-Friday 8am-6pm EST

---

## Glossary

| Term | Definition |
|------|-----------|
| **Course** | Collection of modules covering a specific topic |
| **Module** | Group of related lessons within a course |
| **Lesson** | Individual learning unit (video, document, etc) |
| **Quiz** | Assessment to verify knowledge (70%+ to pass) |
| **Certificate** | Credential awarded upon course completion |
| **SLA** | Service Level Agreement (system performance) |
| **EDIFACT** | Electronic Data Interchange standard |
| **Audit Log** | Complete record of training activities |
| **Compliance** | Meeting training requirements |
| **RBAC** | Role-Based Access Control |

---

## Document Information

| Field | Value |
|-------|-------|
| **Version** | 1.0 |
| **Created** | October 2025 |
| **Last Updated** | October 2025 |
| **Author** | Kontext Solutions |
| **Status** | Complete |

---

**Kontext Learning Management System** ©2025 All Rights Reserved.
