const groups = [
  {
    title: 'Digital marketing',
    skills: ['Google Ads', 'Meta Ads', 'Campaign planning', 'Social media marketing', 'Audience and competitor research', 'Performance reporting'],
  },
  {
    title: 'SEO and websites',
    skills: ['Keyword research', 'On-page SEO', 'SEO content writing', 'Website audits', 'Technical SEO support', 'FAQ schema'],
  },
  {
    title: 'UI/UX and design',
    skills: ['Figma', 'Wireframing', 'Prototyping', 'Webpage layout design', 'Canva'],
  },
  {
    title: 'Tools and platforms',
    skills: ['Google Analytics', 'Google Search Console', 'WordPress', 'Ahrefs', 'SEMrush', 'Google Workspace'],
  },
  {
    title: 'Programming and web',
    skills: ['Python', 'JavaScript', 'Dart', 'SQL', 'HTML5', 'CSS3', 'React', 'Front-end development'],
  },
  {
    title: 'Mobile development',
    skills: ['Flutter', 'Firebase', 'REST API integration'],
  },
]

export default function Skills() {
  return (
    <section id="skills" className="scroll-mt-16 border-b border-line py-20">
      <h2 className="font-display text-4xl font-bold">Skills</h2>

      <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {groups.map((group) => (
          <div key={group.title} className="lift border border-line border-t-4 border-t-secondary bg-surface p-6">
            <h3 className="font-display text-xl font-bold">{group.title}</h3>
            <ul className="mt-4 flex flex-wrap gap-2">
              {group.skills.map((skill) => (
                <li key={skill} className="border border-line px-3 py-1.5">
                  {skill}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  )
}
