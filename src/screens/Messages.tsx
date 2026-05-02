import { useState } from 'react'
import { useApp } from '../context'
import { IconBack, IconPhone, IconSend } from '../components/Icons'
import { ChatThread } from '../types'

export function Messages() {
  const { threads: initialThreads } = useApp()
  const [threads, setThreads] = useState<ChatThread[]>(initialThreads)
  const [openId, setOpenId] = useState<string | null>(null)

  if (openId) {
    const thread = threads.find(t => t.id === openId)!
    return <ChatView thread={thread} onBack={() => setOpenId(null)} onSend={(text) => {
      setThreads(ts => ts.map(t => t.id === openId
        ? { ...t, messages: [...t.messages, { id: String(Date.now()), from: 'me', text, at: 'now' }] }
        : t))
    }} />
  }

  return (
    <div className="screen">
      <div className="px-5 pt-3 pb-3">
        <div className="text-[11px] uppercase tracking-wider text-white/45 font-semibold">Inbox</div>
        <h1 className="text-[24px] font-bold">Messages</h1>
      </div>

      <div className="scroll-area px-5 pb-4">
        <div className="space-y-2">
          {threads.map(t => (
            <button key={t.id} onClick={() => setOpenId(t.id)} className="w-full card-soft p-3.5 flex items-center gap-3 active:bg-white/[0.05] transition">
              <div className="w-11 h-11 rounded-full bg-ink-700 flex items-center justify-center text-[13px] font-semibold shrink-0">
                {t.title.split(' ').map(s => s[0]).slice(0,2).join('')}
              </div>
              <div className="flex-1 min-w-0 text-left">
                <div className="flex items-center justify-between">
                  <div className="text-[14px] font-semibold truncate">{t.title}</div>
                  {t.unread > 0 && <span className="bg-lime text-ink-950 text-[10px] font-bold rounded-full px-1.5 min-w-[18px] h-[18px] flex items-center justify-center">{t.unread}</span>}
                </div>
                <div className="text-[12px] text-white/55 truncate mt-0.5">{t.messages[t.messages.length - 1].text}</div>
              </div>
            </button>
          ))}
        </div>
      </div>
    </div>
  )
}

function ChatView({ thread, onBack, onSend }: { thread: ChatThread; onBack: () => void; onSend: (t: string) => void }) {
  const [draft, setDraft] = useState('')

  return (
    <div className="screen">
      <div className="px-5 pt-3 pb-3 flex items-center gap-3 border-b border-white/5">
        <button onClick={onBack} className="icon-btn"><IconBack width={18} height={18} /></button>
        <div className="flex-1 min-w-0">
          <div className="text-[15px] font-semibold truncate">{thread.title}</div>
          <div className="text-[11px] text-lime">En ligne</div>
        </div>
        <button className="icon-btn"><IconPhone width={17} height={17} /></button>
      </div>

      <div className="scroll-area px-5 py-4 space-y-2.5">
        <div className="text-center text-[11px] text-white/35 py-1">Aujourd'hui</div>
        {thread.messages.map(m => {
          const me = m.from === 'me'
          return (
            <div key={m.id} className={`flex ${me ? 'justify-end' : 'justify-start'}`}>
              <div className={`max-w-[78%] rounded-2xl px-3.5 py-2.5 text-[13px] ${me ? 'bg-lime text-ink-950 rounded-br-md' : 'bg-ink-700 text-white rounded-bl-md'}`}>
                {m.text}
                <div className={`text-[10px] mt-1 ${me ? 'text-ink-950/60' : 'text-white/45'}`}>{m.at}</div>
              </div>
            </div>
          )
        })}
      </div>

      <div className="px-3 pb-3 pt-2 border-t border-white/5">
        <div className="flex items-center gap-2 mb-2 overflow-x-auto" style={{ scrollbarWidth: 'none' }}>
          {['On arrive', 'Bien reçu', 'Soundcheck OK'].map(s => (
            <button key={s} onClick={() => onSend(s)} className="bg-ink-700 text-white/80 text-[12px] px-3 py-1.5 rounded-full whitespace-nowrap border border-white/5">{s}</button>
          ))}
        </div>
        <div className="flex items-center gap-2 bg-ink-700 rounded-full px-2 py-1.5 border border-white/5">
          <input
            value={draft}
            onChange={e => setDraft(e.target.value)}
            onKeyDown={e => { if (e.key === 'Enter' && draft.trim()) { onSend(draft.trim()); setDraft('') } }}
            placeholder="Message…"
            className="flex-1 bg-transparent outline-none px-3 text-[14px] placeholder:text-white/35"
          />
          <button
            onClick={() => { if (draft.trim()) { onSend(draft.trim()); setDraft('') } }}
            className="w-9 h-9 rounded-full bg-lime text-ink-950 flex items-center justify-center"
          >
            <IconSend width={16} height={16} />
          </button>
        </div>
      </div>
    </div>
  )
}
