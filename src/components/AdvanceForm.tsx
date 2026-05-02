import React, { useState } from 'react'
import { useApp } from '../context'

export function AdvanceForm({ onOpenForm }: { onOpenForm: (id: string) => void }) {
  const { events } = useApp()
  const [selectedEventId, setSelectedEventId] = useState<string>(events[0]?.id)
  const [linkGenerated, setLinkGenerated] = useState(false)

  const selectedEvent = events.find(e => e.id === selectedEventId)

  return (
    <div className="p-10 max-w-4xl mx-auto">
      <div className="mb-8">
        <h2 className="text-2xl font-bold text-white mb-2">Advance Forms (Promoters)</h2>
        <p className="text-white/50 text-[14px]">
          Générez un lien unique à envoyer au promoteur pour qu'il remplisse lui-même les informations de logistique (contacts sur place, hôtels, transferts). 
          Une fois rempli, les données s'ajouteront automatiquement au profil du show.
        </p>
      </div>

      <div className="bg-white/5 border border-white/10 rounded-2xl p-6 mb-8">
        <label className="block text-[13px] font-bold text-white/70 mb-3 uppercase tracking-wide">Sélectionnez un événement</label>
        <select 
          value={selectedEventId} 
          onChange={(e) => {
            setSelectedEventId(e.target.value)
            setLinkGenerated(false)
          }}
          className="w-full bg-ink-950 border border-white/10 text-white rounded-xl px-4 py-3 outline-none focus:border-lime"
        >
          {events.filter(e => e.status !== 'cancelled' && e.status !== 'past').map(e => (
            <option key={e.id} value={e.id}>{e.title} - {e.venue.city} ({new Date(e.date).toLocaleDateString('fr-FR')})</option>
          ))}
        </select>

        <div className="mt-6 pt-6 border-t border-white/10 flex items-center justify-between">
          <div>
            <div className="text-[14px] font-semibold text-white">Lien Promoteur (Simulé)</div>
            <div className="text-[12px] text-white/40 mt-1">
              Testez l'expérience complète en ouvrant la page telle que la verrait le promoteur.
            </div>
          </div>
          <button 
            onClick={() => onOpenForm(selectedEventId)}
            className="px-6 py-2.5 bg-lime text-ink-950 rounded-full text-[14px] font-bold hover:opacity-90 transition"
          >
            Ouvrir le lien (Simulation)
          </button>
        </div>

      </div>
    </div>
  )
}
