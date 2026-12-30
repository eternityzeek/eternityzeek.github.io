const jobs = [
  {
    role: 'Digital Marketing',
    company: 'IT Lab Solutions Ltd.',
    period: 'July 2026 to October 2026',
    points: [
      'Developed digital marketing strategies and supported campaign planning and execution',
      'Managed Meta Ads campaigns, monitored performance and prepared reports',
      'Carried out business development and marketing research',
      'Handled client communication and marketing planning',
    ],
  },
  {
    role: 'Digital Marketing Intern',
    company: 'StaffAsia',
    period: 'September 2025 to December 2025',
    points: [
      'Managed digital marketing activities for several international education brands',
      'Planned and built Google Ads and Meta Ads campaigns from scratch',
      'Researched keywords, audiences and competitors, and planned budgets',
      'Wrote SEO-focused blog content, audited websites and optimised pages',
      'Maintained website content in WordPress',
      'Assisted with webpage design planning and implementation using Figma',
      'Worked with design, technical and brand management teams on campaigns',
    ],
  },
  {
    role: 'Research Assistant',
    company: 'Centre for Strategy and Policy Innovation',
    period: 'January 2025 to January 2026',
    points: [
      'Carried out data analysis and risk assessment for research projects',
      'Conducted policy research, and designed and analysed surveys',
      'Wrote articles and prepared reports presenting research findings',
    ],
  },
]

export default function Experience() {
  return (
    <section id="experience" className="scroll-mt-16 border-b border-line py-20">
      <h2 className="font-display text-4xl font-bold">Experience</h2>

      <ol className="mt-10 space-y-6">
        {jobs.map((job) => (
          <li key={job.company} className="lift border border-line border-l-4 border-l-accent bg-surface p-6 md:p-8">
            <div className="flex flex-col items-start gap-3 md:flex-row md:justify-between">
              <div>
                <h3 className="font-display text-2xl font-bold">{job.role}</h3>
                <p className="text-lg text-secondary">{job.company}</p>
              </div>
              <p className="border border-line px-3 py-1 text-sm">{job.period}</p>
            </div>
            <ul className="mt-5 grid gap-x-10 gap-y-3 text-lg leading-relaxed text-muted lg:grid-cols-2">
              {job.points.map((point) => (
                <li key={point} className="flex gap-3">
                  <span className="mt-3 h-1.5 w-1.5 shrink-0 bg-secondary" aria-hidden="true" />
                  {point}
                </li>
              ))}
            </ul>
          </li>
        ))}
      </ol>
    </section>
  )
}
