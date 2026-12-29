import { useState } from 'react'
import { Download } from 'lucide-react'
import { profile } from '../../data/profile'

export default function Hero() {
  const [noPhoto, setNoPhoto] = useState(false)

  return (
    <section
      id="home"
      className="grid scroll-mt-16 items-center gap-12 border-b border-line py-20 md:min-h-[85vh] md:grid-cols-[3fr_2fr]"
    >
      <div>
        <p className="text-lg text-secondary">
          {profile.name}, {profile.location}
        </p>
        <h1 className="mt-4 font-display text-5xl font-bold leading-tight md:text-6xl">
          {profile.headline}
        </h1>
        <p className="mt-6 max-w-xl text-xl leading-relaxed text-muted">
          {profile.intro}
        </p>

        <div className="mt-8 flex flex-wrap gap-4">
          <a
            href={`${import.meta.env.BASE_URL}cv.pdf`}
            download="Ahom_Jawadur_Rahman_CV.pdf"
            className="inline-flex items-center gap-2 bg-accent px-5 py-3 font-semibold text-page"
          >
            <Download size={18} /> Download CV
          </a>
          <a href="#contact" className="border border-line px-5 py-3 font-semibold hover:border-accent">
            Contact me
          </a>
        </div>

        <div className="mt-6 flex gap-6 underline underline-offset-4">
          <a href={profile.linkedin} target="_blank" rel="noreferrer">LinkedIn</a>
          <a href={profile.github} target="_blank" rel="noreferrer">GitHub</a>
        </div>
      </div>

      <div className="relative mx-auto w-full max-w-sm">
        <div className="absolute inset-0 translate-x-4 translate-y-4 border border-accent" />
        <div className="relative flex aspect-[4/5] items-center justify-center bg-surface text-muted">
          {noPhoto ? (
            'Your photo'
          ) : (
            <img
              src={`${import.meta.env.BASE_URL}images/ahom.jpg`}
              alt={profile.name}
              onError={() => setNoPhoto(true)}
              className="absolute inset-0 h-full w-full object-cover object-top"
            />
          )}
        </div>
      </div>
    </section>
  )
}
