import { createContext, useContext, useEffect, useState, ReactNode } from 'react'
import { Artist, ChatMessage, ChatThread, Event } from './types'
import { db, User } from './database'
import { artist as defaultArtist } from './data'
import {
  fsAddEvent,
  fsAddMessage,
  fsAddThread,
  fsDeleteEvent,
  fsDeleteThread,
  fsResetAndReseed,
  fsUpdateArtist,
  fsUpdateEvent,
  fsUpdateThread,
  seedIfEmpty,
  subscribeArtist,
  subscribeEvents,
  subscribeThreads,
} from './firestoreDb'

interface AppState {
  events: Event[]
  artist: Artist
  threads: ChatThread[]
  user: User | null
  loading: boolean
  syncError: string | null
  login: (user: User) => void
  logout: () => void
  // Events
  addEvent: (e: Event) => void
  updateEvent: (id: string, updates: Partial<Event>) => void
  deleteEvent: (id: string) => void
  // Artist
  updateArtist: (updates: Partial<Artist>) => void
  // Threads
  addThread: (t: ChatThread) => void
  updateThread: (id: string, updates: Partial<ChatThread>) => void
  deleteThread: (id: string) => void
  addMessage: (threadId: string, msg: ChatMessage) => void
  // Debug
  resetAndReseed: () => Promise<void>
}

const AppContext = createContext<AppState | null>(null)

export function AppProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(() => {
    const s = localStorage.getItem('axyo_session')
    return s ? JSON.parse(s) : null
  })

  const [events, setEvents] = useState<Event[]>([])
  const [artist, setArtist] = useState<Artist>(defaultArtist)
  const [threads, setThreads] = useState<ChatThread[]>([])
  const [loading, setLoading] = useState(true)
  const [syncError, setSyncError] = useState<string | null>(null)

  useEffect(() => {
    let cancelled = false
    seedIfEmpty()
      .catch((err) => {
        if (!cancelled) setSyncError(err instanceof Error ? err.message : String(err))
      })
      .finally(() => {
        if (!cancelled) setLoading(false)
      })
    const unsubE = subscribeEvents((list) => setEvents(list))
    const unsubA = subscribeArtist((a) => {
      if (a) setArtist(a)
    })
    const unsubT = subscribeThreads((list) => setThreads(list))
    return () => {
      cancelled = true
      unsubE()
      unsubA()
      unsubT()
    }
  }, [])

  const login = (u: User) => {
    localStorage.setItem('axyo_session', JSON.stringify(u))
    setUser(u)
  }

  const logout = () => {
    localStorage.removeItem('axyo_session')
    setUser(null)
  }

  const addEvent = (e: Event) => {
    fsAddEvent(e).catch((err) => setSyncError(String(err)))
  }
  const updateEvent = (id: string, updates: Partial<Event>) => {
    fsUpdateEvent(id, updates).catch((err) => setSyncError(String(err)))
  }
  const deleteEvent = (id: string) => {
    fsDeleteEvent(id).catch((err) => setSyncError(String(err)))
  }

  const updateArtist = (updates: Partial<Artist>) => {
    fsUpdateArtist(updates).catch((err) => setSyncError(String(err)))
  }

  const addThread = (t: ChatThread) => {
    fsAddThread(t).catch((err) => setSyncError(String(err)))
  }
  const updateThread = (id: string, updates: Partial<ChatThread>) => {
    fsUpdateThread(id, updates).catch((err) => setSyncError(String(err)))
  }
  const deleteThread = (id: string) => {
    fsDeleteThread(id).catch((err) => setSyncError(String(err)))
  }
  const addMessage = (threadId: string, msg: ChatMessage) => {
    fsAddMessage(threadId, msg).catch((err) => setSyncError(String(err)))
  }

  const resetAndReseed = async () => {
    await fsResetAndReseed()
  }

  // Touch db so its import is used (legacy local users still live there)
  void db

  return (
    <AppContext.Provider
      value={{
        events,
        artist,
        threads,
        user,
        loading,
        syncError,
        login,
        logout,
        addEvent,
        updateEvent,
        deleteEvent,
        updateArtist,
        addThread,
        updateThread,
        deleteThread,
        addMessage,
        resetAndReseed,
      }}
    >
      {children}
    </AppContext.Provider>
  )
}

export function useApp() {
  const ctx = useContext(AppContext)
  if (!ctx) throw new Error('useApp must be used within AppProvider')
  return ctx
}
