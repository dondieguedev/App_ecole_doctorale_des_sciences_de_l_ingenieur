import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import api from '../lib/api'

// ─── Champs par type ──────────────────────────────────────────────────────────
// { name, label, type, required, options?, fullWidth? }

const CHAMPS_COMMUN_MASTER_DOCTORAT = [
  { name: 'civilite',       label: 'Civilité',          type: 'select', required: true,  options: ['Monsieur', 'Madame'] },
  { name: 'nom',            label: 'Nom',               type: 'text',   required: true  },
  { name: 'prenoms',        label: 'Prénoms',           type: 'text',   required: true  },
  { name: 'matricule',      label: 'Matricule',         type: 'text',   required: true  },
  { name: 'whatsapp',       label: 'N° WhatsApp',       type: 'tel',    required: true  },
  { name: 'date_naissance', label: 'Date de naissance', type: 'date',   required: true  },
  { name: 'lieu_naissance', label: 'Lieu de naissance', type: 'text',   required: true  },
  { name: 'pays_naissance', label: 'Pays de naissance', type: 'text',   required: true  },
  { name: 'specialite',     label: 'Spécialité',        type: 'text',   required: true  },
  { name: 'theme',          label: 'Thème',             type: 'text',   required: true,  fullWidth: true },
  { name: 'cote',           label: 'Cote',              type: 'text',   required: true  },
]

const CHAMPS_PAR_TYPE = {
  master: [
    ...CHAMPS_COMMUN_MASTER_DOCTORAT,
    { name: 'date_pv', label: 'Date du PV de délibération', type: 'date', required: true },
  ],
  doctorat: [
    ...CHAMPS_COMMUN_MASTER_DOCTORAT,
    { name: 'date_soutenance', label: 'Date de soutenance', type: 'date', required: true },
  ],
  mobilite: [
    { name: 'civilite',          label: 'Civilité',                        type: 'select', required: true,  options: ['Monsieur', 'Madame'] },
    { name: 'nom',               label: 'Nom',                             type: 'text',   required: true  },
    { name: 'prenoms',           label: 'Prénoms',                         type: 'text',   required: true  },
    { name: 'matricule',         label: 'Matricule',                       type: 'text',   required: true  },
    { name: 'whatsapp',          label: 'N° WhatsApp',                     type: 'tel',    required: true  },
    { name: 'annee_academique',  label: 'Année académique (ex: 2026-2027)',type: 'text',   required: true  },
    { name: 'annee_these',       label: 'Année de thèse',                  type: 'number', required: true  },
    { name: 'date_inscription',  label: 'Première inscription',            type: 'date',   required: true  },
    { name: 'directeur_nom',     label: 'Directeur de thèse',              type: 'text',   required: true  },
    { name: 'directeur_titre',   label: 'Titre du directeur',              type: 'text',   required: false },
    { name: 'programme',         label: 'Programme de bourses',            type: 'text',   required: true  },
    { name: 'projet',            label: 'Projet de recherche',             type: 'text',   required: true,  fullWidth: true },
    { name: 'universite',        label: "Université d'accueil",            type: 'text',   required: true  },
    { name: 'faculte',           label: 'Faculté',                         type: 'text',   required: false },
    { name: 'departement',       label: 'Département',                     type: 'text',   required: false },
    { name: 'centre',            label: 'Centre',                          type: 'text',   required: false },
    { name: 'pays',              label: 'Pays',                            type: 'text',   required: true  },
    { name: 'date_debut',        label: 'Début',                           type: 'date',   required: true  },
    { name: 'date_fin',          label: 'Fin',                             type: 'date',   required: true  },
  ],
}

// ─── Pièces jointes ───────────────────────────────────────────────────────────
const PIECES_MASTER_DOCTORAT = [
  { name: 'demande',           label: 'Demande manuscrite',        accept: '.pdf,.jpg,.jpeg,.png', required: true  },
  { name: 'photo',             label: "Photo d'identité",          accept: '.jpg,.jpeg,.png',      required: true  },
  { name: 'acte_naissance',    label: 'Acte de naissance',         accept: '.pdf,.jpg,.jpeg,.png', required: true  },
  { name: 'attestation_bac',   label: 'Attestation du Bac',        accept: '.pdf,.jpg,.jpeg,.png', required: true  },
  { name: 'quittance',         label: 'Quittance (5 000 FCFA)',    accept: '.pdf,.jpg,.jpeg,.png', required: true  },
  { name: 'fiche_depot',       label: 'Fiche de dépôt de mémoire',accept: '.pdf,.jpg,.jpeg,.png', required: true  },
  { name: 'fiche_correction',  label: 'Fiche de correction',       accept: '.pdf,.jpg,.jpeg,.png', required: true  },
]

const PIECES_MOBILITE = [
  { name: 'demande',          label: 'Demande manuscrite',      accept: '.pdf,.jpg,.jpeg,.png', required: true },
  { name: 'acte_naissance',   label: 'Acte de naissance',       accept: '.pdf,.jpg,.jpeg,.png', required: true },
  { name: 'attestation_bac',  label: 'Attestation du Bac',      accept: '.pdf,.jpg,.jpeg,.png', required: true },
  { name: 'quittance',        label: 'Quittance (5 000 FCFA)',  accept: '.pdf,.jpg,.jpeg,.png', required: true },
]

const TYPES = [
  { value: 'master',   label: 'Master'   },
  { value: 'doctorat', label: 'Doctorat' },
  { value: 'mobilite', label: 'Mobilité' },
]

// ─── Composant champ label ────────────────────────────────────────────────────
function FieldLabel({ label, required, error }) {
  return (
    <span className="mb-1 block text-sm font-semibold text-gray-700">
      {label}
      {required && <span className="ml-1 text-red-500">*</span>}
      {error && <span className="ml-2 text-xs font-normal text-red-600">{error}</span>}
    </span>
  )
}

const INPUT = 'w-full rounded-lg border border-gray-300 bg-white px-3 py-2.5 text-sm focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20'
const INPUT_ERR = 'w-full rounded-lg border border-red-400 bg-white px-3 py-2.5 text-sm focus:border-red-500 focus:outline-none focus:ring-2 focus:ring-red-200'

// ─── Page principale ──────────────────────────────────────────────────────────
export default function DemandeAttestation() {
  const [type, setType]         = useState('master')
  const [form, setForm]         = useState({})
  const [fichiers, setFichiers] = useState({})
  const [envoi, setEnvoi]       = useState(false)
  const [succes, setSucces]     = useState(false)
  const [erreurs, setErreurs]   = useState({})

  // Recherche auto quand le matricule est tapé (après 3 car.)
  const [recherche, setRecherche]   = useState(false)
  const [statutMatricule, setStatutMatricule] = useState(null) // null | 'trouve' | 'inconnu'

  const changerType = (val) => {
    setType(val)
    setForm({})
    setFichiers({})
    setErreurs({})
    setStatutMatricule(null)
  }

  const chercherMatricule = async (mat) => {
    if (!mat || mat.length < 3) return
    setRecherche(true)
    try {
      const { data } = await api.get(`/public/etudiant/${mat}`, { params: { type } })
      if (data.found) {
        setStatutMatricule('trouve')
        setForm((prev) => ({ ...prev, ...data.champs, matricule: mat }))
      } else {
        setStatutMatricule('inconnu')
      }
    } catch {
      setStatutMatricule('inconnu')
    } finally {
      setRecherche(false)
    }
  }

  const handleChamp = (e) => {
    const { name, value } = e.target
    setForm((prev) => ({ ...prev, [name]: value }))
    if (name === 'matricule' && value.trim().length >= 3) {
      chercherMatricule(value.trim())
    }
    if (name === 'matricule' && value.trim().length < 3) {
      setStatutMatricule(null)
    }
  }

  const handleFichier = (e) => {
    setFichiers((prev) => ({ ...prev, [e.target.name]: e.target.files[0] ?? null }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setEnvoi(true)
    setErreurs({})

    const fd = new FormData()
    fd.append('type', type)
    Object.entries(form).forEach(([k, v]) => fd.append(k, v ?? ''))
    Object.entries(fichiers).forEach(([k, v]) => v && fd.append(k, v))

    try {
      await api.post('/public/demandes', fd, {
        headers: { 'Content-Type': 'multipart/form-data' },
      })
      setSucces(true)
      window.scrollTo({ top: 0, behavior: 'smooth' })
    } catch (err) {
      const e = err.response?.data?.errors ?? {}
      setErreurs(Object.keys(e).length ? e : { _general: ['Une erreur est survenue. Veuillez réessayer.'] })
      window.scrollTo({ top: 0, behavior: 'smooth' })
    } finally {
      setEnvoi(false)
    }
  }

  const champs = CHAMPS_PAR_TYPE[type] ?? []
  const pieces = type === 'mobilite' ? PIECES_MOBILITE : PIECES_MASTER_DOCTORAT

  // ── Succès ────────────────────────────────────────────────────────────────
  if (succes) {
    return (
      <div className="mx-auto max-w-xl px-4 py-24 text-center sm:px-6">
        <div className="mb-6 inline-flex h-16 w-16 items-center justify-center rounded-full bg-green-100">
          <svg className="h-8 w-8 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
          </svg>
        </div>
        <h1 className="text-2xl font-bold text-gray-900 mb-3">Demande envoyée</h1>
        <p className="text-gray-600 mb-8">
          Votre demande a bien été reçue. Le secrétariat de l'ED-SDI la traitera dans les meilleurs délais.
        </p>
        <Link to="/services" className="rounded-lg bg-primary px-6 py-3 text-sm font-semibold text-white hover:bg-primary-dark transition-colors">
          Retour aux services
        </Link>
      </div>
    )
  }

  // ── Formulaire ────────────────────────────────────────────────────────────
  return (
    <div className="mx-auto max-w-3xl px-4 py-10 sm:px-6 lg:px-8">

      {/* Fil d'Ariane */}
      <nav className="mb-5 flex items-center gap-2 text-sm text-gray-500" aria-label="Fil d'Ariane">
        <Link to="/services" className="hover:text-primary transition-colors">Services</Link>
        <span>/</span>
        <span className="font-medium text-gray-900">Demande d'attestation de diplôme</span>
      </nav>

      <h1 className="text-2xl font-bold text-gray-900">Demande d'attestation de diplôme</h1>
      <p className="mt-2 text-sm text-gray-500">
        Saisissez votre matricule - si vous êtes déjà enregistré, les champs seront préremplis automatiquement.
        Sinon, renseignez toutes les informations vous-même.
      </p>
      <p className="mt-1 mb-8 text-sm text-gray-400">
        Les champs suivis de <span className="text-red-500 font-semibold">*</span> sont obligatoires.
      </p>

      {/* Erreur générale */}
      {erreurs._general && (
        <div className="mb-6 rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
          {erreurs._general[0]}
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-6" noValidate>

        {/* ── Bloc 1 : Type ────────────────────────────────────────────── */}
        <div className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm">
          <label className="block">
            <FieldLabel label="Type d'attestation" required />
            <select
              value={type}
              onChange={(e) => changerType(e.target.value)}
              className={INPUT}
            >
              {TYPES.map(({ value, label }) => (
                <option key={value} value={value}>{label}</option>
              ))}
            </select>
          </label>
        </div>

        {/* ── Bloc 2 : Informations ─────────────────────────────────────── */}
        <div className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm">
          <h2 className="mb-1 text-base font-bold text-gray-900">
            Informations {type === 'mobilite' ? 'Mobilité' : type === 'doctorat' ? 'Doctorat' : 'Master'}
          </h2>

          {/* Statut matricule */}
          {recherche && (
            <p className="mb-4 text-xs text-gray-400 italic">Recherche en cours…</p>
          )}
          {!recherche && statutMatricule === 'trouve' && (
            <p className="mb-4 rounded-lg border border-green-200 bg-green-50 px-3 py-2 text-sm text-green-700">
              Étudiant trouvé - champs préremplis automatiquement.
            </p>
          )}
          {!recherche && statutMatricule === 'inconnu' && (
            <p className="mb-4 rounded-lg border border-amber-200 bg-amber-50 px-3 py-2 text-sm text-amber-700">
              Matricule non trouvé - renseignez toutes les informations ci-dessous.
            </p>
          )}

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            {champs.map(({ name, label, type: ftype, required, options, fullWidth }) => (
              <div key={name} className={fullWidth ? 'sm:col-span-2' : ''}>
                <label className="block">
                  <FieldLabel label={label} required={required} error={erreurs[name]?.[0]} />
                  {ftype === 'select' ? (
                    <select
                      name={name}
                      value={form[name] ?? ''}
                      onChange={handleChamp}
                      required={required}
                      className={erreurs[name] ? INPUT_ERR : INPUT}
                    >
                      <option value="">- Choisir -</option>
                      {options.map((o) => <option key={o} value={o}>{o}</option>)}
                    </select>
                  ) : (
                    <input
                      type={ftype}
                      name={name}
                      value={form[name] ?? ''}
                      onChange={handleChamp}
                      required={required}
                      placeholder={
                        name === 'matricule'  ? 'Ex : 12AB3456' :
                        name === 'whatsapp'   ? 'Ex : +22997000000' :
                        name === 'annee_academique' ? 'Ex : 2026-2027' : ''
                      }
                      className={erreurs[name] ? INPUT_ERR : INPUT}
                    />
                  )}
                </label>
              </div>
            ))}
          </div>
        </div>

        {/* ── Bloc 3 : Pièces jointes ───────────────────────────────────── */}
        <div className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm">
          <h2 className="text-base font-bold text-gray-900 mb-1">Pièces jointes</h2>
          <p className="mb-4 text-xs text-gray-500">Formats acceptés : PDF, JPG, PNG - 5 Mo max par fichier.</p>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            {pieces.map(({ name, label, accept, required }) => (
              <div key={name}>
                <FieldLabel label={label} required={required} error={erreurs[name]?.[0]} />
                <input
                  type="file"
                  name={name}
                  accept={accept}
                  required={required}
                  onChange={handleFichier}
                  className={[
                    'block w-full rounded-lg border bg-white text-sm',
                    erreurs[name] ? 'border-red-400' : 'border-gray-300',
                    'file:mr-3 file:rounded-l-lg file:border-0',
                    'file:bg-primary/10 file:px-3 file:py-2.5',
                    'file:text-sm file:font-semibold file:text-primary',
                    'hover:file:bg-primary/20 cursor-pointer',
                  ].join(' ')}
                />
                {fichiers[name] && (
                  <p className="mt-1 truncate text-xs text-gray-400">{fichiers[name].name}</p>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* ── Actions ───────────────────────────────────────────────────── */}
        <div className="flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
          <Link
            to="/services"
            className="rounded-lg border border-gray-300 px-5 py-2.5 text-center text-sm font-semibold text-gray-700 hover:bg-gray-50 transition-colors"
          >
            Annuler
          </Link>
          <button
            type="submit"
            disabled={envoi}
            className="rounded-lg bg-primary px-5 py-2.5 text-sm font-semibold text-white hover:bg-primary-dark disabled:opacity-60 transition-colors"
          >
            {envoi ? 'Envoi en cours…' : 'Soumettre la demande'}
          </button>
        </div>

      </form>
    </div>
  )
}
