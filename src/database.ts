import { Event, Artist, ChatThread } from './types'
import { events as defaultEvents, artist as defaultArtist, threads as defaultThreads } from './data'

const DB_KEY = 'axyo_db_v1'

interface DBState {
  events: Event[]
  artist: Artist
  threads: ChatThread[]
  users: User[]
}

export interface User {
  id: string
  email: string
  passwordHash: string // Just plain text for this mock
  role: 'manager' | 'artist'
  name: string
}

const defaultUsers: User[] = [
  { id: 'u2', email: 'manager@axyo.app', passwordHash: 'test1234', role: 'manager', name: 'Maxime (Manager)' },
  { id: 'u3', email: 'artiste@axyo.app', passwordHash: 'test1234', role: 'artist', name: 'KX CHR (Artiste)' }
]

function getDB(): DBState {
  const stored = localStorage.getItem(DB_KEY)
  if (stored) {
    return JSON.parse(stored)
  }
  
  // Initialize Database
  const initial: DBState = {
    events: defaultEvents,
    artist: defaultArtist,
    threads: defaultThreads,
    users: defaultUsers
  }
  localStorage.setItem(DB_KEY, JSON.stringify(initial))
  return initial
}

function saveDB(state: DBState) {
  localStorage.setItem(DB_KEY, JSON.stringify(state))
}

export const db = {
  getEvents: () => getDB().events,
  saveEvents: (events: Event[]) => {
    const s = getDB()
    s.events = events
    saveDB(s)
  },
  addEvent: (e: Event) => {
    const s = getDB()
    s.events.push(e)
    saveDB(s)
  },
  
  getArtist: () => getDB().artist,
  
  getThreads: () => getDB().threads,
  saveThreads: (threads: ChatThread[]) => {
    const s = getDB()
    s.threads = threads
    saveDB(s)
  },
  
  login: (email: string, pass: string): User | null => {
    const s = getDB()
    const user = s.users.find(u => u.email.toLowerCase() === email.toLowerCase() && u.passwordHash === pass)
    return user || null
  },
  
  signup: (email: string, pass: string, role: 'manager' | 'artist', name: string): User | null => {
    const s = getDB()
    if (s.users.find(u => u.email.toLowerCase() === email.toLowerCase())) return null // already exists
    
    const newUser: User = {
      id: `u-${Date.now()}`,
      email,
      passwordHash: pass,
      role,
      name
    }
    s.users.push(newUser)
    saveDB(s)
    return newUser
  }
}
