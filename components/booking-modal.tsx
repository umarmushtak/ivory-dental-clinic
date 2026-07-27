'use client'

import { useState, useEffect } from 'react'
import { addAppointment, getServices, getSpecialists, type Appointment } from '@/lib/storage'
import { syncRecallsFromAppointments } from '@/lib/recall'
import {
  X,
  Calendar,
  Clock,
  User,
  Mail,
  Phone,
  Sparkles,
  CheckCircle2,
  ChevronRight,
  ChevronLeft,
  ShieldCheck,
  Stethoscope,
  FileText,
  AlertCircle,
} from 'lucide-react'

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

  const [currentStep, setCurrentStep] = useState<1 | 2 | 3>(1)
  const [validationError, setValidationError] = useState('')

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

  const validateStep = (step: number): boolean => {
    setValidationError('')
    if (step === 1) {
      if (!formData.service) {
        setValidationError('Please select a treatment type.')
        return false
      }
      if (!formData.specialist) {
        setValidationError('Please select a preferred specialist.')
        return false
      }
    } else if (step === 2) {
      if (!formData.date) {
        setValidationError('Please select a preferred date.')
        return false
      }
      if (!formData.time) {
        setValidationError('Please select a preferred time slot.')
        return false
      }
    } else if (step === 3) {
      if (!formData.patientName.trim()) {
        setValidationError('Patient Full Name is required.')
        return false
      }
      if (!formData.patientEmail.trim() || !formData.patientEmail.includes('@')) {
        setValidationError('A valid email address is required.')
        return false
      }
      if (!formData.patientPhone.trim() || formData.patientPhone.trim().length < 7) {
        setValidationError('A valid phone number is required.')
        return false
      }
    }
    return true
  }

  const handleNext = () => {
    if (validateStep(currentStep)) {
      if (currentStep < 3) {
        setCurrentStep((prev) => (prev + 1) as 1 | 2 | 3)
      }
    }
  }

  const handlePrev = () => {
    setValidationError('')
    if (currentStep > 1) {
      setCurrentStep((prev) => (prev - 1) as 1 | 2 | 3)
    }
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!validateStep(3)) return

    setIsSubmitting(true)

    setTimeout(() => {
      const created = addAppointment({
        patientName: formData.patientName.trim(),
        patientEmail: formData.patientEmail.trim(),
        patientPhone: formData.patientPhone.trim(),
        service: formData.service,
        specialist: formData.specialist,
        date: formData.date,
        time: formData.time,
        status: 'Pending',
        notes: formData.notes.trim(),
        source: 'Online Form',
      })

      // Sync Patient Recalls locally
      try {
        syncRecallsFromAppointments()
      } catch (err) {
        // Fallback catch
      }

      // Dispatch event to notify dashboard/components
      window.dispatchEvent(new Event('ivory-appointment-created'))

      setBookedItem(created)
      setIsSubmitting(false)
    }, 600)
  }

  const handleReset = () => {
    setBookedItem(null)
    setCurrentStep(1)
    setValidationError('')
    onClose()
  }

  const timeSlots = ['09:00 AM', '10:30 AM', '11:45 AM', '02:00 PM', '03:30 PM', '05:00 PM']

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6 overflow-y-auto">
      {/* Backdrop blur overlay */}
      <div
        className="fixed inset-0 bg-background/85 backdrop-blur-md transition-opacity"
        onClick={handleReset}
      />

      {/* Modal Container */}
      <div className="relative w-full max-w-xl overflow-hidden rounded-2xl border border-gold/40 bg-card p-6 shadow-[0_0_50px_rgba(0,0,0,0.85)] md:p-8 my-auto">
        <button
          type="button"
          onClick={handleReset}
          className="absolute right-5 top-5 rounded-full p-2 text-ivory/60 transition-colors hover:bg-gold/10 hover:text-gold"
        >
          <X className="h-5 w-5" />
        </button>

        {bookedItem ? (
          /* Success State Animation & Summary */
          <div className="py-6 text-center animate-in fade-in zoom-in-95 duration-500">
            <div className="relative mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-gold/10 border-2 border-gold text-gold shadow-[0_0_30px_rgba(212,175,55,0.4)]">
              <CheckCircle2 className="h-10 w-10 animate-pulse" />
              <span className="absolute inset-0 rounded-full border border-gold/40 animate-ping" />
            </div>

            <p className="mt-5 text-[10px] uppercase tracking-[0.4em] text-gold font-semibold">
              Appointment Reserved
            </p>
            <h3 className="mt-2 font-serif text-3xl font-light text-ivory">
              We Expect Your Visit
            </h3>
            <p className="mt-2 text-xs text-muted-foreground">
              Confirmation Code: <strong className="text-gold font-mono">{bookedItem.id}</strong>
            </p>

            <div className="my-6 space-y-2.5 rounded-xl border border-gold/30 bg-background/60 p-4 text-left text-xs shadow-inner">
              <div className="flex justify-between border-b border-ivory/10 pb-2">
                <span className="text-muted-foreground">Patient:</span>
                <span className="font-medium text-ivory">{bookedItem.patientName}</span>
              </div>
              <div className="flex justify-between border-b border-ivory/10 pb-2">
                <span className="text-muted-foreground">Treatment:</span>
                <span className="font-medium text-gold">{bookedItem.service}</span>
              </div>
              <div className="flex justify-between border-b border-ivory/10 pb-2">
                <span className="text-muted-foreground">Specialist:</span>
                <span className="font-medium text-ivory">{bookedItem.specialist}</span>
              </div>
              <div className="flex justify-between border-b border-ivory/10 pb-2">
                <span className="text-muted-foreground">Schedule:</span>
                <span className="font-medium text-ivory">
                  {bookedItem.date} at {bookedItem.time}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Contact Phone:</span>
                <span className="font-medium text-ivory/90">{bookedItem.patientPhone}</span>
              </div>
            </div>

            <p className="text-[11px] leading-relaxed text-ivory/60">
              Our clinic concierge will reach out to confirm your consultation instructions and valet arrival window.
            </p>

            <button
              type="button"
              onClick={handleReset}
              className="mt-6 w-full rounded-full bg-gold py-3.5 text-[11px] font-medium uppercase tracking-[0.25em] text-primary-foreground transition-all hover:brightness-110 shadow-lg"
            >
              Done & Close
            </button>
          </div>
        ) : (
          /* Multi-Step Booking Form */
          <div>
            <div className="flex items-center gap-2 text-[10px] uppercase tracking-[0.35em] text-gold">
              <Sparkles className="h-3.5 w-3.5" />
              <span>Smart Concierge Booking</span>
            </div>

            <h2 className="mt-1 font-serif text-3xl font-light text-ivory">
              Book Your <span className="text-gold italic">Consultation</span>
            </h2>

            {/* Step Progress Bar */}
            <div className="mt-4 mb-6">
              <div className="flex items-center justify-between text-[10px] uppercase tracking-[0.2em] text-ivory/70 mb-2">
                <span className={currentStep >= 1 ? 'text-gold font-semibold' : ''}>
                  1. Treatment & Doctor
                </span>
                <span className={currentStep >= 2 ? 'text-gold font-semibold' : ''}>
                  2. Date & Time
                </span>
                <span className={currentStep >= 3 ? 'text-gold font-semibold' : ''}>
                  3. Patient Info
                </span>
              </div>

              <div className="h-1.5 w-full rounded-full bg-ivory/10 overflow-hidden">
                <div
                  className="h-full bg-gradient-to-r from-gold/70 via-gold to-amber-300 transition-all duration-500 ease-out"
                  style={{ width: `${(currentStep / 3) * 100}%` }}
                />
              </div>
            </div>

            {/* Validation Error Banner */}
            {validationError && (
              <div className="mb-4 flex items-center gap-2 rounded-lg border border-red-500/40 bg-red-500/10 p-3 text-xs text-red-400 animate-in fade-in duration-200">
                <AlertCircle className="h-4 w-4 shrink-0" />
                <span>{validationError}</span>
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-4">
              {/* STEP 1: Treatment & Specialist */}
              {currentStep === 1 && (
                <div className="space-y-4 animate-in fade-in slide-in-from-right-4 duration-300">
                  <div>
                    <label className="mb-1.5 flex items-center gap-1.5 text-[10px] uppercase tracking-[0.2em] text-ivory/80">
                      <Stethoscope className="h-3.5 w-3.5 text-gold" />
                      <span>Select Treatment Type</span>
                    </label>
                    <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                      {services.map((s) => {
                        const isSelected = formData.service === s.name
                        return (
                          <div
                            key={s.id}
                            onClick={() => setFormData({ ...formData, service: s.name })}
                            className={`cursor-pointer rounded-xl border p-3 transition-all ${
                              isSelected
                                ? 'border-gold bg-gold/15 text-ivory shadow-[0_0_15px_rgba(212,175,55,0.2)]'
                                : 'border-ivory/15 bg-background/60 text-ivory/80 hover:border-gold/40 hover:bg-ivory/5'
                            }`}
                          >
                            <div className="flex justify-between items-start">
                              <p className="font-serif text-sm font-medium">{s.name}</p>
                              <span className="text-[10px] text-gold font-semibold">{s.price}</span>
                            </div>
                            <p className="mt-1 text-[10px] text-muted-foreground line-clamp-1">
                              {s.description}
                            </p>
                          </div>
                        )
                      })}
                    </div>
                  </div>

                  <div>
                    <label className="mb-1.5 flex items-center gap-1.5 text-[10px] uppercase tracking-[0.2em] text-ivory/80">
                      <User className="h-3.5 w-3.5 text-gold" />
                      <span>Preferred Dentist / Specialist</span>
                    </label>
                    <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                      {specialists.map((sp) => {
                        const isSelected = formData.specialist === sp.name
                        return (
                          <div
                            key={sp.id}
                            onClick={() => setFormData({ ...formData, specialist: sp.name })}
                            className={`cursor-pointer rounded-xl border p-2.5 flex items-center gap-3 transition-all ${
                              isSelected
                                ? 'border-gold bg-gold/15 text-ivory shadow-[0_0_15px_rgba(212,175,55,0.2)]'
                                : 'border-ivory/15 bg-background/60 text-ivory/80 hover:border-gold/40 hover:bg-ivory/5'
                            }`}
                          >
                            <img
                              src={sp.avatar}
                              alt={sp.name}
                              className="h-10 w-10 rounded-lg object-cover border border-gold/40"
                            />
                            <div className="overflow-hidden">
                              <p className="font-serif text-xs font-medium text-ivory truncate">
                                {sp.name}
                              </p>
                              <p className="text-[9px] text-gold truncate">{sp.role}</p>
                            </div>
                          </div>
                        )
                      })}
                    </div>
                  </div>
                </div>
              )}

              {/* STEP 2: Date & Time */}
              {currentStep === 2 && (
                <div className="space-y-4 animate-in fade-in slide-in-from-right-4 duration-300">
                  <div>
                    <label className="mb-1.5 flex items-center gap-1.5 text-[10px] uppercase tracking-[0.2em] text-ivory/80">
                      <Calendar className="h-3.5 w-3.5 text-gold" />
                      <span>Preferred Date</span>
                    </label>
                    <input
                      type="date"
                      required
                      min={new Date().toISOString().split('T')[0]}
                      value={formData.date}
                      onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                      className="w-full rounded-xl border border-ivory/20 bg-background p-3 text-xs text-ivory outline-none focus:border-gold"
                    />
                  </div>

                  <div>
                    <label className="mb-1.5 flex items-center gap-1.5 text-[10px] uppercase tracking-[0.2em] text-ivory/80">
                      <Clock className="h-3.5 w-3.5 text-gold" />
                      <span>Available Time Slot</span>
                    </label>
                    <div className="grid grid-cols-3 gap-2">
                      {timeSlots.map((t) => {
                        const isSelected = formData.time === t
                        return (
                          <button
                            type="button"
                            key={t}
                            onClick={() => setFormData({ ...formData, time: t })}
                            className={`rounded-xl border py-2.5 text-center text-xs transition-all ${
                              isSelected
                                ? 'border-gold bg-gold/20 text-gold font-semibold shadow-[0_0_12px_rgba(212,175,55,0.25)]'
                                : 'border-ivory/15 bg-background/60 text-ivory/70 hover:border-gold/40 hover:text-ivory'
                            }`}
                          >
                            {t}
                          </button>
                        )
                      })}
                    </div>
                  </div>

                  <div className="rounded-xl border border-gold/20 bg-gold/5 p-3 flex items-center gap-2 text-xs text-ivory/80">
                    <ShieldCheck className="h-4 w-4 text-gold shrink-0" />
                    <span>Your private slot is held for 15 minutes during booking.</span>
                  </div>
                </div>
              )}

              {/* STEP 3: Patient Information */}
              {currentStep === 3 && (
                <div className="space-y-3.5 animate-in fade-in slide-in-from-right-4 duration-300">
                  <div>
                    <label className="mb-1 flex items-center gap-1.5 text-[10px] uppercase tracking-[0.2em] text-ivory/80">
                      <User className="h-3 w-3 text-gold" />
                      <span>Patient Full Name *</span>
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Lady Victoria Spencer"
                      value={formData.patientName}
                      onChange={(e) => setFormData({ ...formData, patientName: e.target.value })}
                      className="w-full rounded-xl border border-ivory/20 bg-background px-3.5 py-2.5 text-xs text-ivory outline-none focus:border-gold"
                    />
                  </div>

                  <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                    <div>
                      <label className="mb-1 flex items-center gap-1.5 text-[10px] uppercase tracking-[0.2em] text-ivory/80">
                        <Mail className="h-3 w-3 text-gold" />
                        <span>Email Address *</span>
                      </label>
                      <input
                        type="email"
                        required
                        placeholder="victoria@example.com"
                        value={formData.patientEmail}
                        onChange={(e) => setFormData({ ...formData, patientEmail: e.target.value })}
                        className="w-full rounded-xl border border-ivory/20 bg-background px-3.5 py-2.5 text-xs text-ivory outline-none focus:border-gold"
                      />
                    </div>

                    <div>
                      <label className="mb-1 flex items-center gap-1.5 text-[10px] uppercase tracking-[0.2em] text-ivory/80">
                        <Phone className="h-3 w-3 text-gold" />
                        <span>Phone Number *</span>
                      </label>
                      <input
                        type="tel"
                        required
                        placeholder="+44 7700 900123"
                        value={formData.patientPhone}
                        onChange={(e) => setFormData({ ...formData, patientPhone: e.target.value })}
                        className="w-full rounded-xl border border-ivory/20 bg-background px-3.5 py-2.5 text-xs text-ivory outline-none focus:border-gold"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="mb-1 flex items-center gap-1.5 text-[10px] uppercase tracking-[0.2em] text-ivory/80">
                      <FileText className="h-3 w-3 text-gold" />
                      <span>Special Notes / Aesthetic Goals (Optional)</span>
                    </label>
                    <textarea
                      rows={2}
                      placeholder="Mention any specific concerns, medical history, or convenience requests..."
                      value={formData.notes}
                      onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                      className="w-full resize-none rounded-xl border border-ivory/20 bg-background px-3.5 py-2 text-xs text-ivory outline-none focus:border-gold"
                    />
                  </div>
                </div>
              )}

              {/* Navigation Controls */}
              <div className="flex items-center justify-between pt-4 border-t border-ivory/10">
                {currentStep > 1 ? (
                  <button
                    type="button"
                    onClick={handlePrev}
                    className="flex items-center gap-1 rounded-full border border-ivory/20 px-4 py-2.5 text-[10px] font-medium uppercase tracking-[0.2em] text-ivory/80 hover:bg-ivory/10 hover:text-ivory transition-colors"
                  >
                    <ChevronLeft className="h-3.5 w-3.5" />
                    <span>Back</span>
                  </button>
                ) : (
                  <div />
                )}

                {currentStep < 3 ? (
                  <button
                    type="button"
                    onClick={handleNext}
                    className="flex items-center gap-1.5 rounded-full bg-gold px-6 py-2.5 text-[10px] font-medium uppercase tracking-[0.2em] text-primary-foreground hover:brightness-110 transition-all shadow-md"
                  >
                    <span>Next Step</span>
                    <ChevronRight className="h-3.5 w-3.5" />
                  </button>
                ) : (
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="flex items-center gap-2 rounded-full bg-gold px-6 py-3 text-[10px] font-medium uppercase tracking-[0.2em] text-primary-foreground hover:brightness-110 disabled:opacity-50 transition-all shadow-lg"
                  >
                    {isSubmitting ? (
                      <span>Reserving Slot...</span>
                    ) : (
                      <>
                        <Sparkles className="h-3.5 w-3.5" />
                        <span>Confirm Consultation</span>
                      </>
                    )}
                  </button>
                )}
              </div>
            </form>
          </div>
        )}
      </div>
    </div>
  )
}
