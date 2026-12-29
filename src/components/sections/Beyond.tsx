const esports = [
  {
    game: 'Rainbow Six Siege',
    period: '2019 to 2025',
    teams: 'Invincible Esports and ZTX Esports',
  },
  {
    game: 'Call of Duty 4: Modern Warfare',
    period: '2018 to 2019',
    teams: 'Invincible Esports',
  },
]

export default function Beyond() {
  return (
    <section
      id="beyond"
      className="grid scroll-mt-16 gap-8 border-b border-line py-20 md:grid-cols-[1fr_2fr]"
    >
      <h2 className="font-display text-4xl font-bold">Beyond work</h2>

      <div>
        <p className="text-2xl leading-relaxed">
          I competed in esports from 2018 to 2025, and I’m a co-founder of{' '}
          <a
            target="_blank"
            rel="noreferrer"
            className="underline decoration-accent underline-offset-4"
          >
            Invincible Esports
          </a>
          .
        </p>

        <ul className="mt-10">
          {esports.map((item) => (
            <li key={item.game} className="border-t border-line py-5">
              <p className="text-secondary">{item.period}</p>
              <h3 className="font-display text-xl font-bold">{item.game}</h3>
              <p className="text-muted">Player, {item.teams}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}