'use client'

import { useState, useEffect, useRef } from 'react'
import {
  X,
  Send,
  Mic,
  MicOff,
  Volume2,
  VolumeX,
  Sparkles,
  CalendarCheck,
  Bot,
  User,
  Phone,
  RotateCcw,
  CheckCircle2,
  AlertCircle,
  HelpCircle,
} from 'lucide-react'
import { addAppointment, getServices, getSpecialists } from '@/lib/storage'

interface Message {
  id: string
  sender: 'ai' | 'user'
  text: string
  timestamp: string
  action?: 'book_cta' | 'appointment_success'
  quickReplies?: string[]
  appointmentData?: {
    service: string
    doctor: string
    date: string
    time: string
    patientName: string
    id: string
  }
}

// ── Comprehensive & 100% Accurate Knowledge Base ──
const CLINIC_KNOWLEDGE = [
  {
    id: 'veneers',
    keywords: [
      'veneer',
      'veneers',
      'porcelain veneer',
      'ceramic veneer',
      'laminate',
      'dant veneer',
      'veneers kitne ke',
      'veneers price',
      'veneers cost',
    ],
    title: 'Porcelain Veneers',
    response:
      'IVORY Swiss Porcelain Veneers are ultra-thin, handcrafted ceramic shells designed for flawless shape, translucency, and facial harmony.\n\n• Price: £950 per tooth\n• Duration: 1–2 sessions\n• Specialist: Dr. Sofia Dante (Lead Aesthetic Surgeon)\n• Guarantee: 15-Year Clinical Craftsmanship Warranty',
    quickReplies: ['Book Veneers', 'Doctor Info', 'View All Prices'],
  },
  {
    id: 'whitening',
    keywords: [
      'whiten',
      'whitening',
      'bleach',
      'brighten',
      'white teeth',
      'yellow teeth',
      'dant saaf',
      'dant safed',
      'danto ki safai',
      'safaid',
      'peele dant',
    ],
    title: 'Laser Teeth Whitening',
    response:
      'Our painless in-clinic laser whitening lightens teeth by up to 8 shades in a single 60-minute session.\n\n• Price: £450 complete package\n• Duration: 60 minutes\n• Includes: Custom enamel-safe laser application + complimentary home touch-up kit\n• Results: Immediate radiance with zero thermal sensitivity',
    quickReplies: ['Book Whitening', 'View All Prices', 'Contact Clinic'],
  },
  {
    id: 'implants',
    keywords: [
      'implant',
      'implants',
      'titanium',
      'straumann',
      'missing tooth',
      'tooth replacement',
      'dant lagwana',
      'nayi dant',
      'dant toot gaya',
      'dant lagana',
    ],
    title: 'Swiss Dental Implants',
    response:
      'We use Swiss Straumann titanium & zirconia root implants combined with 3D CBCT guided surgical mapping for 99.8% precision.\n\n• Price: Starts from £2,200 per implant\n• Specialist: Dr. Marcus Vale (Head of Implant Surgery)\n• Benefits: Permanent bone integration, natural biting force, lifetime warranty.',
    quickReplies: ['Book Implant Consult', 'Dr. Marcus Vale', 'Pricing Details'],
  },
  {
    id: 'aligners',
    keywords: [
      'aligner',
      'aligners',
      'invisalign',
      'braces',
      'crooked teeth',
      'straighten',
      'orthodontic',
      'dant seedhe',
      'tethe seedhe',
      'seedha',
    ],
    title: '3D Clear Aligners',
    response:
      'IVORY 3D Clear Aligners provide discrete, virtually invisible tooth alignment engineered with computer-guided micro-movements.\n\n• Price: £3,200 full treatment package\n• Duration: 6 to 18 months\n• Specialist: Dr. Aria Renault (Chief Orthodontist)\n• Includes: 3D Digital Scan, physical preview mockup, and retainers',
    quickReplies: ['Book Aligner Consult', 'Dr. Aria Renault', 'All Prices'],
  },
  {
    id: 'crowns_rootcanal',
    keywords: [
      'crown',
      'crowns',
      'root canal',
      'endodontic',
      'cerec',
      'cap',
      'broken tooth',
      'cavity',
      'dant cap',
      'dant me dard',
      'kera',
      'keeda',
    ],
    title: 'Ceramic Crowns & Root Canal',
    response:
      'We specialize in same-day CEREC CAD/CAM precision ceramic crowns and painless micro-root canal therapy.\n\n• Ceramic Crown: £850 (Same-day placement)\n• Micro-Root Canal: £650 (Microscopic precision treatment)\n• Specialist: Dr. Elias Thorn (Restorative & Endodontics Specialist)',
    quickReplies: ['Book Crown/Root Canal', 'Dr. Elias Thorn', 'Emergency Line'],
  },
  {
    id: 'consultation',
    keywords: [
      'consultation',
      'smile design',
      'dsd',
      'checkup',
      'assessment',
      'first visit',
      'muayana',
      'check up',
      'peheli visit',
    ],
    title: 'Digital Smile Design & Consultation',
    response:
      'Our Comprehensive Consultation includes 3D intraoral scanning, facial aesthetic analysis, AI smile simulation, and a physical smile mockup.\n\n• Price: £250 (credited towards treatment if booked on same day)\n• Duration: 60 minutes comprehensive evaluation',
    quickReplies: ['Book Consultation', 'View Doctors', 'Pricing'],
  },
  {
    id: 'doctors',
    keywords: [
      'doctor',
      'doctors',
      'dentist',
      'dentists',
      'specialist',
      'specialists',
      'surgeon',
      'sofia',
      'aria',
      'marcus',
      'elias',
      'kon hai doctor',
      'kon kon hai',
      'dante',
    ],
    title: 'IVORY Clinical Specialists',
    response:
      'Our world-renowned medical team includes:\n\n1. Dr. Sofia Dante — Lead Aesthetic Surgeon (Porcelain Veneers & Smile Makeovers)\n2. Dr. Aria Renault — Chief Orthodontist (3D Clear Aligners & DSD)\n3. Dr. Marcus Vale — Head of Implant Surgery (Swiss Straumann Implants)\n4. Dr. Elias Thorn — Restorative & Endodontist (CEREC Crowns & Micro-Root Canal)',
    quickReplies: ['Book Doctor Visit', 'Dr. Sofia Dante', 'Dr. Marcus Vale', 'Dr. Aria Renault'],
  },
  {
    id: 'location',
    keywords: [
      'location',
      'address',
      'where',
      'find us',
      'harley street',
      'london',
      'zurich',
      'munich',
      'parking',
      'map',
      'kahan',
      'kaha',
      'pata',
      'kidhar hai',
      'pata batao',
    ],
    title: 'Clinic Address & Location',
    response:
      'IVORY Dental Clinic Flagship Location:\n\n📍 12 Harley Street, London W1G 9PQ, United Kingdom\n\n• Sister Clinics: Zurich (Bahnhofstrasse 28) & Munich (Maximilianstraße 12)\n• Valet Parking: Available at our private Harley Street courtyard entrance.',
    quickReplies: ['Book Visit', 'Opening Hours', 'Call Concierge'],
  },
  {
    id: 'hours',
    keywords: [
      'hour',
      'hours',
      'time',
      'timings',
      'open',
      'opening',
      'close',
      'schedule',
      'weekend',
      'sunday',
      'saturday',
      'timing',
      'kab khulta',
      'kab open',
      'waqt',
      'kab band',
    ],
    title: 'Operating Hours & Schedule',
    response:
      'IVORY Clinic Operating Hours:\n\n• Monday – Friday: 8:00 AM – 7:00 PM\n• Saturday: 9:00 AM – 5:00 PM\n• Sunday: Closed (24/7 Priority Emergency Line Active)\n• Emergency Support: 24/7 On-Call Concierge Dentist',
    quickReplies: ['Book Appointment', 'Emergency Support', 'Location'],
  },
  {
    id: 'pricing',
    keywords: [
      'price',
      'prices',
      'cost',
      'costs',
      'fee',
      'fees',
      'rate',
      'rates',
      'payment',
      'finance',
      'instalment',
      'installment',
      'cheap',
      'expensive',
      'paisa',
      'paise',
      'kitne ka',
      'kitna',
      'kharcha',
      'kist',
    ],
    title: 'Transparent Luxury Price List',
    response:
      'Official IVORY Clinic Fee Guide:\n\n• 3D Smile Consultation: £250\n• Porcelain Veneers: £950 / tooth\n• Laser Teeth Whitening: £450\n• Dental Implants: £2,200\n• Clear Aligners: £3,200\n• Ceramic Crowns: £850\n• Micro-Root Canal: £650\n\n💳 0% APR Financing available for 12, 24, or 36 months.',
    quickReplies: ['Book Visit', 'Payment Plans', 'Contact Concierge'],
  },
  {
    id: 'contact',
    keywords: [
      'phone',
      'number',
      'call',
      'contact',
      'email',
      'whatsapp',
      'reach',
      'rabta',
      'number do',
    ],
    title: 'Clinic Contact Information',
    response:
      'You can reach our Concierge Desk through any of the following channels:\n\n📞 Phone: +44 20 7946 0921\n💬 WhatsApp / Mobile: +44 7700 900000\n✉️ Email: concierge@ivory.dental\n📍 Address: 12 Harley Street, London W1G 9PQ',
    quickReplies: ['Book Visit', 'Location', 'Opening Hours'],
  },
  {
    id: 'insurance',
    keywords: ['insurance', 'bupa', 'axa', 'aviva', 'cigna', 'claim', 'coverage', 'policy'],
    title: 'Insurance Coverage',
    response:
      'We accept all leading private dental and medical insurance providers, including Bupa Global, AxA Health, Aviva, Cigna, and Allianz.\n\nOur concierge desk assists with direct insurance claim processing for eligible restorative & surgical procedures.',
    quickReplies: ['Book Visit', 'View Prices', 'Contact Clinic'],
  },
  {
    id: 'greetings',
    keywords: [
      'hi',
      'hello',
      'hey',
      'good morning',
      'good afternoon',
      'good evening',
      'greetings',
      'assalam',
      'aoa',
      'salaam',
      'salam',
      'kaise ho',
      'kya haal',
      'kiya hal',
    ],
    title: 'Welcome',
    response:
      'Hello & Welcome to IVORY Dental Artistry! I am your AI Clinical Concierge. How may I assist you today? You can inquire about Veneers, Implants, Whitening, Aligners, Doctors, Pricing, or schedule a private consultation.',
    quickReplies: ['Book Appointment', 'View Services & Pricing', 'Our Doctors', 'Clinic Location'],
  },
  {
    id: 'thanks',
    keywords: [
      'thank',
      'thanks',
      'thank you',
      'appreciate',
      'awesome',
      'great',
      'good',
      'shukriya',
      'shukriyaa',
      'boht shukriya',
      'meharbani',
    ],
    title: 'You are welcome',
    response:
      'It is my absolute pleasure! If you have any further questions or would like to schedule a visit, feel free to ask anytime.',
    quickReplies: ['Book Appointment', 'Call Clinic'],
  },
  {
    id: 'emergency',
    keywords: [
      'pain',
      'toothache',
      'emergency',
      'bleeding',
      'broken',
      'urgent',
      'dard',
      'darad',
      'khun',
      'severe pain',
    ],
    title: 'Urgent Dental Care',
    response:
      '⚠️ If you are experiencing acute pain or a dental emergency, please call our 24/7 Priority Emergency Line immediately:\n\n📞 +44 7700 900000\n\nOur on-call surgeon will provide immediate emergency triage and priority same-day appointment.',
    quickReplies: ['Call Emergency Line', 'Book Urgent Appointment'],
  },
]

export function Chatbot() {
  const [isOpen, setIsOpen] = useState(false)
  const [messages, setMessages] = useState<Message[]>([
    {
      id: 'msg-1',
      sender: 'ai',
      text: 'Welcome to IVORY Dental Artistry. I am your AI Clinical Concierge. How may I assist your smile transformation today?',
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      quickReplies: ['Book Appointment', 'Veneers Pricing', 'Our Doctors', 'Clinic Location'],
    },
  ])
  const [inputText, setInputText] = useState('')
  const [isListening, setIsListening] = useState(false)
  const [speechEnabled, setSpeechEnabled] = useState(false)

  // Interactive Booking Flow State
  const [bookingStep, setBookingStep] = useState<
    'idle' | 'ask_name' | 'ask_service' | 'ask_doctor' | 'ask_datetime'
  >('idle')
  const [draftAppt, setDraftAppt] = useState({
    name: '',
    service: 'Porcelain Veneers',
    doctor: 'Dr. Sofia Dante',
    date: '',
    time: '',
  })

  const messagesEndRef = useRef<HTMLDivElement>(null)
  const recognitionRef = useRef<any>(null)

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages])

  // Speech Recognition Setup
  useEffect(() => {
    if (typeof window !== 'undefined') {
      const SpeechRecognition =
        (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition
      if (SpeechRecognition) {
        const recognition = new SpeechRecognition()
        recognition.continuous = false
        recognition.interimResults = false
        recognition.lang = 'en-US'

        recognition.onresult = (event: any) => {
          const transcript = event.results[0][0]?.transcript
          if (transcript) {
            setInputText(transcript)
            setIsListening(false)
          }
        }

        recognition.onerror = () => setIsListening(false)
        recognition.onend = () => setIsListening(false)

        recognitionRef.current = recognition
      }
    }
  }, [])

  const speakText = (text: string) => {
    if (!speechEnabled || typeof window === 'undefined' || !('speechSynthesis' in window)) return
    window.speechSynthesis.cancel()
    const cleanText = text.replace(/[*#📍📞💬✉️💳⚠️•\n]/g, ' ')
    const utterance = new SpeechSynthesisUtterance(cleanText)
    utterance.rate = 0.95
    utterance.pitch = 1.0
    const voices = window.speechSynthesis.getVoices()
    const preferredVoice = voices.find(
      (v) =>
        v.lang.startsWith('en') &&
        (v.name.includes('Natural') ||
          v.name.includes('Serena') ||
          v.name.includes('Google') ||
          v.name.includes('Samantha'))
    )
    if (preferredVoice) utterance.voice = preferredVoice
    window.speechSynthesis.speak(utterance)
  }

  const toggleMic = () => {
    if (!recognitionRef.current) {
      alert('Speech recognition is not supported in this browser.')
      return
    }
    if (isListening) {
      try {
        recognitionRef.current.stop()
      } catch (e) {}
      setIsListening(false)
    } else {
      try {
        recognitionRef.current.start()
        setIsListening(true)
      } catch (err) {
        try {
          recognitionRef.current.stop()
        } catch (e) {}
        setIsListening(false)
      }
    }
  }

  const handleSendMessage = (textToSend?: string) => {
    const query = (textToSend || inputText).trim()
    if (!query) return

    const userMsg: Message = {
      id: `msg-${Date.now()}`,
      sender: 'user',
      text: query,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    }

    setMessages((prev) => [...prev, userMsg])
    setInputText('')

    setTimeout(() => {
      processBotLogic(query)
    }, 350)
  }

  const handleResetChat = () => {
    setBookingStep('idle')
    setDraftAppt({
      name: '',
      service: 'Porcelain Veneers',
      doctor: 'Dr. Sofia Dante',
      date: '',
      time: '',
    })
    setMessages([
      {
        id: `msg-${Date.now()}`,
        sender: 'ai',
        text: 'Chat reset. How may I assist your smile transformation today?',
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        quickReplies: ['Book Appointment', 'Veneers Pricing', 'Our Doctors', 'Clinic Location'],
      },
    ])
  }

  const startBookingFlow = () => {
    setBookingStep('ask_name')
    addAiMessage(
      'I would be delighted to arrange your private consultation. May I please have your full name?',
      undefined,
      undefined,
      ['Cancel Booking']
    )
  }

  const processBotLogic = (query: string) => {
    const lower = query.toLowerCase()

    // Handle cancellation during booking flow
    if (
      bookingStep !== 'idle' &&
      (lower.includes('cancel') || lower.includes('stop') || lower.includes('reset') || lower === 'no')
    ) {
      setBookingStep('idle')
      addAiMessage('Booking flow cancelled. How else may I assist you today?', undefined, undefined, [
        'Book Appointment',
        'View Pricing',
        'Our Doctors',
      ])
      return
    }

    // ── Interactive Booking Flow ──
    if (bookingStep === 'ask_name') {
      const patientName = query.trim()
      setDraftAppt((prev) => ({ ...prev, name: patientName }))
      setBookingStep('ask_service')

      const availableServices = getServices().map((s) => s.name)
      addAiMessage(
        `Thank you, ${patientName}. Which dental treatment would you like to reserve?`,
        undefined,
        undefined,
        [...availableServices, 'Cancel Booking']
      )
      return
    }

    if (bookingStep === 'ask_service') {
      const servicesList = getServices()
      const matched = servicesList.find(
        (s) => lower.includes(s.name.toLowerCase()) || s.name.toLowerCase().includes(lower)
      )
      const chosenService = matched ? matched.name : query.trim() || 'Porcelain Veneers'

      setDraftAppt((prev) => ({ ...prev, service: chosenService }))
      setBookingStep('ask_doctor')

      const availableDoctors = getSpecialists().map((d) => d.name)
      addAiMessage(
        `Selected: ${chosenService}. Which specialist would you prefer for your consultation?`,
        undefined,
        undefined,
        [...availableDoctors, 'Any Specialist', 'Cancel Booking']
      )
      return
    }

    if (bookingStep === 'ask_doctor') {
      const doctorsList = getSpecialists()
      const matchedDoctor = doctorsList.find(
        (d) => lower.includes(d.name.toLowerCase()) || d.name.toLowerCase().includes(lower)
      )
      const chosenDoctor = matchedDoctor
        ? matchedDoctor.name
        : query.toLowerCase().includes('any')
        ? 'Dr. Sofia Dante'
        : query.trim() || 'Dr. Sofia Dante'

      setDraftAppt((prev) => ({ ...prev, doctor: chosenDoctor }))
      setBookingStep('ask_datetime')

      // Generate suggested dates (Tomorrow and Day After)
      const tomorrow = new Date()
      tomorrow.setDate(tomorrow.getDate() + 1)
      const tomorrowStr = tomorrow.toISOString().split('T')[0]

      const dayAfter = new Date()
      dayAfter.setDate(dayAfter.getDate() + 2)
      const dayAfterStr = dayAfter.toISOString().split('T')[0]

      addAiMessage(
        `Specialist set to ${chosenDoctor}.\n\nPlease specify your preferred date and time for the visit (e.g., "${tomorrowStr} at 10:30 AM" or "Next Monday 3:00 PM").`,
        undefined,
        undefined,
        [`${tomorrowStr} at 10:30 AM`, `${tomorrowStr} at 02:30 PM`, `${dayAfterStr} at 11:00 AM`, 'Cancel Booking']
      )
      return
    }

    if (bookingStep === 'ask_datetime') {
      const dateTimeText = query.trim()

      // Parse date & time string intelligently
      let formattedDate = '2026-07-29'
      let formattedTime = '10:30 AM'

      const dateMatch = dateTimeText.match(/\d{4}-\d{2}-\d{2}/)
      if (dateMatch) {
        formattedDate = dateMatch[0]
      } else {
        const tomorrow = new Date()
        tomorrow.setDate(tomorrow.getDate() + 1)
        formattedDate = tomorrow.toISOString().split('T')[0]
      }

      const timeMatch = dateTimeText.match(/(\d{1,2}:\d{2}\s*(?:AM|PM|am|pm)?|\d{1,2}\s*(?:AM|PM|am|pm))/i)
      if (timeMatch) {
        formattedTime = timeMatch[0].toUpperCase()
      } else if (dateTimeText.toLowerCase().includes('afternoon') || dateTimeText.toLowerCase().includes('pm')) {
        formattedTime = '02:30 PM'
      }

      const finalName = draftAppt.name || 'Valued Patient'
      const finalService = draftAppt.service || 'Porcelain Veneers'
      const finalDoctor = draftAppt.doctor || 'Dr. Sofia Dante'

      // Save real appointment into local storage database
      const created = addAppointment({
        patientName: finalName,
        patientEmail: `${finalName.toLowerCase().replace(/\s+/g, '.')}@patient.ivory.dental`,
        patientPhone: '+44 7700 900000',
        service: finalService,
        specialist: finalDoctor,
        date: formattedDate,
        time: formattedTime,
        status: 'Confirmed',
        notes: `Booked via AI Assistant: ${dateTimeText}`,
        source: 'AI Assistant',
      })

      // Dispatch event to update UI components across the site
      window.dispatchEvent(new Event('ivory-appointment-created'))
      setBookingStep('idle')

      const successText = `Splendid! Your private consultation has been reserved successfully.\n\n• Patient: ${finalName}\n• Treatment: ${finalService}\n• Doctor: ${finalDoctor}\n• Date & Time: ${formattedDate} at ${formattedTime}\n• IVORY Confirmation Code: ${created.id}\n\nOur concierge desk has dispatched your confirmation.`

      addAiMessage(
        successText,
        'appointment_success',
        {
          service: finalService,
          doctor: finalDoctor,
          date: `${formattedDate} at ${formattedTime}`,
          patientName: finalName,
          id: created.id,
        },
        ['Book Another Visit', 'Location & Parking', 'Contact Concierge']
      )
      return
    }

    // Check for Booking Trigger
    if (
      lower.includes('book') ||
      lower.includes('appointment') ||
      lower.includes('schedule') ||
      lower.includes('mulaqat') ||
      lower.includes('visit') ||
      lower.includes('reserve') ||
      lower.includes('slot')
    ) {
      startBookingFlow()
      return
    }

    // ── Precise Knowledge Base Query Matching ──
    for (const item of CLINIC_KNOWLEDGE) {
      const isMatch = item.keywords.some((kw) => {
        if (kw.length <= 4) {
          // Exact word match for short keywords
          const regex = new RegExp(`\\b${kw}\\b`, 'i')
          return regex.test(lower)
        }
        return lower.includes(kw)
      })

      if (isMatch) {
        addAiMessage(item.response, undefined, undefined, item.quickReplies)
        return
      }
    }

    // Fallback response for unhandled queries
    const fallbackText =
      'IVORY is London’s premier luxury dental clinic, specializing in Swiss micro-precision aesthetics, Porcelain Veneers, Straumann Implants, Laser Whitening, and 3D Aligners.\n\nHow may I help you? Select an option below or type "Book" to schedule a private consultation.'

    addAiMessage(fallbackText, undefined, undefined, [
      'Book Appointment',
      'Veneers & Whitening',
      'Implants & Aligners',
      'View Full Prices',
      'Our Doctors',
      'Clinic Address',
    ])
  }

  const addAiMessage = (
    text: string,
    action?: 'book_cta' | 'appointment_success',
    appointmentData?: any,
    quickReplies?: string[]
  ) => {
    const aiMsg: Message = {
      id: `msg-${Date.now()}`,
      sender: 'ai',
      text,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      action,
      appointmentData,
      quickReplies,
    }
    setMessages((prev) => [...prev, aiMsg])
    if (speechEnabled) speakText(text)
  }

  return (
    <>
      {/* ── Professional Floating Chatbot Trigger Button ── */}
      <button
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        aria-label="Chat with IVORY AI Concierge"
        className="group fixed bottom-4 right-16 z-50 flex h-11 w-11 items-center justify-center rounded-full shadow-[0_4px_25px_rgba(212,175,55,0.5)] transition-all duration-300 hover:scale-110 sm:bottom-6 sm:right-20 sm:h-12 sm:w-12"
        style={{ background: 'linear-gradient(135deg, #f5e49e 0%, #d4af37 50%, #aa820a 100%)' }}
      >
        <Bot className="h-5 w-5 sm:h-6 sm:w-6 text-background" />

        {/* Hover Label */}
        <span className="pointer-events-none absolute bottom-14 whitespace-nowrap rounded-md border border-gold/40 bg-background/95 px-3 py-1.5 text-[9px] font-medium tracking-[0.2em] text-gold uppercase opacity-0 shadow-lg backdrop-blur-md transition-all duration-300 group-hover:opacity-100 hidden sm:block">
          AI Concierge
        </span>

        {/* Animated Gold Ring */}
        <span
          className="absolute inset-0 rounded-full opacity-60 animate-ping"
          style={{ background: 'rgba(212, 175, 55, 0.4)' }}
        />
      </button>

      {/* ── Chatbot Modal ── */}
      {isOpen && (
        <div className="fixed bottom-16 left-3 right-3 sm:left-auto sm:right-6 sm:bottom-20 z-[95] flex h-[490px] max-h-[80vh] w-auto sm:w-[350px] flex-col overflow-hidden rounded-2xl border border-gold/40 bg-card/95 shadow-[0_20px_60px_rgba(0,0,0,0.85)] backdrop-blur-xl transition-all">

          {/* Header */}
          <div className="flex items-center justify-between border-b border-gold/20 bg-background/90 px-4 py-3">
            <div className="flex items-center gap-2.5">
              <div className="flex h-8 w-8 items-center justify-center rounded-full border border-gold/50 bg-gold/15 text-gold">
                <Sparkles className="h-4 w-4 text-gold" />
              </div>
              <div>
                <h3 className="font-serif text-sm font-medium text-ivory">IVORY AI Concierge</h3>
                <p className="text-[8px] uppercase tracking-[0.2em] text-gold/90 flex items-center gap-1">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse" />
                  100% Clinical Accuracy
                </p>
              </div>
            </div>

            <div className="flex items-center gap-1">
              <button
                type="button"
                onClick={handleResetChat}
                title="Reset Chat"
                className="rounded-full p-1.5 text-ivory/60 transition-colors hover:bg-gold/10 hover:text-gold"
              >
                <RotateCcw className="h-3.5 w-3.5" />
              </button>

              <button
                type="button"
                onClick={() => setSpeechEnabled(!speechEnabled)}
                title={speechEnabled ? 'Mute Voice' : 'Enable Voice'}
                className="rounded-full p-1.5 text-ivory/60 transition-colors hover:bg-gold/10 hover:text-gold"
              >
                {speechEnabled ? <Volume2 className="h-3.5 w-3.5 text-gold" /> : <VolumeX className="h-3.5 w-3.5" />}
              </button>

              <button
                type="button"
                onClick={() => setIsOpen(false)}
                className="rounded-full p-1.5 text-ivory/60 transition-colors hover:bg-gold/10 hover:text-gold"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
          </div>

          {/* Quick Action Navigation Bar */}
          <div className="flex items-center gap-1.5 overflow-x-auto border-b border-ivory/10 bg-background/50 p-2 text-[9px] no-scrollbar">
            {[
              'Book Visit',
              'Veneers',
              'Whitening',
              'Implants',
              'Aligners',
              'Pricing',
              'Doctors',
              'Location',
            ].map((label) => (
              <button
                key={label}
                type="button"
                onClick={() => handleSendMessage(label)}
                className="shrink-0 rounded-full border border-gold/20 bg-background/80 px-2.5 py-1 text-ivory/80 transition-all hover:border-gold hover:bg-gold/15 hover:text-gold font-medium"
              >
                {label}
              </button>
            ))}
          </div>

          {/* Messages Feed */}
          <div className="flex-1 space-y-3 overflow-y-auto p-3">
            {messages.map((m) => (
              <div
                key={m.id}
                className={`flex gap-2 ${m.sender === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                {m.sender === 'ai' && (
                  <div className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-gold/15 text-gold border border-gold/30 mt-0.5">
                    <Bot className="h-3.5 w-3.5" />
                  </div>
                )}

                <div className="max-w-[85%] space-y-1.5">
                  <div
                    className={`rounded-2xl px-3.5 py-2.5 text-[11px] leading-relaxed ${
                      m.sender === 'user'
                        ? 'bg-gold text-primary-foreground font-medium rounded-tr-none shadow-md'
                        : 'bg-background/95 text-ivory/90 border border-ivory/15 rounded-tl-none shadow-sm'
                    }`}
                  >
                    <div className="whitespace-pre-line">{m.text}</div>

                    {/* Appointment Success Card */}
                    {m.appointmentData && (
                      <div className="mt-2.5 rounded-xl border border-gold/50 bg-gold/10 p-2.5 text-[10px] text-ivory backdrop-blur-md">
                        <div className="flex items-center gap-1.5 text-gold font-semibold text-[11px]">
                          <CheckCircle2 className="h-3.5 w-3.5" />
                          <span>Appointment Confirmed</span>
                        </div>
                        <div className="mt-1.5 space-y-0.5 text-ivory/90 font-mono text-[9.5px]">
                          <p>
                            Code: <strong className="text-gold font-bold">{m.appointmentData.id}</strong>
                          </p>
                          <p>Patient: {m.appointmentData.patientName}</p>
                          <p>Service: {m.appointmentData.service}</p>
                          <p>Specialist: {m.appointmentData.doctor}</p>
                          <p>Slot: {m.appointmentData.date}</p>
                        </div>
                      </div>
                    )}
                  </div>

                  {/* Interactive Quick Reply Buttons under AI message */}
                  {m.sender === 'ai' && m.quickReplies && m.quickReplies.length > 0 && (
                    <div className="flex flex-wrap gap-1 pt-1">
                      {m.quickReplies.map((reply) => (
                        <button
                          key={reply}
                          type="button"
                          onClick={() => handleSendMessage(reply)}
                          className="rounded-full border border-gold/30 bg-gold/10 px-2.5 py-1 text-[9.5px] font-medium text-gold transition-all hover:bg-gold hover:text-primary-foreground"
                        >
                          {reply}
                        </button>
                      ))}
                    </div>
                  )}

                  <p className="text-[8px] text-ivory/40 px-1 font-mono">{m.timestamp}</p>
                </div>

                {m.sender === 'user' && (
                  <div className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-ivory/10 text-ivory border border-ivory/20 mt-0.5">
                    <User className="h-3.5 w-3.5" />
                  </div>
                )}
              </div>
            ))}
            <div ref={messagesEndRef} />
          </div>

          {/* Input Bar */}
          <div className="border-t border-ivory/10 bg-background/95 p-2.5">
            <form
              onSubmit={(e) => {
                e.preventDefault()
                handleSendMessage()
              }}
              className="flex items-center gap-1.5"
            >
              <button
                type="button"
                onClick={toggleMic}
                title={isListening ? 'Stop Listening' : 'Voice Input'}
                className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full border transition-all ${
                  isListening
                    ? 'border-red-500 bg-red-500/20 text-red-400 animate-pulse'
                    : 'border-ivory/20 bg-background text-ivory/70 hover:border-gold hover:text-gold'
                }`}
              >
                {isListening ? <MicOff className="h-3.5 w-3.5" /> : <Mic className="h-3.5 w-3.5" />}
              </button>

              <input
                type="text"
                value={inputText}
                onChange={(e) => setInputText(e.target.value)}
                placeholder={
                  bookingStep !== 'idle'
                    ? 'Type your answer or select above...'
                    : isListening
                    ? 'Listening...'
                    : 'Ask clinic info or type "Book"...'
                }
                className="flex-1 rounded-full border border-ivory/15 bg-background px-3 py-1.5 text-[11px] text-ivory placeholder-ivory/40 outline-none focus:border-gold"
              />

              <button
                type="submit"
                disabled={!inputText.trim()}
                className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-gold text-primary-foreground transition-all hover:brightness-110 disabled:opacity-40"
              >
                <Send className="h-3.5 w-3.5" />
              </button>
            </form>
          </div>
        </div>
      )}
    </>
  )
}
