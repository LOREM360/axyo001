import { useMemo, useState } from 'react'
import { useApp } from '../../context'
import { Event, Payment } from '../../types'
import { fmtMoney } from '../../utils'

export function FinancesTab() {
  const { events, updateEvent } = useApp()
  const [filter, setFilter] = useState<'all' | 'paid' | 'pending' | 'overdue'>('all')

  const allRows = useMemo(() => {
    const rows: { event: Event; payment: Payment }[] = []
    events.forEach((ev) => ev.payments.forEach((p) => rows.push({ event: ev, payment: p })))
    rows.sort((a, b) => +new Date(a.payment.due) - +new Date(b.payment.due))
    return rows
  }, [events])

  const filtered = useMemo(
    () => (filter === 'all' ? allRows : allRows.filter((r) => r.payment.status === filter)),
    [allRows, filter],
  )

  const totals = useMemo(() => {
    const byCurrency = new Map<string, { paid: number; pending: number; overdue: number }>()
    allRows.forEach(({ payment }) => {
      const cur = payment.currency
      if (!byCurrency.has(cur)) byCurrency.set(cur, { paid: 0, pending: 0, overdue: 0 })
      const bucket = byCurrency.get(cur)!
      if (payment.status === 'paid') bucket.paid += payment.amount
      else if (payment.status === 'pending') bucket.pending += payment.amount
      else if (payment.status === 'overdue') bucket.overdue += payment.amount
    })
    return byCurrency
  }, [allRows])

  const updatePaymentStatus = (eventId: string, paymentId: string, status: Payment['status']) => {
    const ev = events.find((e) => e.id === eventId)
    if (!ev) return
    const newPayments = ev.payments.map((p) =>
      p.id === paymentId
        ? { ...p, status, paidAt: status === 'paid' ? new Date().toISOString().slice(0, 10) : p.paidAt }
        : p,
    )
    updateEvent(eventId, { payments: newPayments })
  }

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold mb-1">Finances & paiements</h2>
        <p className="text-white/50 text-sm">Suivi des deals et statuts de virement par date.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {Array.from(totals.entries()).map(([cur, t]) => (
          <div key={cur} className="bg-white/5 border border-white/10 rounded-2xl p-4">
            <div className="text-[11px] uppercase font-bold tracking-wide text-white/50">{cur}</div>
            <div className="mt-3 space-y-1.5 text-sm">
              <Row label="Payé" value={fmtMoney(t.paid, cur)} accent="lime" />
              <Row label="En attente" value={fmtMoney(t.pending, cur)} accent="amber" />
              {t.overdue > 0 && <Row label="En retard" value={fmtMoney(t.overdue, cur)} accent="red" />}
            </div>
          </div>
        ))}
      </div>

      <div className="flex items-center gap-1 bg-white/5 border border-white/10 rounded-xl p-1 w-fit">
        {(['all', 'paid', 'pending', 'overdue'] as const).map((f) => (
          <button
            key={f}
            onClick={() => setFilter(f)}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition ${
              filter === f ? 'bg-lime text-ink-950' : 'text-white/70 hover:text-white'
            }`}
          >
            {f === 'all' ? 'Tous' : f === 'paid' ? 'Payés' : f === 'pending' ? 'En attente' : 'En retard'}
          </button>
        ))}
      </div>

      <div className="bg-white/5 border border-white/10 rounded-2xl overflow-hidden">
        <table className="w-full text-left text-[13px]">
          <thead className="bg-white/5 text-white/50">
            <tr>
              <th className="px-4 py-3 font-semibold">Échéance</th>
              <th className="px-4 py-3 font-semibold">Événement</th>
              <th className="px-4 py-3 font-semibold hidden md:table-cell">Type</th>
              <th className="px-4 py-3 font-semibold">Montant</th>
              <th className="px-4 py-3 font-semibold">Statut</th>
              <th className="px-4 py-3 font-semibold text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-white/5">
            {filtered.map(({ event, payment }) => (
              <tr key={`${event.id}-${payment.id}`} className="hover:bg-white/[0.03] transition">
                <td className="px-4 py-3 whitespace-nowrap">{new Date(payment.due).toLocaleDateString('fr-FR')}</td>
                <td className="px-4 py-3 font-semibold">{event.title}</td>
                <td className="px-4 py-3 text-white/70 hidden md:table-cell">{payment.label}</td>
                <td className="px-4 py-3 whitespace-nowrap">{fmtMoney(payment.amount, payment.currency)}</td>
                <td className="px-4 py-3">
                  <StatusPill status={payment.status} />
                </td>
                <td className="px-4 py-3 text-right">
                  <select
                    value={payment.status}
                    onChange={(e) => updatePaymentStatus(event.id, payment.id, e.target.value as Payment['status'])}
                    className="bg-white/5 border border-white/10 rounded-lg px-2 py-1 text-xs focus:outline-none focus:border-lime/50"
                  >
                    <option value="pending">En attente</option>
                    <option value="paid">Payé</option>
                    <option value="overdue">En retard</option>
                    <option value="partial">Partiel</option>
                  </select>
                </td>
              </tr>
            ))}
            {filtered.length === 0 && (
              <tr>
                <td colSpan={6} className="px-4 py-12 text-center text-white/40 text-sm">
                  Aucun paiement.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  )
}

function Row({ label, value, accent }: { label: string; value: string; accent: 'lime' | 'amber' | 'red' }) {
  const cls = accent === 'lime' ? 'text-lime' : accent === 'amber' ? 'text-amber-300' : 'text-red-300'
  return (
    <div className="flex items-center justify-between">
      <span className="text-white/60">{label}</span>
      <span className={`font-semibold ${cls}`}>{value}</span>
    </div>
  )
}

function StatusPill({ status }: { status: Payment['status'] }) {
  const map = {
    paid: 'bg-lime/20 text-lime',
    pending: 'bg-amber-500/20 text-amber-300',
    overdue: 'bg-red-500/20 text-red-300',
    partial: 'bg-blue-500/20 text-blue-300',
  } as const
  const labels = { paid: 'Payé', pending: 'En attente', overdue: 'En retard', partial: 'Partiel' } as const
  return (
    <span className={`px-2 py-1 rounded text-[11px] font-bold uppercase whitespace-nowrap ${map[status]}`}>
      {labels[status]}
    </span>
  )
}
