'use client'

import { useState } from 'react'

const links = [
  { label: 'Home', href: '/#home' },
  { label: 'Specialists', href: '/#specialists' },
  { label: 'Team', href: '/#team' },
  { label: 'Services', href: '/#services' },
  { label: 'AI Advisor', href: '/#ai-advisor' },
  { label: 'Reviews', href: '/reviews' },
  { label: 'Technology', href: '/#technology' },
  { label: 'Results', href: '/#results' },
  { label: 'Admin Portal', href: '/admin' },
]

export function SiteHeader({ onOpenBooking }: { onOpenBooking?: () => void }) {
  const [open, setOpen] = useState(false)

  return (
    <>
      <header className="fixed inset-x-0 top-0 z-50 flex items-center justify-between px-4 py-3.5 sm:px-6 sm:py-5 md:px-10 bg-background/40 backdrop-blur-md border-b border-ivory/5">
        <a
          href="/"
          className="font-serif text-lg tracking-[0.25em] text-ivory sm:text-xl sm:tracking-[0.35em] md:text-2xl"
        >
          IVORY
        </a>

        <div className="flex items-center gap-2 sm:gap-3">
          <button
            type="button"
            onClick={() => onOpenBooking?.()}
            className="rounded-full bg-gold px-4 py-1.5 text-[9.5px] font-medium uppercase tracking-[0.2em] text-primary-foreground transition-all duration-300 hover:brightness-110 sm:px-5 sm:py-2 sm:text-[10px] sm:tracking-[0.25em]"
          >
            Book Visit
          </button>

          <button
            type="button"
            onClick={() => setOpen(true)}
            className="rounded-sm border border-ivory/30 bg-background/30 px-3.5 py-1.5 text-[10px] uppercase tracking-[0.25em] text-ivory backdrop-blur-sm transition-colors duration-300 hover:border-gold hover:text-gold sm:px-4 sm:text-[11px] sm:tracking-[0.3em]"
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
        <div className="flex items-center justify-between px-4 py-4 sm:px-6 sm:py-5 md:px-10">
          <span className="font-serif text-lg tracking-[0.25em] text-ivory sm:text-xl sm:tracking-[0.35em] md:text-2xl">
            IVORY
          </span>
          <button
            type="button"
            onClick={() => setOpen(false)}
            className="rounded-sm border border-ivory/30 px-3.5 py-1.5 text-[10px] uppercase tracking-[0.25em] text-ivory transition-colors duration-300 hover:border-gold hover:text-gold sm:px-4 sm:text-[11px] sm:tracking-[0.3em]"
          >
            Close
          </button>
        </div>
        <nav className="flex flex-1 flex-col items-center justify-center gap-4 sm:gap-6 py-8 overflow-y-auto">
          {links.map((link, i) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setOpen(false)}
              className={`font-serif text-2xl text-ivory/80 transition-all duration-500 hover:italic hover:text-gold sm:text-3xl md:text-4xl ${
                open ? 'translate-y-0 opacity-100' : 'translate-y-6 opacity-0'
              }`}
              style={{ transitionDelay: open ? `${i * 60}ms` : '0ms' }}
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
            className="mt-4 rounded-full bg-gold px-7 py-3 text-[10px] font-medium uppercase tracking-[0.25em] text-primary-foreground transition-all duration-300 hover:brightness-110 sm:px-8 sm:text-[11px]"
          >
            Book Consultation
          </button>
        </nav>
        <p className="pb-8 text-center text-[10px] uppercase tracking-[0.25em] text-muted-foreground sm:pb-10 sm:text-[11px] sm:tracking-[0.3em]">
          Modern Dentistry. Timeless Perfection.
        </p>
      </div>
    </>
  )
}
