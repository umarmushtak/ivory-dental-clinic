import { Reveal } from './reveal'

export function CtaSection({ onOpenBooking }: { onOpenBooking?: () => void }) {
  return (
    <section
      id="contact"
      className="relative overflow-hidden bg-background py-20 md:py-40"
    >
      {/* Decorative gold glow orbs */}
      <div className="pointer-events-none absolute -left-32 top-1/2 h-96 w-96 -translate-y-1/2 rounded-full bg-gold/5 blur-[120px]" />
      <div className="pointer-events-none absolute -right-32 top-1/2 h-96 w-96 -translate-y-1/2 rounded-full bg-gold/5 blur-[120px]" />

      {/* Top border rule */}
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-gold/30 to-transparent" />

      <div className="relative mx-auto max-w-3xl px-6 text-center md:px-10">
        <Reveal>
          <p className="text-[10px] uppercase tracking-[0.4em] sm:tracking-[0.5em] text-gold">
            Reserve Your Visit
          </p>
        </Reveal>

        <Reveal delay={1}>
          <h2 className="mt-4 sm:mt-6 font-serif text-3xl sm:text-5xl md:text-7xl font-light leading-[1.05] sm:leading-[0.95] text-ivory text-balance">
            Your smile
            <br />
            <em className="font-light italic text-gold-soft">deserves this.</em>
          </h2>
        </Reveal>

        <Reveal delay={2}>
          <p className="mx-auto mt-6 sm:mt-8 max-w-md text-xs sm:text-sm leading-relaxed text-muted-foreground">
            Take the first step towards a smile you love. Our concierge team
            will arrange a private consultation at a time that suits you —
            no pressure, no rush.
          </p>
        </Reveal>

        <Reveal delay={3}>
          <div className="mt-8 sm:mt-12 flex flex-col items-center gap-3 sm:flex-row sm:justify-center sm:gap-4">
            <button
              type="button"
              onClick={() => onOpenBooking?.()}
              className="w-full rounded-sm border border-gold/60 bg-gold px-8 py-3.5 sm:px-10 sm:py-4 text-[10px] sm:text-[11px] uppercase tracking-[0.25em] sm:tracking-[0.3em] text-primary-foreground transition-all duration-300 hover:brightness-110 sm:w-auto"
            >
              Book Online Now
            </button>
            <a
              href="https://wa.me/44000000000"
              target="_blank"
              rel="noopener noreferrer"
              className="w-full rounded-sm border border-ivory/20 px-8 py-3.5 sm:px-10 sm:py-4 text-[10px] sm:text-[11px] uppercase tracking-[0.25em] sm:tracking-[0.3em] text-ivory/70 transition-all duration-300 hover:border-gold hover:text-gold sm:w-auto text-center"
            >
              WhatsApp Us
            </a>
          </div>
        </Reveal>

        <Reveal delay={4}>
          <p className="mt-6 sm:mt-8 text-[9px] sm:text-[10px] uppercase tracking-[0.2em] sm:tracking-[0.3em] text-ivory/40">
            Mon – Fri 8am – 7pm · Sat 9am – 5pm · Emergency Line 24/7
          </p>
        </Reveal>
      </div>

      {/* Bottom border rule */}
      <div className="absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-gold/30 to-transparent" />
    </section>

  )
}
