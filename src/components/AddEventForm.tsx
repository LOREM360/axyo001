import React, { useState } from 'react'
import { useApp } from '../context'
import { Event } from '../types'

export function AddEventForm({ onClose }: { onClose: () => void }) {
  const { addEvent } = useApp()
  
  const [date, setDate] = useState('')
  const [title, setTitle] = useState('')
  const [city, setCity] = useState('')
  const [countryCode, setCountryCode] = useState('FR')
  const [venueName, setVenueName] = useState('')
  const [capacity, setCapacity] = useState('')
  const [promoterName, setPromoterName] = useState('')
  const [promoterEmail, setPromoterEmail] = useState('')
  const [guarantee, setGuarantee] = useState('')

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()

    const newEvent: Event = {
      id: `ev-${Date.now()}`,
      date: `${date}T20:00:00`,
      status: 'hold',
      title,
      venue: {
        name: venueName,
        city,
        country: countryCode, // Simplified mapping
        countryCode,
        capacity: parseInt(capacity) || 1000,
        type: 'club',
        address: 'TBD',
        lat: 48.8566,
        lng: 2.3522
      },
      promoter: {
        name: promoterName,
        phone: 'TBD',
        email: promoterEmail
      },
      agent: 'Maxime',
      setTime: 'TBD',
      doors: '19:00',
      loadIn: '14:00',
      soundcheck: '16:00',
      deal: {
        guarantee: parseInt(guarantee) || 0,
        deductions: [],
        net: parseInt(guarantee) || 0,
        currency: 'EUR'
      },
      payments: [],
      tickets: [],
      hospitality: [],
      documents: [],
      dayOfShow: []
    }

    addEvent(newEvent)
    onClose()
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-6">
      <div className="absolute inset-0 bg-ink-950/80 backdrop-blur-sm" onClick={onClose} />
      <div className="relative bg-ink-900 border border-white/10 rounded-2xl w-full max-w-2xl overflow-hidden flex flex-col shadow-2xl max-h-[90vh]">
        <div className="flex items-center justify-between px-6 py-4 border-b border-white/10">
          <h2 className="text-xl font-bold text-white">Ajouter une date</h2>
          <button onClick={onClose} className="text-white/50 hover:text-white">Annuler</button>
        </div>
        
        <form onSubmit={handleSubmit} className="flex-1 overflow-auto p-6 space-y-6">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-[12px] font-semibold text-white/70 mb-2">Date du show</label>
              <input required type="date" value={date} onChange={e=>setDate(e.target.value)} className="w-full bg-ink-950 border border-white/10 rounded-lg px-3 py-2 text-white outline-none focus:border-lime" />
            </div>
            <div>
              <label className="block text-[12px] font-semibold text-white/70 mb-2">Titre / Festival</label>
              <input required type="text" value={title} onChange={e=>setTitle(e.target.value)} placeholder="Ex: Festival LOREM" className="w-full bg-ink-950 border border-white/10 rounded-lg px-3 py-2 text-white outline-none focus:border-lime" />
            </div>
          </div>

          <div className="bg-white/5 p-4 rounded-xl space-y-4">
            <h3 className="font-bold text-[14px]">Lieu (Venue)</h3>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-[11px] text-white/60 mb-1">Nom de la salle</label>
                <input required type="text" value={venueName} onChange={e=>setVenueName(e.target.value)} className="w-full bg-ink-950 border border-white/10 rounded-lg px-3 py-2 text-white outline-none" />
              </div>
              <div>
                <label className="block text-[11px] text-white/60 mb-1">Capacité</label>
                <input required type="number" value={capacity} onChange={e=>setCapacity(e.target.value)} className="w-full bg-ink-950 border border-white/10 rounded-lg px-3 py-2 text-white outline-none" />
              </div>
              <div>
                <label className="block text-[11px] text-white/60 mb-1">Ville</label>
                <input required type="text" value={city} onChange={e=>setCity(e.target.value)} className="w-full bg-ink-950 border border-white/10 rounded-lg px-3 py-2 text-white outline-none" />
              </div>
              <div>
                <label className="block text-[11px] text-white/60 mb-1">Pays (Code)</label>
                <input required type="text" value={countryCode} onChange={e=>setCountryCode(e.target.value)} placeholder="FR, UK..." maxLength={2} className="w-full bg-ink-950 border border-white/10 rounded-lg px-3 py-2 text-white outline-none uppercase" />
              </div>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="bg-white/5 p-4 rounded-xl space-y-4">
              <h3 className="font-bold text-[14px]">Promoteur</h3>
              <div>
                <label className="block text-[11px] text-white/60 mb-1">Nom</label>
                <input required type="text" value={promoterName} onChange={e=>setPromoterName(e.target.value)} className="w-full bg-ink-950 border border-white/10 rounded-lg px-3 py-2 text-white outline-none" />
              </div>
              <div>
                <label className="block text-[11px] text-white/60 mb-1">Email</label>
                <input required type="email" value={promoterEmail} onChange={e=>setPromoterEmail(e.target.value)} className="w-full bg-ink-950 border border-white/10 rounded-lg px-3 py-2 text-white outline-none" />
              </div>
            </div>
            
            <div className="bg-white/5 p-4 rounded-xl space-y-4 flex flex-col justify-between">
              <div>
                <h3 className="font-bold text-[14px] mb-4">Finance</h3>
                <label className="block text-[11px] text-white/60 mb-1">Cachet prévu (EUR)</label>
                <input required type="number" value={guarantee} onChange={e=>setGuarantee(e.target.value)} placeholder="Ex: 5000" className="w-full bg-ink-950 border border-white/10 rounded-lg px-3 py-2 text-white outline-none text-2xl font-bold text-lime" />
              </div>
            </div>
          </div>
          
          <div className="pt-4 border-t border-white/10">
            <button type="submit" className="w-full bg-lime text-ink-950 font-bold py-3.5 rounded-xl hover:opacity-90 transition">
              Créer et ajouter au planning
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}
