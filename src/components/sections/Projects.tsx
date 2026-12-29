import { projects } from '../../data/projects'

export default function Projects() {
  return (
    <section id="projects" className="scroll-mt-16 border-b border-line py-20">
      <h2 className="font-display text-4xl font-bold">Projects</h2>

      <div className="mt-12 space-y-5">
        {projects.map((project) => (
          <article
            key={project.title}
            className="grid gap-4 border-l-4 border-secondary bg-surface p-6 transition-transform hover:translate-x-1 md:grid-cols-[1fr_2fr] md:gap-10 md:p-8"
          >
            <div>
              <h3 className="font-display text-3xl font-bold">{project.title}</h3>
              <ul className="mt-4 flex flex-wrap gap-2">
                {project.tags.map((tag) => (
                  <li key={tag} className="border border-line px-3 py-1 text-sm text-secondary">
                    {tag}
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <p className="text-lg leading-relaxed text-muted">{project.description}</p>
              <div className="mt-5 flex flex-wrap gap-6">
                {project.links.map((link) => (
                  <a
                    key={link.url}
                    aria-label={`${link.label}: ${project.title}`}
                    href={link.url}
                    target="_blank"
                    rel="noreferrer"
                    className="font-semibold underline decoration-accent underline-offset-4 hover:text-accent"
                  >
                    {link.label}
                  </a>
                ))}
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}
