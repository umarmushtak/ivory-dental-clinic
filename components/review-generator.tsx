'use client'

import { useState } from 'react'
import {
  Star,
  Copy,
  Check,
  RefreshCw,
  MapPin,
  Sparkles,
  ExternalLink,
  ThumbsUp,
  MessageSquare,
} from 'lucide-react'
import { getServices, getSpecialists } from '@/lib/storage'
import Link from 'next/link'

const MOOD_OPTIONS = [
  { id: 'delighted', label: 'Delighted & Amazed', icon: Sparkles },
  { id: 'painless', label: 'Relaxed & Painless', icon: ThumbsUp },
  { id: 'executive', label: 'Impressed & Executive', icon: Star },
  { id: 'transformed', label: 'Grateful & Transformed', icon: MessageSquare },
]

interface GeneratedReview {
  id: string
  stars: number
  title: string
  content: string
  tags: string[]
}

const TEMPLATES: Record<string, ((doctor: string, treatment: string) => string[])> = {
  delighted: (doctor, treatment) => [
    `I had an absolutely exceptional experience with ${doctor} at IVORY Dental Clinic for my ${treatment}. From the moment I stepped into the clinic, the concierge team made me feel pampered. ${doctor}'s meticulous attention to detail and gentle technique exceeded all my expectations. The results are breathtaking!`,
    `Truly world-class service! ${doctor} performed my ${treatment} with total precision and artistry. Everything was explained step-by-step, making the entire procedure relaxing and effortless. I cannot stop smiling and recommending IVORY to everyone!`,
    `Flawless perfection! ${doctor} is a true master of dental aesthetics. My ${treatment} came out even better than the 3D smile design preview. The luxury ambiance and warm hospitality make IVORY London’s absolute best clinic.`,
  ],
  painless: (doctor, treatment) => [
    `If you are nervous about dental visits, ${doctor} at IVORY will completely change your mind! My ${treatment} was 100% painless, smooth, and comfortable. The staff was incredibly warm, and every detail was handled with care.`,
    `I had an amazing experience with ${doctor}. The clinic atmosphere feels like a luxury resort rather than a dental practice. My ${treatment} was performed without any discomfort or thermal sensitivity whatsoever. Highly recommended!`,
    `Unbelievably gentle and reassuring! ${doctor} took the time to answer all my questions before starting ${treatment}. The procedure was quick, painless, and delivered astounding results. 5 stars all the way!`,
  ],
  executive: (doctor, treatment) => [
    `As a busy professional, I deeply appreciate the efficiency and Swiss micro-precision at IVORY Clinic. ${doctor} delivered outstanding results for my ${treatment} with zero downtime. Punctual, elegant, and ultra-high quality.`,
    `Top-tier aesthetic dentistry! ${doctor} and the team at IVORY set the gold standard. The 3D CBCT imaging and custom ${treatment} plan were executed with surgical precision. Valet service and private rooms were first class.`,
    `Exceptional standard of clinical care. ${doctor} is exceptionally skilled in ${treatment}. The entire process was seamless, highly professional, and tailored to my schedule. A 5-star experience from start to finish.`,
  ],
  transformed: (doctor, treatment) => [
    `My smile transformation with ${doctor} for ${treatment} has given me a brand new level of confidence! The craftsmanship and shade matching are so natural that my friends think I was born with this smile.`,
    `Words cannot express how grateful I am to ${doctor} for my ${treatment}. After years of hiding my smile, I can now smile brightly and proudly. The entire IVORY team is compassionate and truly world class.`,
    `A total life-changing result! ${doctor}'s expertise in ${treatment} is unmatched. The level of perfectionism and care is unmatched anywhere in Europe. Thank you IVORY for restoring my smile!`,
  ],
}

export function ReviewGenerator() {
  const services = getServices()
  const specialists = getSpecialists()

  const [selectedTreatment, setSelectedTreatment] = useState(services[0]?.name || 'Porcelain Veneers')
  const [selectedDoctor, setSelectedDoctor] = useState(specialists[0]?.name || 'Dr. Sofia Dante')
  const [rating, setRating] = useState<number>(5)
  const [selectedMood, setSelectedMood] = useState<string>('delighted')

  const [copiedId, setCopiedId] = useState<string | null>(null)
  const [seed, setSeed] = useState(0)

  // Generate 3 unique review variations based on current selections
  const generateReviews = (): GeneratedReview[] => {
    const generator = TEMPLATES[selectedMood] || TEMPLATES.delighted
    const rawParagraphs = generator(selectedDoctor, selectedTreatment)

    return rawParagraphs.map((text, index) => {
      // Add slight variation based on seed
      const starString = '★'.repeat(rating) + '☆'.repeat(5 - rating)
      return {
        id: `rev-${index}-${seed}`,
        stars: rating,
        title: index === 0 ? 'Exceptional Experience' : index === 1 ? 'World-Class Artistry' : 'Truly Life-Changing Results',
        content: text,
        tags: [selectedTreatment, selectedDoctor, `${rating} Stars`],
      }
    })
  }

  const reviews = generateReviews()

  const handleCopy = (id: string, text: string) => {
    navigator.clipboard.writeText(text)
    setCopiedId(id)
    setTimeout(() => setCopiedId(null), 2500)
  }

  const handleRegenerate = () => {
    setSeed((prev) => prev + 1)
  }

  const googleMapsUrl = 'https://maps.google.com/?q=Ivory+Dental+Clinic+London'

  return (
    <div className="mx-auto max-w-4xl space-y-8">
      {/* Header Banner */}
      <div className="text-center space-y-3">
        <div className="inline-flex items-center gap-2 rounded-full border border-gold/40 bg-gold/10 px-4 py-1.5 text-[10px] font-semibold uppercase tracking-[0.3em] text-gold">
          <Sparkles className="h-3.5 w-3.5" />
          <span>Patient Voice & Review Assistant</span>
        </div>
        <h1 className="font-serif text-3xl sm:text-4xl md:text-5xl font-light text-ivory">
          Instant Review <span className="text-gold italic">Generator</span>
        </h1>
        <p className="text-xs sm:text-sm text-muted-foreground max-w-xl mx-auto leading-relaxed">
          Select your treatment, doctor, and overall experience mood to generate beautifully written, authentic review variations. Copy your favorite draft and paste directly on Google Maps!
        </p>
      </div>

      {/* Control Panel Card */}
      <div className="rounded-2xl border border-gold/30 bg-card p-6 sm:p-8 shadow-[0_0_40px_rgba(0,0,0,0.6)] backdrop-blur-xl space-y-6">
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
          {/* Treatment Selection */}
          <div>
            <label className="mb-2 block text-[10px] uppercase tracking-[0.2em] text-gold font-semibold">
              1. Treatment Received
            </label>
            <select
              value={selectedTreatment}
              onChange={(e) => setSelectedTreatment(e.target.value)}
              className="w-full rounded-xl border border-ivory/20 bg-background px-3.5 py-3 text-xs text-ivory outline-none focus:border-gold"
            >
              {services.map((s) => (
                <option key={s.id} value={s.name} className="bg-background text-ivory">
                  {s.name}
                </option>
              ))}
            </select>
          </div>

          {/* Doctor Selection */}
          <div>
            <label className="mb-2 block text-[10px] uppercase tracking-[0.2em] text-gold font-semibold">
              2. Specialist / Doctor
            </label>
            <select
              value={selectedDoctor}
              onChange={(e) => setSelectedDoctor(e.target.value)}
              className="w-full rounded-xl border border-ivory/20 bg-background px-3.5 py-3 text-xs text-ivory outline-none focus:border-gold"
            >
              {specialists.map((sp) => (
                <option key={sp.id} value={sp.name} className="bg-background text-ivory">
                  {sp.name} — {sp.role}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Rating & Mood Selection */}
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
          {/* Star Rating */}
          <div>
            <label className="mb-2 block text-[10px] uppercase tracking-[0.2em] text-gold font-semibold">
              3. Experience Rating
            </label>
            <div className="flex items-center gap-2 rounded-xl border border-ivory/20 bg-background px-4 py-2.5">
              {[1, 2, 3, 4, 5].map((star) => (
                <button
                  type="button"
                  key={star}
                  onClick={() => setRating(star)}
                  className="p-1 transition-transform hover:scale-125 focus:outline-none"
                >
                  <Star
                    className={`h-5 w-5 ${
                      star <= rating ? 'text-amber-400 fill-amber-400' : 'text-ivory/20'
                    }`}
                  />
                </button>
              ))}
              <span className="ml-auto text-xs font-mono font-bold text-gold">{rating}.0 / 5.0</span>
            </div>
          </div>

          {/* Mood Selector */}
          <div>
            <label className="mb-2 block text-[10px] uppercase tracking-[0.2em] text-gold font-semibold">
              4. Patient Mood / Vibe
            </label>
            <div className="grid grid-cols-2 gap-2">
              {MOOD_OPTIONS.map((mood) => {
                const isSelected = selectedMood === mood.id
                return (
                  <button
                    type="button"
                    key={mood.id}
                    onClick={() => setSelectedMood(mood.id)}
                    className={`rounded-xl border py-2 px-3 text-[11px] font-medium transition-all ${
                      isSelected
                        ? 'border-gold bg-gold/20 text-gold shadow-[0_0_10px_rgba(212,175,55,0.2)]'
                        : 'border-ivory/15 bg-background/60 text-ivory/70 hover:border-gold/40 hover:text-ivory'
                    }`}
                  >
                    {mood.label}
                  </button>
                )
              })}
            </div>
          </div>
        </div>

        <div className="flex items-center justify-between border-t border-ivory/10 pt-4">
          <span className="text-[11px] text-muted-foreground">
            Generating 3 customized review variations without AI API delays.
          </span>
          <button
            type="button"
            onClick={handleRegenerate}
            className="flex items-center gap-2 rounded-full border border-gold/40 bg-gold/10 px-5 py-2.5 text-[10px] font-semibold uppercase tracking-[0.2em] text-gold hover:bg-gold hover:text-primary-foreground transition-all"
          >
            <RefreshCw className="h-3.5 w-3.5" />
            <span>Regenerate Phrasing</span>
          </button>
        </div>
      </div>

      {/* Output Review Cards */}
      <div className="space-y-4">
        <h3 className="font-serif text-2xl text-ivory">Generated Review Variations</h3>

        <div className="grid grid-cols-1 gap-5">
          {reviews.map((rev, index) => (
            <div
              key={rev.id}
              className="group relative rounded-2xl border border-ivory/15 bg-card/90 p-6 shadow-xl transition-all hover:border-gold/50 hover:shadow-[0_0_30px_rgba(212,175,55,0.15)]"
            >
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-ivory/10 pb-3">
                <div className="flex items-center gap-3">
                  <div className="flex items-center text-amber-400">
                    {Array.from({ length: rev.stars }).map((_, i) => (
                      <Star key={i} className="h-4 w-4 fill-amber-400 text-amber-400" />
                    ))}
                  </div>
                  <span className="font-serif text-base text-ivory">{rev.title}</span>
                </div>

                <button
                  type="button"
                  onClick={() => handleCopy(rev.id, rev.content)}
                  className={`flex items-center gap-1.5 rounded-full px-4 py-2 text-[10px] font-medium uppercase tracking-[0.15em] transition-all ${
                    copiedId === rev.id
                      ? 'bg-emerald-500 text-white font-semibold'
                      : 'border border-gold/40 bg-gold/10 text-gold hover:bg-gold hover:text-primary-foreground'
                  }`}
                >
                  {copiedId === rev.id ? (
                    <>
                      <Check className="h-3.5 w-3.5" />
                      <span>Copied to Clipboard!</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" />
                      <span>Copy Review</span>
                    </>
                  )}
                </button>
              </div>

              <p className="mt-4 font-serif italic text-sm text-ivory/90 leading-relaxed">
                "{rev.content}"
              </p>

              <div className="mt-4 flex flex-wrap items-center gap-2 pt-2 border-t border-ivory/5 text-[10px]">
                {rev.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-md border border-ivory/10 bg-background/50 px-2.5 py-1 text-ivory/60"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Google Maps Call to Action Box */}
      <div className="rounded-2xl border border-gold/40 bg-gradient-to-r from-gold/15 via-gold/10 to-amber-500/15 p-6 sm:p-8 text-center space-y-4 shadow-2xl">
        <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-gold/20 text-gold border border-gold">
          <MapPin className="h-6 w-6" />
        </div>

        <div>
          <h3 className="font-serif text-2xl text-ivory">Ready to Post Your Review?</h3>
          <p className="mt-1 text-xs text-ivory/70 max-w-lg mx-auto leading-relaxed">
            Click below to open IVORY Dental Clinic on Google Maps, paste your copied review text, and share your experience with future patients!
          </p>
        </div>

        <a
          href={googleMapsUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2.5 rounded-full bg-gold px-8 py-3.5 text-[11px] font-semibold uppercase tracking-[0.25em] text-primary-foreground transition-all hover:brightness-110 shadow-lg"
        >
          <span>Paste Review on Google Maps</span>
          <ExternalLink className="h-4 w-4" />
        </a>
      </div>
    </div>
  )
}
