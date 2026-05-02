import {
  addDoc,
  collection,
  deleteDoc,
  doc,
  getDoc,
  getDocs,
  onSnapshot,
  setDoc,
  updateDoc,
  writeBatch,
} from 'firebase/firestore'
import { firestore } from './firebase'
import { Artist, ChatMessage, ChatThread, Event } from './types'
import {
  artist as defaultArtist,
  events as defaultEvents,
  threads as defaultThreads,
} from './data'

const EVENTS = 'events'
const THREADS = 'threads'
const META = 'meta'
const ARTIST_DOC = 'artist'
const SEED_DOC = 'seed-status'

export function subscribeEvents(cb: (events: Event[]) => void) {
  return onSnapshot(collection(firestore, EVENTS), (snap) => {
    const list: Event[] = snap.docs.map((d) => d.data() as Event)
    list.sort((a, b) => +new Date(a.date) - +new Date(b.date))
    cb(list)
  })
}

export function subscribeArtist(cb: (artist: Artist | null) => void) {
  return onSnapshot(doc(firestore, META, ARTIST_DOC), (snap) => {
    cb(snap.exists() ? (snap.data() as Artist) : null)
  })
}

export function subscribeThreads(cb: (threads: ChatThread[]) => void) {
  return onSnapshot(collection(firestore, THREADS), (snap) => {
    const list: ChatThread[] = snap.docs.map((d) => d.data() as ChatThread)
    cb(list)
  })
}

export async function seedIfEmpty(): Promise<void> {
  const seedRef = doc(firestore, META, SEED_DOC)
  const seedSnap = await getDoc(seedRef)
  if (seedSnap.exists() && seedSnap.data()?.seeded) return

  // Double-check: only seed if events collection is empty
  const eventsSnap = await getDocs(collection(firestore, EVENTS))
  if (!eventsSnap.empty) {
    await setDoc(seedRef, { seeded: true, at: new Date().toISOString() })
    return
  }

  const batch = writeBatch(firestore)
  defaultEvents.forEach((ev) => {
    batch.set(doc(firestore, EVENTS, ev.id), ev)
  })
  defaultThreads.forEach((th) => {
    batch.set(doc(firestore, THREADS, th.id), th)
  })
  batch.set(doc(firestore, META, ARTIST_DOC), defaultArtist)
  batch.set(seedRef, { seeded: true, at: new Date().toISOString() })
  await batch.commit()
}

// EVENT WRITES
export async function fsAddEvent(e: Event) {
  await setDoc(doc(firestore, EVENTS, e.id), e)
}
export async function fsUpdateEvent(id: string, updates: Partial<Event>) {
  await updateDoc(doc(firestore, EVENTS, id), updates as Record<string, unknown>)
}
export async function fsDeleteEvent(id: string) {
  await deleteDoc(doc(firestore, EVENTS, id))
}

// ARTIST WRITE
export async function fsUpdateArtist(updates: Partial<Artist>) {
  await setDoc(doc(firestore, META, ARTIST_DOC), updates, { merge: true })
}

// THREAD WRITES
export async function fsAddThread(t: ChatThread) {
  await setDoc(doc(firestore, THREADS, t.id), t)
}
export async function fsUpdateThread(id: string, updates: Partial<ChatThread>) {
  await updateDoc(doc(firestore, THREADS, id), updates as Record<string, unknown>)
}
export async function fsDeleteThread(id: string) {
  await deleteDoc(doc(firestore, THREADS, id))
}
export async function fsAddMessage(threadId: string, msg: ChatMessage) {
  const ref = doc(firestore, THREADS, threadId)
  const snap = await getDoc(ref)
  if (!snap.exists()) return
  const t = snap.data() as ChatThread
  await updateDoc(ref, { messages: [...t.messages, msg] })
}

// Util: re-seed forced (debug)
export async function fsResetAndReseed() {
  const evSnap = await getDocs(collection(firestore, EVENTS))
  const thSnap = await getDocs(collection(firestore, THREADS))
  const batch = writeBatch(firestore)
  evSnap.docs.forEach((d) => batch.delete(d.ref))
  thSnap.docs.forEach((d) => batch.delete(d.ref))
  batch.delete(doc(firestore, META, SEED_DOC))
  batch.delete(doc(firestore, META, ARTIST_DOC))
  await batch.commit()
  await seedIfEmpty()
}

// Suppress unused (for future use)
export { addDoc }
