import { Reveal } from './reveal'
import { ScrollText } from './scroll-text'

const technologies = [
  {
    id: 'cbct',
    label: '3D CBCT',
    title: 'Cone Beam CT Imaging',
    description:
      'Ultra-low-dose 3D volumetric scans provide millimetre-precise anatomical data. Used for implant planning, root canal mapping, and surgical guides.',
    img: '/images/tech-cbct.png',
  },
  {
    id: 'cerec',
    label: 'CEREC',
    title: 'CEREC Same-Day Crowns',
    description:
      'CAD/CAM milling technology lets us design, mill, and fit a ceramic crown in a single appointment — eliminating temporaries and second visits.',
    img: '/images/tech-cerec.png',
  },
  {
    id: 'dsd',
    label: 'Digital Smile',
    title: 'Digital Smile Design',
    description:
      'AI-assisted facial photography, video analysis, and smile simulation software so you preview your exact result before any procedure begins.',
    img: '/images/tech-dsd.png',
  },
]

export function Technology() {
  return (
    <section id="technology" className="relative overflow-hidden bg-background py-20 md:py-36">
      {/* Decorative side rule */}
      <div className="pointer-events-none absolute inset-y-0 left-6 hidden w-px bg-gradient-to-b from-transparent via-gold/20 to-transparent md:block" />
      <div className="pointer-events-none absolute inset-y-0 right-6 hidden w-px bg-gradient-to-b from-transparent via-gold/20 to-transparent md:block" />

      <div className="mx-auto max-w-6xl px-6 md:px-10">
        {/* Header */}
        <Reveal>
          <p className="text-center text-[10px] uppercase tracking-[0.4em] text-gold">
            Innovation Suite
          </p>
        </Reveal>
        <ScrollText
          tag="h2"
          className="mt-4 text-center font-serif text-3xl font-light text-ivory sm:text-4xl md:text-5xl"
          staggerMs={65}
          baseDelayMs={80}
        >
          Where Science Meets Craft
        </ScrollText>
        <Reveal delay={2}>
          <p className="mx-auto mt-4 max-w-xl text-center text-xs sm:text-sm leading-relaxed text-muted-foreground">
            We invest in the most advanced diagnostic and treatment technology so
            every outcome is predictable, precise, and beautiful.
          </p>
        </Reveal>

        {/* Technology Cards */}
        <div className="mt-12 sm:mt-20 space-y-16 sm:space-y-24">
          {technologies.map((tech, i) => (
            <Reveal key={tech.id} delay={(i % 3) as 0 | 1 | 2}>
              <div
                className={`grid grid-cols-1 items-center gap-6 sm:gap-12 md:grid-cols-2 ${
                  i % 2 !== 0 ? 'md:grid-flow-dense' : ''
                }`}
              >
                {/* Image */}
                <div
                  className={`relative aspect-[16/10] overflow-hidden border border-ivory/10 rounded-lg sm:rounded-none ${
                    i % 2 !== 0 ? 'md:col-start-2' : ''
                  }`}
                >
                  <img
                    src={tech.img}
                    alt={tech.title}
                    className="h-full w-full object-cover brightness-75 transition-all duration-700 hover:brightness-90 hover:scale-[1.02]"
                  />
                  <div className="absolute inset-0 bg-gradient-to-br from-background/20 to-transparent" />
                  {/* Corner accent */}
                  <div className="absolute left-4 top-4 h-8 w-8 border-l border-t border-gold/40" />
                  <div className="absolute bottom-4 right-4 h-8 w-8 border-b border-r border-gold/40" />
                </div>

                {/* Content */}
                <div className={i % 2 !== 0 ? 'md:col-start-1 md:row-start-1' : ''}>
                  <p className="text-[10px] uppercase tracking-[0.4em] text-gold">{tech.label}</p>
                  <h3 className="mt-2 sm:mt-4 font-serif text-2xl sm:text-3xl font-light text-ivory md:text-4xl">
                    {tech.title}
                  </h3>
                  <div className="mt-3 sm:mt-5 h-px w-12 bg-gold/40" />
                  <p className="mt-4 sm:mt-6 text-xs sm:text-sm leading-relaxed text-muted-foreground">
                    {tech.description}
                  </p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>

  )
}
