const membres = [
  { nom: "Prof. Jean ADOMOU", role: "Directeur de l'ED-SDI", specialite: 'Génie Électrique' },
  { nom: 'Dr. Marie HOUNSOU', role: 'Directrice Adjointe', specialite: 'Informatique' },
  { nom: 'Prof. Paul KOSSOU', role: 'Membre du Conseil', specialite: 'Génie Civil' },
]

export default function Members() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6">
      <h1 className="text-3xl font-bold text-gray-900 mb-8">Membres & Encadrants</h1>
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {membres.map((m) => (
          <div key={m.nom} className="flex items-start gap-4 rounded-xl border border-gray-100 bg-white p-5 shadow-sm">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary font-bold text-lg">
              {m.nom.charAt(0)}
            </div>
            <div>
              <p className="font-bold text-gray-900">{m.nom}</p>
              <p className="text-sm text-primary font-medium">{m.role}</p>
              <p className="text-sm text-gray-500">{m.specialite}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
