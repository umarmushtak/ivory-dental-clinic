import { Reveal } from './reveal'

export function BrandIntro() {
  return (
    <section className="relative flex min-h-[60vh] md:min-h-screen items-end overflow-hidden py-16 md:py-0">
      <div className="absolute inset-0">
        <img
          src="/images/team-clinic.png"
          alt="The IVORY team standing inside the modern glass-walled clinic"
          className="h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-background/40 md:bg-background/30" />
        <div className="absolute inset-x-0 top-0 h-32 bg-gradient-to-b from-background to-transparent" />
        <div className="absolute inset-x-0 bottom-0 h-64 bg-gradient-to-t from-background via-background/70 to-transparent" />
      </div>

      <div className="relative z-10 mx-auto w-full max-w-6xl px-6 pb-16 text-center sm:pb-24 md:px-10">
        <Reveal>
          <h2 className="font-serif text-4xl font-light tracking-[0.25em] text-ivory sm:text-6xl sm:tracking-[0.4em] md:text-7xl md:tracking-[0.45em]">
            IVORY
          </h2>
        </Reveal>
        <Reveal delay={1}>
          <p className="mt-4 text-[9px] uppercase tracking-[0.35em] text-ivory/80 sm:mt-5 sm:text-xs sm:tracking-[0.5em]">
            Modern Dentistry &middot; Timeless Perfection
          </p>
        </Reveal>
      </div>
    </section>
  )
}

