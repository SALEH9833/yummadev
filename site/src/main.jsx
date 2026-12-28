import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import '@fontsource/yellowtail/400.css'
import '@fontsource/caveat/600.css'
import '@fontsource/caveat/700.css'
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

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <FournisseurContenu>
      <App />
    </FournisseurContenu>
  </StrictMode>,
)
