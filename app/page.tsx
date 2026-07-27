'use client'

import { useState } from 'react'
import { BrandIntro } from '@/components/brand-intro'
import { CtaSection } from '@/components/cta-section'
import { Hero } from '@/components/hero'
import { Results } from '@/components/results'
import { Services } from '@/components/services'
import { TreatmentAdvisor } from '@/components/treatment-advisor'
import { SiteFooter } from '@/components/site-footer'
import { SiteHeader } from '@/components/site-header'
import { Specialists } from '@/components/specialists'
import { TeamGrid } from '@/components/team-grid'
import { Technology } from '@/components/technology'
import { Testimonials } from '@/components/testimonials'
import { WhatsAppButton } from '@/components/whatsapp-button'
import { BookingModal } from '@/components/booking-modal'
import { Chatbot } from '@/components/chatbot'

export default function Page() {
  const [isBookingOpen, setIsBookingOpen] = useState(false)
  const [selectedService, setSelectedService] = useState('')
  const [selectedDoctor, setSelectedDoctor] = useState('')

  const handleOpenBooking = (service = '', doctor = '') => {
    setSelectedService(service)
    setSelectedDoctor(doctor)
    setIsBookingOpen(true)
  }

  return (
    <>
      <SiteHeader onOpenBooking={() => handleOpenBooking()} />

      <main>
        <Hero onOpenBooking={() => handleOpenBooking()} />
        <BrandIntro />
        <Specialists onOpenBooking={(doctor) => handleOpenBooking('', doctor)} />
        <TeamGrid />
        <Services onOpenBooking={(service) => handleOpenBooking(service)} />
        <TreatmentAdvisor onOpenBooking={(service, doctor) => handleOpenBooking(service, doctor)} />
        <Technology />
        <Results />
        <Testimonials />
        <CtaSection onOpenBooking={() => handleOpenBooking()} />
      </main>

      <SiteFooter onOpenBooking={() => handleOpenBooking()} />
      <WhatsAppButton />
      <Chatbot />

      <BookingModal
        isOpen={isBookingOpen}
        onClose={() => setIsBookingOpen(false)}
        preselectedService={selectedService}
        preselectedSpecialist={selectedDoctor}
      />
    </>
  )
}
