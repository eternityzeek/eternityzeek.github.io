import { useState } from 'react'
import './showcase.css'

const screens = [
  { file: 'habits', label: 'Habits', alt: 'My Habits screen with category filters and daily and weekly habit cards' },
  { file: 'progress', label: 'Progress', alt: 'Progress screen with completion percentage, weekly chart and category breakdown' },
  { file: 'quotes', label: 'Quotes', alt: 'Motivational quotes screen in light mode' },
  { file: 'dark', label: 'Dark mode', alt: 'Motivational quotes screen in dark mode' },
  { file: 'login', label: 'Login', alt: 'Login screen with email, password and remember me' },
  { file: 'register', label: 'Sign up', alt: 'Registration form with required and optional fields' },
]
const facts = [['6', 'habit categories'], ['2', 'frequencies: daily and weekly'], ['2', 'themes: light and dark'], ['1', 'developer: built solo']]
const stack = ['Flutter', 'Dart', 'Firebase Auth', 'Cloud Firestore', 'Provider', 'FL Chart']
const story = [
  ['What it does', 'Create, edit and delete habits, sort them into categories, mark them complete and follow your streaks.'],
  ['Progress', 'A daily completion overview, a weekly chart, habits by category and the top streaks.'],
  ['Accounts and data', 'Email and password sign-in through Firebase Authentication, form validation, and habit data kept in Cloud Firestore.'],
  ['Extras', 'Daily motivational quotes with favourites and fallback quotes, profile editing, and light and dark themes.'],
]

export default function HabitTrackerShowcase() {
  const [active, setActive] = useState(screens[0])
  const [show, setShow] = useState(false)
  return (
    <div className="cs mt-12 bg-surface">
      <div className="grid gap-10 p-6 md:p-10">
        <div>
          <p className="text-sm font-semibold text-secondary">Featured project · Personal</p>
          <h3 className="cs-title mt-3 font-display text-4xl font-bold md:text-6xl">Habit Tracker</h3>
          <p className="mt-5 text-xl leading-relaxed text-muted">
            A mobile app for building daily and weekly habits, with streaks, progress charts and motivational quotes. Designed and built solo with Flutter and Firebase.
          </p>
          <ul className="mt-5 flex flex-wrap gap-2">
            {stack.map((item) => <li key={item} className="border border-line px-3 py-1 text-sm text-secondary">{item}</li>)}
          </ul>
          <div className="mt-8 flex flex-wrap gap-4">
            <button type="button" onClick={() => setShow(!show)} aria-expanded={show} className="cs-button cursor-pointer border-2 border-accent px-7 py-3 font-display font-bold text-accent">
              {show ? 'Hide app screens' : 'View app screens'}
            </button>
            <a href="https://github.com/eternityzeek/Habit-Tracker-Flutter-App" target="_blank" rel="noreferrer" className="cs-button bg-accent px-7 py-3 font-display font-bold text-page">View code</a>
            <a href="https://www.behance.net/gallery/234089903/Habit-Tracker-App-Flutter-Firebase" target="_blank" rel="noreferrer" className="cs-button border-2 border-secondary px-7 py-3 font-display font-bold">View on Behance</a>
          </div>
        </div>

        {show && <div className="border border-line p-5 md:p-7">
          <div className="ht-phone">
            <img key={active.file} src={`${import.meta.env.BASE_URL}images/habit/${active.file}.webp`} alt={active.alt} />
          </div>
          <div className="mt-6 flex flex-wrap justify-center gap-2" role="group" aria-label="Choose an app screen">
            {screens.map((screen) => (
              <button key={screen.file} type="button" onClick={() => setActive(screen)} aria-pressed={active.file === screen.file}
                className={`cursor-pointer border px-3 py-1.5 text-sm ${active.file === screen.file ? 'border-accent bg-accent text-page' : 'border-line'}`}>
                {screen.label}
              </button>
            ))}
          </div>
        </div>}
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
