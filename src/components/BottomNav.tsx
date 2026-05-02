import { IconCalendar, IconCash, IconChat, IconHome, IconUser } from './Icons'

export type Tab = 'home' | 'calendar' | 'finance' | 'profile'

const items: { id: Tab; label: string; Icon: any }[] = [
  { id: 'home', label: 'Home', Icon: IconHome },
  { id: 'calendar', label: 'Tour', Icon: IconCalendar },
  { id: 'finance', label: 'Finance', Icon: IconCash },
  { id: 'profile', label: 'Profile', Icon: IconUser }
]

export function BottomNav({ active, onChange }: { active: Tab; onChange: (t: Tab) => void }) {
  return (
    <div className="px-4 pb-6 pt-2">
      <div className="flex items-center justify-between bg-ink-700/80 backdrop-blur-xl rounded-full px-3 py-2 border border-white/5">
        {items.map(({ id, label, Icon }) => {
          const a = active === id
          return (
            <button
              key={id}
              onClick={() => onChange(id)}
              className={`flex flex-col items-center justify-center gap-0.5 px-2.5 py-2 rounded-full transition ${a ? 'bg-lime text-ink-950' : 'text-white/55'}`}
            >
              <Icon width={20} height={20} strokeWidth={a ? 2.2 : 1.6} />
              <span className={`text-[10px] ${a ? 'font-semibold' : 'font-medium'}`}>{label}</span>
            </button>
          )
        })}
      </div>
    </div>
  )
}
