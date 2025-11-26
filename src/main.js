import { createApp } from 'vue'
import App from './App.vue'
import router from './router'
import store from './store'

// Import Bulma CSS
import 'bulma/css/bulma.css'

// FontAwesome imports
import { library } from '@fortawesome/fontawesome-svg-core'
import { FontAwesomeIcon } from '@fortawesome/vue-fontawesome'
import { 
  faTachometerAlt, faUsers, faUpload, faProjectDiagram, faCheckCircle, 
  faChartLine, faFileAlt, faPlus, faEdit, faTrash, faEye, faDownload,
  faCog, faSignOutAlt, faUser, faBell, faSearch, faFilter, faCalendar,
  faExclamationTriangle, faInfoCircle, faCheckSquare, faTimes, faSync,
  faNetworkWired, faServer, faDatabase, faEnvelope, faFileUpload,
  faCode, faMapMarkerAlt, faClipboardList, faHistory, faLock,
  faUserPlus, faFlask, faVial, faCheckDouble, faRocket, faRoute,
  faEllipsisV, faClock, faTimesCircle, faCheck, faSpinner, faEyeSlash,
  faArrowRight, faChartBar, faTable, faExchangeAlt, faBolt,
  faBuilding, faMap, faHeadset, faRobot
} from '@fortawesome/free-solid-svg-icons'

// Add icons to library
library.add(
  faTachometerAlt, faUsers, faUpload, faProjectDiagram, faCheckCircle, 
  faChartLine, faFileAlt, faPlus, faEdit, faTrash, faEye, faDownload,
  faCog, faSignOutAlt, faUser, faBell, faSearch, faFilter, faCalendar,
  faExclamationTriangle, faInfoCircle, faCheckSquare, faTimes, faSync,
  faNetworkWired, faServer, faDatabase, faEnvelope, faFileUpload,
  faCode, faMapMarkerAlt, faClipboardList, faHistory, faLock,
  faUserPlus, faFlask, faVial, faCheckDouble, faRocket, faRoute,
  faEllipsisV, faClock, faTimesCircle, faCheck, faSpinner, faEyeSlash,
  faArrowRight, faChartBar, faTable, faExchangeAlt, faBolt,
  faBuilding, faMap, faHeadset, faRobot
)

const app = createApp(App)

app.component('font-awesome-icon', FontAwesomeIcon)
app.use(store)
app.use(router)

app.mount('#app')