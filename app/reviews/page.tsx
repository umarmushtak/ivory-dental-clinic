'use client'

import { useState } from 'react'
import { SiteHeader } from '@/components/site-header'
import { SiteFooter } from '@/components/site-footer'
import { ReviewGenerator } from '@/components/review-generator'
import { BookingModal } from '@/components/booking-modal'
import { WhatsAppButton } from '@/components/whatsapp-button'
import { Chatbot } from '@/components/chatbot'

export default function ReviewsPage() {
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

      <main className="min-h-screen bg-background text-foreground pt-28 pb-20 px-6 sm:px-10">
        <ReviewGenerator />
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
