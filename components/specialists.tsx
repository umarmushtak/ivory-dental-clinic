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
    <section id="specialists" className="relative min-h-screen overflow-hidden">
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
      <div className="pointer-events-none absolute right-6 top-24 z-20 max-w-xs text-right md:right-14 md:top-32">
        <h2 className="font-serif text-3xl font-light leading-tight text-ivory text-balance md:text-5xl">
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
        <div className="max-w-xs px-6 md:px-12" key={active}>
          <p className="animate-testimonial-in text-[10px] uppercase tracking-[0.35em] text-gold">
            {specialists[active].role}
          </p>
          <h3
            className="animate-testimonial-in mt-3 font-serif text-3xl text-ivory md:text-4xl"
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
    </section>
  )
}
