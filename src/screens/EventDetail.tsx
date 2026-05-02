import { useState } from 'react'
import { useApp } from '../context'
import { fmtDateLong, fmtMoney, fmtTime } from '../utils'
import { IconBack, IconBed, IconCash, IconCheck, IconClock, IconDoc, IconMail, IconPhone, IconPin, IconPlane, IconReceipt, IconShield, IconStar, IconTrain, IconUsers, IconVan } from '../components/Icons'
import { PaymentPill, ShowStatusPill } from '../components/Pills'
import { Event, TransportTicket, VenueInfo } from '../types'

type Sheet = null | 'payments' | 'tickets' | 'venue' | 'hospitality' | 'docs' | 'dayof'

const ticketIcon = (m: TransportTicket['mode']) => {
  if (m === 'flight') return IconPlane
  if (m === 'train') return IconTrain
  if (m === 'van') return IconVan
  return IconBed
}

export function EventDetail({ id, onBack }: { id: string; onBack: () => void }) {
  const { events } = useApp()
  const ev = events.find(e => e.id === id)!
  const venue = ev.venue
  const [sheet, setSheet] = useState<Sheet>(null)

  const totalPaid = ev.payments.filter(p => p.status === 'paid').reduce((s, p) => s + p.amount, 0)
  const totalDue = ev.payments.reduce((s, p) => s + p.amount, 0)
  const overdueCount = ev.payments.filter(p => p.status === 'overdue').length

  return (
    <div className="screen relative">
      <div className="px-5 pt-3 pb-4 flex items-center justify-between sticky top-0 bg-gradient-to-b from-[#0d100d] to-transparent z-10">
        <button onClick={onBack} className="icon-btn"><IconBack width={18} height={18} /></button>
        <div className="text-[13px] font-semibold">Show</div>
        <div className="w-[18px]" /> {/* placeholder for balance */}
      </div>

      <div className="scroll-area px-5 pb-6">
        <div className="card overflow-hidden anim-in">
          <div className="relative h-40 bg-gradient-to-br from-lime/30 via-ink-700 to-ink-800 flex items-end p-4">
            <div className="absolute top-3 right-3 flex items-center gap-1.5">
              {ev.soldOut && <span className="pill bg-lime/15 text-lime">Sold out</span>}
              <ShowStatusPill status={ev.status} />
            </div>
            <div>
              <div className="text-[11px] uppercase tracking-wider text-lime font-semibold">{fmtDateLong(ev.date)}</div>
              <h2 className="text-[24px] font-bold leading-tight mt-0.5">{ev.title}</h2>
              <div className="flex items-center gap-1.5 text-[12px] text-white/70 mt-0.5">
                <IconPin width={12} height={12} /> {venue.city}, {venue.country}
              </div>
            </div>
          </div>

          <div className="grid grid-cols-3 divide-x divide-white/5 border-t border-white/5">
            <div className="p-3 text-center">
              <div className="text-[10px] uppercase tracking-wider text-white/45 font-semibold">Set</div>
              <div className="text-[15px] font-bold mt-0.5">{ev.setTime}</div>
            </div>
            <div className="p-3 text-center">
              <div className="text-[10px] uppercase tracking-wider text-white/45 font-semibold">Doors</div>
              <div className="text-[15px] font-bold mt-0.5">{ev.doors}</div>
            </div>
            <div className="p-3 text-center">
              <div className="text-[10px] uppercase tracking-wider text-white/45 font-semibold">Capacité</div>
              <div className="text-[15px] font-bold mt-0.5">{(venue.capacity / 1000).toFixed(venue.capacity >= 10000 ? 0 : 1)}k</div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-4 gap-2.5 my-5">
          <button onClick={() => setSheet('payments')} className="quick-action relative">
            <div className="w-9 h-9 rounded-full bg-lime/15 text-lime flex items-center justify-center"><IconCash width={17} height={17} /></div>
            <span className="text-[10.5px] font-medium leading-tight text-center">Paiements</span>
            {overdueCount > 0 && <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-red-400 rounded-full" />}
          </button>
          <button onClick={() => setSheet('tickets')} className="quick-action relative">
            <div className="w-9 h-9 rounded-full bg-lime/15 text-lime flex items-center justify-center"><IconPlane width={17} height={17} /></div>
            <span className="text-[10.5px] font-medium leading-tight text-center">Transport</span>
            {ev.tickets.length === 0 && <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-amber-300 rounded-full" />}
          </button>
          <button onClick={() => setSheet('venue')} className="quick-action">
            <div className="w-9 h-9 rounded-full bg-lime/15 text-lime flex items-center justify-center"><IconPin width={17} height={17} /></div>
            <span className="text-[10.5px] font-medium leading-tight text-center">Venue</span>
          </button>
          <button onClick={() => setSheet('hospitality')} className="quick-action">
            <div className="w-9 h-9 rounded-full bg-lime/15 text-lime flex items-center justify-center"><IconStar width={17} height={17} /></div>
            <span className="text-[10.5px] font-medium leading-tight text-center">Loge</span>
          </button>
        </div>

        <div className="grid grid-cols-2 gap-2.5 mb-5">
          <button onClick={() => setSheet('dayof')} className="card-soft p-3.5 flex items-center gap-3 active:scale-[0.98] transition">
            <div className="w-10 h-10 rounded-full bg-lime/15 text-lime flex items-center justify-center"><IconClock width={18} height={18} /></div>
            <div className="text-left">
              <div className="text-[13px] font-semibold">Jour J</div>
              <div className="text-[11px] text-white/50">{ev.dayOfShow.length} étapes</div>
            </div>
          </button>
          <button onClick={() => setSheet('docs')} className="card-soft p-3.5 flex items-center gap-3 active:scale-[0.98] transition">
            <div className="w-10 h-10 rounded-full bg-lime/15 text-lime flex items-center justify-center"><IconDoc width={18} height={18} /></div>
            <div className="text-left">
              <div className="text-[13px] font-semibold">Documents</div>
              <div className="text-[11px] text-white/50">{ev.documents.length} fichier{ev.documents.length > 1 ? 's' : ''}</div>
            </div>
          </button>
        </div>

        <div className="card p-4 mb-3">
          <div className="flex items-center justify-between mb-3">
            <div className="text-[13px] font-bold uppercase tracking-wider text-white/55">Deal</div>
            <span className="text-[11px] text-white/45">{ev.deal.currency}</span>
          </div>
          <div className="space-y-2 text-[13px]">
            <Row label="Guarantee" v={fmtMoney(ev.deal.guarantee, ev.deal.currency)} />
            {ev.deal.bonus && <Row label="Bonus" v={`+ ${fmtMoney(ev.deal.bonus, ev.deal.currency)}`} />}
            {ev.deal.deductions.map((d, i) => (
              <Row key={i} label={d.label} v={`− ${fmtMoney(d.amount, ev.deal.currency)}`} muted />
            ))}
            {ev.deal.withholdingTax && <Row label="Withholding tax" v={`− ${fmtMoney(ev.deal.withholdingTax, ev.deal.currency)}`} muted />}
            <div className="h-px bg-white/5 my-1" />
            <div className="flex justify-between items-center">
              <span className="text-[12px] uppercase tracking-wider font-bold text-lime">Net artiste</span>
              <span className="text-[18px] font-bold">{fmtMoney(ev.deal.net, ev.deal.currency)}</span>
            </div>
          </div>
        </div>

        <div className="card p-4 mb-3">
          <div className="text-[13px] font-bold uppercase tracking-wider text-white/55 mb-3">Statut paiements</div>
          <div className="flex items-center gap-2 mb-3">
            <div className="flex-1 h-2 bg-white/5 rounded-full overflow-hidden">
              <div className="h-full bg-lime" style={{ width: `${(totalPaid / totalDue) * 100}%` }} />
            </div>
            <span className="text-[12px] font-semibold">{Math.round((totalPaid / totalDue) * 100)}%</span>
          </div>
          <div className="flex justify-between text-[12px]">
            <span className="text-white/55">Reçu</span>
            <span className="font-semibold">{fmtMoney(totalPaid, ev.deal.currency)} / {fmtMoney(totalDue, ev.deal.currency)}</span>
          </div>
          <button onClick={() => setSheet('payments')} className="w-full mt-3 btn-ghost text-[13px] py-2.5">Voir preuves de virement</button>
        </div>

        <div className="card p-4 mb-3">
          <div className="text-[13px] font-bold uppercase tracking-wider text-white/55 mb-3">Promoteur</div>
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-ink-700 flex items-center justify-center text-[13px] font-semibold">{ev.promoter.name.split(' ').map(s => s[0]).slice(0, 2).join('')}</div>
            <div className="flex-1 min-w-0">
              <div className="text-[14px] font-semibold truncate">{ev.promoter.name}</div>
              <div className="text-[11px] text-white/50 truncate">{ev.promoter.email}</div>
            </div>
            <a href={`tel:${ev.promoter.phone}`} className="icon-btn text-lime"><IconPhone width={16} height={16} /></a>
            <a href={`mailto:${ev.promoter.email}`} className="icon-btn text-lime"><IconMail width={16} height={16} /></a>
          </div>
        </div>
      </div>

      {sheet && <Sheet title={titleOf(sheet)} onClose={() => setSheet(null)}>
        {sheet === 'payments' && <PaymentsSheet ev={ev} />}
        {sheet === 'tickets' && <TicketsSheet ev={ev} />}
        {sheet === 'venue' && <VenueSheet venue={venue} />}
        {sheet === 'hospitality' && <HospitalitySheet ev={ev} />}
        {sheet === 'docs' && <DocsSheet ev={ev} />}
        {sheet === 'dayof' && <DayOfSheet ev={ev} />}
      </Sheet>}
    </div>
  )
}

function titleOf(s: Exclude<Sheet, null>) {
  return ({
    payments: 'Paiements & preuves',
    tickets: 'Billets de transport',
    venue: 'Venue',
    hospitality: 'Hospitality rider',
    docs: 'Documents',
    dayof: 'Jour J — runsheet'
  })[s]
}

function Row({ label, v, muted }: { label: string; v: string; muted?: boolean }) {
  return (
    <div className="flex justify-between items-center">
      <span className={muted ? 'text-white/45' : 'text-white/75'}>{label}</span>
      <span className={`font-semibold ${muted ? 'text-white/65' : ''}`}>{v}</span>
    </div>
  )
}

function Sheet({ title, children, onClose }: { title: string; children: React.ReactNode; onClose: () => void }) {
  return (
    <div className="absolute inset-0 z-30">
      <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={onClose} />
      <div className="absolute bottom-0 left-0 right-0 bg-ink-800 rounded-t-3xl border-t border-white/5 max-h-[85%] flex flex-col anim-in">
        <div className="flex flex-col items-center pt-2.5 pb-1">
          <div className="w-10 h-1 bg-white/15 rounded-full" />
        </div>
        <div className="px-5 py-3 flex items-center justify-between border-b border-white/5">
          <h3 className="text-[16px] font-bold">{title}</h3>
          <button onClick={onClose} className="text-[13px] text-lime font-semibold">Fermer</button>
        </div>
        <div className="overflow-y-auto px-5 py-4" style={{ scrollbarWidth: 'none' }}>
          {children}
        </div>
      </div>
    </div>
  )
}

function PaymentsSheet({ ev }: { ev: Event }) {
  return (
    <div className="space-y-3 pb-4">
      {ev.payments.map(p => (
        <div key={p.id} className="card-soft p-4">
          <div className="flex items-start justify-between gap-3">
            <div className="min-w-0">
              <div className="text-[14px] font-semibold">{p.label}</div>
              <div className="text-[11px] text-white/50 mt-0.5">Échéance {new Date(p.due).toLocaleDateString('fr-FR')}</div>
            </div>
            <PaymentPill status={p.status} />
          </div>
          <div className="flex items-end justify-between mt-3">
            <div>
              <div className="text-[20px] font-bold">{fmtMoney(p.amount, p.currency)}</div>
              {p.method && <div className="text-[11px] text-white/45 mt-0.5">{p.method === 'wire' ? 'Virement' : p.method} {p.reference ? `· ${p.reference}` : ''}</div>}
            </div>
            {p.status === 'paid' && p.proofUrl ? (
              <button onClick={() => alert('Ouverture de la preuve de virement...')} className="btn-lime text-[13px] py-2.5 px-4 flex items-center gap-1.5">
                <IconReceipt width={15} height={15} /> Preuve
              </button>
            ) : p.status === 'overdue' ? (
              <button onClick={() => alert('Relance envoyée au promoteur !')} className="btn-ghost text-[13px] py-2.5 px-4 text-red-300">Relancer</button>
            ) : (
              <span className="text-[12px] text-white/40">En attente du virement</span>
            )}
          </div>
        </div>
      ))}
    </div>
  )
}

function TicketsSheet({ ev }: { ev: Event }) {
  if (ev.tickets.length === 0) return <div className="text-center py-10 text-white/45 text-[13px]">Aucun billet pour ce show. Maxime peut les ajouter ici.</div>
  return (
    <div className="space-y-3 pb-4">
      {ev.tickets.map(t => {
        const Icon = ticketIcon(t.mode)
        return (
          <div key={t.id} className="card-soft overflow-hidden">
            <div className="p-4 flex items-start gap-3">
              <div className="w-11 h-11 rounded-xl bg-lime/15 text-lime flex items-center justify-center shrink-0"><Icon width={20} height={20} /></div>
              <div className="flex-1 min-w-0">
                <div className="text-[14px] font-semibold">{t.carrier}</div>
                <div className="text-[11px] text-white/50">Réf {t.ref}{t.seat ? ` · ${t.seat}` : ''}</div>
              </div>
            </div>
            {t.from && (
              <div className="px-4 pb-3 flex items-center gap-3">
                <div className="flex-1">
                  <div className="text-[18px] font-bold">{t.from}</div>
                  <div className="text-[11px] text-white/50">{t.depart && fmtTime(t.depart)}</div>
                </div>
                <div className="flex-1 flex items-center gap-1 text-white/30">
                  <div className="flex-1 h-px bg-white/15" />
                  <Icon width={14} height={14} />
                  <div className="flex-1 h-px bg-white/15" />
                </div>
                <div className="flex-1 text-right">
                  <div className="text-[18px] font-bold">{t.to}</div>
                  <div className="text-[11px] text-white/50">{t.arrive && fmtTime(t.arrive)}</div>
                </div>
              </div>
            )}
            <div className="px-4 pb-3 flex items-center gap-2 text-[11px] text-white/55">
              <IconUsers width={13} height={13} /> {t.pax.join(', ')}
            </div>
            <button onClick={() => alert('Ouverture du PDF du billet...')} className="w-full px-4 py-3 bg-lime text-ink-950 text-[13px] font-semibold flex items-center justify-center gap-2">
              <IconReceipt width={15} height={15} /> Afficher le billet
            </button>
          </div>
        )
      })}
    </div>
  )
}

function VenueSheet({ venue }: { venue: VenueInfo }) {
  return (
    <div className="space-y-4 pb-4">
      <div className="card-soft p-4">
        <h3 className="text-[18px] font-bold">{venue.name}</h3>
        <div className="text-[12px] text-white/55 mt-0.5">{venue.address}</div>
        <div className="grid grid-cols-3 gap-2 mt-4">
          <Stat label="Capacité" value={venue.capacity.toLocaleString('fr-FR')} />
          <Stat label="Type" value={venue.type} />
          <Stat label="Pays" value={venue.countryCode} />
        </div>
      </div>
      {venue.contact && (
        <div className="card-soft p-4">
          <div className="text-[11px] uppercase tracking-wider text-white/55 font-semibold mb-3">Contact production</div>
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-ink-700 flex items-center justify-center text-[13px] font-semibold">{venue.contact.name.split(' ').map(s => s[0]).join('')}</div>
            <div className="flex-1 min-w-0">
              <div className="text-[14px] font-semibold truncate">{venue.contact.name}</div>
              <div className="text-[11px] text-white/50 truncate">{venue.contact.role}</div>
            </div>
            <a href={`tel:${venue.contact.phone}`} className="icon-btn text-lime"><IconPhone width={16} height={16} /></a>
            <a href={`mailto:${venue.contact.email}`} className="icon-btn text-lime"><IconMail width={16} height={16} /></a>
          </div>
        </div>
      )}
      {venue.notes && (
        <div className="card-soft p-4">
          <div className="text-[11px] uppercase tracking-wider text-white/55 font-semibold mb-1">Notes</div>
          <div className="text-[13px] text-white/80">{venue.notes}</div>
        </div>
      )}
    </div>
  )
}

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <div className="bg-ink-700/60 rounded-xl p-3">
      <div className="text-[10px] uppercase tracking-wider text-white/45 font-semibold">{label}</div>
      <div className="text-[14px] font-bold mt-1 capitalize">{value}</div>
    </div>
  )
}

function HospitalitySheet({ ev }: { ev: Event }) {
  if (ev.hospitality.length === 0) return <div className="text-center py-10 text-white/45 text-[13px]">Pas de rider configuré.</div>
  return (
    <div className="space-y-2 pb-4">
      {ev.hospitality.map((h, i) => (
        <div key={i} className="card-soft p-3.5 flex items-center gap-3">
          <div className={`w-6 h-6 rounded-full flex items-center justify-center ${h.checked ? 'bg-lime text-ink-950' : 'bg-white/5 border border-white/10'}`}>
            {h.checked && <IconCheck width={14} height={14} strokeWidth={3} />}
          </div>
          <span className={`text-[13px] flex-1 ${h.checked ? 'text-white/55 line-through' : ''}`}>{h.label}</span>
        </div>
      ))}
    </div>
  )
}

function DocsSheet({ ev }: { ev: Event }) {
  return (
    <div className="space-y-2 pb-4">
      {ev.documents.map(d => (
        <button key={d.id} onClick={() => alert('Téléchargement de ' + d.name)} className="w-full card-soft p-3.5 flex items-center gap-3 active:scale-[0.98] transition">
          <div className="w-10 h-10 rounded-xl bg-ink-700 flex items-center justify-center shrink-0"><IconDoc width={17} height={17} /></div>
          <div className="flex-1 min-w-0 text-left">
            <div className="text-[13px] font-semibold truncate">{d.name}</div>
            <div className="text-[11px] text-white/50 capitalize">{d.type}</div>
          </div>
          <span className={`pill shrink-0 ${d.status === 'signed' ? 'bg-lime/15 text-lime' : 'bg-amber-300/10 text-amber-200'}`}>
            {d.status === 'signed' ? <><IconShield width={12} height={12} /> Signé</> : 'Non signé'}
          </span>
        </button>
      ))}
    </div>
  )
}

function DayOfSheet({ ev }: { ev: Event }) {
  if (ev.dayOfShow.length === 0) return <div className="text-center py-10 text-white/45 text-[13px]">Runsheet pas encore publié.</div>
  return (
    <div className="relative pl-3 pb-4">
      <div className="absolute left-[20px] top-2 bottom-2 w-px bg-white/10" />
      {ev.dayOfShow.map((d, i) => {
        const isSet = d.label.toLowerCase().includes('kx chr') || d.label.toLowerCase().includes('set')
        return (
          <div key={i} className="relative pl-8 pb-4">
            <div className={`absolute left-0 top-0.5 w-4 h-4 rounded-full ${isSet ? 'bg-lime' : 'bg-ink-700 border-2 border-white/15'}`} />
            <div className="flex items-baseline justify-between gap-3">
              <div className="flex-1 min-w-0">
                <div className={`text-[14px] ${isSet ? 'font-bold text-lime' : 'font-semibold'}`}>{d.label}</div>
                {d.notes && <div className="text-[11px] text-white/45 mt-0.5">{d.notes}</div>}
              </div>
              <div className={`text-[14px] font-bold tabular-nums ${isSet ? 'text-lime' : 'text-white/85'}`}>{d.time}</div>
            </div>
          </div>
        )
      })}
    </div>
  )
}
