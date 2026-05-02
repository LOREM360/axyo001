import { useState } from 'react'
import { useApp } from '../context'
import { Overview } from './manager/Overview'
import { EventsTab } from './manager/EventsTab'
import { ArtistTab } from './manager/ArtistTab'
import { FinancesTab } from './manager/FinancesTab'
import { MessagesTab } from './manager/MessagesTab'
import { CalendarTab } from './manager/CalendarTab'
import { AdvanceForm } from '../components/AdvanceForm'
import {
  IconCalendar,
  IconCash,
  IconChat,
  IconGrid,
  IconHome,
  IconUser,
  IconUsers,
} from '../components/Icons'

type TabKey = 'overview' | 'events' | 'calendar' | 'finances' | 'artist' | 'messages' | 'advance'

const NAV: { key: TabKey; label: string; Icon: (p: { width?: number; height?: number }) => JSX.Element }[] = [
  { key: 'overview', label: 'Vue d\'ensemble', Icon: IconHome },
  { key: 'events', label: 'Événements', Icon: IconGrid },
  { key: 'calendar', label: 'Calendrier', Icon: IconCalendar },
  { key: 'finances', label: 'Finances', Icon: IconCash },
  { key: 'artist', label: 'Artiste', Icon: IconUser },
  { key: 'messages', label: 'Messages', Icon: IconChat },
  { key: 'advance', label: 'Promoters', Icon: IconUsers },
]

export function Dashboard({ onOpenPromoterForm }: { onOpenPromoterForm: (id: string) => void }) {
  const { artist, user, logout, loading, syncError, resetAndReseed } = useApp()
  const [tab, setTab] = useState<TabKey>('overview')

  return (
    <div className="flex-1 flex min-h-screen bg-ink-950 text-white overflow-hidden border-r border-white/10">
      {/* Sidebar */}
      <aside className="w-[240px] shrink-0 bg-ink-950 border-r border-white/5 flex flex-col">
        <div className="px-5 py-5 border-b border-white/5">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-lime text-ink-950 flex items-center justify-center font-bold">M</div>
            <div className="min-w-0">
              <div className="text-[13px] font-bold truncate">AXYO Manager</div>
              <div className="text-[11px] text-white/50 truncate">{artist.name} Tour</div>
            </div>
          </div>
        </div>

        <nav className="flex-1 overflow-y-auto p-3 space-y-1">
          {NAV.map(({ key, label, Icon }) => (
            <button
              key={key}
              onClick={() => setTab(key)}
              className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-semibold transition ${
                tab === key
                  ? 'bg-lime text-ink-950'
                  : 'text-white/70 hover:text-white hover:bg-white/5'
              }`}
            >
              <Icon width={18} height={18} />
              <span>{label}</span>
            </button>
          ))}
        </nav>

        <div className="p-3 border-t border-white/5 space-y-2">
          <div className="px-3 py-2 rounded-lg bg-white/[0.03] border border-white/5">
            <div className="text-[10px] uppercase font-bold text-white/40 tracking-wider">Connecté</div>
            <div className="text-[12px] font-semibold mt-0.5 truncate">{user?.name || 'Manager'}</div>
          </div>
          <button
            onClick={() => {
              if (confirm('Réinitialiser toutes les données ? (cela supprimera les modifications)')) {
                resetAndReseed()
              }
            }}
            className="w-full text-left px-3 py-2 rounded-lg text-[11px] font-semibold text-white/40 hover:text-white/70 hover:bg-white/5"
          >
            Réinitialiser le seed
          </button>
          <button
            onClick={logout}
            className="w-full text-left px-3 py-2 rounded-lg text-[12px] font-semibold text-white/60 hover:text-white hover:bg-white/5"
          >
            Se déconnecter
          </button>
        </div>
      </aside>

      {/* Main */}
      <div className="flex-1 flex flex-col min-w-0">
        <header className="h-[60px] border-b border-white/10 px-6 flex items-center justify-between shrink-0">
          <div className="text-sm font-bold capitalize">{NAV.find((n) => n.key === tab)?.label}</div>
          <div className="flex items-center gap-3">
            {loading && <span className="text-[11px] text-white/40">Synchronisation…</span>}
            {!loading && (
              <span className="flex items-center gap-1.5 text-[11px] text-lime">
                <span className="w-1.5 h-1.5 rounded-full bg-lime animate-pulse" />
                Live Firestore
              </span>
            )}
          </div>
        </header>

        {syncError && (
          <div className="mx-6 mt-4 rounded-xl border border-red-500/30 bg-red-500/5 p-3 text-xs text-red-300">
            <strong>Erreur Firestore :</strong> {syncError}
            <div className="mt-1 text-red-300/70">
              Vérifie tes règles Firestore (Console → Firestore → Règles) et que la base est créée.
            </div>
          </div>
        )}

        <div className="flex-1 overflow-auto bg-ink-900 p-6">
          {tab === 'overview' && <Overview />}
          {tab === 'events' && <EventsTab />}
          {tab === 'calendar' && <CalendarTab />}
          {tab === 'finances' && <FinancesTab />}
          {tab === 'artist' && <ArtistTab />}
          {tab === 'messages' && <MessagesTab />}
          {tab === 'advance' && <AdvanceForm onOpenForm={onOpenPromoterForm} />}
        </div>
      </div>
    </div>
  )
}
