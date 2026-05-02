import { useState } from 'react'
import { PhoneFrame, StatusBar } from './components/PhoneFrame'
import { BottomNav, Tab } from './components/BottomNav'
import { Home } from './screens/Home'
import { Calendar } from './screens/Calendar'
import { EventDetail } from './screens/EventDetail'
import { Finance } from './screens/Finance'
import { Profile } from './screens/Profile'
import { Dashboard } from './screens/Dashboard'
import { PromoterForm } from './screens/PromoterForm'
import { Auth } from './screens/Auth'
import { ErrorBoundary } from './components/ErrorBoundary'
import { useApp } from './context'

export default function App() {
  const { user } = useApp()
  const [tab, setTab] = useState<Tab>('home')
  const [eventId, setEventId] = useState<string | null>(null)
  const [promoterViewId, setPromoterViewId] = useState<string | null>(null)

  const openEvent = (id: string) => setEventId(id)
  const closeEvent = () => setEventId(null)

  if (!user) {
    return <Auth />
  }

  if (promoterViewId) {
    return <PromoterForm eventId={promoterViewId} onDone={() => setPromoterViewId(null)} />
  }

  // If user is artist, we only show the mobile frame taking up the whole screen, or centered
  if (user.role === 'artist') {
    return (
      <div className="min-h-screen w-full bg-ink-950 flex items-center justify-center p-4">
        <PhoneFrame>
          <div className="flex flex-col h-full bg-[#0d100d] text-white overflow-hidden relative">
            <StatusBar />
            <div className="flex-1 min-h-0 flex flex-col">
              <ErrorBoundary label="Vue artiste">
                {eventId ? (
                  <EventDetail id={eventId} onBack={closeEvent} />
                ) : tab === 'home' ? (
                  <Home onOpenEvent={openEvent} onTab={setTab} />
                ) : tab === 'calendar' ? (
                  <Calendar onOpenEvent={openEvent} />
                ) : tab === 'finance' ? (
                  <Finance onOpenEvent={openEvent} />
                ) : (
                  <Profile />
                )}
              </ErrorBoundary>
            </div>
            {!eventId && <BottomNav active={tab} onChange={setTab} />}
          </div>
        </PhoneFrame>
      </div>
    )
  }

  return (
    <div className="min-h-screen w-full flex flex-col lg:flex-row bg-ink-950">
      <ErrorBoundary label="Dashboard manager">
        <Dashboard onOpenPromoterForm={(id) => setPromoterViewId(id)} />
      </ErrorBoundary>

      <aside className="hidden lg:flex items-center justify-center min-h-screen w-[400px] xl:w-[500px] shrink-0 bg-ink-950 border-l border-white/10 p-8">
        <PhoneFrame>
          <div className="screen relative">
            <div className="absolute top-0 left-0 w-full h-8 bg-black/60 backdrop-blur z-50 flex items-center justify-center">
              <span className="text-[10px] font-bold text-lime uppercase tracking-wider">Vue Artiste (KX CHR)</span>
            </div>
            <div className="pt-8 flex-1 min-h-0 flex flex-col h-full">
              <StatusBar />
              <div className="flex-1 min-h-0 flex flex-col">
                <ErrorBoundary label="Aperçu artiste">
                  {eventId ? (
                    <EventDetail id={eventId} onBack={closeEvent} />
                  ) : tab === 'home' ? (
                    <Home onOpenEvent={openEvent} onTab={setTab} />
                  ) : tab === 'calendar' ? (
                    <Calendar onOpenEvent={openEvent} />
                  ) : tab === 'finance' ? (
                    <Finance onOpenEvent={openEvent} />
                  ) : (
                    <Profile />
                  )}
                </ErrorBoundary>
              </div>
              {!eventId && <BottomNav active={tab} onChange={setTab} />}
            </div>
          </div>
        </PhoneFrame>
      </aside>
    </div>
  )
}
