# Westport EDI Onboarding Portal

A comprehensive Vue 3 frontend application for managing EDI (Electronic Data Interchange) operations, partner onboarding, message processing, and compliance monitoring.

## 🎯 Project Overview

This application simulates the core workflows of an EDI solution, including:
- Partner registration and subscription management
- Message ingestion and processing
- Flexible mapping engine for data transformation
- Validation console with error handling
- SLA monitoring and alerting
- Governance and audit trail

## 🚀 Features

### Partner Management
- Partner registration and approval workflow
- Message type subscription management
- Contact information tracking
- Status monitoring (Pending, UAT, Active)

### Message Processing
- Multi-channel ingestion (FTP, API, Email, Database)
- File upload with drag-and-drop interface
- Message preview and validation
- Real-time processing status

### Mapping Engine
- Visual mapping interface for EDI transformations
- Rule-based mapping with conditions
- Source format (EDIFACT/XML) to target JSON conversion
- Mapping validation and testing

### Validation Console
- Message validation results monitoring
- Error analysis and correction suggestions
- Bulk reprocessing capabilities
- Filtering and pagination

### SLA Monitoring
- Real-time compliance metrics
- Configurable SLA thresholds
- Alert management system
- Auto-reprocessing toggle
- Performance analytics

### Governance & Audit
- Complete audit trail
- Approval workflow management
- Compliance reporting
- Export capabilities

## 🛠️ Technology Stack

- **Frontend Framework**: Vue 3 (Composition API)
- **Build Tool**: Vite
- **State Management**: Vuex 4
- **Routing**: Vue Router 4
- **CSS Framework**: Bulma
- **Icons**: FontAwesome
- **HTTP Client**: Axios

## 📁 Project Structure

```
src/
├── assets/           # Static assets
├── components/       # Reusable components
├── pages/           # Page components
│   ├── Dashboard.vue
│   ├── Login.vue
│   ├── PartnerOnboarding.vue
│   ├── MessageIngestion.vue
│   ├── MessageMapping.vue
│   ├── ValidationConsole.vue
│   ├── SLAMonitor.vue
│   ├── GovernanceAudit.vue
│   └── Profile.vue
├── router/          # Vue Router configuration
├── store/           # Vuex store modules
│   ├── modules/
│   │   ├── audit.js
│   │   ├── messages.js
│   │   ├── partners.js
│   │   ├── sla.js
│   │   └── user.js
│   └── index.js
├── services/        # API services and mock data
│   └── mockAPI.js
├── App.vue         # Root component
└── main.js         # Application entry point
```

## 🚀 Getting Started

### Prerequisites
- Node.js 16.x or higher
- npm or yarn package manager

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd westport-edi-portal
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

4. Open your browser and navigate to `http://localhost:5173`

### Default Login Credentials
- **Username**: admin
- **Password**: password

## 📱 Application Usage

### Login
Use the demo credentials (admin/password) to access the application.

### Dashboard
- View system overview with KPI metrics
- Monitor recent message activity
- Quick access to key functions
- Partner status summary

### Partner Management
- Register new trading partners
- Configure message type subscriptions
- Manage approval workflows
- Track partner status and contacts

### Message Ingestion
- Upload EDI files via drag-and-drop
- Select processing parameters
- Preview message content
- Monitor upload history

### Mapping Configuration
- Create field mappings between source and target formats
- Define transformation rules
- Validate mapping configuration
- Preview transformation results

### Validation Console
- Review message validation results
- Filter by status, partner, or message type
- View detailed error information
- Reprocess failed messages

### SLA Monitoring
- Track processing performance metrics
- Configure SLA thresholds
- Manage alerts and notifications
- Enable auto-reprocessing

### Governance & Audit
- View system audit trail
- Process approval requests
- Generate compliance reports
- Export audit logs

## 🔧 Configuration

### Environment Variables
Create a `.env` file in the root directory:
```env
VITE_API_BASE_URL=http://localhost:3000/api
VITE_APP_TITLE=Westport EDI Portal
```

### Mock Data
The application uses mock data for demonstration purposes. Real API integration points are defined in `src/services/mockAPI.js`.

## 🎨 Styling

The application uses Bulma CSS framework with custom styling:
- Dark navigation theme matching the reference design
- Responsive layout for mobile and desktop
- Status-based color coding (success, warning, danger)
- Professional business application aesthetics

## 🔄 State Management

Vuex modules manage different aspects of the application:
- **User**: Authentication and profile management
- **Partners**: Partner data and operations
- **Messages**: Message processing and validation
- **SLA**: Performance metrics and monitoring
- **Audit**: Governance and compliance tracking

## 🚀 Build and Deploy

### Development Build
```bash
npm run dev
```

### Production Build
```bash
npm run build
```

### Preview Production Build
```bash
npm run preview
```

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 🔗 Related Documentation

- [Vue.js Documentation](https://vuejs.org/)
- [Vuex Documentation](https://vuex.vuejs.org/)
- [Vue Router Documentation](https://router.vuejs.org/)
- [Bulma CSS Documentation](https://bulma.io/documentation/)
- [Vite Documentation](https://vitejs.dev/)

## 📞 Support

For questions or support, please contact:
- Email: support@westport.com
- Documentation: [Internal Wiki]
- Issue Tracker: [GitHub Issues]