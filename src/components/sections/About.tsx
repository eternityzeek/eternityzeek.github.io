import { BrainCircuit, RefreshCw, Rocket, Users } from 'lucide-react'

const interests = [
  { icon: Users, title: 'Human behaviour in digital technology' },
  { icon: BrainCircuit, title: 'Artificial intelligence in everyday applications' },
  { icon: Rocket, title: 'Technology-driven entrepreneurship' },
  { icon: RefreshCw, title: 'Digital transformation in business' },
]

export default function About() {
  return (
    <section
      id="about"
      className="grid scroll-mt-16 gap-8 border-b border-line py-20 md:grid-cols-[1fr_2fr]"
    >
      <h2 className="font-display text-4xl font-bold">About</h2>

      <div className="max-w-2xl space-y-5 text-lg leading-relaxed text-muted">
        <p className="text-2xl leading-relaxed text-ink">
          I’m Ahom, a software engineering graduate from Sylhet. I like
          understanding both how a digital product is made and how it reaches
          people.
        </p>
        <p>
          At Metropolitan University I built front-end and mobile development
          skills alongside UI/UX design. My projects include a habit tracker
          built with Flutter and Firebase, an e-commerce app and interface
          designs in Figma.
        </p>
        <p>
          I have also worked on the reach side: SEO, paid campaigns on Google
          and Meta, and website content for international education brands. As a
          research assistant, I worked on policy research, surveys and data
          analysis.
        </p>
        <p>
          I’m now looking for further academic opportunities where software,
          digital products and technology-driven business meet.
        </p>

        <h3 className="pt-4 font-display text-xl font-bold text-ink">
          Areas of interest
        </h3>
        <ul className="grid gap-4 sm:grid-cols-2">
          {interests.map(({ icon: Icon, title }) => (
            <li
              key={title}
              className="flex items-center gap-4 rounded-2xl border border-line bg-surface p-5 transition-transform hover:-translate-y-1"
            >
              <span className="rounded-full border border-secondary p-3 text-secondary">
                <Icon size={24} aria-hidden="true" />
              </span>
              <span className="leading-snug text-ink">{title}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
