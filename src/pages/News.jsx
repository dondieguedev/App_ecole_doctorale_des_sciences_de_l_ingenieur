const actualites = [
  {
    titre: 'Ouverture des inscriptions 2026-2027',
    date: '15 novembre 2026',
    extrait: "Les inscriptions pour l'année académique 2026-2027 sont ouvertes. Les dossiers sont à déposer avant le 15 janvier 2027.",
  },
  {
    titre: 'Séminaire doctoral - Janvier 2027',
    date: '2 décembre 2026',
    extrait: 'Un séminaire doctoral sera organisé le 20 janvier 2027. Tous les doctorants sont invités à participer.',
  },
]

export default function News() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-16 sm:px-6">
      <h1 className="text-3xl font-bold text-gray-900 mb-8">Actualités</h1>
      <div className="space-y-6">
        {actualites.map((a) => (
          <article key={a.titre} className="rounded-xl border border-gray-100 bg-white p-6 shadow-sm">
            <p className="text-xs font-semibold text-primary mb-2">{a.date}</p>
            <h2 className="text-xl font-bold text-gray-900 mb-2">{a.titre}</h2>
            <p className="text-gray-600">{a.extrait}</p>
          </article>
        ))}
      </div>
    </div>
  )
}
