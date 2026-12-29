import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import '@fontsource/gabarito/600.css'
import '@fontsource/gabarito/800.css'
import '@fontsource/figtree/400.css'
import '@fontsource/figtree/500.css'
import '@fontsource/figtree/600.css'
import '@fontsource/figtree/700.css'
import '@fortawesome/fontawesome-free/css/fontawesome.min.css'
import '@fortawesome/fontawesome-free/css/solid.min.css'
import '@fortawesome/fontawesome-free/css/regular.min.css'
import '@fortawesome/fontawesome-free/css/brands.min.css'
import './styles.css'
import App from './App.jsx'
import FournisseurContenu from './composants/FournisseurContenu.jsx'

// Mesure d'audience anonyme : une visite par onglet, sans cookie, et rien si le navigateur demande de ne pas être suivi
try {
  const refus = navigator.doNotTrack === '1' || navigator.globalPrivacyControl === true
  if (!refus && !sessionStorage.getItem('vu')) {
    sessionStorage.setItem('vu', '1')
    fetch('/api/visite', { method: 'POST', keepalive: true }).catch(() => {})
  }
} catch { /* stockage indisponible : on ne compte pas */ }

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <FournisseurContenu>
      <App />
    </FournisseurContenu>
  </StrictMode>,
)
