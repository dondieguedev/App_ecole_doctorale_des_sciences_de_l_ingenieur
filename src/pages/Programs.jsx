const programmes = [
  {
    titre: 'Doctorat en Génie Informatique',
    niveau: 'Doctorat',
    duree: '3 ans',
    description: 'Formation à la recherche en informatique, réseaux, intelligence artificielle et systèmes embarqués.',
  },
  {
    titre: 'Doctorat en Génie Civil',
    niveau: 'Doctorat',
    duree: '3 ans',
    description: 'Recherche avancée en structures, matériaux de construction et géotechnique.',
  },
  {
    titre: "Master Recherche en Sciences de l'Ingénieur",
    niveau: 'Master',
    duree: '2 ans',
    description: 'Formation master orientée recherche, préalable au doctorat.',
  },
]

export default function Programs() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6">
      <h1 className="text-3xl font-bold text-gray-900 mb-8">Programmes de formation</h1>
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {programmes.map((p) => (
          <div key={p.titre} className="rounded-xl border border-gray-100 bg-white p-6 shadow-sm">
            <span className={`inline-block rounded-full px-3 py-1 text-xs font-semibold mb-3 ${p.niveau === 'Doctorat' ? 'bg-primary/10 text-primary' : 'bg-blue-50 text-blue-700'}`}>
              {p.niveau}
            </span>
            <h2 className="text-lg font-bold text-gray-900 mb-2">{p.titre}</h2>
            <p className="text-sm text-gray-500 mb-3">{p.description}</p>
            <p className="text-sm font-semibold text-gray-700">Durée : {p.duree}</p>
          </div>
        ))}
      </div>
    </div>
  )
}
