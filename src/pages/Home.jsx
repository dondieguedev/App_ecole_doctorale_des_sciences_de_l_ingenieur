import { Link } from 'react-router-dom'

export default function Home() {
  return (
    <div>
      {/* Hero */}
      <section className="bg-gradient-to-br from-primary to-primary-dark px-4 py-24 text-white sm:px-6">
        <div className="mx-auto max-w-4xl text-center">
          <h1 className="text-4xl font-bold leading-tight sm:text-5xl">
            Ecole Doctorale des<br />Sciences De l'Ingénieur
          </h1>
          <p className="mt-6 text-lg text-green-100 max-w-2xl mx-auto">
            Former les chercheurs et innovateurs de demain au Bénin et en Afrique. 
            Université d'Abomey-Calavi.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <Link to="/programmes" className="rounded-lg bg-white px-6 py-3 font-semibold text-primary hover:bg-green-50 transition-colors">
              Nos programmes
            </Link>
            <Link to="/services" className="rounded-lg border-2 border-white px-6 py-3 font-semibold text-white hover:bg-white/10 transition-colors">
              Services en ligne
            </Link>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="bg-white px-4 py-12 sm:px-6">
        <div className="mx-auto max-w-7xl grid gap-6 sm:grid-cols-3 text-center">
          {[
            { n: '200+', label: 'Doctorants inscrits' },
            { n: '50+', label: 'Encadrants' },
            { n: '3', label: 'Programmes de doctorat' },
          ].map(({ n, label }) => (
            <div key={label} className="rounded-xl border border-gray-100 p-6 shadow-sm">
              <p className="text-4xl font-bold text-primary">{n}</p>
              <p className="mt-2 text-gray-600 font-medium">{label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Services rapides */}
      <section className="bg-gray-50 px-4 py-16 sm:px-6">
        <div className="mx-auto max-w-7xl">
          <h2 className="text-2xl font-bold text-gray-900 mb-8 text-center">Services en ligne</h2>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            <div className="rounded-xl bg-white border border-gray-100 p-6 shadow-sm hover:shadow-md transition-shadow">
              <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
                <svg className="h-6 w-6 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                </svg>
              </div>
              <h3 className="font-bold text-gray-900 mb-2">Demande d'attestation</h3>
              <p className="text-sm text-gray-500 mb-4">Faites votre demande d'attestation de diplôme en ligne (Master, Doctorat).</p>
              <Link to="/services/demande-attestation" className="text-sm font-semibold text-primary hover:text-primary-dark">
                Faire une demande →
              </Link>
            </div>
            <div className="rounded-xl bg-white border border-gray-100 p-6 shadow-sm opacity-60">
              <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-lg bg-gray-100">
                <svg className="h-6 w-6 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                </svg>
              </div>
              <h3 className="font-bold text-gray-900 mb-2">Autres services</h3>
              <p className="text-sm text-gray-500">D'autres services en ligne seront bientôt disponibles.</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
