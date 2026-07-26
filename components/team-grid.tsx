'use client'

import { useState } from 'react'
import { Reveal } from './reveal'
import { ScrollText } from './scroll-text'

const team = [
  {
    name: 'Mia',
    role: 'Front Desk',
    bio: "The first smile you'll meet. Mia keeps every visit running effortlessly, from scheduling to that warm hello.",
    img: '/images/team-1.png',
  },
  {
    name: 'Jonas',
    role: 'Dental Hygienist',
    bio: 'Meticulous and gentle, Jonas makes every cleaning feel like a spa treatment for your teeth.',
    img: '/images/team-2.png',
  },
  {
    name: 'Clara',
    role: 'Dental Assistant',
    bio: 'The steady hands beside every procedure. Clara anticipates everything before it is needed.',
    img: '/images/team-3.png',
  },
  {
    name: 'Ruby',
    role: 'Dental Nurse',
    bio: 'Calming nervous patients is Ruby&apos;s superpower — nobody leaves without a smile.',
    img: '/images/team-4.png',
  },
  {
    name: 'Viktor',
    role: 'Lab Technician',
    bio: 'Thirty years of crafting crowns and veneers by hand. Every restoration is a small masterpiece.',
    img: '/images/team-5.png',
  },
  {
    name: 'Amira',
    role: 'Treatment Coordinator',
    bio: 'Amira translates every treatment plan into plain language, so you always know what comes next.',
    img: '/images/team-6.png',
  },
  {
    name: 'Naomi',
    role: 'Patient Care',
    bio: 'From your first call to your final check-up, Naomi makes sure you feel looked after.',
    img: '/images/team-7.png',
  },
  {
    name: 'Leo',
    role: 'Sterilization Tech',
    bio: 'The invisible guardian of the clinic. Leo keeps every instrument beyond spotless.',
    img: '/images/team-8.png',
  },
]

export function TeamGrid() {
  const [active, setActive] = useState<number | null>(null)

  return (
    <section id="team" className="relative bg-background py-20 md:py-36">
      <div className="mx-auto max-w-6xl px-6 md:px-10">
        <Reveal>
          <p className="text-center text-[10px] uppercase tracking-[0.4em] text-gold">
            Our People
          </p>
        </Reveal>
        <ScrollText
          tag="h2"
          className="mt-4 text-center font-serif text-3xl font-light text-ivory sm:text-4xl md:text-5xl"
          staggerMs={60}
          baseDelayMs={100}
        >
          The Whole Team Behind Your Smile
        </ScrollText>

        <div className="mt-12 grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-4">
          {team.map((member, i) => {
            const isActive = active === i
            const dimmed = active !== null && !isActive
            return (
              <Reveal key={member.name} delay={(i % 4) as 0 | 1 | 2 | 3}>
                <div
                  role="button"
                  tabIndex={0}
                  onMouseEnter={() => setActive(i)}
                  onMouseLeave={() => setActive(null)}
                  onClick={() => setActive(isActive ? null : i)}
                  onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); setActive(isActive ? null : i) } }}
                  className={`group relative block w-full overflow-hidden text-left rounded-lg transition-all duration-500 cursor-pointer ${
                    isActive
                      ? 'z-10 scale-[1.02] border border-gold shadow-[0_0_30px_-8px] shadow-gold/30'
                      : 'border border-ivory/10'
                  } ${dimmed ? 'opacity-40' : 'opacity-100'}`}
                >
                  <div className="relative aspect-[3/4]">
                    <img
                      src={member.img || '/placeholder.svg'}
                      alt={`${member.name}, ${member.role} at IVORY`}
                      className={`h-full w-full object-cover transition-all duration-700 ${
                        isActive ? 'brightness-110 saturate-100' : 'brightness-[0.45] saturate-50'
                      }`}
                    />
                    <div
                      className={`absolute inset-x-0 bottom-0 bg-gradient-to-t from-background via-background/80 to-transparent p-3 sm:p-4 pt-12 transition-opacity duration-500 ${
                        isActive ? 'opacity-100' : 'opacity-90'
                      }`}
                    >
                      <p className="font-serif text-lg sm:text-xl text-ivory">{member.name}</p>
                      <p className="mt-0.5 text-[8.5px] sm:text-[9px] uppercase tracking-[0.25em] text-gold font-medium">
                        {member.role}
                      </p>
                      <p
                        className={`mt-1.5 overflow-hidden text-[10px] sm:text-[11px] leading-relaxed text-ivory/80 transition-all duration-500 ${
                          isActive ? 'max-h-28 opacity-100' : 'max-h-0 opacity-0'
                        }`}
                        dangerouslySetInnerHTML={{ __html: member.bio }}
                      />
                    </div>
                  </div>
                </div>
              </Reveal>
            )
          })}
        </div>
      </div>
    </section>

  )
}
