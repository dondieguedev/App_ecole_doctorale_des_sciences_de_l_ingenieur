import { Link } from 'react-router-dom'

const services = [
  {
    id: 'demande-attestation',
    titre: "Demande d'attestation de diplôme",
    description: "Faites votre demande d'attestation de diplôme (Master ou Doctorat) en ligne. Fournissez les pièces requises et suivez l'avancement de votre dossier.",
    pieces: ['Demande manuscrite', "Photo d'identité", 'Acte de naissance', 'Attestation du Bac', 'Quittance (5 000 FCFA)', 'Fiche de dépôt de mémoire', 'Fiche de correction'],
    disponible: true,
    lien: '/services/demande-attestation',
  },
]

export default function Services() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6">
      <h1 className="text-3xl font-bold text-gray-900 mb-3">Services en ligne</h1>
      <p className="text-gray-500 mb-10">Effectuez vos démarches administratives directement en ligne.</p>
      <div className="grid gap-6 lg:grid-cols-2">
        {services.map((s) => (
          <div key={s.id} className="rounded-xl border border-gray-100 bg-white p-6 shadow-sm">
            <h2 className="text-xl font-bold text-gray-900 mb-3">{s.titre}</h2>
            <p className="text-gray-600 mb-4">{s.description}</p>
            <div className="mb-5">
              <p className="text-sm font-semibold text-gray-700 mb-2">Pièces requises :</p>
              <ul className="space-y-1">
                {s.pieces.map((p) => (
                  <li key={p} className="flex items-center gap-2 text-sm text-gray-600">
                    <span className="h-1.5 w-1.5 rounded-full bg-primary shrink-0"></span>
                    {p}
                  </li>
                ))}
              </ul>
            </div>
            {s.disponible && (
              <Link to={s.lien} className="inline-block rounded-lg bg-primary px-5 py-2.5 text-sm font-semibold text-white hover:bg-primary-dark transition-colors">
                Faire une demande
              </Link>
            )}
          </div>
        ))}
      </div>
    </div>
  )
}
