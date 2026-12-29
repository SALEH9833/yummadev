import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import '@fontsource/figtree/400.css'
import '@fontsource/figtree/600.css'
import '@fontsource/figtree/700.css'
import '@fontsource/gabarito/800.css'
import '@fortawesome/fontawesome-free/css/fontawesome.min.css'
import '@fortawesome/fontawesome-free/css/solid.min.css'
import '@fortawesome/fontawesome-free/css/regular.min.css'
import '@fortawesome/fontawesome-free/css/brands.min.css'
import 'flag-icons/css/flag-icons.min.css'
import './admin.css'
import Admin from './Admin.jsx'

createRoot(document.getElementById('admin')).render(
  <StrictMode>
    <Admin />
  </StrictMode>,
)
