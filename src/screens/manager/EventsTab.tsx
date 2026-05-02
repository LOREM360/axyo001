import { useMemo, useState } from 'react'
import { useApp } from '../../context'
import { Event } from '../../types'
import { fmtMoney } from '../../utils'
import { EditEventPanel } from '../../components/EditEventPanel'
import { AddEventForm } from '../../components/AddEventForm'

type Filter = 'all' | 'confirmed' | 'hold' | 'past'

export function EventsTab() {
  const { events, deleteEvent } = useApp()
  const [filter, setFilter] = useState<Filter>('all')
  const [search, setSearch] = useState('')
  const [editingId, setEditingId] = useState<string | null>(null)
  const [showAdd, setShowAdd] = useState(false)

  const today = new Date()

  const filtered = useMemo(() => {
    let list = events
    if (filter === 'confirmed') list = list.filter((e) => e.status === 'confirmed' && new Date(e.date) >= today)
    else if (filter === 'hold') list = list.filter((e) => e.status === 'hold' || e.status === 'option')
    else if (filter === 'past') list = list.filter((e) => new Date(e.date) < today)

    if (search.trim()) {
      const q = search.toLowerCase()
      list = list.filter(
        (e) =>
          e.title.toLowerCase().includes(q) ||
          e.venue.city.toLowerCase().includes(q) ||
          e.venue.country.toLowerCase().includes(q),
      )
    }
    return list
  }, [events, filter, search])

  const handleDelete = (id: string, title: string) => {
    if (confirm(`Supprimer l'événement "${title}" ?`)) {
      deleteEvent(id)
    }
  }

  return (
    <div className="space-y-5">
      <div className="flex items-center justify-between flex-wrap gap-3">
        <div>
          <h2 className="text-2xl font-bold mb-1">Événements</h2>
          <p className="text-white/50 text-sm">{filtered.length} dates · clique pour éditer</p>
        </div>
        <button
          onClick={() => setShowAdd(true)}
          className="px-4 py-2 bg-lime text-ink-950 rounded-xl text-sm font-bold hover:opacity-90 transition"
        >
          + Nouvelle date
        </button>
      </div>

      <div className="flex items-center gap-3 flex-wrap">
        <div className="flex items-center gap-1 bg-white/5 border border-white/10 rounded-xl p-1">
          {(['all', 'confirmed', 'hold', 'past'] as Filter[]).map((f) => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition ${
                filter === f ? 'bg-lime text-ink-950' : 'text-white/70 hover:text-white'
              }`}
            >
              {f === 'all' ? 'Tous' : f === 'confirmed' ? 'Confirmés' : f === 'hold' ? 'Hold/Option' : 'Passés'}
            </button>
          ))}
        </div>
        <input
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Rechercher par titre, ville, pays…"
          className="flex-1 min-w-[200px] bg-white/5 border border-white/10 rounded-xl px-4 py-2 text-sm focus:outline-none focus:border-lime/50"
        />
      </div>

      <div className="bg-white/5 border border-white/10 rounded-2xl overflow-hidden">
        <table className="w-full text-left text-[13px]">
          <thead className="bg-white/5 text-white/50">
            <tr>
              <th className="px-4 py-3 font-semibold">Date</th>
              <th className="px-4 py-3 font-semibold">Événement</th>
              <th className="px-4 py-3 font-semibold hidden md:table-cell">Ville / Pays</th>
              <th className="px-4 py-3 font-semibold hidden lg:table-cell">Capacité</th>
              <th className="px-4 py-3 font-semibold">Cachet</th>
              <th className="px-4 py-3 font-semibold">Statut</th>
              <th className="px-4 py-3 font-semibold text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-white/5">
            {filtered.map((e) => (
              <EventRow key={e.id} event={e} onEdit={() => setEditingId(e.id)} onDelete={() => handleDelete(e.id, e.title)} />
            ))}
            {filtered.length === 0 && (
              <tr>
                <td colSpan={7} className="px-4 py-12 text-center text-white/40 text-sm">
                  Aucun événement.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {editingId && <EditEventPanel eventId={editingId} onClose={() => setEditingId(null)} />}
      {showAdd && <AddEventForm onClose={() => setShowAdd(false)} />}
    </div>
  )
}

function EventRow({ event, onEdit, onDelete }: { event: Event; onEdit: () => void; onDelete: () => void }) {
  const statusClass =
    event.status === 'confirmed'
      ? 'bg-lime/20 text-lime'
      : event.status === 'cancelled'
        ? 'bg-red-500/20 text-red-400'
        : 'bg-amber-500/20 text-amber-300'

  return (
    <tr className="hover:bg-white/[0.03] transition">
      <td className="px-4 py-3 whitespace-nowrap">{new Date(event.date).toLocaleDateString('fr-FR', { day: '2-digit', month: 'short', year: '2-digit' })}</td>
      <td className="px-4 py-3 font-semibold">
        <button onClick={onEdit} className="hover:text-lime transition text-left">
          {event.title}
        </button>
        {event.soldOut && <span className="ml-2 text-[10px] uppercase text-lime font-bold">Sold out</span>}
      </td>
      <td className="px-4 py-3 text-white/70 hidden md:table-cell whitespace-nowrap">
        {event.venue.city}, {event.venue.countryCode}
      </td>
      <td className="px-4 py-3 text-white/70 hidden lg:table-cell">{event.venue.capacity.toLocaleString('fr-FR')}</td>
      <td className="px-4 py-3 font-medium whitespace-nowrap">{fmtMoney(event.deal.guarantee, event.deal.currency)}</td>
      <td className="px-4 py-3">
        <span className={`px-2 py-1 rounded text-[11px] font-bold uppercase whitespace-nowrap ${statusClass}`}>
          {event.status}
        </span>
      </td>
      <td className="px-4 py-3 text-right">
        <button onClick={onEdit} className="text-xs font-semibold text-white/70 hover:text-lime mr-3">
          Éditer
        </button>
        <button onClick={onDelete} className="text-xs font-semibold text-white/40 hover:text-red-400">
          Supprimer
        </button>
      </td>
    </tr>
  )
}
