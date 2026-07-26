'use client'

import { useState } from 'react'
import { Reveal } from './reveal'

const results = [
  {
    img: '/images/result-1.png',
    treatment: 'Porcelain Veneers',
    patient: 'A.M., 34',
    caption: 'Full smile redesign — 10 upper veneers',
  },
  {
    img: '/images/result-2.png',
    treatment: 'Teeth Whitening + Veneers',
    patient: 'S.K., 29',
    caption: 'Whitening combined with 4 veneers',
  },
  {
    img: '/images/result-3.png',
    treatment: 'Dental Implants',
    patient: 'R.L., 52',
    caption: 'Full arch implant restoration',
  },
  {
    img: '/images/result-4.png',
    treatment: 'Clear Aligners',
    patient: 'E.W., 26',
    caption: '14-month invisible aligner treatment',
  },
]

export function Results() {
  const [active, setActive] = useState(0)

  return (
    <section id="results" className="relative bg-background py-20 md:py-36">
      <div className="mx-auto max-w-6xl px-6 md:px-10">
        {/* Header */}
        <Reveal>
          <p className="text-center text-[10px] uppercase tracking-[0.4em] text-gold">
            Transformations
          </p>
        </Reveal>
        <Reveal delay={1}>
          <h2 className="mt-4 text-center font-serif text-3xl font-light text-ivory text-balance sm:text-4xl md:text-5xl">
            Results That Speak
          </h2>
        </Reveal>
        <Reveal delay={2}>
          <p className="mx-auto mt-4 max-w-xl text-center text-xs sm:text-sm leading-relaxed text-muted-foreground">
            Every case is unique. Every result is intentional. A selection of
            patient outcomes from our clinic.
          </p>
        </Reveal>

        {/* Main Result Display */}
        <Reveal delay={3}>
          <div className="mt-10 sm:mt-14 grid grid-cols-1 gap-6 sm:gap-8 md:grid-cols-[1fr_auto]">
            {/* Large Feature Image */}
            <div className="relative overflow-hidden rounded-lg sm:rounded-none" key={active}>
              <div className="relative aspect-[4/3] md:aspect-[16/9]">
                <img
                  src={results[active].img}
                  alt={results[active].treatment}
                  className="animate-testimonial-in h-full w-full object-cover brightness-90"
                />
                <div className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-background via-background/70 to-transparent" />

                {/* Overlay info */}
                <div className="absolute bottom-4 left-4 sm:bottom-6 sm:left-6 animate-testimonial-in">
                  <p className="text-[9px] sm:text-[10px] uppercase tracking-[0.3em] sm:tracking-[0.35em] text-gold font-medium">
                    {results[active].treatment}
                  </p>
                  <p className="mt-1 font-serif text-xl sm:text-2xl text-ivory">
                    Patient {results[active].patient}
                  </p>
                  <p className="mt-0.5 sm:mt-1 text-[11px] sm:text-xs text-ivory/70">{results[active].caption}</p>
                </div>

                {/* Corner accents */}
                <div className="pointer-events-none absolute left-3 top-3 sm:left-4 sm:top-4 h-6 w-6 sm:h-8 sm:w-8 border-l border-t border-gold/50" />
                <div className="pointer-events-none absolute bottom-3 right-3 sm:bottom-4 sm:right-4 h-6 w-6 sm:h-8 sm:w-8 border-b border-r border-gold/50" />
              </div>
            </div>

            {/* Thumbnail Strip */}
            <div className="flex gap-2 sm:gap-3 overflow-x-auto pb-2 no-scrollbar shrink-0 md:flex-col md:justify-start md:pb-0">
              {results.map((r, i) => (
                <button
                  key={i}
                  type="button"
                  onClick={() => setActive(i)}
                  className={`relative shrink-0 overflow-hidden rounded-md sm:rounded-none transition-all duration-300 ${
                    active === i
                      ? 'border-2 border-gold opacity-100'
                      : 'border border-ivory/10 opacity-50 hover:opacity-80'
                  }`}
                  style={{ width: 72, height: 72 }}
                >
                  <img
                    src={r.img}
                    alt={r.treatment}
                    className="h-full w-full object-cover"
                  />
                </button>
              ))}
            </div>
          </div>
        </Reveal>

        {/* Stats Row */}
        <Reveal delay={4}>
          <div className="mt-12 sm:mt-16 grid grid-cols-2 gap-4 sm:gap-6 border-t border-ivory/10 pt-12 sm:pt-16 md:grid-cols-4">
            {[
              { value: '2,400+', label: 'Smiles Transformed' },
              { value: '98%', label: 'Patient Satisfaction' },
              { value: '15+', label: 'Years of Excellence' },
              { value: '4.9★', label: 'Average Rating' },
            ].map((stat) => (
              <div key={stat.label} className="text-center">
                <p className="font-serif text-3xl font-light text-gold sm:text-4xl md:text-5xl">
                  {stat.value}
                </p>
                <p className="mt-1.5 sm:mt-2 text-[9px] sm:text-[10px] uppercase tracking-[0.25em] sm:tracking-[0.3em] text-ivory/50">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>

  )
}
