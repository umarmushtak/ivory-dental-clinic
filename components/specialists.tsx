'use client'

import { useState } from 'react'

const specialists = [
  {
    name: 'Dr. Sofia Dante',
    role: 'Cosmetic Dentistry',
    bio: 'Turning smiles into signatures. Sofia crafts veneers and smile makeovers with the precision of a sculptor and the eye of an artist.',
  },
  {
    name: 'Dr. Aria Renault',
    role: 'Orthodontics',
    bio: 'Believing that every smile deserves perfect harmony, Aria aligns teeth invisibly and gracefully with modern orthodontic care.',
  },
  {
    name: 'Dr. Marcus Vale',
    role: 'Implantology',
    bio: 'Restoring what was lost. Marcus rebuilds smiles from the root up with precision-guided implant surgery.',
  },
  {
    name: 'Dr. Elias Thorn',
    role: 'Endodontics',
    bio: 'Preserving natural teeth is Elias&apos;s craft &mdash; pain-free root canal therapy with a gentle, methodical touch.',
  },
]

export function Specialists({ onOpenBooking }: { onOpenBooking?: (doctor: string) => void }) {
  const [active, setActive] = useState(0)

  return (
    <section id="specialists" className="relative min-h-[auto] md:min-h-screen overflow-hidden bg-background py-20 md:py-0">
      {/* ── Mobile Layout (< md) ── */}
      <div className="block md:hidden px-6">
        <div className="text-center">
          <p className="text-[10px] uppercase tracking-[0.4em] text-gold">Clinical Experts</p>
          <h2 className="mt-2 font-serif text-3xl font-light text-ivory">Choose Your Specialist</h2>
        </div>

        {/* Doctor selector pill tabs */}
        <div className="mt-8 flex overflow-x-auto pb-2 gap-2 no-scrollbar">
          {specialists.map((doc, i) => (
            <button
              key={doc.name}
              type="button"
              onClick={() => setActive(i)}
              className={`shrink-0 rounded-full border px-4 py-2 text-[10px] uppercase tracking-[0.2em] transition-all duration-300 ${
                active === i
                  ? 'border-gold bg-gold/15 text-gold'
                  : 'border-ivory/20 text-ivory/60 hover:border-gold/40'
              }`}
            >
              {doc.name.replace('Dr. ', '')}
            </button>
          ))}
        </div>

        {/* Active Specialist Card */}
        <div className="mt-6 overflow-hidden rounded-xl border border-ivory/15 bg-card/80 p-6 backdrop-blur-sm" key={`mobile-${active}`}>
          <div className="relative aspect-[16/10] overflow-hidden rounded-lg">
            <img
              src="/images/specialists.png"
              alt="IVORY specialists"
              className="h-full w-full object-cover brightness-90"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent" />
          </div>

          <div className="mt-6">
            <p className="text-[10px] uppercase tracking-[0.35em] text-gold font-medium">
              {specialists[active].role}
            </p>
            <h3 className="mt-2 font-serif text-2xl text-ivory font-light">
              {specialists[active].name}
            </h3>
            <p
              className="mt-3 text-xs leading-relaxed text-ivory/70"
              dangerouslySetInnerHTML={{ __html: specialists[active].bio }}
            />
            <button
              type="button"
              onClick={() => onOpenBooking?.(specialists[active].name)}
              className="mt-6 w-full rounded-sm border border-gold/60 bg-gold/10 py-3 text-[10px] uppercase tracking-[0.25em] text-gold transition-colors hover:bg-gold hover:text-primary-foreground"
            >
              Book with {specialists[active].name.split(' ')[1]}
            </button>
          </div>
        </div>
      </div>

      {/* ── Desktop Hover Layout (md+) ── */}
      <div className="hidden md:block relative min-h-screen inset-0">
        <div className="absolute inset-0">
          <img
            src="/images/specialists.png"
            alt="IVORY specialists standing across the warm-lit clinic"
            className="h-full w-full object-cover"
          />
          <div className="absolute inset-0 bg-background/45" />
          <div className="absolute inset-x-0 top-0 h-32 bg-gradient-to-b from-background to-transparent" />
          <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-background to-transparent" />
          <div className="absolute inset-y-0 left-0 w-full max-w-md bg-gradient-to-r from-background/90 to-transparent" />
        </div>

        {/* Hover columns */}
        <div className="absolute inset-0 z-10 grid grid-cols-4">
          {specialists.map((doc, i) => (
            <button
              key={doc.name}
              type="button"
              aria-label={`Highlight ${doc.name}`}
              onMouseEnter={() => setActive(i)}
              onFocus={() => setActive(i)}
              onClick={() => setActive(i)}
              className={`h-full w-full transition-colors duration-500 ${
                active === i ? 'bg-transparent' : 'bg-background/40'
              }`}
            />
          ))}
        </div>

        {/* Section title top-right */}
        <div className="pointer-events-none absolute right-14 top-32 z-20 max-w-xs text-right">
          <h2 className="font-serif text-5xl font-light leading-tight text-ivory text-balance">
            Choose Your
            <br />
            Specialist
          </h2>
          <p className="mt-3 text-[10px] uppercase tracking-[0.35em] text-ivory/50">
            Hover to meet the team
          </p>
        </div>

        {/* Doctor info panel left */}
        <div className="pointer-events-none absolute inset-y-0 left-0 z-20 flex items-center">
          <div className="max-w-xs px-12" key={`desktop-${active}`}>
            <p className="animate-testimonial-in text-[10px] uppercase tracking-[0.35em] text-gold">
              {specialists[active].role}
            </p>
            <h3
              className="animate-testimonial-in mt-3 font-serif text-4xl text-ivory"
              style={{ animationDelay: '0.08s' }}
            >
              {specialists[active].name}
            </h3>
            <p
              className="animate-testimonial-in mt-4 text-xs leading-relaxed text-ivory/70"
              style={{ animationDelay: '0.16s' }}
              dangerouslySetInnerHTML={{ __html: specialists[active].bio }}
            />
            <div className="mt-6 h-px w-24 bg-gold/50" />
            <button
              type="button"
              onClick={() => onOpenBooking?.(specialists[active].name)}
              className="pointer-events-auto mt-8 inline-block border border-gold/60 px-6 py-2.5 text-[10px] uppercase tracking-[0.3em] text-gold transition-colors duration-300 hover:bg-gold hover:text-primary-foreground"
            >
              Book with {specialists[active].name.split(' ')[1]}
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}

