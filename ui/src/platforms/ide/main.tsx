import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BridgeContext } from '../../bridge'
import WelcomeView from '../../components/WelcomeView'
import SidebarView from '../../components/SidebarView'
import AdminView from '../../components/AdminView'
import AppView from '../../components/AppView'
import { JcefBridge } from './jcef-bridge'
import '../../styles/global.css'

const bridge = new JcefBridge()

function getHashPanel(): string {
  return window.location.hash.replace('#', '') || 'welcome'
}

/**
 * Root component — routes to different panels based on URL hash.
 *
 * Kotlin side loads different views via:
 *   browser.loadURL("file:///...index.html#welcome")
 *   browser.loadURL("file:///...index.html#sidebar")
 */
function App() {
  const panel = getHashPanel()

  const content = (() => {
    switch (panel) {
      case 'sidebar':
        return <SidebarView platformName="IntelliJ IDEA" />
      case 'admin':
        return <AdminView platformName="IntelliJ IDEA" />
      case 'app':
        return <AppView platformName="IntelliJ IDEA" />
      case 'welcome':
      default:
        return <WelcomeView platformName="IntelliJ IDEA" />
    }
  })()

  return (
    <BridgeContext.Provider value={bridge}>
      {content}
    </BridgeContext.Provider>
  )
}

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
