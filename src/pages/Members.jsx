import { useEffect, useState } from 'react'
import api from '../lib/api'

export default function Members() {
  const [membres, setMembres] = useState([])
  const [loading, setLoading] = useState(true)
  const [erreur, setErreur]   = useState(null)

  useEffect(() => {
    api.get('/public/membres')
      .then(({ data }) => setMembres(data.membres ?? []))
      .catch(() => setErreur('Impossible de charger les membres.'))
      .finally(() => setLoading(false))
  }, [])

  return (
    <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6">
      <h1 className="text-3xl font-bold text-gray-900 mb-3">Membres &amp; Encadrants</h1>
      <p className="text-gray-500 mb-10">L'equipe de l'Ecole Doctorale des Sciences de l'Ingenieur.</p>

      {loading && (
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {[1, 2, 3].map(i => (
            <div key={i} className="rounded-xl border border-gray-100 bg-white p-5 shadow-sm animate-pulse">
              <div className="flex items-center gap-4">
                <div className="h-14 w-14 rounded-full bg-gray-200 shrink-0"></div>
                <div className="flex-1 space-y-2">
                  <div className="h-4 bg-gray-200 rounded w-3/4"></div>
                  <div className="h-3 bg-gray-100 rounded w-1/2"></div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {erreur && (
        <div className="rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
          {erreur}
        </div>
      )}

      {!loading && !erreur && membres.length === 0 && (
        <p className="text-gray-400 text-center py-16">Aucun membre pour le moment.</p>
      )}

      {!loading && !erreur && membres.length > 0 && (
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {membres.map((m) => (
            <div key={m.id} className="flex items-start gap-4 rounded-xl border border-gray-100 bg-white p-5 shadow-sm hover:shadow-md transition-shadow">
              {m.photo ? (
                <img
                  src={m.photo}
                  alt={m.nom}
                  className="h-14 w-14 shrink-0 rounded-full object-cover border-2 border-primary/20"
                  onError={(e) => {
                    e.target.style.display = 'none'
                    e.target.nextSibling.style.display = 'flex'
                  }}
                />
              ) : null}
              <div
                className={`h-14 w-14 shrink-0 rounded-full bg-primary/10 items-center justify-center font-bold text-primary text-lg ${m.photo ? 'hidden' : 'flex'}`}
              >
                {m.nom.charAt(0).toUpperCase()}
              </div>
              <div className="min-w-0">
                <p className="font-bold text-gray-900 truncate">{m.nom}</p>
                <p className="text-sm font-semibold text-primary">{m.poste}</p>
                <p className="text-xs text-gray-400 mt-0.5">{m.role}</p>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
