export interface Appointment {
  id: string
  patientName: string
  patientEmail: string
  patientPhone: string
  service: string
  specialist: string
  date: string
  time: string
  status: 'Confirmed' | 'Pending' | 'Completed' | 'Cancelled'
  notes?: string
  createdAt: string
  source: 'Online Form' | 'AI Assistant' | 'Concierge'
}

export interface ServiceItem {
  id: string
  name: string
  category: string
  duration: string
  price: string
  description: string
}

export interface SpecialistItem {
  id: string
  name: string
  role: string
  specialty: string
  availableDays: string[]
  avatar: string
}

const INITIAL_APPOINTMENTS: Appointment[] = [
  {
    id: 'IV-9081',
    patientName: 'Sophia Montgomery',
    patientEmail: 'sophia.m@example.com',
    patientPhone: '+44 7700 900077',
    service: 'Porcelain Veneers',
    specialist: 'Dr. Sofia Dante',
    date: '2026-07-28',
    time: '10:30 AM',
    status: 'Confirmed',
    notes: 'Consultation for 8 upper veneers. Requested morning slot.',
    createdAt: '2026-07-25T14:20:00Z',
    source: 'AI Assistant',
  },
  {
    id: 'IV-9082',
    patientName: 'Julian Vance',
    patientEmail: 'j.vance@techcorp.io',
    patientPhone: '+44 7700 900142',
    service: 'Dental Implants',
    specialist: 'Dr. Marcus Vale',
    date: '2026-07-28',
    time: '02:00 PM',
    status: 'Confirmed',
    notes: 'Single lower molar implant assessment and 3D CBCT scan.',
    createdAt: '2026-07-25T16:45:00Z',
    source: 'Online Form',
  },
  {
    id: 'IV-9083',
    patientName: 'Elena Rostova',
    patientEmail: 'elena.r@luxury.ch',
    patientPhone: '+41 79 123 4567',
    service: 'Teeth Whitening',
    specialist: 'Dr. Sofia Dante',
    date: '2026-07-29',
    time: '11:15 AM',
    status: 'Pending',
    notes: 'Pre-wedding laser whitening package.',
    createdAt: '2026-07-26T08:10:00Z',
    source: 'AI Assistant',
  },
  {
    id: 'IV-9084',
    patientName: 'Marcus Holloway',
    patientEmail: 'm.holloway@design.co.uk',
    patientPhone: '+44 7700 900881',
    service: 'Clear Aligners',
    specialist: 'Dr. Aria Renault',
    date: '2026-07-30',
    time: '04:30 PM',
    status: 'Confirmed',
    notes: 'Digital Smile Design 3D preview and aligner fitting.',
    createdAt: '2026-07-24T11:05:00Z',
    source: 'Online Form',
  },
  {
    id: 'IV-9085',
    patientName: 'Charlotte De Witt',
    patientEmail: 'charlotte@dewitt.be',
    patientPhone: '+32 470 12 34 56',
    service: 'Ceramic Crowns',
    specialist: 'Dr. Elias Thorn',
    date: '2026-07-31',
    time: '09:00 AM',
    status: 'Pending',
    notes: 'CEREC same-day crown for upper premolar.',
    createdAt: '2026-07-26T09:30:00Z',
    source: 'Concierge',
  },
]

const INITIAL_SERVICES: ServiceItem[] = [
  {
    id: 'srv-1',
    name: 'Porcelain Veneers',
    category: 'Aesthetic Dentistry',
    duration: '90 min',
    price: '£950 / tooth',
    description: 'Ultra-thin Swiss porcelain shells hand-crafted for flawless shape and radiance.',
  },
  {
    id: 'srv-2',
    name: 'Teeth Whitening',
    category: 'Aesthetic Dentistry',
    duration: '60 min',
    price: '£450',
    description: 'In-clinic painless laser whitening delivering up to 8 shades brighter.',
  },
  {
    id: 'srv-3',
    name: 'Dental Implants',
    category: 'Reconstructive',
    duration: '120 min',
    price: '£2,200',
    description: 'Swiss Straumann titanium & zirconia root implants with lifetime guarantee.',
  },
  {
    id: 'srv-4',
    name: 'Clear Aligners',
    category: 'Orthodontics',
    duration: '45 min',
    price: '£3,200',
    description: 'Discreet 3D-planned invisible alignment system.',
  },
  {
    id: 'srv-5',
    name: 'Ceramic Crowns',
    category: 'Restorative',
    duration: '90 min',
    price: '£850',
    description: 'Same-day CEREC CAD/CAM precision ceramic crowns.',
  },
  {
    id: 'srv-6',
    name: 'Digital Smile Design',
    category: 'Consultation',
    duration: '60 min',
    price: '£250',
    description: '3D facial scanning, AI smile simulation, and physical try-in mockup.',
  },
]

const INITIAL_SPECIALISTS: SpecialistItem[] = [
  {
    id: 'doc-1',
    name: 'Dr. Sofia Dante',
    role: 'Lead Aesthetic Surgeon',
    specialty: 'Porcelain Veneers & Smile Makeovers',
    availableDays: ['Mon', 'Tue', 'Thu', 'Fri'],
    avatar: '/images/team-1.png',
  },
  {
    id: 'doc-2',
    name: 'Dr. Aria Renault',
    role: 'Chief Orthodontist',
    specialty: '3D Clear Aligners & DSD',
    availableDays: ['Mon', 'Wed', 'Fri', 'Sat'],
    avatar: '/images/team-3.png',
  },
  {
    id: 'doc-3',
    name: 'Dr. Marcus Vale',
    role: 'Head of Implant Surgery',
    specialty: 'Swiss Implants & Bone Grafting',
    availableDays: ['Tue', 'Wed', 'Thu'],
    avatar: '/images/team-5.png',
  },
  {
    id: 'doc-4',
    name: 'Dr. Elias Thorn',
    role: 'Restorative & Endodontics',
    specialty: 'CEREC Crowns & Micro-Root Canal',
    availableDays: ['Mon', 'Tue', 'Wed', 'Fri'],
    avatar: '/images/team-7.png',
  },
]

export function getAppointments(): Appointment[] {
  if (typeof window === 'undefined') return INITIAL_APPOINTMENTS
  const stored = localStorage.getItem('ivory_appointments')
  if (!stored) {
    localStorage.setItem('ivory_appointments', JSON.stringify(INITIAL_APPOINTMENTS))
    return INITIAL_APPOINTMENTS
  }
  try {
    return JSON.parse(stored)
  } catch {
    return INITIAL_APPOINTMENTS
  }
}

export function saveAppointments(list: Appointment[]) {
  if (typeof window === 'undefined') return
  localStorage.setItem('ivory_appointments', JSON.stringify(list))
}

export function addAppointment(appt: Omit<Appointment, 'id' | 'createdAt'>): Appointment {
  const current = getAppointments()
  const newAppt: Appointment = {
    ...appt,
    id: `IV-${Math.floor(1000 + Math.random() * 9000)}`,
    createdAt: new Date().toISOString(),
  }
  const updated = [newAppt, ...current]
  saveAppointments(updated)
  return newAppt
}

export function updateAppointmentStatus(id: string, status: Appointment['status']) {
  const current = getAppointments()
  const updated = current.map((a) => (a.id === id ? { ...a, status } : a))
  saveAppointments(updated)
  return updated
}

export function deleteAppointment(id: string) {
  const current = getAppointments()
  const updated = current.filter((a) => a.id !== id)
  saveAppointments(updated)
  return updated
}

export function getServices(): ServiceItem[] {
  if (typeof window === 'undefined') return INITIAL_SERVICES
  const stored = localStorage.getItem('ivory_services')
  if (!stored) {
    localStorage.setItem('ivory_services', JSON.stringify(INITIAL_SERVICES))
    return INITIAL_SERVICES
  }
  try {
    return JSON.parse(stored)
  } catch {
    return INITIAL_SERVICES
  }
}

export function getSpecialists(): SpecialistItem[] {
  if (typeof window === 'undefined') return INITIAL_SPECIALISTS
  const stored = localStorage.getItem('ivory_specialists')
  if (!stored) {
    localStorage.setItem('ivory_specialists', JSON.stringify(INITIAL_SPECIALISTS))
    return INITIAL_SPECIALISTS
  }
  try {
    return JSON.parse(stored)
  } catch {
    return INITIAL_SPECIALISTS
  }
}
