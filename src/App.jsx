import { Routes, Route } from 'react-router-dom'
import Layout from './components/Layout'
import Home from './pages/Home'
import About from './pages/About'
import Programs from './pages/Programs'
import Members from './pages/Members'
import News from './pages/News'
import Services from './pages/Services'
import DemandeAttestation from './pages/DemandeAttestation'
import Contact from './pages/Contact'

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Layout />}>
        <Route index element={<Home />} />
        <Route path="a-propos" element={<About />} />
        <Route path="programmes" element={<Programs />} />
        <Route path="membres" element={<Members />} />
        <Route path="actualites" element={<News />} />
        <Route path="services" element={<Services />} />
        <Route path="services/demande-attestation" element={<DemandeAttestation />} />
        <Route path="contact" element={<Contact />} />
      </Route>
    </Routes>
  )
}
