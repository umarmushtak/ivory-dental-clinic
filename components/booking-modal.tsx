'use client'

import { useState, useEffect } from 'react'
import { addAppointment, getServices, getSpecialists, type Appointment } from '@/lib/storage'
import { X, Calendar, Clock, User, Mail, Phone, Sparkles, CheckCircle2 } from 'lucide-react'

interface BookingModalProps {
  isOpen: boolean
  onClose: () => void
  preselectedService?: string
  preselectedSpecialist?: string
}

export function BookingModal({
  isOpen,
  onClose,
  preselectedService = '',
  preselectedSpecialist = '',
}: BookingModalProps) {
  const services = getServices()
  const specialists = getSpecialists()

  const [formData, setFormData] = useState({
    patientName: '',
    patientEmail: '',
    patientPhone: '',
    service: preselectedService || services[0]?.name || 'Porcelain Veneers',
    specialist: preselectedSpecialist || specialists[0]?.name || 'Dr. Sofia Dante',
    date: new Date().toISOString().split('T')[0],
    time: '10:30 AM',
    notes: '',
  })

  const [bookedItem, setBookedItem] = useState<Appointment | null>(null)
  const [isSubmitting, setIsSubmitting] = useState(false)

  useEffect(() => {
    if (preselectedService) setFormData((prev) => ({ ...prev, service: preselectedService }))
    if (preselectedSpecialist) setFormData((prev) => ({ ...prev, specialist: preselectedSpecialist }))
  }, [preselectedService, preselectedSpecialist])

  if (!isOpen) return null

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)

    setTimeout(() => {
      const created = addAppointment({
        patientName: formData.patientName,
        patientEmail: formData.patientEmail,
        patientPhone: formData.patientPhone,
        service: formData.service,
        specialist: formData.specialist,
        date: formData.date,
        time: formData.time,
        status: 'Pending',
        notes: formData.notes,
        source: 'Online Form',
      })

      // Dispatch event to notify dashboard/components
      window.dispatchEvent(new Event('ivory-appointment-created'))

      setBookedItem(created)
      setIsSubmitting(false)
    }, 600)
  }

  const handleReset = () => {
    setBookedItem(null)
    onClose()
  }

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6">
      {/* Backdrop blur overlay */}
      <div
        className="fixed inset-0 bg-background/80 backdrop-blur-md transition-opacity"
        onClick={handleReset}
      />

      {/* Modal Container */}
      <div className="relative w-full max-w-xl overflow-hidden rounded-2xl border border-gold/40 bg-card p-6 shadow-[0_0_50px_rgba(0,0,0,0.8)] md:p-8">
        <button
          type="button"
          onClick={handleReset}
          className="absolute right-5 top-5 rounded-full p-2 text-ivory/60 transition-colors hover:bg-gold/10 hover:text-gold"
        >
          <X className="h-5 w-5" />
        </button>

        {bookedItem ? (
          /* Confirmation State */
          <div className="py-6 text-center">
            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-gold/10 border border-gold text-gold">
              <CheckCircle2 className="h-8 w-8" />
            </div>
            <p className="mt-4 text-[10px] uppercase tracking-[0.4em] text-gold">Appointment Reserved</p>
            <h3 className="mt-2 font-serif text-3xl font-light text-ivory">
              We Expect Your Visit
            </h3>
            <p className="mt-2 text-xs text-muted-foreground">
              Confirmation Code: <strong className="text-gold">{bookedItem.id}</strong>
            </p>

            <div className="my-6 space-y-2 rounded-xl border border-ivory/10 bg-background/50 p-4 text-left text-xs">
              <div className="flex justify-between border-b border-ivory/5 pb-2">
                <span className="text-muted-foreground">Patient:</span>
                <span className="font-medium text-ivory">{bookedItem.patientName}</span>
              </div>
              <div className="flex justify-between border-b border-ivory/5 pb-2">
                <span className="text-muted-foreground">Treatment:</span>
                <span className="font-medium text-gold">{bookedItem.service}</span>
              </div>
              <div className="flex justify-between border-b border-ivory/5 pb-2">
                <span className="text-muted-foreground">Specialist:</span>
                <span className="font-medium text-ivory">{bookedItem.specialist}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Schedule:</span>
                <span className="font-medium text-ivory">{bookedItem.date} at {bookedItem.time}</span>
              </div>
            </div>

            <p className="text-[11px] leading-relaxed text-ivory/60">
              Our clinic concierge will reach out to you via phone/email shortly to confirm pre-appointment details.
            </p>

            <button
              type="button"
              onClick={handleReset}
              className="mt-6 w-full rounded-full bg-gold py-3 text-[11px] font-medium uppercase tracking-[0.25em] text-primary-foreground transition-all hover:brightness-110"
            >
              Done
            </button>
          </div>
        ) : (
          /* Booking Form */
          <div>
            <div className="flex items-center gap-2 text-[10px] uppercase tracking-[0.35em] text-gold">
              <Sparkles className="h-3.5 w-3.5" />
              <span>Concierge Desk</span>
            </div>
            <h2 className="mt-1 font-serif text-3xl font-light text-ivory">
              Book Your <span className="text-gold italic">Consultation</span>
            </h2>
            <p className="mt-1 text-xs text-muted-foreground">
              Select your desired treatment and preferred specialist to reserve your private slot.
            </p>

            <form onSubmit={handleSubmit} className="mt-6 space-y-4">
              {/* Service & Specialist */}
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label className="mb-1 block text-[10px] uppercase tracking-[0.2em] text-ivory/70">
                    Treatment
                  </label>
                  <select
                    value={formData.service}
                    onChange={(e) => setFormData({ ...formData, service: e.target.value })}
                    className="w-full rounded-lg border border-ivory/15 bg-background px-3 py-2.5 text-xs text-ivory outline-none focus:border-gold"
                  >
                    {services.map((s) => (
                      <option key={s.id} value={s.name} className="bg-background text-ivory">
                        {s.name} ({s.price})
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="mb-1 block text-[10px] uppercase tracking-[0.2em] text-ivory/70">
                    Specialist
                  </label>
                  <select
                    value={formData.specialist}
                    onChange={(e) => setFormData({ ...formData, specialist: e.target.value })}
                    className="w-full rounded-lg border border-ivory/15 bg-background px-3 py-2.5 text-xs text-ivory outline-none focus:border-gold"
                  >
                    {specialists.map((sp) => (
                      <option key={sp.id} value={sp.name} className="bg-background text-ivory">
                        {sp.name} - {sp.role}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Date & Time */}
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label className="mb-1 flex items-center gap-1.5 text-[10px] uppercase tracking-[0.2em] text-ivory/70">
                    <Calendar className="h-3 w-3 text-gold" />
                    <span>Preferred Date</span>
                  </label>
                  <input
                    type="date"
                    required
                    min={new Date().toISOString().split('T')[0]}
                    value={formData.date}
                    onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                    className="w-full rounded-lg border border-ivory/15 bg-background px-3 py-2.5 text-xs text-ivory outline-none focus:border-gold"
                  />
                </div>

                <div>
                  <label className="mb-1 flex items-center gap-1.5 text-[10px] uppercase tracking-[0.2em] text-ivory/70">
                    <Clock className="h-3 w-3 text-gold" />
                    <span>Preferred Time</span>
                  </label>
                  <select
                    value={formData.time}
                    onChange={(e) => setFormData({ ...formData, time: e.target.value })}
                    className="w-full rounded-lg border border-ivory/15 bg-background px-3 py-2.5 text-xs text-ivory outline-none focus:border-gold"
                  >
                    {['09:00 AM', '10:30 AM', '11:45 AM', '02:00 PM', '03:30 PM', '05:00 PM'].map((t) => (
                      <option key={t} value={t} className="bg-background text-ivory">
                        {t}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Patient Details */}
              <div className="space-y-3 pt-1">
                <div>
                  <label className="mb-1 flex items-center gap-1.5 text-[10px] uppercase tracking-[0.2em] text-ivory/70">
                    <User className="h-3 w-3 text-gold" />
                    <span>Full Name</span>
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Lady Victoria Spencer"
                    value={formData.patientName}
                    onChange={(e) => setFormData({ ...formData, patientName: e.target.value })}
                    className="w-full rounded-lg border border-ivory/15 bg-background px-3 py-2.5 text-xs text-ivory outline-none focus:border-gold"
                  />
                </div>

                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                  <div>
                    <label className="mb-1 flex items-center gap-1.5 text-[10px] uppercase tracking-[0.2em] text-ivory/70">
                      <Mail className="h-3 w-3 text-gold" />
                      <span>Email</span>
                    </label>
                    <input
                      type="email"
                      required
                      placeholder="victoria@example.com"
                      value={formData.patientEmail}
                      onChange={(e) => setFormData({ ...formData, patientEmail: e.target.value })}
                      className="w-full rounded-lg border border-ivory/15 bg-background px-3 py-2.5 text-xs text-ivory outline-none focus:border-gold"
                    />
                  </div>

                  <div>
                    <label className="mb-1 flex items-center gap-1.5 text-[10px] uppercase tracking-[0.2em] text-ivory/70">
                      <Phone className="h-3 w-3 text-gold" />
                      <span>Phone Number</span>
                    </label>
                    <input
                      type="tel"
                      required
                      placeholder="+44 7700 900123"
                      value={formData.patientPhone}
                      onChange={(e) => setFormData({ ...formData, patientPhone: e.target.value })}
                      className="w-full rounded-lg border border-ivory/15 bg-background px-3 py-2.5 text-xs text-ivory outline-none focus:border-gold"
                    />
                  </div>
                </div>

                <div>
                  <label className="mb-1 block text-[10px] uppercase tracking-[0.2em] text-ivory/70">
                    Special Notes / Requests (Optional)
                  </label>
                  <textarea
                    rows={2}
                    placeholder="Any specific concerns, aesthetic goals, or accessibility needs..."
                    value={formData.notes}
                    onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                    className="w-full resize-none rounded-lg border border-ivory/15 bg-background px-3 py-2.5 text-xs text-ivory outline-none focus:border-gold"
                  />
                </div>
              </div>

              {/* Submit */}
              <button
                type="submit"
                disabled={isSubmitting}
                className="mt-4 flex w-full items-center justify-center gap-2 rounded-full bg-gold py-3.5 text-[11px] font-medium uppercase tracking-[0.25em] text-primary-foreground transition-all hover:brightness-110 disabled:opacity-50"
              >
                {isSubmitting ? (
                  <span>Reserving Slot...</span>
                ) : (
                  <>
                    <Sparkles className="h-4 w-4" />
                    <span>Confirm Consultation Booking</span>
                  </>
                )}
              </button>
            </form>
          </div>
        )}
      </div>
    </div>
  )
}
