import { useState } from 'react'
import { Download } from 'lucide-react'
import { profile } from '../../data/profile'

export default function Hero() {
  const [noPhoto, setNoPhoto] = useState(false)

  return (
    <section
      id="home"
      className="grid scroll-mt-16 items-center gap-10 border-b border-line py-20 md:min-h-[85vh] md:grid-cols-[3fr_2fr] lg:gap-16"
    >
      <div>
        <p className="inline-block border border-secondary px-4 py-1 font-display text-lg font-bold text-secondary">
          {profile.role}
        </p>
        <h1 className="mt-5 font-display text-5xl font-bold leading-tight md:text-7xl">
          {profile.headline}
        </h1>
        <p className="mt-4 text-lg text-ink">
          {profile.name}, {profile.location}
        </p>
        <p className="mt-4 max-w-2xl text-xl leading-relaxed text-muted">{profile.intro}</p>

        <ul className="mt-6 flex flex-wrap gap-3">
          {profile.highlights.map((item) => (
            <li key={item} className="rounded-full border border-line bg-surface px-4 py-2 text-sm">
              {item}
            </li>
          ))}
        </ul>

        <div className="mt-8 flex flex-col gap-4 sm:flex-row">
          <a
            href={`${import.meta.env.BASE_URL}cv.pdf`}
            download="Ahom_Jawadur_Rahman_CV.pdf"
            className="inline-flex items-center justify-center gap-2 bg-accent px-6 py-3 font-semibold text-page"
          >
            <Download size={18} /> Download CV
          </a>
          <a href="#contact" className="border border-line px-6 py-3 text-center font-semibold hover:border-accent">
            Contact me
          </a>
        </div>

        <div className="mt-6 flex gap-6 underline underline-offset-4">
          <a href={profile.linkedin} target="_blank" rel="noreferrer">LinkedIn</a>
          <a href={profile.github} target="_blank" rel="noreferrer">GitHub</a>
        </div>
      </div>

      <div className="relative order-first mx-auto w-full max-w-56 sm:max-w-xs md:order-none md:max-w-sm">
        <div className="absolute inset-0 translate-x-4 translate-y-4 border border-accent" />
        <div className="relative flex aspect-[4/5] items-center justify-center bg-surface text-muted">
          {noPhoto ? (
            'Your photo'
          ) : (
            <img
              src={`${import.meta.env.BASE_URL}images/ahom.jpg`}
              alt={profile.name}
              fetchPriority="high"
              onError={() => setNoPhoto(true)}
              className="absolute inset-0 h-full w-full object-cover object-top"
            />
          )}
        </div>
      </div>
    </section>
  )
}
