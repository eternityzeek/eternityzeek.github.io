const education = [
  {
    period: '2022 to 2026',
    title: 'BSc in Software Engineering',
    place: 'Metropolitan University, Bangladesh',
    result: 'CGPA 3.50 / 4.00',
  },
  {
    period: '2020',
    title: 'Higher Secondary Certificate (HSC), Science',
    place: 'Murari Chand College, Sylhet',
    result: 'GPA 5.00 / 5.00',
  },
  {
    period: '2018',
    title: 'Secondary School Certificate (SSC), Science',
    place: 'Sylhet Government Pilot High School, Sylhet',
    result: 'GPA 5.00 / 5.00',
  },
]

export default function Education() {
  return (
    <section id="education" className="scroll-mt-16 border-b border-line py-20">
      <h2 className="font-display text-4xl font-bold">Education</h2>

      <ul className="mt-10">
        {education.map((item) => (
          <li
            key={item.title}
            className="grid gap-2 border-t border-line py-6 md:grid-cols-[1fr_2fr_auto] md:gap-8"
          >
            <p className="text-secondary">{item.period}</p>
            <div>
              <h3 className="font-display text-xl font-bold">{item.title}</h3>
              <p className="text-muted">{item.place}</p>
            </div>
            <p className="font-semibold">{item.result}</p>
          </li>
        ))}
      </ul>

      <div className="mt-6 flex flex-wrap items-center justify-between gap-4 bg-surface p-6">
        <h3 className="font-display text-xl font-bold">IELTS Academic</h3>
        <p className="font-display text-3xl font-bold text-accent">Overall band 8.0</p>
      </div>
    </section>
  )
}