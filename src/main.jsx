import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { registerSW } from 'virtual:pwa-register'
import App from './App.jsx'
import './styles/index.css'

registerSW({
  immediate: true,
  onRegisteredSW(_url, registration) {
    if (!registration) return
    // GitHub Pages can't set no-cache headers, and the browser's own SW
    // update check is throttled to roughly once a day — poll explicitly
    // so a new deploy takes effect within a minute instead of silently
    // serving stale cached code for hours.
    setInterval(() => {
      registration.update().catch(() => {})
    }, 60 * 1000)
  },
})

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
