import { profile, socialLinks } from '../../data/profile'

export default function Footer() {
  return (
    <footer className="border-t border-line">
      <div className="mx-auto flex max-w-6xl flex-col items-center gap-5 px-6 py-10 text-center">
        <ul className="flex flex-wrap justify-center gap-6">
          {socialLinks.map((link) => (
            <li key={link.label}>
              <a
                href={link.url}
                target="_blank"
                rel="noreferrer"
                className="text-muted hover:text-accent"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>
        <a href="#home" className="underline underline-offset-4">
          Back to top
        </a>
        <p className="text-muted">
          © {new Date().getFullYear()} {profile.name}. All rights reserved.
        </p>
      </div>
    </footer>
  )
}