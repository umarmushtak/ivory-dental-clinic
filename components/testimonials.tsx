'use client'

import { useState } from 'react'
import { Reveal } from './reveal'

const testimonials = [
  {
    quote:
      'I came in wanting veneers and left with a whole new confidence. The team took the time to understand exactly what I wanted — and the result was beyond my imagination.',
    name: 'Alexandra M.',
    role: 'Veneer Patient',
    location: 'London',
    initials: 'AM',
  },
  {
    quote:
      'The Digital Smile Design preview changed everything. Seeing my future smile before the treatment started made me completely comfortable with the process.',
    name: 'Stefan K.',
    role: 'Full Smile Redesign',
    location: 'Berlin',
    initials: 'SK',
  },
  {
    quote:
      'I had my implant fitted with Dr. Vale and felt absolutely nothing. Three months later I genuinely forget it\'s there — it feels completely natural.',
    name: 'Rachel L.',
    role: 'Implant Patient',
    location: 'Amsterdam',
    initials: 'RL',
  },
  {
    quote:
      'Clear aligners through IVORY were seamless. The app tracking, the check-ins, the final result — everything was first class from start to finish.',
    name: 'Elise W.',
    role: 'Orthodontic Patient',
    location: 'Paris',
    initials: 'EW',
  },
  {
    quote:
      'The clinic itself is stunning — like a private members club. But it\'s the care and skill of the team that really sets IVORY apart from anywhere I\'ve been.',
    name: 'James P.',
    role: 'New Patient',
    location: 'Zurich',
    initials: 'JP',
  },
]

export function Testimonials() {
  const [active, setActive] = useState(0)

  const prev = () => setActive((a) => (a - 1 + testimonials.length) % testimonials.length)
  const next = () => setActive((a) => (a + 1) % testimonials.length)

  const t = testimonials[active]

  return (
    <section id="testimonials" className="relative overflow-hidden bg-background py-20 md:py-36">
      {/* Background decorative quote mark */}
      <div
        className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 select-none font-serif text-[40vw] sm:text-[30vw] leading-none text-ivory/[0.02]"
        aria-hidden="true"
      >
        "
      </div>

      <div className="relative mx-auto max-w-4xl px-6 text-center md:px-10">
        {/* Header */}
        <Reveal>
          <p className="text-[10px] uppercase tracking-[0.4em] text-gold">Patient Stories</p>
        </Reveal>
        <Reveal delay={1}>
          <h2 className="mt-3 sm:mt-4 font-serif text-3xl font-light text-ivory text-balance sm:text-4xl md:text-5xl">
            In Their Own Words
          </h2>
        </Reveal>

        {/* Testimonial Card */}
        <div className="mt-10 sm:mt-16" key={active}>
          <blockquote className="animate-testimonial-in font-serif text-lg sm:text-2xl font-light italic leading-relaxed text-ivory/90 md:text-3xl">
            &ldquo;{t.quote}&rdquo;
          </blockquote>

          <div
            className="animate-testimonial-in mt-8 sm:mt-10 flex flex-col items-center gap-2 sm:gap-3"
            style={{ animationDelay: '0.15s' }}
          >
            <div className="flex h-10 w-10 sm:h-12 sm:w-12 items-center justify-center rounded-full border border-gold/50 font-serif text-xs sm:text-sm text-gold">
              {t.initials}
            </div>
            <div>
              <p className="font-medium text-xs sm:text-base text-ivory">{t.name}</p>
              <p className="mt-0.5 text-[9px] sm:text-[10px] uppercase tracking-[0.25em] sm:tracking-[0.3em] text-gold/70">
                {t.role} · {t.location}
              </p>
            </div>
          </div>
        </div>

        {/* Navigation */}
        <div className="mt-10 sm:mt-12 flex items-center justify-center gap-6 sm:gap-8">
          <button
            type="button"
            onClick={prev}
            aria-label="Previous testimonial"
            className="border border-ivory/20 px-4 py-2 text-[10px] uppercase tracking-[0.3em] text-ivory/50 transition-all duration-300 hover:border-gold hover:text-gold"
          >
            ←
          </button>

          {/* Dots */}
          <div className="flex items-center gap-2">
            {testimonials.map((_, i) => (
              <button
                key={i}
                type="button"
                onClick={() => setActive(i)}
                aria-label={`Go to testimonial ${i + 1}`}
                className={`h-1 transition-all duration-300 ${
                  active === i ? 'w-6 sm:w-8 bg-gold' : 'w-2 bg-ivory/20 hover:bg-ivory/40'
                }`}
              />
            ))}
          </div>

          <button
            type="button"
            onClick={next}
            aria-label="Next testimonial"
            className="border border-ivory/20 px-4 py-2 text-[10px] uppercase tracking-[0.3em] text-ivory/50 transition-all duration-300 hover:border-gold hover:text-gold"
          >
            →
          </button>
        </div>
      </div>
    </section>

  )
}
