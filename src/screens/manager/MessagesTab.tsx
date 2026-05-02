import { useEffect, useRef, useState } from 'react'
import { useApp } from '../../context'
import { ChatThread } from '../../types'

export function MessagesTab() {
  const { threads, addThread, deleteThread, updateThread, addMessage } = useApp()
  const [activeId, setActiveId] = useState<string | null>(null)
  const [draft, setDraft] = useState('')
  const [creatingThread, setCreatingThread] = useState(false)
  const [newTitle, setNewTitle] = useState('')
  const [newSubtitle, setNewSubtitle] = useState('')
  const messagesRef = useRef<HTMLDivElement>(null)

  const active = threads.find((t) => t.id === activeId) || null

  useEffect(() => {
    if (!activeId && threads[0]) setActiveId(threads[0].id)
  }, [threads, activeId])

  useEffect(() => {
    if (messagesRef.current) {
      messagesRef.current.scrollTop = messagesRef.current.scrollHeight
    }
  }, [active?.messages.length])

  const send = () => {
    if (!active || !draft.trim()) return
    addMessage(active.id, {
      id: `m-${Date.now()}`,
      from: 'Maxime Lamare',
      text: draft.trim(),
      at: new Date().toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit' }),
    })
    setDraft('')
  }

  const createThread = () => {
    if (!newTitle.trim()) return
    const t: ChatThread = {
      id: `th-${Date.now()}`,
      title: newTitle.trim(),
      subtitle: newSubtitle.trim() || 'Conversation',
      unread: 0,
      messages: [],
    }
    addThread(t)
    setActiveId(t.id)
    setNewTitle('')
    setNewSubtitle('')
    setCreatingThread(false)
  }

  const removeThread = (id: string, title: string) => {
    if (confirm(`Supprimer la conversation "${title}" ?`)) {
      deleteThread(id)
      if (activeId === id) setActiveId(null)
    }
  }

  return (
    <div className="space-y-5">
      <div>
        <h2 className="text-2xl font-bold mb-1">Messages</h2>
        <p className="text-white/50 text-sm">Conversations visibles côté artiste — éditables en direct.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-[280px_1fr] gap-4 h-[calc(100vh-300px)] min-h-[500px]">
        <aside className="bg-white/5 border border-white/10 rounded-2xl flex flex-col overflow-hidden">
          <div className="p-3 border-b border-white/10 flex items-center justify-between">
            <span className="text-xs uppercase font-bold tracking-wide text-white/50">Conversations</span>
            <button
              onClick={() => setCreatingThread(true)}
              className="text-xs font-bold text-lime hover:text-lime/70 transition"
            >
              + Nouvelle
            </button>
          </div>

          {creatingThread && (
            <div className="p-3 border-b border-white/10 space-y-2 bg-lime/[0.04]">
              <input
                value={newTitle}
                onChange={(e) => setNewTitle(e.target.value)}
                placeholder="Titre"
                className="w-full bg-white/5 border border-white/10 rounded-lg px-3 py-2 text-xs"
              />
              <input
                value={newSubtitle}
                onChange={(e) => setNewSubtitle(e.target.value)}
                placeholder="Sous-titre (optionnel)"
                className="w-full bg-white/5 border border-white/10 rounded-lg px-3 py-2 text-xs"
              />
              <div className="flex gap-2">
                <button onClick={createThread} className="flex-1 bg-lime text-ink-950 rounded-lg px-3 py-2 text-xs font-bold">
                  Créer
                </button>
                <button
                  onClick={() => {
                    setCreatingThread(false)
                    setNewTitle('')
                    setNewSubtitle('')
                  }}
                  className="px-3 py-2 text-xs text-white/60"
                >
                  Annuler
                </button>
              </div>
            </div>
          )}

          <div className="flex-1 overflow-y-auto">
            {threads.map((t) => {
              const last = t.messages[t.messages.length - 1]
              return (
                <button
                  key={t.id}
                  onClick={() => setActiveId(t.id)}
                  className={`w-full text-left p-3 border-b border-white/5 transition ${
                    activeId === t.id ? 'bg-lime/10' : 'hover:bg-white/[0.03]'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-semibold truncate">{t.title}</span>
                    {t.unread > 0 && (
                      <span className="text-[10px] bg-lime text-ink-950 font-bold rounded-full px-2 py-0.5 ml-2">
                        {t.unread}
                      </span>
                    )}
                  </div>
                  <div className="text-[11px] text-white/40 mt-0.5 truncate">{t.subtitle}</div>
                  {last && <div className="text-[11px] text-white/50 mt-1 truncate">{last.text}</div>}
                </button>
              )
            })}
            {threads.length === 0 && <div className="p-6 text-center text-white/40 text-sm">Aucune conversation.</div>}
          </div>
        </aside>

        <main className="bg-white/5 border border-white/10 rounded-2xl flex flex-col overflow-hidden">
          {active ? (
            <>
              <div className="px-5 py-3 border-b border-white/10 flex items-center justify-between">
                <div>
                  <div className="text-sm font-bold">{active.title}</div>
                  <div className="text-[11px] text-white/50">{active.subtitle}</div>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => updateThread(active.id, { unread: 0 })}
                    className="text-[11px] text-white/50 hover:text-white"
                  >
                    Marquer lu
                  </button>
                  <button
                    onClick={() => removeThread(active.id, active.title)}
                    className="text-[11px] text-white/50 hover:text-red-400"
                  >
                    Supprimer
                  </button>
                </div>
              </div>

              <div ref={messagesRef} className="flex-1 overflow-y-auto p-5 space-y-3">
                {active.messages.map((m) => (
                  <div
                    key={m.id}
                    className={`flex ${m.from === 'me' ? 'justify-end' : 'justify-start'}`}
                  >
                    <div
                      className={`max-w-[70%] rounded-2xl px-4 py-2.5 text-sm ${
                        m.from === 'me' ? 'bg-white/10' : 'bg-lime/15 border border-lime/20'
                      }`}
                    >
                      {m.from !== 'me' && <div className="text-[10px] uppercase tracking-wider text-lime mb-1">{m.from}</div>}
                      <p className="leading-relaxed">{m.text}</p>
                      <div className="text-[10px] text-white/40 mt-1 text-right">{m.at}</div>
                    </div>
                  </div>
                ))}
                {active.messages.length === 0 && (
                  <p className="text-center text-white/40 text-sm">Pas encore de message.</p>
                )}
              </div>

              <div className="p-3 border-t border-white/10 flex gap-2">
                <input
                  value={draft}
                  onChange={(e) => setDraft(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' && !e.shiftKey) {
                      e.preventDefault()
                      send()
                    }
                  }}
                  placeholder="Écris à l'artiste…"
                  className="flex-1 bg-white/5 border border-white/10 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:border-lime/50"
                />
                <button
                  onClick={send}
                  disabled={!draft.trim()}
                  className="px-4 py-2.5 bg-lime text-ink-950 rounded-xl text-sm font-bold disabled:opacity-40"
                >
                  Envoyer
                </button>
              </div>
            </>
          ) : (
            <div className="flex-1 flex items-center justify-center text-white/40 text-sm">
              Sélectionne ou crée une conversation.
            </div>
          )}
        </main>
      </div>
    </div>
  )
}
