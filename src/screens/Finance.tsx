import { useState } from 'react'
import { useApp } from '../context'
import { fmtMoney } from '../utils'
import { IconCash, IconReceipt, IconSliders } from '../components/Icons'
import { PaymentPill } from '../components/Pills'

type Filter = 'all' | 'paid' | 'pending' | 'overdue'

export function Finance({ onOpenEvent }: { onOpenEvent: (id: string) => void }) {
  const { events } = useApp()
  const [filter, setFilter] = useState<Filter>('all')

  const all = events.flatMap(e => e.payments.map(p => ({ p, e, v: e.venue })))
  const filtered = filter === 'all' ? all : all.filter(x => x.p.status === filter)

  const totalNet = events.filter(e => e.status !== 'cancelled').reduce((s, e) => s + e.deal.net, 0)
  const paid = all.filter(x => x.p.status === 'paid').reduce((s, x) => s + x.p.amount, 0)
  const pending = all.filter(x => x.p.status === 'pending').reduce((s, x) => s + x.p.amount, 0)
  const overdue = all.filter(x => x.p.status === 'overdue').reduce((s, x) => s + x.p.amount, 0)

  return (
    <div className="screen">
      <div className="px-5 pt-3 pb-3 flex items-center justify-between">
        <div>
          <div className="text-[11px] uppercase tracking-wider text-white/45 font-semibold">Finance</div>
          <h1 className="text-[24px] font-bold">2026</h1>
        </div>
        <button className="icon-btn"><IconSliders width={17} height={17} /></button>
      </div>

      <div className="scroll-area px-5 pb-4">
        <div className="card overflow-hidden mb-4 anim-in">
          <div className="bg-lime text-ink-950 p-5">
            <div className="text-[11px] uppercase tracking-wider font-bold opacity-70">Net annuel projeté</div>
            <div className="text-[32px] font-bold leading-none mt-1.5">{fmtMoney(totalNet)}</div>
            <div className="text-[12px] opacity-70 mt-1">{events.filter(e => e.status === 'confirmed').length} shows confirmés</div>
          </div>
          <div className="grid grid-cols-3 divide-x divide-white/5">
            <SmallStat label="Reçu" value={fmtMoney(paid)} tone="lime" />
            <SmallStat label="Attente" value={fmtMoney(pending)} tone="amber" />
            <SmallStat label="Retard" value={fmtMoney(overdue)} tone="red" />
          </div>
        </div>

        <div className="flex items-center gap-2 mb-3 overflow-x-auto" style={{ scrollbarWidth: 'none' }}>
          {(['all', 'paid', 'pending', 'overdue'] as Filter[]).map(f => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={`px-3.5 py-2 rounded-full text-[12px] font-semibold whitespace-nowrap transition ${filter === f ? 'bg-lime text-ink-950' : 'bg-white/[0.05] text-white/70 border border-white/5'}`}
            >
              {labelOf(f)}
            </button>
          ))}
        </div>

        <div className="space-y-2.5">
          {filtered.map(({ p, e, v }) => (
            <div key={p.id} className="card-soft p-4">
              <div className="flex items-start justify-between gap-3">
                <button onClick={() => onOpenEvent(e.id)} className="flex-1 min-w-0 text-left">
                  <div className="text-[14px] font-semibold truncate">{v.name}</div>
                  <div className="text-[11px] text-white/50 truncate mt-0.5">{p.label} · échéance {new Date(p.due).toLocaleDateString('fr-FR')}</div>
                </button>
                <PaymentPill status={p.status} />
              </div>
              <div className="flex items-end justify-between mt-3">
                <div className="text-[18px] font-bold">{fmtMoney(p.amount, p.currency)}</div>
                {p.status === 'paid' && (
                  <button className="btn-lime text-[12px] py-2 px-3.5 flex items-center gap-1.5">
                    <IconReceipt width={13} height={13} /> Preuve
                  </button>
                )}
                {p.status === 'overdue' && (
                  <button className="text-[12px] font-semibold text-red-300 px-3.5 py-2 rounded-full bg-red-400/10 border border-red-400/20">Relancer promoteur</button>
                )}
                {p.status === 'pending' && (
                  <span className="text-[11px] text-white/45">{Math.max(0, Math.round((+new Date(p.due) - +new Date()) / 86400000))} jours</span>
                )}
              </div>
            </div>
          ))}
        </div>

        <div className="card mt-5 p-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-lime/15 text-lime flex items-center justify-center"><IconCash width={18} height={18} /></div>
            <div className="flex-1">
              <div className="text-[13px] font-semibold">Exports</div>
              <div className="text-[11px] text-white/50">CSV pour comptable · A1 · withholding certificates</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

function labelOf(f: Filter) {
  return ({ all: 'Tous', paid: 'Payés', pending: 'En attente', overdue: 'En retard' })[f]
}

function SmallStat({ label, value, tone }: { label: string; value: string; tone: 'lime' | 'amber' | 'red' }) {
  const c = tone === 'lime' ? 'text-lime' : tone === 'amber' ? 'text-amber-200' : 'text-red-300'
  return (
    <div className="p-3 text-center">
      <div className="text-[10px] uppercase tracking-wider text-white/45 font-semibold">{label}</div>
      <div className={`text-[14px] font-bold mt-1 ${c}`}>{value}</div>
    </div>
  )
}
