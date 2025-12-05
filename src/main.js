import { createApp } from 'vue'
import App from './App.vue'
import router from './router'
import store from './store'

// Import Custom SCSS (includes Bulma and overrides)
import '@/assets/scss/main.scss'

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
  faBuilding, faMap, faHeadset, faRobot, faPlug, faFileCode, faRuler,
  faShieldAlt, faPause, faShippingFast, faToggleOn, faToggleOff,
  faHandshake, faClipboardCheck, faRedo, faBroom, faExclamationCircle,
  faList, faCodeBranch, faInbox, faUndo, faCogs, faCloudUploadAlt, faCube,
  faAnchor, faDollarSign, faPercent, faSort, faSave, faHourglassHalf,
  faStickyNote, faPencilAlt, faLevelUpAlt, faComment, faPaperPlane,
  faMobileAlt, faSlidersH, faUnlock, faGlobe, faStream, faArrowUp,
  faEnvelopeOpen, faBook, faFilePdf, faTools, faPlusCircle, faArrowLeft,
  faStar, faCircle, faQuestionCircle, faShip, faPuzzlePiece, faDirections,
  faVideo, faPieChart, faBug, faExpand, faFileDownload, faFileInvoice,
  faBoxes, faTag, faLayerGroup, faHourglassEnd, faStopwatch, faUserTie,
  faHeartbeat, faExternalLinkAlt, faFileExcel, faArrowDown, faFire, faBrain,
  faFlag, faHeading, faCloud, faCubes, faCircleNotch, faTh, faKey, faExclamation,
  faArrowCircleUp, faSyncAlt, faHome, faHandSpock, faGraduationCap, faAward,
  faShareAlt, faTasksAlt, faSitemap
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
  faBuilding, faMap, faHeadset, faRobot, faPlug, faFileCode, faRuler,
  faShieldAlt, faPause, faShippingFast, faToggleOn, faToggleOff,
  faHandshake, faClipboardCheck, faRedo, faBroom, faExclamationCircle,
  faList, faCodeBranch, faInbox, faUndo, faCogs, faCloudUploadAlt, faCube,
  faAnchor, faDollarSign, faPercent, faSort, faSave, faHourglassHalf,
  faStickyNote, faPencilAlt, faLevelUpAlt, faComment, faPaperPlane,
  faMobileAlt, faSlidersH, faUnlock, faGlobe, faStream, faArrowUp,
  faEnvelopeOpen, faBook, faFilePdf, faTools, faPlusCircle, faArrowLeft,
  faStar, faCircle, faQuestionCircle, faShip, faPuzzlePiece, faDirections,
  faVideo, faPieChart, faBug, faExpand, faFileDownload, faFileInvoice,
  faBoxes, faTag, faLayerGroup, faHourglassEnd, faStopwatch, faUserTie,
  faHeartbeat, faExternalLinkAlt, faFileExcel, faArrowDown, faFire, faBrain,
  faFlag, faHeading, faCloud, faCubes, faCircleNotch, faTh, faKey, faExclamation,
  faArrowCircleUp, faSyncAlt, faHome, faHandSpock, faGraduationCap, faAward,
  faShareAlt, faTasksAlt, faSitemap
)

const app = createApp(App)

app.component('font-awesome-icon', FontAwesomeIcon)
app.use(store)
app.use(router)

app.mount('#app')
