import { createRouter, createWebHistory } from 'vue-router'
import store from '../store'

// Import pages
import Dashboard from '../pages/Dashboard.vue'
import Login from '../pages/Login.vue'
import PartnerOnboarding from '../pages/PartnerOnboarding.vue'
import PartnerRegistration from '../pages/PartnerRegistration.vue'
import AdminApprovals from '../pages/AdminApprovals.vue'
import MessageIngestion from '../pages/MessageIngestion.vue'
import MessageTemplates from '../pages/MessageTemplates.vue'
import SelfServiceMapping from '../pages/SelfServiceMapping.vue'
import ConnectivitySetup from '../pages/ConnectivitySetup.vue'
import IntegrationTesting from '../pages/IntegrationTesting.vue'
import SystemIntegration from '../pages/SystemIntegration.vue'
import ValidationConsole from '../pages/ValidationConsole.vue'
import SLAMonitor from '../pages/SLAMonitor.vue'
import GovernanceAudit from '../pages/GovernanceAudit.vue'
import Profile from '../pages/Profile.vue'
import AdapterConfigs from '../pages/AdapterConfigs.vue'
import RestApiAdapter from '../pages/AdapterConfig/RestApiAdapter.vue'
import SftpAdapter from '../pages/AdapterConfig/SftpAdapter.vue'
import EmailAdapter from '../pages/AdapterConfig/EmailAdapter.vue'
import DatabaseAdapter from '../pages/AdapterConfig/DatabaseAdapter.vue'
import EdiNetworkAdapter from '../pages/AdapterConfig/EdiNetworkAdapter.vue'
import OpusSystemConfig from '../pages/SystemConfig/OpusSystemConfig.vue'
import ScssSystemConfig from '../pages/SystemConfig/ScssSystemConfig.vue'
import Etp3SystemConfig from '../pages/SystemConfig/Etp3SystemConfig.vue'
import COPARNDemo from '../pages/COPARNDemo.vue'
import LiveMonitoring from '../pages/LiveMonitoring.vue'
import ConfigurationManagement from '../pages/ConfigurationManagement.vue'
import Settings from '../pages/Settings.vue'
import Welcome from '../pages/Welcome.vue'
import LearningPortal from '../pages/LearningPortal.vue'
import CourseDetail from '../pages/CourseDetail.vue'
import TrainingManagement from '../pages/TrainingManagement.vue'

const routes = [
  {
    path: '/',
    redirect: '/dashboard'
  },
  {
    path: '/login',
    name: 'Login',
    component: Login,
    meta: { requiresAuth: false }
  },
  {
    path: '/register',
    name: 'Register',
    component: PartnerRegistration,
    meta: { requiresAuth: false }
  },
  {
    path: '/dashboard',
    name: 'Dashboard',
    component: Dashboard,
    meta: { requiresAuth: true }
  },
  {
    path: '/partners',
    name: 'Partners',
    component: PartnerOnboarding,
    meta: { requiresAuth: true }
  },
  {
    path: '/ingestion',
    name: 'Ingestion',
    component: MessageIngestion,
    meta: { requiresAuth: true }
  },
  {
    path: '/mapping',
    name: 'Mapping',
    component: MessageTemplates,
    meta: { requiresAuth: true }
  },
  {
    path: '/templates',
    name: 'Templates',
    component: MessageTemplates,
    meta: { requiresAuth: true }
  },
  {
    path: '/self-service-mapping',
    name: 'SelfServiceMapping',
    component: SelfServiceMapping,
    meta: { requiresAuth: true }
  },
  {
    path: '/coparn-demo',
    name: 'COPARNDemo',
    component: COPARNDemo,
    meta: { requiresAuth: true }
  },
  {
    path: '/connectivity-setup',
    name: 'ConnectivitySetup',
    component: ConnectivitySetup,
    meta: { requiresAuth: true }
  },
  {
    path: '/integration-testing',
    name: 'IntegrationTesting',
    component: IntegrationTesting,
    meta: { requiresAuth: true }
  },
  {
    path: '/system-integration',
    name: 'SystemIntegration',
    component: SystemIntegration,
    meta: { requiresAuth: true }
  },
  {
    path: '/validation',
    name: 'Validation',
    component: ValidationConsole,
    meta: { requiresAuth: true }
  },
  {
    path: '/sla-monitor',
    name: 'SLAMonitor',
    component: SLAMonitor,
    meta: { requiresAuth: true }
  },
  {
    path: '/live-monitoring',
    name: 'LiveMonitoring',
    component: LiveMonitoring,
    meta: { requiresAuth: true }
  },
  {
    path: '/admin/configuration',
    name: 'ConfigurationManagement',
    component: ConfigurationManagement,
    meta: { requiresAuth: true, requiresAdmin: true }
  },
  {
    path: '/governance',
    name: 'Governance',
    component: GovernanceAudit,
    meta: { requiresAuth: true }
  },
  {
    path: '/profile',
    name: 'Profile',
    component: Profile,
    meta: { requiresAuth: true }
  },
  {
    path: '/admin-approvals',
    name: 'AdminApprovals',
    component: AdminApprovals,
    meta: { requiresAuth: true, requiresAdmin: true }
  },
  {
    path: '/settings',
    name: 'Settings',
    component: Settings,
    meta: { requiresAuth: true, requiresAdmin: true }
  },
  {
    path: '/welcome',
    name: 'Welcome',
    component: Welcome,
    meta: { requiresAuth: true }
  },
  {
    path: '/customers',
    name: 'Customers',
    component: () => import('../pages/Dashboard.vue'), // Placeholder using Dashboard
    meta: { requiresAuth: true }
  },
  {
    path: '/reporting',
    name: 'Reporting',
    component: () => import('../pages/Dashboard.vue'), // Placeholder using Dashboard
    meta: { requiresAuth: true }
  },
  {
    path: '/integration-monitor',
    name: 'IntegrationMonitor',
    component: () => import('../pages/Dashboard.vue'), // Placeholder using Dashboard
    meta: { requiresAuth: true }
  },
  {
    path: '/worker-monitoring',
    name: 'WorkerMonitoring',
    component: () => import('../pages/Dashboard.vue'), // Placeholder using Dashboard
    meta: { requiresAuth: true }
  },
  {
    path: '/admin',
    name: 'Admin',
    component: () => import('../pages/Dashboard.vue'), // Placeholder using Dashboard
    meta: { requiresAuth: true }
  },
  {
    path: '/data-mapping',
    name: 'DataMapping',
    component: () => import('../pages/Dashboard.vue'), // Placeholder using Dashboard
    meta: { requiresAuth: true }
  },
  {
    path: '/self-test',
    name: 'SelfTest',
    component: () => import('../pages/Dashboard.vue'), // Placeholder using Dashboard
    meta: { requiresAuth: true }
  },
  {
    path: '/support',
    name: 'Support',
    component: () => import('../pages/Dashboard.vue'), // Placeholder using Dashboard
    meta: { requiresAuth: true }
  },
  {
    path: '/ai-assistant',
    name: 'AIAssistant',
    component: () => import('../pages/Dashboard.vue'), // Placeholder using Dashboard
    meta: { requiresAuth: true }
  },
  {
    path: '/adapter-configs',
    name: 'AdapterConfigs',
    component: AdapterConfigs,
    meta: { requiresAuth: true }
  },
  {
    path: '/adapter-config-rest',
    name: 'RestApiAdapter',
    component: RestApiAdapter,
    meta: { requiresAuth: true }
  },
  {
    path: '/adapter-config-sftp',
    name: 'SftpAdapter',
    component: SftpAdapter,
    meta: { requiresAuth: true }
  },
  {
    path: '/adapter-config-email',
    name: 'EmailAdapter',
    component: EmailAdapter,
    meta: { requiresAuth: true }
  },
  {
    path: '/adapter-config-database',
    name: 'DatabaseAdapter',
    component: DatabaseAdapter,
    meta: { requiresAuth: true }
  },
  {
    path: '/adapter-config-edi',
    name: 'EdiNetworkAdapter',
    component: EdiNetworkAdapter,
    meta: { requiresAuth: true }
  },
  {
    path: '/system-config-opus',
    name: 'OpusSystemConfig',
    component: OpusSystemConfig,
    meta: { requiresAuth: true }
  },
  {
    path: '/system-config-scss',
    name: 'ScssSystemConfig',
    component: ScssSystemConfig,
    meta: { requiresAuth: true }
  },
  {
    path: '/system-config-etp3',
    name: 'Etp3SystemConfig',
    component: Etp3SystemConfig,
    meta: { requiresAuth: true }
  },
  {
    path: '/learning',
    name: 'LearningPortal',
    component: LearningPortal,
    meta: { requiresAuth: true }
  },
  {
    path: '/course/:id',
    name: 'CourseDetail',
    component: CourseDetail,
    meta: { requiresAuth: true }
  },
  {
    path: '/training-management',
    name: 'TrainingManagement',
    component: TrainingManagement,
    meta: { requiresAuth: true, requiresAdmin: true }
  }
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

// Navigation guard
router.beforeEach((to, from, next) => {
  const requiresAuth = to.matched.some(record => record.meta.requiresAuth)
  const isAuthenticated = store.state.isAuthenticated

  if (requiresAuth && !isAuthenticated) {
    next('/login')
  } else if (to.path === '/login' && isAuthenticated) {
    next('/dashboard')
  } else {
    next()
  }
})

export default router