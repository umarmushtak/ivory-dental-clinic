'use client'

import { useState } from 'react'

const links = [
  { label: 'Home', href: '#home' },
  { label: 'Specialists', href: '#specialists' },
  { label: 'Team', href: '#team' },
  { label: 'Services', href: '#services' },
  { label: 'Technology', href: '#technology' },
  { label: 'Results', href: '#results' },
  { label: 'Contact', href: '#contact' },
]

export function SiteHeader({ onOpenBooking }: { onOpenBooking?: () => void }) {
  const [open, setOpen] = useState(false)

  return (
    <>
      <header className="fixed inset-x-0 top-0 z-50 flex items-center justify-between px-6 py-5 md:px-10">
        <a
          href="#home"
          className="font-serif text-xl tracking-[0.35em] text-ivory md:text-2xl"
        >
          IVORY
        </a>

        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => onOpenBooking?.()}
            className="rounded-full bg-gold px-5 py-2 text-[10px] font-medium uppercase tracking-[0.25em] text-primary-foreground transition-all duration-300 hover:brightness-110"
          >
            Book Visit
          </button>

          <button
            type="button"
            onClick={() => setOpen(true)}
            className="rounded-sm border border-ivory/30 bg-background/30 px-4 py-1.5 text-[11px] uppercase tracking-[0.3em] text-ivory backdrop-blur-sm transition-colors duration-300 hover:border-gold hover:text-gold"
          >
            Menu
          </button>
        </div>
      </header>

      <div
        className={`fixed inset-0 z-[60] flex flex-col bg-background/95 backdrop-blur-md transition-opacity duration-500 ${
          open ? 'opacity-100' : 'pointer-events-none opacity-0'
        }`}
        aria-hidden={!open}
      >
        <div className="flex items-center justify-between px-6 py-5 md:px-10">
          <span className="font-serif text-xl tracking-[0.35em] text-ivory md:text-2xl">
            IVORY
          </span>
          <button
            type="button"
            onClick={() => setOpen(false)}
            className="rounded-sm border border-ivory/30 px-4 py-1.5 text-[11px] uppercase tracking-[0.3em] text-ivory transition-colors duration-300 hover:border-gold hover:text-gold"
          >
            Close
          </button>
        </div>
        <nav className="flex flex-1 flex-col items-center justify-center gap-6">
          {links.map((link, i) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setOpen(false)}
              className={`font-serif text-3xl text-ivory/80 transition-all duration-500 hover:italic hover:text-gold md:text-5xl ${
                open ? 'translate-y-0 opacity-100' : 'translate-y-6 opacity-0'
              }`}
              style={{ transitionDelay: open ? `${i * 70}ms` : '0ms' }}
            >
              {link.label}
            </a>
          ))}
          <button
            type="button"
            onClick={() => {
              setOpen(false)
              onOpenBooking?.()
            }}
            className="mt-4 rounded-full bg-gold px-8 py-3 text-[11px] font-medium uppercase tracking-[0.25em] text-primary-foreground transition-all duration-300 hover:brightness-110"
          >
            Book Consultation
          </button>
        </nav>
        <p className="pb-10 text-center text-[11px] uppercase tracking-[0.3em] text-muted-foreground">
          Modern Dentistry. Timeless Perfection.
        </p>
      </div>
    </>
  )
}
