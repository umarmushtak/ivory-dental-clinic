const navLinks = [
  { label: 'Home', href: '/#home' },
  { label: 'Specialists', href: '/#specialists' },
  { label: 'Services', href: '/#services' },
  { label: 'AI Advisor', href: '/#ai-advisor' },
  { label: 'Reviews Generator', href: '/reviews' },
  { label: 'Admin Portal', href: '/admin' },
  { label: 'Technology', href: '/#technology' },
  { label: 'Results', href: '/#results' },
]

const services = [
  'Porcelain Veneers',
  'Teeth Whitening',
  'Dental Implants',
  'Clear Aligners',
  'Ceramic Crowns',
  'Root Canal Therapy',
  'Oral Surgery',
  'Dental Hygiene',
]

export function SiteFooter({ onOpenBooking }: { onOpenBooking?: () => void }) {
  return (
    <footer className="relative border-t border-ivory/10 bg-background">
      {/* Top gold rule */}
      <div className="h-px w-full bg-gradient-to-r from-transparent via-gold/40 to-transparent" />

      <div className="mx-auto max-w-6xl px-6 py-12 sm:py-20 md:px-10">
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 md:grid-cols-[2fr_1fr_1fr_1fr] md:gap-12">

          {/* Brand Column */}
          <div>
            <a
              href="/"
              className="font-serif text-2xl tracking-[0.4em] text-ivory"
            >
              IVORY
            </a>
            <p className="mt-5 text-xs leading-relaxed text-muted-foreground">
              Modern dentistry. Timeless perfection. We restore smiles with the
              precision of craft and the warmth of genuine care.
            </p>
            <div className="mt-6 h-px w-12 bg-gold/30" />
            <p className="mt-6 text-[10px] uppercase tracking-[0.3em] text-ivory/40">
              Mon – Fri 8am – 7pm
              <br />
              Sat 9am – 5pm
              <br />
              Emergency Line 24/7
            </p>
          </div>

          {/* Navigation */}
          <div>
            <p className="text-[10px] uppercase tracking-[0.4em] text-gold">Navigate</p>
            <ul className="mt-5 space-y-3">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-xs text-ivory/50 transition-colors duration-200 hover:text-gold"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <p className="text-[10px] uppercase tracking-[0.4em] text-gold">Treatments</p>
            <ul className="mt-5 space-y-3">
              {services.map((svc) => (
                <li key={svc}>
                  <a
                    href="/#services"
                    className="text-xs text-ivory/50 transition-colors duration-200 hover:text-gold"
                  >
                    {svc}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <p className="text-[10px] uppercase tracking-[0.4em] text-gold">Contact</p>
            <ul className="mt-5 space-y-3">
              <li>
                <a
                  href="tel:+44000000000"
                  className="text-xs text-ivory/50 transition-colors duration-200 hover:text-gold"
                >
                  +44 (0) 000 000 0000
                </a>
              </li>
              <li>
                <a
                  href="mailto:hello@ivory.dental"
                  className="text-xs text-ivory/50 transition-colors duration-200 hover:text-gold"
                >
                  hello@ivory.dental
                </a>
              </li>
              <li>
                <p className="text-xs text-ivory/50">
                  12 Harley Street
                  <br />
                  London, W1G 9PQ
                </p>
              </li>
            </ul>

            <button
              type="button"
              onClick={() => onOpenBooking?.()}
              className="mt-8 inline-block border border-gold/50 px-6 py-2.5 text-[10px] uppercase tracking-[0.3em] text-gold transition-all duration-300 hover:bg-gold hover:text-primary-foreground"
            >
              Book a Visit
            </button>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-ivory/10">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-3 px-6 py-6 text-[10px] uppercase tracking-[0.3em] text-ivory/30 md:flex-row md:px-10">
          <p>© {new Date().getFullYear()} IVORY Dental Clinic. All rights reserved.</p>
          <p>Modern Dentistry · Timeless Perfection</p>
        </div>
      </div>
    </footer>
  )
}
