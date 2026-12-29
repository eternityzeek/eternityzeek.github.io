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
    <section
      id="experience"
      className="grid scroll-mt-16 gap-8 border-b border-line py-20 md:grid-cols-[1fr_2fr]"
    >
      <h2 className="font-display text-4xl font-bold">Experience</h2>

      <ol className="border-l border-line">
        {jobs.map((job) => (
          <li key={job.company} className="relative pb-12 pl-8 last:pb-0">
            <span className="absolute -left-1.5 top-2 h-3 w-3 rounded-full bg-accent" />
            <p className="text-secondary">{job.period}</p>
            <h3 className="mt-1 font-display text-2xl font-bold">{job.role}</h3>
            <p className="text-lg">{job.company}</p>
            <ul className="mt-4 list-disc space-y-2 pl-5 text-muted">
              {job.points.map((point) => (
                <li key={point}>{point}</li>
              ))}
            </ul>
          </li>
        ))}
      </ol>
    </section>
  )
}
