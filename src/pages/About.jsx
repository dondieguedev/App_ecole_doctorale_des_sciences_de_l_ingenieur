export default function About() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-16 sm:px-6">
      <h1 className="text-3xl font-bold text-gray-900 mb-6">À propos de l'ED-SDI</h1>
      <div className="prose prose-lg text-gray-600 space-y-4">
        <p>
          L'Ecole Doctorale des Sciences De l'Ingénieur (ED-SDI) est une structure de l'Université 
          d'Abomey-Calavi dédiée à la formation doctorale dans les domaines des sciences et technologies.
        </p>
        <p>
          Elle a pour mission de coordonner et d'améliorer la qualité des formations doctorales, 
          de favoriser la recherche scientifique et l'innovation technologique au Bénin.
        </p>
        <h2 className="text-2xl font-bold text-gray-900 mt-8">Mission</h2>
        <ul className="list-disc list-inside space-y-2">
          <li>Former des docteurs de haut niveau capables d'innover</li>
          <li>Promouvoir la recherche scientifique appliquée</li>
          <li>Renforcer les partenariats académiques nationaux et internationaux</li>
          <li>Accompagner les doctorants tout au long de leur parcours</li>
        </ul>
      </div>
    </div>
  )
}
