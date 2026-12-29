import { Link } from 'react-router-dom'

export default function Footer() {
  return (
    <footer className="border-t border-gray-200 bg-gray-900 text-white">
      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          <div>
            <div className="flex items-center gap-3 mb-3">
              <img src="/logo-edsi.png" alt="ED-SDI" className="h-10 w-10 rounded-md object-contain bg-white p-0.5" />
              <h3 className="text-base font-bold text-primary">ED-SDI</h3>
            </div>
            <p className="text-sm text-gray-400 leading-relaxed">
              Ecole Doctorale des Sciences De l'Ingénieur<br />
              Université d'Abomey-Calavi
            </p>
          </div>
          <div>
            <h3 className="text-base font-bold mb-3">Liens rapides</h3>
            <ul className="space-y-2 text-sm text-gray-400">
              <li><Link to="/a-propos" className="hover:text-primary">À propos</Link></li>
              <li><Link to="/programmes" className="hover:text-primary">Programmes</Link></li>
              <li><Link to="/services" className="hover:text-primary">Services</Link></li>
              <li><Link to="/contact" className="hover:text-primary">Contact</Link></li>
            </ul>
          </div>
          <div>
            <h3 className="text-base font-bold mb-3">Contact</h3>
            <ul className="space-y-2 text-sm text-gray-400">
              <li>Université d'Abomey-Calavi</li>
              <li>Bénin</li>
              <li><a href="mailto:edsdi7388@gmail.com" className="hover:text-primary">edsdi7388@gmail.com</a></li>
            </ul>
          </div>
        </div>
        <div className="mt-8 border-t border-gray-800 pt-6 text-center text-sm text-gray-500">
          © {new Date().getFullYear()} Ecole Doctorale des Sciences De l'Ingénieur - Université d'Abomey-Calavi
        </div>
      </div>
    </footer>
  )
}
