const groups = [
  {
    title: 'Programming and web',
    skills: ['Python', 'JavaScript', 'Dart', 'SQL', 'HTML5', 'CSS3', 'React', 'Front-end development'],
  },
  {
    title: 'Mobile development',
    skills: ['Flutter', 'Firebase', 'REST API integration'],
  },
  {
    title: 'UI/UX and design',
    skills: ['Figma', 'Wireframing', 'Prototyping', 'Webpage layout design', 'Canva'],
  },
  {
    title: 'Digital marketing',
    skills: ['Google Ads', 'Meta Ads', 'Campaign planning', 'Social media marketing', 'Audience and competitor research', 'Performance reporting'],
  },
  {
    title: 'SEO and websites',
    skills: ['Keyword research', 'On-page SEO', 'SEO content writing', 'Website audits', 'Technical SEO support', 'FAQ schema'],
  },
  {
    title: 'Tools and platforms',
    skills: ['Google Analytics', 'Google Search Console', 'WordPress', 'Ahrefs', 'SEMrush', 'Google Workspace'],
  },
]

export default function Skills() {
  return (
    <section id="skills" className="scroll-mt-16 border-b border-line py-20">
      <h2 className="font-display text-4xl font-bold">Skills</h2>

      <div className="mt-12 grid gap-10 sm:grid-cols-2 lg:grid-cols-3">
        {groups.map((group) => (
          <div key={group.title} className="border-t-2 border-accent pt-5">
            <h3 className="font-display text-xl font-bold">{group.title}</h3>
            <ul className="mt-4 space-y-2 text-lg text-muted">
              {group.skills.map((skill) => (
                <li key={skill}>{skill}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  )
}
