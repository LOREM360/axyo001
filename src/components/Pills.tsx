import { PaymentStatus, ShowStatus } from '../types'
import { IconAlert, IconCheck, IconClock } from './Icons'

export function PaymentPill({ status }: { status: PaymentStatus }) {
  if (status === 'paid')
    return <span className="pill bg-lime/15 text-lime"><IconCheck width={12} height={12} strokeWidth={2.5} /> Payé</span>
  if (status === 'pending')
    return <span className="pill bg-amber-300/10 text-amber-200"><IconClock width={12} height={12} strokeWidth={2.2} /> En attente</span>
  if (status === 'overdue')
    return <span className="pill bg-red-400/15 text-red-300"><IconAlert width={12} height={12} strokeWidth={2.2} /> En retard</span>
  return <span className="pill bg-white/10 text-white/80">Partiel</span>
}

export function ShowStatusPill({ status }: { status: ShowStatus }) {
  const map: Record<ShowStatus, [string, string]> = {
    confirmed: ['bg-lime/15 text-lime', 'Confirmé'],
    hold: ['bg-amber-300/10 text-amber-200', 'Hold'],
    option: ['bg-sky-300/10 text-sky-200', 'Option'],
    cancelled: ['bg-red-400/15 text-red-300', 'Annulé'],
    past: ['bg-white/8 text-white/60', 'Passé']
  }
  const [cls, label] = map[status]
  return <span className={`pill ${cls}`}>{label}</span>
}
