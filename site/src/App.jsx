import { useEffect, useState } from 'react'
import Navigation from './composants/Navigation.jsx'
import Accueil from './composants/Accueil.jsx'
import Itineraire from './composants/Itineraire.jsx'
import Valise from './composants/Valise.jsx'
import Projets from './composants/Projets.jsx'
import YummaDev from './composants/YummaDev.jsx'
import Contact from './composants/Contact.jsx'
import Cv from './composants/Cv.jsx'
import BoutonHaut from './composants/BoutonHaut.jsx'
import { activerInteractions } from './outils/interactions.js'
import { useContenu } from './contexte.js'

export default function App() {
  const [filtre, setFiltre] = useState('tous')
  const contenu = useContenu()
  // Rebranche les animations quand le contenu de l'administration arrive
  useEffect(() => activerInteractions(), [contenu])
  return (
    <>
      <Navigation choisirFiltre={setFiltre} />
      <main>
        <Accueil />
        <Itineraire />
        <Valise />
        <Projets filtre={filtre} choisirFiltre={setFiltre} />
        <Cv />
        <YummaDev />
        <Contact />
      </main>
      <BoutonHaut />
    </>
  )
}
