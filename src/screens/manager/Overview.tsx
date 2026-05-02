import { useMemo } from 'react'
import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Legend,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts'
import { useApp } from '../../context'
import { fmtMoney } from '../../utils'

const LIME = '#c8f25a'
const COLORS = ['#c8f25a', '#22d3ee', '#f59e0b', '#ef4444', '#a78bfa', '#ec4899']

export function Overview() {
  const { events } = useApp()

  const stats = useMemo(() => {
    const totalGross = events.reduce((s, e) => s + e.deal.guarantee, 0)
    const totalNet = events.reduce((s, e) => s + e.deal.net, 0)
    const allPayments = events.flatMap((e) => e.payments)
    const paidEUR = allPayments
      .filter((p) => p.status === 'paid' && p.currency === 'EUR')
      .reduce((s, p) => s + p.amount, 0)
    const overdue = allPayments.filter((p) => p.status === 'overdue').length
    const pending = allPayments.filter((p) => p.status === 'pending').length
    const paidCount = allPayments.filter((p) => p.status === 'paid').length
    const countries = new Set(events.map((e) => e.venue.country)).size
    const totalShows = events.length
    const soldOut = events.filter((e) => e.soldOut).length
    const confirmed = events.filter((e) => e.status === 'confirmed').length
    const holds = events.filter((e) => e.status === 'hold').length

    return {
      totalGross,
      totalNet,
      paidEUR,
      overdue,
      pending,
      paidCount,
      countries,
      totalShows,
      soldOut,
      confirmed,
      holds,
    }
  }, [events])

  const monthlyRevenue = useMemo(() => {
    const map = new Map<string, number>()
    events.forEach((e) => {
      const key = e.date.slice(0, 7)
      map.set(key, (map.get(key) || 0) + e.deal.net)
    })
    return Array.from(map.entries())
      .sort(([a], [b]) => a.localeCompare(b))
      .map(([k, v]) => ({
        month: new Date(`${k}-01`).toLocaleDateString('fr-FR', { month: 'short', year: '2-digit' }),
        net: v,
      }))
  }, [events])

  const showsByCountry = useMemo(() => {
    const map = new Map<string, number>()
    events.forEach((e) => map.set(e.venue.country, (map.get(e.venue.country) || 0) + 1))
    return Array.from(map.entries())
      .sort((a, b) => b[1] - a[1])
      .map(([name, value]) => ({ name, value }))
  }, [events])

  const paymentBreakdown = useMemo(
    () => [
      { name: 'Payés', value: stats.paidCount, color: LIME },
      { name: 'En attente', value: stats.pending, color: '#f59e0b' },
      { name: 'En retard', value: stats.overdue, color: '#ef4444' },
    ],
    [stats],
  )

  const statusBreakdown = useMemo(
    () => [
      { name: 'Confirmés', value: stats.confirmed, color: LIME },
      { name: 'Hold/Option', value: stats.holds, color: '#f59e0b' },
    ],
    [stats],
  )

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold mb-1">Vue d'ensemble</h2>
        <p className="text-white/50 text-sm">Tous les KPI de la tournée en un coup d'œil.</p>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <KpiCard label="Brut projeté" value={fmtMoney(stats.totalGross)} accent="white" />
        <KpiCard label="Net estimé" value={fmtMoney(stats.totalNet)} accent="lime" />
        <KpiCard label="Dates totales" value={String(stats.totalShows)} sub={`${stats.confirmed} confirmées · ${stats.holds} hold`} />
        <KpiCard label="Sold out" value={String(stats.soldOut)} sub={`${stats.countries} pays`} />
        <KpiCard label="Paiements payés" value={String(stats.paidCount)} sub={fmtMoney(stats.paidEUR)} accent="lime" />
        <KpiCard label="En attente" value={String(stats.pending)} accent="amber" />
        <KpiCard label="En retard" value={String(stats.overdue)} accent={stats.overdue > 0 ? 'red' : 'white'} />
        <KpiCard label="Capacité totale" value={events.reduce((s, e) => s + e.venue.capacity, 0).toLocaleString('fr-FR')} sub="places cumulées" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        <Panel title="Revenu net par mois" className="lg:col-span-2">
          <ResponsiveContainer width="100%" height={260}>
            <BarChart data={monthlyRevenue} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.06)" />
              <XAxis dataKey="month" stroke="rgba(255,255,255,0.5)" fontSize={12} />
              <YAxis stroke="rgba(255,255,255,0.5)" fontSize={12} tickFormatter={(v) => `${(v / 1000).toFixed(0)}k`} />
              <Tooltip
                contentStyle={{ background: '#0b0d0b', border: '1px solid rgba(255,255,255,0.1)', borderRadius: 12 }}
                formatter={(v) => fmtMoney(typeof v === 'number' ? v : Number(v) || 0)}
                labelStyle={{ color: 'rgba(255,255,255,0.5)' }}
              />
              <Bar dataKey="net" fill={LIME} radius={[8, 8, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </Panel>

        <Panel title="Statut des paiements">
          <ResponsiveContainer width="100%" height={260}>
            <PieChart>
              <Pie data={paymentBreakdown} dataKey="value" nameKey="name" innerRadius={45} outerRadius={80} paddingAngle={2}>
                {paymentBreakdown.map((d, i) => (
                  <Cell key={i} fill={d.color} />
                ))}
              </Pie>
              <Tooltip contentStyle={{ background: '#0b0d0b', border: '1px solid rgba(255,255,255,0.1)', borderRadius: 12 }} />
              <Legend wrapperStyle={{ fontSize: 12, color: 'rgba(255,255,255,0.7)' }} />
            </PieChart>
          </ResponsiveContainer>
        </Panel>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <Panel title="Shows par pays">
          <ResponsiveContainer width="100%" height={280}>
            <BarChart data={showsByCountry} layout="vertical" margin={{ top: 10, right: 10, left: 30, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.06)" />
              <XAxis type="number" stroke="rgba(255,255,255,0.5)" fontSize={12} allowDecimals={false} />
              <YAxis type="category" dataKey="name" stroke="rgba(255,255,255,0.7)" fontSize={12} width={90} />
              <Tooltip contentStyle={{ background: '#0b0d0b', border: '1px solid rgba(255,255,255,0.1)', borderRadius: 12 }} />
              <Bar dataKey="value" radius={[0, 8, 8, 0]}>
                {showsByCountry.map((_, i) => (
                  <Cell key={i} fill={COLORS[i % COLORS.length]} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </Panel>

        <Panel title="Statuts des dates">
          <ResponsiveContainer width="100%" height={280}>
            <PieChart>
              <Pie data={statusBreakdown} dataKey="value" nameKey="name" outerRadius={90}>
                {statusBreakdown.map((d, i) => (
                  <Cell key={i} fill={d.color} />
                ))}
              </Pie>
              <Tooltip contentStyle={{ background: '#0b0d0b', border: '1px solid rgba(255,255,255,0.1)', borderRadius: 12 }} />
              <Legend wrapperStyle={{ fontSize: 12, color: 'rgba(255,255,255,0.7)' }} />
            </PieChart>
          </ResponsiveContainer>
        </Panel>
      </div>
    </div>
  )
}

function KpiCard({
  label,
  value,
  sub,
  accent = 'white',
}: {
  label: string
  value: string
  sub?: string
  accent?: 'white' | 'lime' | 'amber' | 'red'
}) {
  const accentClasses = {
    white: 'bg-white/5 border-white/10 text-white',
    lime: 'bg-lime/10 border-lime/20 text-lime',
    amber: 'bg-amber-500/10 border-amber-500/20 text-amber-300',
    red: 'bg-red-500/10 border-red-500/20 text-red-300',
  } as const

  return (
    <div className={`rounded-2xl border p-4 ${accentClasses[accent]}`}>
      <div className="text-[11px] uppercase font-bold tracking-wide opacity-60">{label}</div>
      <div className="text-2xl font-bold mt-2">{value}</div>
      {sub && <div className="text-[11px] opacity-50 mt-1">{sub}</div>}
    </div>
  )
}

function Panel({
  title,
  children,
  className = '',
}: {
  title: string
  children: React.ReactNode
  className?: string
}) {
  return (
    <div className={`bg-white/5 border border-white/10 rounded-2xl p-5 ${className}`}>
      <h3 className="text-sm font-bold text-white/80 mb-4">{title}</h3>
      {children}
    </div>
  )
}
