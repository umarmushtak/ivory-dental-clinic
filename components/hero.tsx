import { Reveal } from './reveal'
import { ScrollText } from './scroll-text'

export function Hero({ onOpenBooking }: { onOpenBooking?: () => void }) {
  return (
    <section id="home" className="relative flex min-h-[100dvh] items-center overflow-hidden py-20 md:py-0">
      {/* ── Video Background: Mobile (< md) ── */}
      <div className="absolute inset-0 md:hidden">
        <video
          autoPlay
          loop
          muted
          playsInline
          className="h-full w-full object-cover object-center opacity-50"
          aria-hidden="true"
        >
          <source src="/images/hero-mobile.mp4" type="video/mp4" />
        </video>

        <div className="absolute inset-0 bg-gradient-to-b from-background/80 via-background/50 to-background/90" />
        <div className="absolute inset-x-0 bottom-0 h-36 bg-gradient-to-t from-background to-transparent" />
        <div className="absolute inset-x-0 top-0 h-28 bg-gradient-to-b from-background/80 to-transparent" />
      </div>

      {/* ── Video Background: Desktop (md+) ── */}
      <div className="absolute inset-0 hidden md:block">
        <video
          autoPlay
          loop
          muted
          playsInline
          className="animate-slow-zoom h-full w-full object-cover object-center opacity-60"
          aria-hidden="true"
        >
          <source src="/images/hero-video.mp4" type="video/mp4" />
        </video>

        <div className="absolute inset-0 bg-gradient-to-r from-background via-background/70 to-transparent" />
        <div className="absolute inset-x-0 bottom-0 h-48 bg-gradient-to-t from-background to-transparent" />
        <div className="absolute inset-x-0 top-0 h-32 bg-gradient-to-b from-background/70 to-transparent" />
      </div>

      {/* ── Hero Content Container ── */}
      <div className="relative z-10 mx-auto w-full max-w-6xl px-6 md:px-10">
        <div className="hero-mobile-text flex min-h-[60dvh] flex-col justify-center pt-16 md:pt-24 pb-10 md:max-w-[55%]">
          
          <Reveal>
            <p className="mb-4 text-[10px] uppercase tracking-[0.35em] text-gold sm:mb-6 sm:text-[11px] sm:tracking-[0.4em]">
              Where craft meets timeless care
            </p>
          </Reveal>

          {/* Word-by-word curtain reveal on hero heading with responsive sizing */}
          <ScrollText
            tag="h1"
            className="font-serif text-4xl leading-[1.05] text-ivory sm:text-6xl sm:leading-[0.95] md:text-7xl lg:text-8xl"
            staggerMs={70}
            baseDelayMs={200}
          >
            Dentistry, perfected.
          </ScrollText>

          <Reveal delay={2}>
            <p className="mt-5 max-w-md text-xs leading-relaxed text-ivory/70 md:text-muted-foreground sm:mt-7 sm:text-sm">
              Like kintsugi &mdash; the art of golden repair &mdash; we don&apos;t just fix
              teeth. We restore them into something more beautiful than before.
            </p>
          </Reveal>

          <Reveal delay={3}>
            <div className="mt-7 flex flex-wrap items-center gap-4 sm:mt-9 sm:gap-8">
              <button
                type="button"
                onClick={() => onOpenBooking?.()}
                className="rounded-full bg-gold px-6 py-3 text-[10px] font-medium uppercase tracking-[0.25em] text-primary-foreground transition-all duration-300 hover:brightness-110 sm:px-7 sm:text-[11px]"
              >
                Book Your Visit
              </button>
              <a
                href="#services"
                className="text-[10px] uppercase tracking-[0.25em] text-ivory/80 md:text-ivory/60 transition-colors duration-300 hover:text-gold sm:text-[11px]"
              >
                Explore More
              </a>
            </div>
          </Reveal>

        </div>
      </div>

      {/* ── Scroll Indicator ── */}
      <div className="absolute bottom-6 left-1/2 z-10 -translate-x-1/2 hidden sm:block">
        <div className="h-10 w-px animate-pulse bg-gradient-to-b from-transparent via-gold/60 to-transparent sm:h-12" />
      </div>
    </section>
  )
}


