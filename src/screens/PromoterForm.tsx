import React, { useState } from 'react'
import { useApp } from '../context'

export function PromoterForm({ eventId, onDone }: { eventId: string; onDone: () => void }) {
  const { events, updateEvent } = useApp()
  const ev = events.find(e => e.id === eventId)

  const [name, setName] = useState(ev?.venue.contact?.name || '')
  const [phone, setPhone] = useState(ev?.venue.contact?.phone || '')
  const [hotel, setHotel] = useState('')
  const [pickup, setPickup] = useState('')
  const [submitted, setSubmitted] = useState(false)

  if (!ev) return <div className="p-10 text-white">Event not found</div>

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()

    // Create tickets from the logistics info
    const newTickets = [...ev.tickets]
    if (hotel) {
      newTickets.push({
        id: `t-hotel-${Date.now()}`,
        mode: 'hotel',
        carrier: hotel,
        ref: 'TBD',
        pax: ['KX CHR', 'Maxime Lamare']
      })
    }
    if (pickup) {
      newTickets.push({
        id: `t-van-${Date.now()}`,
        mode: 'van',
        carrier: 'Navette sur place',
        ref: 'Pick-up',
        from: 'Arrivée',
        to: 'Hôtel / Venue',
        depart: `${ev.date.slice(0,10)}T${pickup}:00`,
        pax: ['KX CHR', 'Maxime Lamare']
      })
    }

    updateEvent(ev.id, {
      venue: {
        ...ev.venue,
        contact: {
          name,
          phone,
          email: ev.venue.contact?.email || '',
          role: 'Artist Liaison'
        }
      },
      tickets: newTickets
    })

    setSubmitted(true)
  }

  if (submitted) {
    return (
      <div className="min-h-screen bg-ink-950 flex flex-col items-center justify-center p-6 text-center text-white">
        <div className="w-16 h-16 bg-lime text-ink-950 rounded-full flex items-center justify-center mb-6">
          <svg width="24" height="24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24"><path d="M20 6L9 17l-5-5"/></svg>
        </div>
        <h1 className="text-2xl font-bold mb-2">Advancing Saved</h1>
        <p className="text-white/60 max-w-md">Thank you! Your logistics information has been securely transmitted to the artist's management team.</p>
        <button onClick={onDone} className="mt-8 text-lime underline font-semibold text-[14px]">Return to Agent Dashboard</button>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-ink-950 text-white overflow-auto flex flex-col">
      <header className="h-[70px] border-b border-white/10 flex items-center justify-between px-6 md:px-12 shrink-0">
        <div className="flex items-center gap-4">
          <div className="w-10 h-10 rounded-xl bg-white text-ink-950 flex items-center justify-center font-bold text-xl">M</div>
          <div>
            <div className="text-[14px] font-bold">Momentum Agency</div>
            <div className="text-[11px] text-white/50">Advancing Portal</div>
          </div>
        </div>
        <button onClick={onDone} className="text-[13px] text-white/50 hover:text-white">Close simulation</button>
      </header>

      <div className="flex-1 max-w-2xl w-full mx-auto p-6 md:p-12">
        <h1 className="text-3xl font-bold mb-2">Show Advancing</h1>
        <p className="text-white/60 mb-8">Please provide the logistics details for <strong>{ev.title}</strong> in <strong>{ev.venue.city}</strong>.</p>

        <form onSubmit={handleSubmit} className="space-y-8">
          <div className="bg-white/5 border border-white/10 p-6 rounded-2xl space-y-5">
            <h2 className="font-bold text-[15px] border-b border-white/10 pb-3">On-site Contact (Artist Liaison)</h2>
            <div>
              <label className="block text-[12px] font-semibold text-white/70 mb-2">Full Name</label>
              <input required value={name} onChange={e=>setName(e.target.value)} type="text" className="w-full bg-ink-900 border border-white/10 rounded-xl px-4 py-3 outline-none focus:border-lime transition" placeholder="e.g. John Doe" />
            </div>
            <div>
              <label className="block text-[12px] font-semibold text-white/70 mb-2">WhatsApp Number (incl. country code)</label>
              <input required value={phone} onChange={e=>setPhone(e.target.value)} type="text" className="w-full bg-ink-900 border border-white/10 rounded-xl px-4 py-3 outline-none focus:border-lime transition" placeholder="+1 234 567 8900" />
            </div>
          </div>

          <div className="bg-white/5 border border-white/10 p-6 rounded-2xl space-y-5">
            <h2 className="font-bold text-[15px] border-b border-white/10 pb-3">Logistics</h2>
            <div>
              <label className="block text-[12px] font-semibold text-white/70 mb-2">Artist Hotel Name</label>
              <input required value={hotel} onChange={e=>setHotel(e.target.value)} type="text" className="w-full bg-ink-900 border border-white/10 rounded-xl px-4 py-3 outline-none focus:border-lime transition" placeholder="e.g. Mama Shelter" />
            </div>
            <div>
              <label className="block text-[12px] font-semibold text-white/70 mb-2">Airport/Train Pickup Time</label>
              <input required value={pickup} onChange={e=>setPickup(e.target.value)} type="time" className="w-full bg-ink-900 border border-white/10 rounded-xl px-4 py-3 outline-none focus:border-lime transition" />
            </div>
          </div>

          <button type="submit" className="w-full bg-lime text-ink-950 font-bold py-4 rounded-xl text-[15px] hover:opacity-90 transition">
            Submit Advancing
          </button>
        </form>
      </div>
    </div>
  )
}
