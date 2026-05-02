import React, { useState } from 'react'
import { useApp } from '../context'
import { Event, Payment, DocStatus } from '../types'
import { IconDoc, IconReceipt, IconPlane } from './Icons'

export function EditEventPanel({ eventId, onClose }: { eventId: string; onClose: () => void }) {
  const { events, updateEvent } = useApp()
  const ev = events.find(e => e.id === eventId)

  if (!ev) return null

  // Local state for editing
  const [title, setTitle] = useState(ev.title)
  const [date, setDate] = useState(ev.date.split('T')[0])
  const [status, setStatus] = useState(ev.status)
  
  // Venue & Promoter
  const [venueName, setVenueName] = useState(ev.venue.name)
  const [city, setCity] = useState(ev.venue.city)
  const [promoterName, setPromoterName] = useState(ev.promoter?.name || '')
  
  // Timings
  const [doors, setDoors] = useState(ev.doors || '')
  const [loadIn, setLoadIn] = useState(ev.loadIn || '')
  const [soundcheck, setSoundcheck] = useState(ev.soundcheck || '')
  const [setTime, setSetTime] = useState(ev.setTime || '')
  
  // Finance
  const [guarantee, setGuarantee] = useState(ev.deal.guarantee.toString())

  const handleSave = () => {
    updateEvent(ev.id, {
      title,
      date: `${date}T20:00:00`,
      status,
      doors, loadIn, soundcheck, setTime,
      venue: { ...ev.venue, name: venueName, city },
      promoter: { ...ev.promoter, name: promoterName, phone: ev.promoter?.phone || '', email: ev.promoter?.email || '' },
      deal: { ...ev.deal, guarantee: parseInt(guarantee) || 0, net: parseInt(guarantee) || 0 }
    })
    onClose()
  }

  const simulateUploadDoc = (name: string, type: string) => {
    const newDoc = {
      id: `doc-${Date.now()}`,
      name,
      type,
      status: 'signed' as DocStatus,
      url: 'https://fake-url.com/doc.pdf',
    }
    updateEvent(ev.id, { documents: [...ev.documents, newDoc] })
    alert(`${name} uploadé et signé avec succès !`)
  }

  const simulateUploadPayment = () => {
    const hasDeposit = ev.payments.some(p => p.label.toLowerCase().includes('deposit'))
    const label = hasDeposit ? 'Balance' : 'Deposit'
    const newPayment: Payment = {
      id: `pay-${Date.now()}`,
      label,
      amount: ev.deal.guarantee / 2,
      currency: 'EUR',
      status: 'paid',
      due: new Date().toISOString(),
      proofUrl: 'https://fake-url.com/proof.pdf'
    }
    updateEvent(ev.id, { payments: [...ev.payments, newPayment] })
    alert(`Preuve de virement (${label}) uploadée et validée !`)
  }

  return (
    <div className="fixed inset-0 z-50 flex justify-end">
      {/* Backdrop */}
      <div className="absolute inset-0 bg-ink-950/80 backdrop-blur-sm" onClick={onClose} />
      
      {/* Sliding Panel */}
      <div className="relative w-full max-w-2xl bg-ink-900 border-l border-white/10 h-full flex flex-col shadow-2xl anim-slide-left">
        <div className="flex items-center justify-between px-8 py-6 border-b border-white/10 bg-white/[0.02]">
          <div>
            <h2 className="text-2xl font-bold text-white">Éditer le show</h2>
            <p className="text-[13px] text-white/50">{ev.title} • {new Date(ev.date).toLocaleDateString()}</p>
          </div>
          <div className="flex items-center gap-3">
            <button onClick={onClose} className="text-[13px] font-semibold text-white/50 hover:text-white transition">Annuler</button>
            <button onClick={handleSave} className="px-5 py-2.5 bg-lime text-ink-950 rounded-xl text-[13px] font-bold hover:opacity-90 transition">Enregistrer</button>
          </div>
        </div>

        <div className="flex-1 overflow-auto p-8 space-y-8">
          
          {/* Section 1: Général */}
          <section>
            <h3 className="text-sm font-bold uppercase tracking-wider text-white/40 mb-4">Général & Statut</h3>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-[12px] font-semibold text-white/70 mb-2">Titre du show</label>
                <input value={title} onChange={e=>setTitle(e.target.value)} type="text" className="w-full bg-ink-950 border border-white/10 rounded-xl px-4 py-3 outline-none focus:border-lime" />
              </div>
              <div>
                <label className="block text-[12px] font-semibold text-white/70 mb-2">Date</label>
                <input value={date} onChange={e=>setDate(e.target.value)} type="date" className="w-full bg-ink-950 border border-white/10 rounded-xl px-4 py-3 text-white outline-none focus:border-lime" />
              </div>
              <div>
                <label className="block text-[12px] font-semibold text-white/70 mb-2">Statut</label>
                <select value={status} onChange={e=>setStatus(e.target.value as any)} className="w-full bg-ink-950 border border-white/10 rounded-xl px-4 py-3 outline-none focus:border-lime appearance-none">
                  <option value="hold">Hold</option>
                  <option value="option">Option</option>
                  <option value="confirmed">Confirmed</option>
                  <option value="cancelled">Cancelled</option>
                </select>
              </div>
              <div>
                <label className="block text-[12px] font-semibold text-white/70 mb-2">Nom de la Salle / Festival</label>
                <input value={venueName} onChange={e=>setVenueName(e.target.value)} type="text" className="w-full bg-ink-950 border border-white/10 rounded-xl px-4 py-3 outline-none focus:border-lime" />
              </div>
            </div>
          </section>

          {/* Section 2: Horaires */}
          <section>
            <h3 className="text-sm font-bold uppercase tracking-wider text-white/40 mb-4">Horaires (Run of Show)</h3>
            <div className="grid grid-cols-4 gap-4">
              <div>
                <label className="block text-[12px] font-semibold text-white/70 mb-2">Load In</label>
                <input value={loadIn} onChange={e=>setLoadIn(e.target.value)} type="time" className="w-full bg-ink-950 border border-white/10 rounded-xl px-3 py-3 outline-none focus:border-lime text-center" />
              </div>
              <div>
                <label className="block text-[12px] font-semibold text-white/70 mb-2">Soundcheck</label>
                <input value={soundcheck} onChange={e=>setSoundcheck(e.target.value)} type="time" className="w-full bg-ink-950 border border-white/10 rounded-xl px-3 py-3 outline-none focus:border-lime text-center" />
              </div>
              <div>
                <label className="block text-[12px] font-semibold text-white/70 mb-2">Portes</label>
                <input value={doors} onChange={e=>setDoors(e.target.value)} type="time" className="w-full bg-ink-950 border border-white/10 rounded-xl px-3 py-3 outline-none focus:border-lime text-center" />
              </div>
              <div>
                <label className="block text-[12px] font-semibold text-white/70 mb-2 text-lime">Set Time</label>
                <input value={setTime} onChange={e=>setSetTime(e.target.value)} type="time" className="w-full bg-ink-950 border border-lime/50 rounded-xl px-3 py-3 outline-none focus:border-lime text-center font-bold text-lime" />
              </div>
            </div>
          </section>

          {/* Section 3: Finance & Uploads */}
          <section>
            <h3 className="text-sm font-bold uppercase tracking-wider text-white/40 mb-4">Finance & Documents</h3>
            <div className="grid grid-cols-2 gap-6">
              
              {/* Finance Box */}
              <div className="bg-white/5 border border-white/10 rounded-2xl p-5 space-y-4">
                <div>
                  <label className="block text-[12px] font-semibold text-white/70 mb-2">Cachet Brut (Guarantee)</label>
                  <div className="relative">
                    <span className="absolute left-4 top-3 text-white/50">€</span>
                    <input value={guarantee} onChange={e=>setGuarantee(e.target.value)} type="number" className="w-full bg-ink-950 border border-white/10 rounded-xl pl-8 pr-4 py-3 outline-none focus:border-lime font-bold text-lg" />
                  </div>
                </div>
                
                <div className="pt-2 border-t border-white/5">
                  <div className="flex items-center justify-between text-[13px] mb-2">
                    <span className="text-white/60">Paiements validés :</span>
                    <span className="font-bold">{ev.payments.filter(p => p.status === 'paid').length}</span>
                  </div>
                  <button onClick={simulateUploadPayment} className="w-full py-2.5 bg-white/10 hover:bg-white/20 transition rounded-xl text-[12px] font-semibold flex items-center justify-center gap-2">
                    <IconReceipt width={14} height={14} /> Upload Preuve de Virement
                  </button>
                </div>
              </div>

              {/* Docs Box */}
              <div className="bg-white/5 border border-white/10 rounded-2xl p-5 space-y-4">
                <div className="flex items-center justify-between text-[13px]">
                  <span className="text-white/60">Documents signés :</span>
                  <span className="font-bold">{ev.documents.length}</span>
                </div>
                
                <button onClick={() => simulateUploadDoc('Contrat de Session', 'contract')} className="w-full py-2.5 bg-white/10 hover:bg-white/20 transition rounded-xl text-[12px] font-semibold flex items-center justify-center gap-2">
                  <IconDoc width={14} height={14} /> Upload Contrat (Signé)
                </button>
                
                <button onClick={() => simulateUploadDoc('Tech Rider V2', 'rider')} className="w-full py-2.5 bg-white/10 hover:bg-white/20 transition rounded-xl text-[12px] font-semibold flex items-center justify-center gap-2">
                  <IconDoc width={14} height={14} /> Upload Rider
                </button>
              </div>

            </div>
          </section>

        </div>
      </div>
      
      <style dangerouslySetInnerHTML={{__html: `
        .anim-slide-left { animation: slideLeft 0.3s cubic-bezier(0.16, 1, 0.3, 1) forwards; }
        @keyframes slideLeft { from { transform: translateX(100%); } to { transform: translateX(0); } }
      `}} />
    </div>
  )
}
