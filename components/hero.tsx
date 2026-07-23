import { Reveal } from './reveal'
import { ScrollText } from './scroll-text'

export function Hero({ onOpenBooking }: { onOpenBooking?: () => void }) {
  return (
    <section id="home" className="relative flex min-h-screen items-center overflow-hidden">
      {/* ── Video Background ── */}
      <div className="absolute inset-0">
        <video
          autoPlay
          loop
          muted
          playsInline
          className="animate-slow-zoom h-full w-full object-cover object-center"
          aria-hidden="true"
        >
          <source src="/images/hero-video.mp4" type="video/mp4" />
        </video>

        <div className="absolute inset-0 bg-gradient-to-r from-background via-background/75 to-background/20" />
        <div className="absolute inset-x-0 bottom-0 h-48 bg-gradient-to-t from-background to-transparent" />
        <div className="absolute inset-x-0 top-0 h-32 bg-gradient-to-b from-background/60 to-transparent" />
      </div>

      {/* ── Hero Content ── */}
      <div className="relative z-10 mx-auto w-full max-w-6xl px-6 md:px-10">
        <div className="max-w-xl pt-24">
          <Reveal>
            <p className="mb-6 text-[11px] uppercase tracking-[0.4em] text-gold">
              Where craft meets timeless care
            </p>
          </Reveal>

          {/* 3rd animation — word-by-word curtain reveal on the hero h1 */}
          <ScrollText
            tag="h1"
            className="font-serif text-6xl leading-[0.95] text-ivory md:text-8xl"
            staggerMs={70}
            baseDelayMs={200}
          >
            Dentistry, perfected.
          </ScrollText>

          <Reveal delay={2}>
            <p className="mt-7 max-w-md text-sm leading-relaxed text-muted-foreground">
              Like kintsugi &mdash; the art of golden repair &mdash; we don&apos;t just fix
              teeth. We restore them into something more beautiful than before.
            </p>
          </Reveal>

          <Reveal delay={3}>
            <div className="mt-9 flex items-center gap-8">
              <button
                type="button"
                onClick={() => onOpenBooking?.()}
                className="rounded-full bg-gold px-7 py-3 text-[11px] font-medium uppercase tracking-[0.25em] text-primary-foreground transition-all duration-300 hover:brightness-110"
              >
                Book Your Visit
              </button>
              <a
                href="#services"
                className="text-[11px] uppercase tracking-[0.25em] text-ivory/60 transition-colors duration-300 hover:text-gold"
              >
                Explore More
              </a>
            </div>
          </Reveal>
        </div>
      </div>

      {/* ── Scroll Indicator ── */}
      <div className="absolute bottom-8 left-1/2 z-10 -translate-x-1/2">
        <div className="h-12 w-px animate-pulse bg-gradient-to-b from-transparent via-gold/60 to-transparent" />
      </div>
    </section>
  )
}
