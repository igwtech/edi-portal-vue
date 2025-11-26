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
import ValidationConsole from '../pages/ValidationConsole.vue'
import SLAMonitor from '../pages/SLAMonitor.vue'
import GovernanceAudit from '../pages/GovernanceAudit.vue'
import Profile from '../pages/Profile.vue'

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