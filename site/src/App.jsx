import { useEffect, useState } from 'react'
import Navigation from './composants/Navigation.jsx'
import Accueil from './composants/Accueil.jsx'
import Itineraire from './composants/Itineraire.jsx'
import Valise from './composants/Valise.jsx'
import Projets from './composants/Projets.jsx'
import YummaDev from './composants/YummaDev.jsx'
import Contact from './composants/Contact.jsx'
import BoutonHaut from './composants/BoutonHaut.jsx'
import { activerInteractions } from './outils/interactions.js'

export default function App() {
  const [filtre, setFiltre] = useState('tous')
  useEffect(() => activerInteractions(), [])
  return (
    <>
      <Navigation choisirFiltre={setFiltre} />
      <main>
        <Accueil />
        <Itineraire />
        <Valise />
        <Projets filtre={filtre} choisirFiltre={setFiltre} />
        <YummaDev />
        <Contact />
      </main>
      <BoutonHaut />
    </>
  )
}
