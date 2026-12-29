import { Mail } from 'lucide-react'
import { profile } from '../../data/profile'

export default function Contact() {
  return (
    <section id="contact" className="scroll-mt-16 py-28 text-center">
      <h2 className="font-display text-4xl font-bold md:text-5xl">
        Let’s work together
      </h2>
      <p className="mx-auto mt-5 max-w-xl text-xl text-muted">
        For research, job or marketing enquiries, send me an email.
      </p>
      <a
        href={`mailto:${profile.email}`}
        className="mt-8 inline-flex items-center gap-2 break-all rounded-md bg-accent px-6 py-3 font-semibold text-page"
      >
        <Mail size={18} /> {profile.email}
      </a>
    </section>
  )
}