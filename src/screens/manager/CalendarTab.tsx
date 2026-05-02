import { useMemo, useState } from 'react'
import { useApp } from '../../context'
import { Event } from '../../types'
import { fmtMoney } from '../../utils'
import { EditEventPanel } from '../../components/EditEventPanel'

export function CalendarTab() {
  const { events } = useApp()
  const [cursor, setCursor] = useState(() => {
    const next = events.find((e) => new Date(e.date) >= new Date())
    if (next) return next.date.slice(0, 7)
    return new Date().toISOString().slice(0, 7)
  })
  const [editingId, setEditingId] = useState<string | null>(null)

  const [year, month] = cursor.split('-').map(Number)

  const monthEvents = useMemo(
    () =>
      events.filter((e) => {
        const d = new Date(e.date)
        return d.getFullYear() === year && d.getMonth() + 1 === month
      }),
    [events, year, month],
  )

  const monthRevenue = monthEvents.reduce((s, e) => s + e.deal.net, 0)

  const grid = useMemo(() => {
    const firstDay = new Date(year, month - 1, 1)
    const lastDay = new Date(year, month, 0)
    const startWeekday = (firstDay.getDay() + 6) % 7 // Monday-first
    const days: { date: Date | null; events: Event[] }[] = []
    for (let i = 0; i < startWeekday; i++) days.push({ date: null, events: [] })
    for (let d = 1; d <= lastDay.getDate(); d++) {
      const date = new Date(year, month - 1, d)
      const dayEvents = monthEvents.filter((e) => {
        const ed = new Date(e.date)
        return ed.getDate() === d
      })
      days.push({ date, events: dayEvents })
    }
    while (days.length % 7 !== 0) days.push({ date: null, events: [] })
    return days
  }, [year, month, monthEvents])

  const navigate = (delta: number) => {
    const d = new Date(year, month - 1 + delta, 1)
    setCursor(`${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}`)
  }

  const monthName = new Date(year, month - 1, 1).toLocaleDateString('fr-FR', { month: 'long', year: 'numeric' })

  return (
    <div className="space-y-5">
      <div className="flex items-center justify-between flex-wrap gap-3">
        <div>
          <h2 className="text-2xl font-bold mb-1">Calendrier</h2>
          <p className="text-white/50 text-sm">
            {monthEvents.length} dates · {fmtMoney(monthRevenue)} net
          </p>
        </div>
        <div className="flex items-center gap-2">
          <button onClick={() => navigate(-1)} className="w-9 h-9 rounded-lg bg-white/5 border border-white/10 hover:bg-white/10">
            ‹
          </button>
          <span className="text-sm font-bold capitalize min-w-[140px] text-center">{monthName}</span>
          <button onClick={() => navigate(1)} className="w-9 h-9 rounded-lg bg-white/5 border border-white/10 hover:bg-white/10">
            ›
          </button>
        </div>
      </div>

      <div className="bg-white/5 border border-white/10 rounded-2xl overflow-hidden">
        <div className="grid grid-cols-7 text-[11px] uppercase font-bold tracking-wider text-white/40 border-b border-white/10">
          {['Lun', 'Mar', 'Mer', 'Jeu', 'Ven', 'Sam', 'Dim'].map((d) => (
            <div key={d} className="px-3 py-2 text-center">
              {d}
            </div>
          ))}
        </div>
        <div className="grid grid-cols-7">
          {grid.map((cell, i) => (
            <div
              key={i}
              className={`min-h-[100px] border-r border-b border-white/5 p-2 ${
                cell.date ? '' : 'bg-white/[0.02]'
              }`}
            >
              {cell.date && (
                <>
                  <div className="text-[11px] font-semibold text-white/50 mb-1">{cell.date.getDate()}</div>
                  <div className="space-y-1">
                    {cell.events.map((e) => (
                      <button
                        key={e.id}
                        onClick={() => setEditingId(e.id)}
                        className={`w-full text-left text-[11px] px-2 py-1 rounded truncate transition hover:scale-[1.02] ${
                          e.status === 'confirmed'
                            ? 'bg-lime/15 text-lime border border-lime/20'
                            : e.status === 'cancelled'
                              ? 'bg-red-500/15 text-red-300 border border-red-500/20'
                              : 'bg-amber-500/15 text-amber-300 border border-amber-500/20'
                        }`}
                      >
                        <span className="font-bold">{e.venue.city}</span> · {e.title}
                      </button>
                    ))}
                  </div>
                </>
              )}
            </div>
          ))}
        </div>
      </div>

      {editingId && <EditEventPanel eventId={editingId} onClose={() => setEditingId(null)} />}
    </div>
  )
}
