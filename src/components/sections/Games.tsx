import { useState } from 'react'
import { games } from '../../data/games'

const formats = ['png', 'jpg', 'jpeg', 'webp', 'svg']
const shortNames: Record<string, string> = {
  ac: 'assassins creed', cod: 'call of duty', gta: 'grand theft auto',
  nfs: 'need for speed', r6: 'rainbow six',
}

// Ignores capitals, spaces, accents and punctuation: "spiderman" finds "Spider-Man"
const simplify = (text: string) =>
  text.normalize('NFD').toLowerCase().replace(/[^a-z0-9]/g, '')

const unique = (values: string[]) => [...new Set(values)].sort()
const genres = unique(games.map((game) => game.genre))
const seriesList = unique(games.flatMap((game) => (game.series ? [game.series] : [])))
const years = unique(games.map((game) => String(game.year))).reverse()

function Logo({ name, src }: { name: string; src: string }) {
  const [attempt, setAttempt] = useState(0)

  if (attempt >= formats.length) {
    return (
      <span className="font-display text-3xl font-bold text-muted" aria-hidden="true">
        {name.slice(0, 2).toUpperCase()}
      </span>
    )
  }

  const url = `${import.meta.env.BASE_URL}${src}.${formats[attempt]}`

  return (
    <>
      {/* A blurred copy fills the tile, so there are no empty white gaps */}
      <img
        src={url}
        alt=""
        aria-hidden="true"
        loading="lazy"
        className="absolute inset-0 h-full w-full scale-125 object-cover opacity-70 blur-xl"
      />
      {/* The full image sits on top, never cropped */}
      <img
        src={url}
        alt=""
        loading="lazy"
        onError={() => setAttempt(attempt + 1)}
        className="absolute inset-0 h-full w-full object-contain"
      />
    </>
  )
}

function Select({ label, value, options, onChange }: {
  label: string
  value: string
  options: string[]
  onChange: (value: string) => void
}) {
  return (
    <label className="flex flex-col gap-1 text-sm text-muted">
      {label}
      <select
        value={value}
        onChange={(event) => onChange(event.target.value)}
        className="rounded-md border border-line bg-surface px-3 py-2 text-base text-ink"
      >
        <option value="">All</option>
        {options.map((option) => (
          <option key={option}>{option}</option>
        ))}
      </select>
    </label>
  )
}

export default function Games() {
  const [search, setSearch] = useState('')
  const [genre, setGenre] = useState('')
  const [series, setSeries] = useState('')
  const [year, setYear] = useState('')
  const [sort, setSort] = useState('newest')
  const [esportsOnly, setEsportsOnly] = useState(false)

  const [first, ...rest] = search.trim().toLowerCase().split(/\s+/)
  const query = simplify([shortNames[first] ?? first, ...rest].join(' '))
  const matches = games.filter((game) => simplify(game.name).includes(query))

  const shown = matches
    .filter(
      (game) =>
        (!genre || game.genre === genre) &&
        (!series || game.series === series) &&
        (!year || String(game.year) === year) &&
        (!esportsOnly || game.esports)
    )
    .sort((a, b) => {
      if (sort === 'az') return a.name.localeCompare(b.name)
      const byYear = sort === 'newest' ? b.year - a.year : a.year - b.year
      return byYear || a.name.localeCompare(b.name)
    })

  const clear = () => {
    setSearch('')
    setGenre('')
    setSeries('')
    setYear('')
    setEsportsOnly(false)
  }

  return (
    <section className="py-16">
      <h1 className="font-display text-5xl font-bold">Games I’ve played</h1>
      <p className="mt-4 max-w-2xl text-lg leading-relaxed text-muted">
        My personal gaming archive: the games I’ve played throughout my life,
        including the ones I competed in as an esports player.
      </p>

      <input
        type="search"
        value={search}
        onChange={(event) => setSearch(event.target.value)}
        placeholder="Have I played it? Search a game"
        aria-label="Search games"
        className="mt-8 w-full rounded-md border border-line bg-surface px-4 py-3 text-lg"
      />

      <div className="mt-4 flex flex-wrap items-end gap-4">
        <Select label="Genre" value={genre} options={genres} onChange={setGenre} />
        <Select label="Series" value={series} options={seriesList} onChange={setSeries} />
        <Select label="Release year" value={year} options={years} onChange={setYear} />
        <label className="flex flex-col gap-1 text-sm text-muted">
          Sort by
          <select
            value={sort}
            onChange={(event) => setSort(event.target.value)}
            className="rounded-md border border-line bg-surface px-3 py-2 text-base text-ink"
          >
            <option value="newest">Newest first</option>
            <option value="oldest">Oldest first</option>
            <option value="az">Name, A to Z</option>
          </select>
        </label>
        <label className="flex items-center gap-2 py-2">
          <input
            type="checkbox"
            checked={esportsOnly}
            onChange={(event) => setEsportsOnly(event.target.checked)}
          />
          Played competitively
        </label>
        <button onClick={clear} className="cursor-pointer py-2 underline underline-offset-4">
          Clear all
        </button>
      </div>

      <p className="mt-6 text-muted" role="status">
        Showing {shown.length} of {games.length} games.
      </p>
      {shown.length === 0 && (
        <p className="mt-4 text-xl">
          {matches.length > 0
            ? 'That is on the list, but your filters are hiding it. Choose “Clear all” and search again.'
            : 'No match. That game isn’t on the list.'}
        </p>
      )}

      <ul className="mt-8 grid grid-cols-2 gap-5 sm:grid-cols-3 lg:grid-cols-5">
        {shown.map((game) => (
          <li key={game.id}>
            <div className="game-tile relative flex aspect-video items-center justify-center overflow-hidden bg-surface">
              <Logo name={game.name} src={game.logo} />
            </div>
            <p className="mt-2 leading-snug">{game.name}</p>
            <p className="text-sm text-muted">
              {game.year}, {game.genre}
            </p>
          </li>
        ))}
      </ul>
    </section>
  )
}
