import { Reveal } from './reveal'

export function BrandIntro() {
  return (
    <section className="relative flex min-h-screen items-end overflow-hidden">
      <div className="absolute inset-0">
        <img
          src="/images/team-clinic.png"
          alt="The IVORY team standing inside the modern glass-walled clinic"
          className="h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-background/30" />
        <div className="absolute inset-x-0 top-0 h-32 bg-gradient-to-b from-background to-transparent" />
        <div className="absolute inset-x-0 bottom-0 h-64 bg-gradient-to-t from-background via-background/60 to-transparent" />
      </div>

      <div className="relative z-10 mx-auto w-full max-w-6xl px-6 pb-24 text-center md:px-10">
        <Reveal>
          <h2 className="font-serif text-5xl font-light tracking-[0.45em] text-ivory md:text-7xl">
            IVORY
          </h2>
        </Reveal>
        <Reveal delay={1}>
          <p className="mt-5 text-[10px] uppercase tracking-[0.5em] text-ivory/70 md:text-xs">
            Modern Dentistry &middot; Timeless Perfection
          </p>
        </Reveal>
      </div>
    </section>
  )
}
