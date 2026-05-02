import { useApp } from '../context'
import { useState } from 'react'
import { IconBell, IconCash, IconChevron, IconDoc, IconMap, IconPin, IconShield, IconUsers } from '../components/Icons'

const sections: { icon: any; label: string; sub?: string; tone?: string }[] = [
  { icon: IconPin, label: 'Mes adresses', sub: 'Domicile, hôtel récurrent' },
  { icon: IconCash, label: 'Comptes & virements', sub: 'IBAN FR76… · Société' },
  { icon: IconDoc, label: 'Documents fiscaux', sub: 'A1, RCS, K-Bis' },
  { icon: IconUsers, label: 'Équipe & partage', sub: 'Manager, FOH, tour manager' },
  { icon: IconMap, label: 'Mes venues favorites' },
  { icon: IconBell, label: 'Notifications' },
  { icon: IconShield, label: 'Sécurité & confidentialité' }
]

export function Profile() {
  const { artist, logout } = useApp()
  const [sheet, setSheet] = useState<string | null>(null)
  return (
    <div className="screen">
      <div className="px-5 pt-3 pb-3">
        <div className="text-[11px] uppercase tracking-wider text-white/45 font-semibold">Profil</div>
      </div>

      <div className="scroll-area px-5 pb-4">
        <div className="card overflow-hidden mb-4 anim-in">
          <div className="bg-lime text-ink-950 p-5 flex items-center gap-4">
            <div className="w-14 h-14 rounded-full bg-ink-950 text-lime flex items-center justify-center text-[18px] font-bold">{artist.avatar}</div>
            <div className="flex-1 min-w-0">
              <div className="text-[18px] font-bold leading-tight">{artist.name}</div>
              <div className="text-[12px] opacity-70">{artist.handle} · {artist.agency}</div>
            </div>
          </div>
          <div className="grid grid-cols-3 divide-x divide-white/5">
            <Stat label="Shows 26" value="14" />
            <Stat label="Pays" value="7" />
            <Stat label="Capacité moy." value="4.2k" />
          </div>
        </div>

        <div className="card-soft mb-4 p-4">
          <div className="text-[11px] uppercase tracking-wider text-white/55 font-semibold mb-3">Manager</div>
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-ink-700 flex items-center justify-center text-[13px] font-semibold">{artist.manager.name.split(' ').map(s=>s[0]).join('')}</div>
            <div className="flex-1 min-w-0">
              <div className="text-[14px] font-semibold truncate">{artist.manager.name}</div>
              <div className="text-[11px] text-white/50 truncate">{artist.manager.email}</div>
            </div>
          </div>
        </div>

        <div className="card-soft overflow-hidden">
          {sections.map((s, i) => {
            const Icon = s.icon
            return (
              <button key={i} onClick={() => setSheet(s.label)} className="w-full flex items-center gap-3 px-4 py-3.5 active:bg-white/[0.04] border-b last:border-b-0 border-white/5">
                <div className="w-9 h-9 rounded-xl bg-ink-700 flex items-center justify-center text-lime"><Icon width={16} height={16} /></div>
                <div className="flex-1 min-w-0 text-left">
                  <div className="text-[13.5px] font-semibold">{s.label}</div>
                  {s.sub && <div className="text-[11px] text-white/45 truncate">{s.sub}</div>}
                </div>
                <IconChevron width={16} height={16} className="text-white/30" />
              </button>
            )
          })}
        </div>

        <button onClick={() => logout()} className="w-full mt-4 btn-ghost text-[13px] py-3 text-red-300">Se déconnecter</button>
        <div className="text-center text-[10px] text-white/30 mt-4">AXYO · Booking OS · v0.1</div>
      </div>

      {sheet && (
        <div className="absolute inset-0 z-30">
          <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={() => setSheet(null)} />
          <div className="absolute bottom-0 left-0 right-0 bg-ink-800 rounded-t-3xl border-t border-white/5 max-h-[85%] flex flex-col anim-in">
            <div className="flex flex-col items-center pt-2.5 pb-1">
              <div className="w-10 h-1 bg-white/15 rounded-full" />
            </div>
            <div className="px-5 py-3 flex items-center justify-between border-b border-white/5">
              <h3 className="text-[16px] font-bold">{sheet}</h3>
              <button onClick={() => setSheet(null)} className="text-[13px] text-lime font-semibold">Fermer</button>
            </div>
            <div className="overflow-y-auto px-5 py-10 text-center text-white/50 text-[13px]" style={{ scrollbarWidth: 'none' }}>
              Interface pour : <span className="font-bold text-white/80">{sheet}</span>
              <br/><br/>
              (En cours de construction)
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <div className="p-3 text-center">
      <div className="text-[10px] uppercase tracking-wider text-white/45 font-semibold">{label}</div>
      <div className="text-[16px] font-bold mt-0.5">{value}</div>
    </div>
  )
}
