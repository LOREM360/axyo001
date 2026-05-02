import { useEffect, useState } from 'react'
import { useApp } from '../../context'

export function ArtistTab() {
  const { artist, updateArtist } = useApp()

  const [name, setName] = useState(artist.name)
  const [handle, setHandle] = useState(artist.handle)
  const [avatar, setAvatar] = useState(artist.avatar)
  const [agency, setAgency] = useState(artist.agency)
  const [mgrName, setMgrName] = useState(artist.manager.name)
  const [mgrPhone, setMgrPhone] = useState(artist.manager.phone)
  const [mgrEmail, setMgrEmail] = useState(artist.manager.email)
  const [saved, setSaved] = useState(false)

  useEffect(() => {
    setName(artist.name)
    setHandle(artist.handle)
    setAvatar(artist.avatar)
    setAgency(artist.agency)
    setMgrName(artist.manager.name)
    setMgrPhone(artist.manager.phone)
    setMgrEmail(artist.manager.email)
  }, [artist])

  const handleSave = () => {
    updateArtist({
      name,
      handle,
      avatar,
      agency,
      manager: { name: mgrName, phone: mgrPhone, email: mgrEmail },
    })
    setSaved(true)
    setTimeout(() => setSaved(false), 1800)
  }

  const dirty =
    name !== artist.name ||
    handle !== artist.handle ||
    avatar !== artist.avatar ||
    agency !== artist.agency ||
    mgrName !== artist.manager.name ||
    mgrPhone !== artist.manager.phone ||
    mgrEmail !== artist.manager.email

  return (
    <div className="space-y-6 max-w-3xl">
      <div>
        <h2 className="text-2xl font-bold mb-1">Profil artiste</h2>
        <p className="text-white/50 text-sm">Ces infos s'affichent dans l'app de l'artiste.</p>
      </div>

      <div className="bg-white/5 border border-white/10 rounded-2xl p-6 space-y-5">
        <div className="flex items-center gap-4">
          <div className="w-20 h-20 rounded-2xl bg-lime text-ink-950 flex items-center justify-center font-bold text-2xl">
            {avatar || name.slice(0, 2).toUpperCase()}
          </div>
          <div>
            <div className="text-xs uppercase tracking-wider text-white/50 font-bold">Identité</div>
            <div className="text-white/40 text-sm">Modifier le nom, handle, agence</div>
          </div>
        </div>

        <Field label="Nom de scène" value={name} onChange={setName} />
        <Field label="Handle" value={handle} onChange={setHandle} placeholder="@kxchr" />
        <Field label="Initiales avatar (2 lettres)" value={avatar} onChange={(v) => setAvatar(v.slice(0, 4))} />
        <Field label="Agence" value={agency} onChange={setAgency} />
      </div>

      <div className="bg-white/5 border border-white/10 rounded-2xl p-6 space-y-5">
        <div className="text-xs uppercase tracking-wider text-white/50 font-bold">Manager (contact)</div>
        <Field label="Nom" value={mgrName} onChange={setMgrName} />
        <Field label="Téléphone" value={mgrPhone} onChange={setMgrPhone} />
        <Field label="Email" value={mgrEmail} onChange={setMgrEmail} type="email" />
      </div>

      <div className="flex items-center gap-3">
        <button
          onClick={handleSave}
          disabled={!dirty}
          className="px-5 py-3 bg-lime text-ink-950 rounded-xl text-sm font-bold disabled:opacity-40 disabled:cursor-not-allowed transition"
        >
          Enregistrer
        </button>
        {saved && <span className="text-sm text-lime">✓ Synchronisé</span>}
        {dirty && !saved && <span className="text-xs text-amber-300">Modifications non enregistrées</span>}
      </div>
    </div>
  )
}

function Field({
  label,
  value,
  onChange,
  type = 'text',
  placeholder,
}: {
  label: string
  value: string
  onChange: (v: string) => void
  type?: string
  placeholder?: string
}) {
  return (
    <label className="block">
      <span className="text-[11px] uppercase tracking-wider text-white/50 font-semibold">{label}</span>
      <input
        type={type}
        value={value}
        placeholder={placeholder}
        onChange={(e) => onChange(e.target.value)}
        className="mt-1.5 w-full bg-white/[0.04] border border-white/10 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:border-lime/50"
      />
    </label>
  )
}
