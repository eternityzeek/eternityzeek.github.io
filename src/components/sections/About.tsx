import { BrainCircuit, RefreshCw, Rocket, Users } from 'lucide-react'

const focus = [
  { label: 'Main focus', title: 'Digital marketing', text: 'Paid campaigns, SEO, content and performance reporting.' },
  { label: 'Second focus', title: 'UX design', text: 'Wireframes, prototypes and clear, easy-to-use interfaces.' },
]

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

      <div className="max-w-3xl space-y-5 text-lg leading-relaxed text-muted">
        <p className="text-2xl leading-relaxed text-ink">
          I’m Ahom, a digital marketer who also designs user experiences.
        </p>
        <div className="grid gap-4 sm:grid-cols-2">
          {focus.map((item) => (
            <div key={item.title} className="lift border border-line border-t-4 border-t-accent bg-surface p-5">
              <p className="text-sm text-secondary">{item.label}</p>
              <h3 className="mt-1 font-display text-2xl font-bold text-ink">{item.title}</h3>
              <p className="mt-2 text-base">{item.text}</p>
            </div>
          ))}
        </div>
        <p>
          I have run Google Ads and Meta Ads campaigns, written SEO content and
          worked on websites for international education brands.
        </p>
        <p>
          My software engineering degree from Metropolitan University gives me
          the technical side: front-end and mobile projects, and a research
          assistant role built on surveys and data analysis.
        </p>
        <p>
          I’m looking for professional and further academic opportunities where
          marketing, user experience and technology meet.
        </p>

        <h3 className="pt-4 font-display text-xl font-bold text-ink">
          Areas of interest
        </h3>
        <ul className="grid gap-4 sm:grid-cols-2">
          {interests.map(({ icon: Icon, title }) => (
            <li
              key={title}
              className="lift flex items-center gap-4 rounded-2xl border border-line bg-surface p-5"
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
