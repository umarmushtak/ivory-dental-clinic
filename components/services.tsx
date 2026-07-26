'use client'

import { useState } from 'react'
import { Reveal } from './reveal'
import { ScrollText } from './scroll-text'

const services = [
  {
    id: 'veneers',
    label: 'Veneers',
    title: 'Porcelain Veneers',
    description:
      'Ultra-thin hand-crafted porcelain shells bonded to the front surface of teeth — correcting shape, colour, and proportion with minimal preparation for a naturally luminous result.',
    img: '/images/service-veneers.png',
    detail: 'From 1 session · Permanent results',
  },
  {
    id: 'whitening',
    label: 'Whitening',
    title: 'Teeth Whitening',
    description:
      'Professional-grade in-clinic whitening that delivers visibly brighter teeth in a single hour. Safe, sensitivity-managed, and dramatically effective.',
    img: '/images/service-whitening.png',
    detail: '1 session · Up to 8 shades',
  },
  {
    id: 'implants',
    label: 'Implants',
    title: 'Dental Implants',
    description:
      'Precision-guided titanium root replacements that fuse with the jaw bone — providing permanent, natural-feeling teeth that last a lifetime.',
    img: '/images/service-implants.png',
    detail: 'Permanent · Bone-integrated',
  },
  {
    id: 'orthodontics',
    label: 'Orthodontics',
    title: 'Clear Aligners',
    description:
      'Virtually invisible custom-moulded aligners that straighten teeth discreetly on your schedule. Removable, comfortable, and highly precise.',
    img: '/images/service-orthodontics.png',
    detail: '6–18 months · Removable',
  },
  {
    id: 'crowns',
    label: 'Crowns',
    title: 'Ceramic Crowns',
    description:
      'Full-coverage restorations crafted from high-strength zirconia ceramics — restoring damaged or discoloured teeth with perfect anatomy and shade.',
    img: '/images/service-crowns.png',
    detail: 'Same-day CEREC option',
  },
  {
    id: 'hygiene',
    label: 'Hygiene',
    title: 'Dental Hygiene',
    description:
      'A comprehensive prevention-first appointment — professional cleaning, stain removal, gum assessment, and a personalised maintenance plan.',
    img: '/images/service-hygiene.png',
    detail: 'Every 3–6 months recommended',
  },
  {
    id: 'rootcanal',
    label: 'Root Canal',
    title: 'Root Canal Therapy',
    description:
      'Pain-free endodontic treatment that saves infected teeth. We use rotary file systems and apex locators for precise, comfortable care.',
    img: '/images/service-rootcanal.png',
    detail: 'Tooth-preserving · Painless',
  },
  {
    id: 'surgery',
    label: 'Surgery',
    title: 'Oral Surgery',
    description:
      'From wisdom tooth extractions to bone grafting, our surgeons operate with micro-precision under magnification for minimal trauma and fast healing.',
    img: '/images/service-surgery.png',
    detail: 'Minimally invasive approach',
  },
]

export function Services({ onOpenBooking }: { onOpenBooking?: (service: string) => void }) {
  const [active, setActive] = useState(0)
  const svc = services[active]

  return (
    <section id="services" className="relative bg-background py-20 md:py-36">
      <div className="mx-auto max-w-6xl px-6 md:px-10">
        {/* Header */}
        <Reveal>
          <p className="text-center text-[10px] uppercase tracking-[0.4em] text-gold">
            Clinical Excellence
          </p>
        </Reveal>
        <ScrollText
          tag="h2"
          className="mt-4 text-center font-serif text-3xl font-light text-ivory sm:text-4xl md:text-5xl"
          staggerMs={65}
          baseDelayMs={80}
        >
          Bespoke Dental Services
        </ScrollText>
        <Reveal delay={2}>
          <p className="mx-auto mt-4 max-w-xl text-center text-xs sm:text-sm leading-relaxed text-muted-foreground">
            Every treatment plan is tailored to your anatomy, your goals, and
            your life — engineered with the finest materials and digital
            precision.
          </p>
        </Reveal>

        {/* Tab Strip */}
        <Reveal delay={3}>
          <div className="mt-10 flex overflow-x-auto gap-2 pb-2 no-scrollbar sm:flex-wrap sm:justify-center">
            {services.map((s, i) => (
              <button
                key={s.id}
                type="button"
                onClick={() => setActive(i)}
                className={`shrink-0 rounded-sm border px-4 py-2 text-[10px] uppercase tracking-[0.2em] sm:tracking-[0.25em] transition-all duration-300 ${
                  active === i
                    ? 'border-gold bg-gold/10 text-gold font-medium'
                    : 'border-ivory/20 text-ivory/60 hover:border-gold/40 hover:text-ivory/90'
                }`}
              >
                {s.label}
              </button>
            ))}
          </div>
        </Reveal>

        {/* Active Service Display */}
        <div className="mt-8 sm:mt-12 grid grid-cols-1 gap-8 md:grid-cols-2 md:items-center" key={svc.id}>
          {/* Image */}
          <div className="relative aspect-[4/3] overflow-hidden rounded-lg sm:rounded-none">
            <img
              src={svc.img}
              alt={svc.title}
              className="animate-testimonial-in h-full w-full object-cover brightness-90"
            />
            <div className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-background to-transparent" />
          </div>

          {/* Info */}
          <div className="animate-testimonial-in flex flex-col justify-center">
            <p className="text-[10px] uppercase tracking-[0.4em] text-gold font-medium">
              {svc.detail}
            </p>
            <h3 className="mt-3 font-serif text-3xl font-light text-ivory sm:mt-4 sm:text-4xl md:text-5xl">
              {svc.title}
            </h3>
            <div className="mt-4 h-px w-16 bg-gold/40 sm:mt-5" />
            <p className="mt-4 text-xs sm:text-sm leading-relaxed text-muted-foreground sm:mt-6">
              {svc.description}
            </p>
            <button
              type="button"
              onClick={() => onOpenBooking?.(svc.title)}
              className="mt-8 sm:mt-10 inline-block self-start border border-gold/60 px-7 py-3 text-[10px] uppercase tracking-[0.3em] text-gold transition-all duration-300 hover:bg-gold hover:text-primary-foreground"
            >
              Book This Treatment
            </button>
          </div>
        </div>
      </div>
    </section>

  )
}
