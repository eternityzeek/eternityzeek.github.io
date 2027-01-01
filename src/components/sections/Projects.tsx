import AccountingShowcase from './AccountingShowcase'
import CheckShardShowcase from './CheckShardShowcase'
import HabitTrackerShowcase from './HabitTrackerShowcase'

export default function Projects() {
  return (
    <section id="projects" className="scroll-mt-16 border-b border-line py-20">
      <h2 className="font-display text-4xl font-bold">Projects</h2>
      <CheckShardShowcase />
      <HabitTrackerShowcase />
      <AccountingShowcase />
    </section>
  )
}
