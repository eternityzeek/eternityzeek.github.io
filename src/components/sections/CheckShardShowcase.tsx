import { useEffect, useRef, useState, type CSSProperties } from 'react'
import './showcase.css'

// Real results from a CheckShard audit on 1 January 2027
const scores = [['Technical', 80], ['On-page', 99], ['Metadata', 65], ['Structure', 100]] as const
const findings = [['Critical', 0, 'var(--neon)'], ['High', 1, 'var(--haze)'], ['Medium', 101, 'var(--accent)'], ['Low', 151, 'var(--secondary)']] as const
const facts = [['27', 'audit rules'], ['4', 'score categories'], ['47', 'automated tests'], ['50', 'pages per crawl']]
const stack = ['React', 'TypeScript', 'Vite', 'Tailwind CSS', 'Vercel Functions', 'Cheerio', 'IndexedDB']
const story = [
  ['The problem', 'Website owners need to know what is technically wrong with a site, and what to fix first, without paying for a tool.'],
  ['How it works', 'The browser runs the crawl queue and calls a serverless function once per page. A rule engine then scores the results and explains each point lost.'],
  ['Security', 'Private and internal addresses are rejected, including after redirects. Requests have time and size limits, and page scripts are never run.'],
  ['Limitations', 'It does not run JavaScript, link counts cover crawled pages only, and the score is its own measure, not Google’s ranking.'],
]

const ring = (value: number) => ({ '--v': value }) as CSSProperties

export default function CheckShardShowcase() {
  const panel = useRef<HTMLDivElement>(null)
  const [seen, setSeen] = useState(false)

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) { setSeen(true); observer.disconnect() }
    }, { threshold: 0.25 })
    if (panel.current) observer.observe(panel.current)
    return () => observer.disconnect()
  }, [])

  return (
    <div className="cs mt-12 bg-surface">
      <div className="grid gap-10 p-6 md:p-10 lg:grid-cols-2 lg:items-center">
        <div>
          <p className="text-sm font-semibold text-secondary">Featured project</p>
          <div className="mt-3 flex items-center gap-4">
            <svg width="56" height="56" viewBox="0 0 32 32" aria-hidden="true">
              <polygon points="9 1 27 5 30 19 19 31 3 23 5 9" fill="var(--accent)" />
              <path d="M19 3.5 12 14l6 1-7 13" fill="none" stroke="var(--page)" strokeWidth="2.6" />
            </svg>
            <h3 className="cs-title font-display text-4xl font-bold md:text-6xl">CheckShard</h3>
          </div>
          <p className="mt-5 text-xl leading-relaxed text-muted">
            An SEO audit platform that crawls a website, finds technical and on-page problems, and ranks what to fix first. Built entirely on free tools.
          </p>
          <ul className="mt-5 flex flex-wrap gap-2">
            {stack.map((item) => <li key={item} className="border border-line px-3 py-1 text-sm text-secondary">{item}</li>)}
          </ul>
          <div className="mt-8 flex flex-wrap gap-4">
            <a href="https://checkshard.vercel.app/" target="_blank" rel="noreferrer" className="cs-button bg-accent px-7 py-3 font-display font-bold text-page">Try it live</a>
            <a href="https://github.com/eternityzeek/checkshard" target="_blank" rel="noreferrer" className="cs-button border-2 border-secondary px-7 py-3 font-display font-bold">View code</a>
          </div>
        </div>

        <div ref={panel} className={`border border-line p-5 md:p-7 ${seen ? 'cs-seen' : ''}`}>
          <p className="text-sm text-muted">Sample audit: a university website, 50 pages</p>
          <div className="mt-5 flex justify-center">
            <div className="cs-ring cs-big" style={ring(84)}><span><strong>84</strong>Overall</span></div>
          </div>
          <ul className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-4">
            {scores.map(([name, value]) => (
              <li key={name} className="flex flex-col items-center gap-2 text-sm">
                <div className="cs-ring" style={ring(value)}><span><strong>{value}</strong></span></div>{name}
              </li>
            ))}
          </ul>
          <ul className="mt-7 space-y-2 text-sm">
            {findings.map(([name, count, color]) => (
              <li key={name} className="grid grid-cols-[5rem_1fr_2.5rem] items-center gap-3">
                <span>{name}</span>
                <span className="h-2 bg-line"><span className="cs-bar" style={{ width: `${(count / 151) * 100}%`, background: color }} /></span>
                <span className="text-right">{count}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <dl className="grid grid-cols-2 border-y border-line md:grid-cols-4">
        {facts.map(([value, label]) => (
          <div key={label} className="p-5 text-center">
            <dt className="sr-only">{label}</dt>
            <dd className="font-display text-4xl font-bold text-accent">{value}</dd>
            <dd className="text-sm text-muted" aria-hidden="true">{label}</dd>
          </div>
        ))}
      </dl>

      <details className="p-6 md:px-10">
        <summary className="cursor-pointer font-display text-lg font-bold">Read the case study</summary>
        <div className="mt-6 grid gap-6 md:grid-cols-2">
          {story.map(([heading, text]) => (
            <div key={heading} className="border-l-4 border-secondary pl-4">
              <h4 className="font-display font-bold">{heading}</h4>
              <p className="mt-2 leading-relaxed text-muted">{text}</p>
            </div>
          ))}
        </div>
      </details>
    </div>
  )
}
