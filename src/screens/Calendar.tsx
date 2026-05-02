import { useMemo, useState } from 'react'
import { useApp } from '../context'
import { fmtMoney } from '../utils'
import { IconChevron, IconPlus } from '../components/Icons'
import { ShowStatusPill, PaymentPill } from '../components/Pills'

const monthNames = ['Janvier', 'Février', 'Mars', 'Avril', 'Mai', 'Juin', 'Juillet', 'Août', 'Septembre', 'Octobre', 'Novembre', 'Décembre']

export function Calendar({ onOpenEvent }: { onOpenEvent: (id: string) => void }) {
  const { events } = useApp()
  const firstEventDate = useMemo(() => {
    const future = events.filter(e => new Date(e.date) >= new Date('2026-05-01'))
    return future.length ? new Date(future[0].date) : new Date()
  }, [events])

  const [cursor, setCursor] = useState(new Date(firstEventDate.getFullYear(), firstEventDate.getMonth(), 1))
  const [selected, setSelected] = useState<string | null>(firstEventDate.toISOString().slice(0, 10))

  const grid = useMemo(() => buildGrid(cursor), [cursor])
  const monthEvents = events.filter(e => {
    const d = new Date(e.date)
    return d.getMonth() === cursor.getMonth() && d.getFullYear() === cursor.getFullYear()
  })
  const eventsByDay = monthEvents.reduce<Record<string, typeof events>>((acc, e) => {
    const k = e.date.slice(0, 10)
    ;(acc[k] ||= []).push(e)
    return acc
  }, {})

  const dayEvents = selected ? (eventsByDay[selected] || []) : []
  const monthCount = monthEvents.length
  const monthRevenue = monthEvents.reduce((s, e) => s + e.deal.net, 0)

  return (
    <div className="screen">
      <div className="px-5 pt-3 pb-2 flex items-center justify-between">
        <div>
          <div className="text-[11px] uppercase tracking-wider text-white/45 font-semibold">Tour</div>
          <h1 className="text-[24px] font-bold">{monthNames[cursor.getMonth()]} {cursor.getFullYear()}</h1>
          {monthCount > 0 && (
            <div className="text-[11px] text-white/45 mt-0.5">{monthCount} dates · {fmtMoney(monthRevenue)} net</div>
          )}
        </div>
        <div className="flex items-center gap-2">
          <button onClick={() => setCursor(new Date(cursor.getFullYear(), cursor.getMonth() - 1, 1))} className="icon-btn rotate-180"><IconChevron width={16} height={16} /></button>
          <button onClick={() => setCursor(new Date(cursor.getFullYear(), cursor.getMonth() + 1, 1))} className="icon-btn"><IconChevron width={16} height={16} /></button>
          <button className="icon-btn bg-lime text-ink-950 border-lime"><IconPlus width={16} height={16} /></button>
        </div>
      </div>

      <div className="px-5 mt-2">
        <div className="grid grid-cols-7 gap-1 text-center text-[10px] uppercase tracking-wider text-white/40 font-semibold mb-1.5">
          {['L', 'M', 'M', 'J', 'V', 'S', 'D'].map((d, i) => <div key={i}>{d}</div>)}
        </div>
        <div className="grid grid-cols-7 gap-1">
          {grid.map((d, i) => {
            if (!d) return <div key={i} />
            const k = isoDate(d)
            const has = eventsByDay[k]
            const sel = k === selected
            const inMonth = d.getMonth() === cursor.getMonth()
            const today = isoDate(new Date('2026-05-01')) === k
            return (
              <button
                key={i}
                onClick={() => setSelected(k)}
                className={`aspect-square rounded-xl flex flex-col items-center justify-center relative text-[13px] font-semibold transition
                  ${sel ? 'bg-lime text-ink-950' : has ? 'bg-ink-700/70 text-white' : 'text-white/55'}
                  ${!inMonth ? 'opacity-30' : ''}
                  ${today && !sel ? 'ring-1 ring-lime/60' : ''}
                `}
              >
                {d.getDate()}
                {has && !sel && (
                  <div className="absolute bottom-1 flex gap-0.5">
                    {has.slice(0, 3).map((e, j) => (
                      <span key={j} className={`w-1 h-1 rounded-full ${e.soldOut ? 'bg-lime' : e.status === 'confirmed' ? 'bg-lime/70' : e.status === 'hold' ? 'bg-amber-300' : 'bg-white/40'}`} />
                    ))}
                  </div>
                )}
              </button>
            )
          })}
        </div>
      </div>

      <div className="px-5 mt-5 flex items-center justify-between">
        <h3 className="text-[14px] font-bold">{selected ? formatSelected(selected) : 'Aucune date'}</h3>
        <span className="text-[12px] text-white/45">{dayEvents.length} show{dayEvents.length > 1 ? 's' : ''}</span>
      </div>

      <div className="scroll-area mt-2 px-5 pb-4">
        {dayEvents.length === 0 && (
          <div className="card-soft p-5 text-center text-[13px] text-white/50">Aucun show ce jour.</div>
        )}
        {dayEvents.map(ev => {
          const v = ev.venue
          const overdue = ev.payments.some(p => p.status === 'overdue')
          return (
            <button key={ev.id} onClick={() => onOpenEvent(ev.id)} className="w-full card p-4 mb-2.5 text-left active:bg-white/[0.04] transition">
              <div className="flex items-start justify-between gap-3">
                <div className="min-w-0">
                  <div className="text-[16px] font-bold truncate">{ev.title}</div>
                  <div className="text-[12px] text-white/55 truncate mt-0.5">{v.city}, {v.country} · cap. {v.capacity.toLocaleString('fr-FR')}</div>
                </div>
                <div className="flex flex-col items-end gap-1">
                  {ev.soldOut && <span className="pill bg-lime/15 text-lime">Sold out</span>}
                  <ShowStatusPill status={ev.status} />
                </div>
              </div>
              <div className="flex items-center justify-between mt-3 pt-3 border-t border-white/5">
                <div className="flex items-center gap-3 text-[12px] text-white/65">
                  <span><b className="text-white">{ev.setTime}</b> set</span>
                  <span className="w-1 h-1 rounded-full bg-white/20" />
                  <span><b className="text-white">{fmtMoney(ev.deal.guarantee, ev.deal.currency)}</b></span>
                </div>
                {overdue ? <PaymentPill status="overdue" /> : ev.payments.every(p => p.status === 'paid') ? <PaymentPill status="paid" /> : <PaymentPill status="pending" />}
              </div>
            </button>
          )
        })}

        <div className="card-soft p-4 mt-2 flex items-center gap-3 flex-wrap">
          <div className="flex items-center gap-1.5">
            <span className="w-2 h-2 rounded-full bg-lime" /><span className="text-[11px] text-white/55">Sold out</span>
          </div>
          <div className="flex items-center gap-1.5">
            <span className="w-2 h-2 rounded-full bg-lime/70" /><span className="text-[11px] text-white/55">Confirmé</span>
          </div>
          <div className="flex items-center gap-1.5">
            <span className="w-2 h-2 rounded-full bg-amber-300" /><span className="text-[11px] text-white/55">Hold</span>
          </div>
        </div>
      </div>
    </div>
  )
}

function buildGrid(cursor: Date): (Date | null)[] {
  const first = new Date(cursor.getFullYear(), cursor.getMonth(), 1)
  const dayOfWeek = (first.getDay() + 6) % 7
  const start = new Date(first)
  start.setDate(first.getDate() - dayOfWeek)
  const cells: (Date | null)[] = []
  for (let i = 0; i < 42; i++) {
    const d = new Date(start)
    d.setDate(start.getDate() + i)
    cells.push(d)
  }
  return cells
}

function isoDate(d: Date) {
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`
}

function formatSelected(iso: string) {
  return new Date(iso).toLocaleDateString('fr-FR', { weekday: 'long', day: '2-digit', month: 'long' })
}
