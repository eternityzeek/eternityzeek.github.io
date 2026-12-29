const activities = [
  { period: '2025', role: 'Under Secretary General of Academics and Research', organisation: 'Metropolitan University National Model United Nations 2025' },
  { period: '2025', role: 'Director, UNHRC', organisation: 'Metropolitan University Intra Model United Nations 2025' },
  { period: '2024 to 2025', role: 'Secretary of International Affairs', organisation: 'Metropolitan University Model United Nations Association' },
  { period: '2024', role: 'Invigilator and Examiner', organisation: 'Bangladesh Academy of Sciences, Science Olympiad' },
  { period: '2023 to 2024', role: 'Additional Press Secretary', organisation: 'SWE Innovators Forum' },
]

export default function Leadership() {
  return (
    <section id="leadership" className="scroll-mt-16 border-b border-line py-20">
      <h2 className="font-display text-4xl font-bold">Leadership and activities</h2>

      <ul className="mt-10 grid gap-5 md:grid-cols-2">
        {activities.map((item) => (
          <li key={item.role} className="border-l-2 border-secondary bg-surface p-6">
            <p className="text-secondary">{item.period}</p>
            <h3 className="mt-2 font-display text-xl font-bold">{item.role}</h3>
            <p className="mt-1 text-muted">{item.organisation}</p>
          </li>
        ))}
      </ul>
    </section>
  )
}
