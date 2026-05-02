import { useMemo } from 'react'
import { useApp } from '../context'
import { fmtDate, fmtMoney, fmtTime } from '../utils'
import { IconBell, IconCash, IconChevron, IconGrid, IconPin, IconPlane, IconSearch } from '../components/Icons'
import { ShowStatusPill } from '../components/Pills'

export function Home({ onOpenEvent, onTab }: { onOpenEvent: (id: string) => void; onTab: (t: any) => void }) {
  const { events, artist, loading } = useApp()
  const today = new Date('2026-05-01')

  const upcoming = useMemo(
    () => events.filter(e => new Date(e.date) >= today).sort((a, b) => +new Date(a.date) - +new Date(b.date)),
    [events]
  )
  const next = upcoming[0]

  const monthEvents = events.filter(e => e.date.startsWith('2026-06'))
  const monthRevenue = monthEvents.reduce((s, e) => s + e.deal.net, 0)
  const overduePay = events.flatMap(e => e.payments).filter(p => p.status === 'overdue').length
  const pendingPay = events.flatMap(e => e.payments).filter(p => p.status === 'pending').length

  const countries = new Set(events.map(e => e.venue.country)).size
  const totalShows = events.length
  const soldOut = events.filter(e => e.soldOut).length

  if (loading || events.length === 0) {
    return (
      <div className="scroll-area px-5 pb-6 pt-6">
        <div className="text-[26px] font-bold mb-1">Salut, {artist.name}</div>
        <div className="text-[13px] text-white/50 mb-6">{loading ? 'Synchronisation…' : 'Aucun show pour le moment.'}</div>
        <div className="card p-5 animate-pulse">
          <div className="h-3 w-24 bg-white/10 rounded mb-2" />
          <div className="h-5 w-48 bg-white/10 rounded mb-4" />
          <div className="h-20 bg-white/5 rounded" />
        </div>
      </div>
    )
  }

  if (!next) {
    return (
      <div className="scroll-area px-5 pb-6 pt-6">
        <h1 className="text-[26px] font-bold">Salut, {artist.name}</h1>
        <p className="text-[13px] text-white/50 mt-1">Aucun show à venir.</p>
        <div className="card p-5 mt-5">
          <div className="text-[11px] uppercase tracking-wider text-lime font-bold mb-1">Tour 26</div>
          <div className="text-[18px] font-bold">{totalShows} dates totales</div>
          <div className="text-[13px] text-white/50 mt-1">{countries} pays · {soldOut} sold out</div>
        </div>
      </div>
    )
  }

  const nextVenue = next.venue

  return (
    <div className="scroll-area px-5 pb-6">
      <div className="flex items-center justify-between pt-2 pb-4">
        <div>
          <div className="flex items-center gap-1.5 text-[12px] text-white/55">
            <IconPin width={13} height={13} /> En tournée mondiale
          </div>
          <h1 className="text-[26px] font-bold mt-0.5">Salut, {artist.name}</h1>
        </div>
        <div className="flex items-center gap-2">
          <button className="icon-btn relative">
            <IconBell width={18} height={18} />
            <span className="absolute top-2 right-2 w-2 h-2 bg-lime rounded-full" />
          </button>
          <button className="icon-btn"><IconGrid width={18} height={18} /></button>
        </div>
      </div>

      <div className="card overflow-hidden mb-5 p-5 bg-gradient-to-br from-lime/20 via-ink-800 to-ink-900 border border-lime/10">
        <div className="flex items-start justify-between">
          <div>
            <div className="text-[11px] uppercase tracking-[0.18em] text-lime font-bold mb-1">Tour 26</div>
            <div className="text-[20px] font-bold">{totalShows} dates confirmées</div>
            <div className="text-[13px] text-white/50 mt-1">{countries} pays · {soldOut} sold out</div>
          </div>
        </div>
      </div>

      <button onClick={() => onTab('calendar')} className="w-full flex items-center gap-3 bg-ink-700/70 border border-white/5 rounded-full px-4 py-3 mb-5">
        <IconSearch width={17} height={17} className="text-white/50" />
        <span className="text-[14px] text-white/45 flex-1 text-left">Cherche un show, une ville, un paiement…</span>
      </button>

      <div className="card overflow-hidden mb-5">
        <div className="px-5 pt-5 pb-3 flex items-start justify-between">
          <div className="min-w-0 pr-2">
            <div className="text-[11px] uppercase tracking-wider text-lime font-semibold mb-1.5">Prochain show — {Math.round((+new Date(next.date) - +today) / 86400000)} jours</div>
            <h2 className="text-[22px] font-bold leading-tight truncate">{next.title}</h2>
            <div className="flex items-center gap-1.5 text-[13px] text-white/60 mt-1">
              <IconPin width={13} height={13} /> {nextVenue.city}, {nextVenue.country} · {nextVenue.capacity.toLocaleString('fr-FR')} pax
            </div>
          </div>
          <div className="flex flex-col items-end gap-1.5 shrink-0">
            <ShowStatusPill status={next.status} />
            {next.soldOut && <span className="pill bg-lime/15 text-lime">Sold out</span>}
          </div>
        </div>

        <div className="mx-5 mt-3 mb-4 bg-lime rounded-2xl p-4 text-ink-950">
          <div className="flex items-center justify-between">
            <div>
              <div className="text-[11px] font-bold uppercase tracking-wider opacity-70">{fmtDate(next.date, { weekday: 'long', day: '2-digit', month: 'long' })}</div>
              <div className="text-[28px] font-bold leading-none mt-1">{fmtTime(next.date)}</div>
              <div className="text-[12px] opacity-70 mt-0.5">Doors {next.doors} · Set {next.setTime}</div>
            </div>
            <div className="text-right">
              <div className="text-[11px] font-bold uppercase tracking-wider opacity-70">Cachet net</div>
              <div className="text-[22px] font-bold leading-none mt-1">{fmtMoney(next.deal.net, next.deal.currency)}</div>
            </div>
          </div>
        </div>

        <button onClick={() => onOpenEvent(next.id)} className="w-full px-5 py-4 flex items-center justify-between border-t border-white/5 active:bg-white/[0.03]">
          <span className="text-[14px] font-semibold">Ouvrir la fiche show</span>
          <IconChevron width={18} height={18} />
        </button>
      </div>

      <div className="grid grid-cols-2 gap-3 mb-5">
        <button onClick={() => onTab('finance')} className="card-soft p-4 text-left active:scale-[0.98] transition">
          <div className="flex items-center justify-between">
            <div className="w-9 h-9 rounded-full bg-lime/15 flex items-center justify-center text-lime">
              <IconCash width={17} height={17} />
            </div>
            {overduePay > 0 && <span className="pill bg-red-400/15 text-red-300">{overduePay} retard</span>}
          </div>
          <div className="text-[11px] uppercase tracking-wider text-white/50 mt-3 font-semibold">Net juin 2026</div>
          <div className="text-[20px] font-bold mt-0.5">{fmtMoney(monthRevenue)}</div>
          <div className="text-[11px] text-white/45 mt-1">{pendingPay} paiement{pendingPay > 1 ? 's' : ''} en attente</div>
        </button>

        <button onClick={() => onOpenEvent(next.id)} className="card-soft p-4 text-left active:scale-[0.98] transition">
          <div className="w-9 h-9 rounded-full bg-lime/15 flex items-center justify-center text-lime">
            <IconPlane width={17} height={17} />
          </div>
          <div className="text-[11px] uppercase tracking-wider text-white/50 mt-3 font-semibold">Voyage prochain</div>
          <div className="text-[15px] font-bold mt-0.5 leading-tight truncate">
            {next.tickets[0] ? `${next.tickets[0].from} → ${next.tickets[0].to}` : '—'}
          </div>
          <div className="text-[11px] text-white/45 mt-1">
            {next.tickets[0]?.depart ? `${fmtDate(next.tickets[0].depart, { day: '2-digit', month: 'short' })} · ${fmtTime(next.tickets[0].depart)}` : 'Pas encore réservé'}
          </div>
        </button>
      </div>

      <div className="flex items-center justify-between mb-3">
        <h3 className="text-[15px] font-bold">À venir</h3>
        <button onClick={() => onTab('calendar')} className="text-[12px] text-lime font-semibold">Tour complet</button>
      </div>

      <div className="space-y-2.5">
        {upcoming.slice(1, 6).map(ev => {
          const v = ev.venue
          const overdue = ev.payments.some(p => p.status === 'overdue')
          return (
            <button key={ev.id} onClick={() => onOpenEvent(ev.id)} className="w-full card-soft p-3.5 flex items-center gap-3 active:bg-white/[0.05] transition">
              <div className="w-12 h-12 rounded-xl bg-ink-700 flex flex-col items-center justify-center shrink-0">
                <span className="text-[10px] uppercase font-bold text-lime">{fmtDate(ev.date, { month: 'short' })}</span>
                <span className="text-[18px] font-bold leading-none">{fmtDate(ev.date, { day: '2-digit' })}</span>
              </div>
              <div className="flex-1 min-w-0 text-left">
                <div className="font-semibold text-[14px] truncate">{ev.title}</div>
                <div className="text-[12px] text-white/50 truncate">{v.city} · {v.capacity.toLocaleString('fr-FR')} pax · {fmtMoney(ev.deal.guarantee, ev.deal.currency)}</div>
              </div>
              <div className="flex flex-col items-end gap-1">
                {ev.soldOut ? <span className="pill bg-lime/15 text-lime">Sold out</span> : <ShowStatusPill status={ev.status} />}
                {overdue && <span className="pill bg-red-400/15 text-red-300 text-[10px]">retard</span>}
              </div>
            </button>
          )
        })}
      </div>
    </div>
  )
}
