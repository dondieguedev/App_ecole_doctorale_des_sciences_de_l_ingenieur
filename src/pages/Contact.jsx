export default function Contact() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-16 sm:px-6">
      <h1 className="text-3xl font-bold text-gray-900 mb-8">Contact</h1>
      <div className="grid gap-8 sm:grid-cols-2">
        <div className="rounded-xl border border-gray-100 bg-white p-6 shadow-sm">
          <h2 className="text-lg font-bold text-gray-900 mb-4">Coordonnées</h2>
          <ul className="space-y-3 text-sm text-gray-600">
            <li className="flex items-start gap-3">
              <span className="font-semibold text-gray-700 w-24 shrink-0">Adresse</span>
              <span>Université d'Abomey-Calavi, Bénin</span>
            </li>
            <li className="flex items-start gap-3">
              <span className="font-semibold text-gray-700 w-24 shrink-0">Email</span>
              <a href="mailto:edsdi7388@gmail.com" className="text-primary hover:underline">edsdi7388@gmail.com</a>
            </li>
          </ul>
        </div>
        <div className="rounded-xl border border-gray-100 bg-white p-6 shadow-sm">
          <h2 className="text-lg font-bold text-gray-900 mb-4">Horaires d'ouverture</h2>
          <ul className="space-y-2 text-sm text-gray-600">
            <li className="flex justify-between"><span>Lundi - Vendredi</span><span className="font-medium">8h00 - 17h00</span></li>
            <li className="flex justify-between"><span>Samedi</span><span className="font-medium">8h00 - 12h00</span></li>
            <li className="flex justify-between text-red-500"><span>Dimanche</span><span>Fermé</span></li>
          </ul>
        </div>
      </div>
    </div>
  )
}
