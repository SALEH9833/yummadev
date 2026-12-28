import { useEffect, useState } from 'react'
import { ContexteContenu, DEFAUTS } from '../contexte.js'

// Charge le contenu enregistré dans l'administration. Si l'API ne répond pas, le site garde les valeurs par défaut.
export default function FournisseurContenu({ children }) {
  const [contenu, setContenu] = useState(DEFAUTS)
  useEffect(() => {
    let fini = false
    fetch('/api/contenu')
      .then((r) => (r.ok && (r.headers.get('Content-Type') || '').includes('json') ? r.json() : null))
      .then((d) => { if (!fini && d && !d.erreur) setContenu({ ...DEFAUTS, ...d }) })
      .catch(() => {})
    return () => { fini = true }
  }, [])
  return <ContexteContenu.Provider value={contenu}>{children}</ContexteContenu.Provider>
}
