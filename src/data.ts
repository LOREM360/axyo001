import { Artist, ChatThread, DealBreakdown, Event, Payment, TransportTicket, VenueType } from './types'

export const artist: Artist = {
  id: 'kxchr',
  name: 'KX CHR',
  handle: '@kxchr',
  avatar: 'KX',
  agency: 'AXYO Booking',
  manager: { name: 'Maxime Lamare', phone: '+33 6 14 22 88 17', email: 'maxime@lorem360.com' }
}

type Seed = {
  date: string
  title: string
  city: string
  country: string
  cc: string
  cap: number
  type: VenueType
  lat: number
  lng: number
  fee: number
  curr: string
  soldOut?: boolean
  hold?: boolean
}

const seeds: Seed[] = [
  { date: '2026-06-04', title: 'Guest — Eclipse', city: 'Le Mans', country: 'France', cc: 'FRA', cap: 1800, type: 'club', lat: 48.00, lng: 0.20, fee: 9000, curr: 'EUR', soldOut: true },
  { date: '2026-06-05', title: 'Interference Festival', city: 'Toulouse', country: 'France', cc: 'FRA', cap: 8000, type: 'festival', lat: 43.60, lng: 1.44, fee: 22000, curr: 'EUR' },
  { date: '2026-06-11', title: 'Spot Club', city: 'Rouen', country: 'France', cc: 'FRA', cap: 1200, type: 'club', lat: 49.44, lng: 1.10, fee: 6500, curr: 'EUR' },
  { date: '2026-06-12', title: 'Affenkäfig Festival', city: 'Munich', country: 'Allemagne', cc: 'GER', cap: 5000, type: 'festival', lat: 48.14, lng: 11.58, fee: 18000, curr: 'EUR' },
  { date: '2026-06-18', title: 'Dangerous Good', city: 'Brisbane', country: 'Australie', cc: 'AUS', cap: 3000, type: 'club', lat: -27.47, lng: 153.03, fee: 14000, curr: 'AUD', soldOut: true },
  { date: '2026-06-19', title: 'Dangerous Good', city: 'Perth', country: 'Australie', cc: 'AUS', cap: 2500, type: 'club', lat: -31.95, lng: 115.86, fee: 12500, curr: 'AUD', soldOut: true },
  { date: '2026-06-20', title: 'Afterparty', city: 'Perth', country: 'Australie', cc: 'AUS', cap: 800, type: 'club', lat: -31.95, lng: 115.86, fee: 7000, curr: 'AUD', soldOut: true },
  { date: '2026-06-25', title: 'Dangerous Good', city: 'Sydney', country: 'Australie', cc: 'AUS', cap: 4000, type: 'club', lat: -33.87, lng: 151.21, fee: 16000, curr: 'AUD', soldOut: true },
  { date: '2026-06-26', title: 'Dangerous Good', city: 'Melbourne', country: 'Australie', cc: 'AUS', cap: 3500, type: 'club', lat: -37.81, lng: 144.96, fee: 15000, curr: 'AUD', soldOut: true },
  { date: '2026-06-27', title: 'Évasion Festival', city: 'Lyon', country: 'France', cc: 'FRA', cap: 12000, type: 'festival', lat: 45.76, lng: 4.83, fee: 28000, curr: 'EUR' },
  { date: '2026-07-02', title: 'Fuse Bruxelles', city: 'Brussels', country: 'Belgique', cc: 'BEL', cap: 1500, type: 'club', lat: 50.85, lng: 4.35, fee: 8500, curr: 'EUR' },
  { date: '2026-07-03', title: 'Open Rave — Organik', city: 'Paris', country: 'France', cc: 'FRA', cap: 2500, type: 'warehouse', lat: 48.86, lng: 2.35, fee: 11000, curr: 'EUR', soldOut: true },
  { date: '2026-07-03', title: 'Thunder', city: 'Strasbourg', country: 'France', cc: 'FRA', cap: 1800, type: 'club', lat: 48.58, lng: 7.75, fee: 9000, curr: 'EUR', hold: true },
  { date: '2026-07-08', title: 'Overabove', city: 'Kuala Lumpur', country: 'Malaisie', cc: 'MAL', cap: 4000, type: 'festival', lat: 3.14, lng: 101.69, fee: 14000, curr: 'USD' },
  { date: '2026-07-10', title: 'Show ABE — TBD', city: 'Taipei', country: 'Taïwan', cc: 'TAI', cap: 2200, type: 'club', lat: 25.03, lng: 121.57, fee: 13000, curr: 'USD' },
  { date: '2026-07-11', title: 'Verknipt — Papaya Club', city: 'Pula', country: 'Croatie', cc: 'CRO', cap: 5000, type: 'festival', lat: 44.87, lng: 13.85, fee: 22000, curr: 'EUR', soldOut: true },
  { date: '2026-07-13', title: 'Verknipt — Boat Party', city: 'Pula', country: 'Croatie', cc: 'CRO', cap: 1500, type: 'boat', lat: 44.87, lng: 13.85, fee: 12000, curr: 'EUR', soldOut: true },
  { date: '2026-07-16', title: 'Alta', city: 'Taichung', country: 'Taïwan', cc: 'TAI', cap: 1800, type: 'club', lat: 24.14, lng: 120.68, fee: 10000, curr: 'USD' },
  { date: '2026-07-17', title: 'Show ABE — TBD', city: 'Taipei', country: 'Taïwan', cc: 'TAI', cap: 2500, type: 'club', lat: 25.03, lng: 121.57, fee: 13000, curr: 'USD' },
  { date: '2026-07-29', title: 'Closer LA', city: 'Los Angeles', country: 'USA', cc: 'USA', cap: 2500, type: 'club', lat: 34.05, lng: -118.24, fee: 15000, curr: 'USD' },
  { date: '2026-07-30', title: 'Techno Brooklyn', city: 'Dallas', country: 'USA', cc: 'USA', cap: 2000, type: 'warehouse', lat: 32.78, lng: -96.80, fee: 12000, curr: 'USD' },
  { date: '2026-07-31', title: 'Blackdoom', city: 'Miami', country: 'USA', cc: 'USA', cap: 2200, type: 'club', lat: 25.76, lng: -80.19, fee: 13000, curr: 'USD' },
  { date: '2026-07-31', title: 'CodeRed LA', city: 'Los Angeles', country: 'USA', cc: 'USA', cap: 1800, type: 'club', lat: 34.05, lng: -118.24, fee: 11000, curr: 'USD', hold: true },
  { date: '2026-08-01', title: 'SXTCSY', city: 'Los Angeles', country: 'USA', cc: 'USA', cap: 2000, type: 'club', lat: 34.05, lng: -118.24, fee: 13500, curr: 'USD' },
  { date: '2026-08-01', title: 'Trinity', city: 'Los Angeles', country: 'USA', cc: 'USA', cap: 1500, type: 'club', lat: 34.05, lng: -118.24, fee: 9500, curr: 'USD' },
  { date: '2026-08-06', title: 'Techno Brooklyn', city: 'New York', country: 'USA', cc: 'USA', cap: 3500, type: 'warehouse', lat: 40.71, lng: -74.00, fee: 17000, curr: 'USD' },
  { date: '2026-08-07', title: 'Techno Brooklyn', city: 'Denver', country: 'USA', cc: 'USA', cap: 1800, type: 'warehouse', lat: 39.74, lng: -104.99, fee: 11000, curr: 'USD' },
  { date: '2026-08-14', title: 'Rave Mania', city: 'Düsseldorf', country: 'Allemagne', cc: 'GER', cap: 8000, type: 'festival', lat: 51.23, lng: 6.78, fee: 18000, curr: 'EUR' },
  { date: '2026-08-29', title: 'Hangar DS', city: 'Bordeaux', country: 'France', cc: 'FRA', cap: 4000, type: 'warehouse', lat: 44.84, lng: -0.58, fee: 12500, curr: 'EUR' },
  { date: '2026-09-03', title: 'Energy Festival', city: 'Berlin', country: 'Allemagne', cc: 'GER', cap: 15000, type: 'festival', lat: 52.52, lng: 13.41, fee: 32000, curr: 'EUR' },
  { date: '2026-09-04', title: 'Hostile Takeover — E1', city: 'London', country: 'UK', cc: 'UK', cap: 3000, type: 'warehouse', lat: 51.51, lng: -0.13, fee: 14000, curr: 'GBP' },
  { date: '2026-09-05', title: 'Impact', city: 'Angers', country: 'France', cc: 'FRA', cap: 8000, type: 'festival', lat: 47.47, lng: -0.55, fee: 22000, curr: 'EUR', soldOut: true },
  { date: '2026-09-12', title: 'Impact', city: 'Tarbes', country: 'France', cc: 'FRA', cap: 4500, type: 'festival', lat: 43.23, lng: 0.07, fee: 15000, curr: 'EUR' },
  { date: '2026-09-25', title: 'Utopia Festival', city: 'Marseille', country: 'France', cc: 'FRA', cap: 12000, type: 'festival', lat: 43.30, lng: 5.37, fee: 26000, curr: 'EUR' },
  { date: '2026-09-26', title: 'Sonora x Impact', city: 'Paris', country: 'France', cc: 'FRA', cap: 10000, type: 'festival', lat: 48.86, lng: 2.35, fee: 30000, curr: 'EUR' }
]

function dealOf(s: Seed): DealBreakdown {
  const commission = Math.round(s.fee * 0.10)
  const wht = ['MAL', 'TAI', 'USA', 'AUS', 'UK'].includes(s.cc) ? Math.round(s.fee * 0.15) : 0
  const local = s.type === 'festival' ? 0 : Math.round(s.fee * 0.05)
  const deductions: { label: string; amount: number }[] = [{ label: 'Agency commission 10%', amount: commission }]
  if (local) deductions.push({ label: 'Local production', amount: local })
  return {
    guarantee: s.fee,
    deductions,
    withholdingTax: wht || undefined,
    net: s.fee - commission - local - wht,
    currency: s.curr
  }
}

function paymentsOf(s: Seed, idx: number): Payment[] {
  const half = Math.round(s.fee / 2)
  const date = new Date(s.date)
  const depDue = new Date(date); depDue.setDate(depDue.getDate() - 30)
  const depDueIso = depDue.toISOString().slice(0, 10)
  const balDueIso = s.date

  // Today is 2026-05-01 — deposits before May 1 should be paid; after = pending; overdue if a few specific
  const today = new Date('2026-05-01')
  let depStatus: Payment['status']
  if (depDue < today) {
    depStatus = idx % 7 === 0 ? 'overdue' : 'paid'
  } else {
    depStatus = 'pending'
  }

  return [
    {
      id: `p${idx}-d`,
      label: 'Acompte 50%',
      amount: half,
      currency: s.curr,
      due: depDueIso,
      status: depStatus,
      paidAt: depStatus === 'paid' ? depDueIso : undefined,
      method: 'wire',
      reference: depStatus === 'paid' ? `AXY-${1000 + idx}` : undefined,
      proofUrl: depStatus === 'paid' ? '#' : undefined
    },
    {
      id: `p${idx}-b`,
      label: 'Solde',
      amount: s.fee - half,
      currency: s.curr,
      due: balDueIso,
      status: 'pending',
      method: 'wire'
    }
  ]
}

function ticketsOf(s: Seed, idx: number): TransportTicket[] {
  const date = new Date(s.date)
  const depDate = new Date(date); depDate.setHours(8, 30)
  const arrDate = new Date(date); arrDate.setHours(date.getHours() < 22 ? 14 : 16, 0)
  const ext = ['MAL','TAI','USA','AUS'].includes(s.cc)
  const eu = ['FRA','BEL','GER','UK','CRO'].includes(s.cc)

  if (ext) {
    return [{
      id: `t${idx}-1`,
      mode: 'flight',
      carrier: s.cc === 'AUS' ? 'Qantas QF12' : s.cc === 'USA' ? 'Air France AF66' : s.cc === 'MAL' ? 'Malaysia MH21' : 'EVA Air BR88',
      ref: `BK-${1500 + idx}`,
      from: 'CDG',
      to: airportOf(s.city),
      depart: depDate.toISOString(),
      arrive: arrDate.toISOString(),
      pax: ['KX CHR', 'Maxime Lamare'],
      seat: '7A / 7B',
      fileUrl: '#'
    }, {
      id: `t${idx}-h`,
      mode: 'hotel',
      carrier: 'Hôtel partenaire',
      ref: `HT-${2000 + idx}`,
      pax: ['KX CHR'],
      fileUrl: '#'
    }]
  }
  if (eu && s.city !== 'Lyon') {
    if (['Paris','Bordeaux','Lyon','Marseille','Strasbourg','Rouen','Le Mans','Tarbes','Angers'].includes(s.city)) {
      return [{
        id: `t${idx}-1`,
        mode: 'train',
        carrier: 'SNCF TGV',
        ref: `INOUI ${6000 + idx}`,
        from: 'Lyon Part-Dieu',
        to: `Gare ${s.city}`,
        depart: depDate.toISOString(),
        arrive: arrDate.toISOString(),
        pax: ['KX CHR', 'Maxime Lamare'],
        seat: 'V.4 — 22/24',
        fileUrl: '#'
      }]
    }
    return [{
      id: `t${idx}-1`,
      mode: 'flight',
      carrier: s.city === 'London' ? 'Air France AF1276' : s.city === 'Berlin' ? 'easyJet EZS3023' : 'Air France AF1140',
      ref: `BK-${1500 + idx}`,
      from: 'LYS',
      to: airportOf(s.city),
      depart: depDate.toISOString(),
      arrive: arrDate.toISOString(),
      pax: ['KX CHR', 'Maxime Lamare'],
      fileUrl: '#'
    }]
  }
  return []
}

function airportOf(city: string): string {
  const m: Record<string, string> = {
    'Brisbane': 'BNE', 'Perth': 'PER', 'Sydney': 'SYD', 'Melbourne': 'MEL',
    'Kuala Lumpur': 'KUL', 'Taipei': 'TPE', 'Taichung': 'RMQ',
    'Los Angeles': 'LAX', 'Dallas': 'DFW', 'Miami': 'MIA', 'New York': 'JFK', 'Denver': 'DEN',
    'London': 'LHR', 'Berlin': 'BER', 'Brussels': 'BRU', 'Munich': 'MUC', 'Düsseldorf': 'DUS',
    'Pula': 'PUY'
  }
  return m[city] || city.slice(0, 3).toUpperCase()
}

function hospitalityOf(s: Seed) {
  const base = [
    { label: 'Eau plate x8', checked: true },
    { label: 'Fruits frais', checked: true },
    { label: 'Serviettes propres x4', checked: false }
  ]
  if (s.type === 'festival') base.push({ label: 'Loge dédiée artiste', checked: true })
  if (s.country === 'USA' || s.country === 'Australie') base.push({ label: 'Repas chaud post-show', checked: false })
  return base
}

function dayOfShowOf(s: Seed) {
  return [
    { time: '14:00', label: 'Load-in', notes: 'Backline confirmé sur place' },
    { time: '17:30', label: 'Soundcheck' },
    { time: '20:00', label: 'Doors' },
    { time: setTimeOf(s), label: 'KX CHR — set' },
    { time: '03:30', label: 'Load-out' }
  ]
}

function setTimeOf(s: Seed): string {
  if (s.type === 'festival') return '23:00'
  if (s.type === 'boat') return '15:00'
  return s.soldOut ? '01:30' : '02:00'
}

function statusOf(s: Seed) {
  if (s.hold) return 'hold' as const
  return 'confirmed' as const
}

export const events: Event[] = seeds.map((s, i) => {
  const id = `e${i + 1}`
  const setT = setTimeOf(s)
  const setDate = new Date(s.date)
  const [h, m] = setT.split(':').map(Number)
  setDate.setHours(h, m, 0, 0)
  return {
    id,
    date: setDate.toISOString(),
    status: statusOf(s),
    title: s.title,
    soldOut: s.soldOut,
    venue: {
      name: s.title,
      city: s.city,
      country: s.country,
      countryCode: s.cc,
      capacity: s.cap,
      type: s.type,
      address: `${s.city}, ${s.country}`,
      lat: s.lat,
      lng: s.lng,
      contact: {
        name: 'Production locale',
        role: s.type === 'festival' ? 'Artist liaison' : 'Production manager',
        phone: '+00 0 00 00 00 00',
        email: `prod@${slug(s.title)}.com`
      }
    },
    promoter: {
      name: s.title,
      phone: '+00 0 00 00 00 00',
      email: `book@${slug(s.title)}.com`
    },
    agent: 'Maxime Lamare',
    setTime: setT,
    doors: '20:00',
    loadIn: '14:00',
    soundcheck: '17:30',
    loadOut: '03:30',
    deal: dealOf(s),
    payments: paymentsOf(s, i),
    tickets: ticketsOf(s, i),
    hospitality: hospitalityOf(s),
    documents: [
      { id: `d${i}-1`, name: 'Contract.pdf', type: 'contract', status: s.hold ? 'unsigned' : 'signed' },
      ...(s.cc !== 'FRA' ? [{ id: `d${i}-2`, name: s.cc === 'USA' || s.cc === 'AUS' ? 'Withholding cert.pdf' : 'A1 form.pdf', type: 'admin', status: 'signed' as const }] : []),
      { id: `d${i}-3`, name: 'Tech rider 2026.pdf', type: 'rider', status: 'signed' }
    ],
    dayOfShow: dayOfShowOf(s)
  }
})

function slug(s: string) {
  return s.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')
}

export const threads: ChatThread[] = [
  {
    id: 'th1',
    title: 'Maxime Lamare',
    subtitle: 'Manager',
    unread: 1,
    messages: [
      { id: 'm1', from: 'Maxime Lamare', text: 'Salut, j\'ai relancé Verknipt pour le solde Pula. Je te tiens au courant.', at: '11:42' },
      { id: 'm2', from: 'me', text: 'Top, merci.', at: '11:50' },
      { id: 'm3', from: 'Maxime Lamare', text: 'Au fait — confirme-moi le set time de Berlin le 03/09, ils proposent 23h ou 01h.', at: '12:08' }
    ]
  },
  {
    id: 'th2',
    title: 'Verknipt — Pula',
    subtitle: 'Promoter · Croatie',
    eventId: 'e16',
    unread: 0,
    messages: [
      { id: 'm4', from: 'Verknipt', text: 'Ferry vers Brijuni confirmé. Pickup au port à 13h.', at: 'hier' },
      { id: 'm5', from: 'me', text: 'Parfait.', at: 'hier' }
    ]
  },
  {
    id: 'th3',
    title: 'Closer LA',
    subtitle: 'Promoter · Los Angeles',
    eventId: 'e20',
    unread: 2,
    messages: [
      { id: 'm6', from: 'Closer LA', text: 'Hey KX, work permit needed — sending the form by EOD.', at: '10:14' },
      { id: 'm7', from: 'Closer LA', text: 'Also, hotel booked at Mama Shelter Hollywood.', at: '10:15' }
    ]
  },
  {
    id: 'th4',
    title: 'Eclipse — Le Mans',
    subtitle: 'Promoter · France',
    eventId: 'e1',
    unread: 0,
    messages: [
      { id: 'm8', from: 'Eclipse', text: 'Sold out confirmé, on a rajouté 200 places.', at: '08:30' }
    ]
  }
]
