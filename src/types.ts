export type PaymentStatus = 'paid' | 'pending' | 'overdue' | 'partial'
export type ShowStatus = 'confirmed' | 'hold' | 'option' | 'cancelled' | 'past'
export type DocStatus = 'signed' | 'unsigned' | 'draft'
export type VenueType = 'club' | 'theatre' | 'arena' | 'festival' | 'outdoor' | 'boat' | 'warehouse'

export interface VenueInfo {
  name: string
  city: string
  country: string
  countryCode: string
  capacity: number
  type: VenueType
  address: string
  lat: number
  lng: number
  contact?: { name: string; role: string; phone: string; email: string }
  notes?: string
}

export interface TransportTicket {
  id: string
  mode: 'flight' | 'train' | 'van' | 'hotel'
  carrier?: string
  ref: string
  from?: string
  to?: string
  depart?: string
  arrive?: string
  pax: string[]
  fileUrl?: string
  seat?: string
}

export interface Payment {
  id: string
  label: string
  amount: number
  currency: string
  due: string
  status: PaymentStatus
  paidAt?: string
  method?: 'wire' | 'cash' | 'card'
  proofUrl?: string
  reference?: string
}

export interface DealBreakdown {
  guarantee: number
  bonus?: number
  deductions: { label: string; amount: number }[]
  withholdingTax?: number
  net: number
  currency: string
}

export interface DayOfShowItem {
  time: string
  label: string
  notes?: string
}

export interface Event {
  id: string
  date: string
  status: ShowStatus
  title: string
  soldOut?: boolean
  venue: VenueInfo
  promoter: { name: string; phone: string; email: string }
  agent: string
  setTime: string
  doors: string
  loadIn: string
  soundcheck: string
  loadOut?: string
  deal: DealBreakdown
  payments: Payment[]
  tickets: TransportTicket[]
  hospitality: { label: string; checked: boolean }[]
  documents: { id: string; name: string; type: string; status: DocStatus; url?: string }[]
  dayOfShow: DayOfShowItem[]
  notes?: string
}

export interface Artist {
  id: string
  name: string
  handle: string
  avatar: string
  agency: string
  manager: { name: string; phone: string; email: string }
}

export interface ChatMessage {
  id: string
  from: 'me' | string
  text: string
  at: string
}

export interface ChatThread {
  id: string
  title: string
  subtitle: string
  eventId?: string
  unread: number
  avatar?: string
  messages: ChatMessage[]
}
