import { useState } from 'react'
import './showcase.css'

const screens = [
  { file: 'dashboard', label: 'Dashboard' },
  { file: 'balance-sheet', label: 'Balance sheet' },
  { file: 'journal', label: 'Journal' },
  { file: 'ledger', label: 'Ledger' },
  { file: 'reports', label: 'Reports' },
]
const stack = ['Java 17', 'JavaFX', 'AtlantaFX', 'Gson', 'Gradle', 'JUnit 5']

export default function AccountingShowcase() {
  const [active, setActive] = useState(screens[0])
  const [show, setShow] = useState(false)
  return (
    <div className="cs mt-12 bg-surface p-6 md:p-10">
      <p className="text-sm font-semibold text-secondary">Featured project · Personal</p>
      <h3 className="cs-title mt-3 font-display text-4xl font-bold md:text-6xl">Business Accounting Manager</h3>
      <p className="mt-5 text-xl leading-relaxed text-muted">
        A double-entry accounting desktop app for small businesses, built from my own idea after a university accounting course. It records income and expenses and produces a ledger, trial balance, income statement and balance sheet.
      </p>
      <ul className="mt-4 flex flex-wrap gap-2">
        {stack.map((item) => <li key={item} className="border border-line px-3 py-1 text-sm text-secondary">{item}</li>)}
      </ul>
      <div className="mt-8 flex flex-wrap gap-4">
        <button type="button" onClick={() => setShow(!show)} aria-expanded={show} className="cs-button cursor-pointer border-2 border-accent px-7 py-3 font-display font-bold text-accent">
          {show ? 'Hide app screens' : 'View app screens'}
        </button>
        <a href="https://github.com/eternityzeek/javafx-accounting-manager" target="_blank" rel="noreferrer" className="cs-button bg-accent px-7 py-3 font-display font-bold text-page">View code</a>
      </div>
      {show && <>
      <img src={`${import.meta.env.BASE_URL}images/accounting/${active.file}.webp`} alt={`${active.label} screen of the accounting app`} className="mt-8 w-full border border-line" />
      <div className="mt-4 flex flex-wrap gap-2" role="group" aria-label="Choose an app screen">
        {screens.map((screen) => (
          <button key={screen.file} type="button" onClick={() => setActive(screen)} aria-pressed={active.file === screen.file}
            className={`cursor-pointer border px-3 py-1.5 text-sm ${active.file === screen.file ? 'border-accent bg-accent text-page' : 'border-line'}`}>
            {screen.label}
          </button>
        ))}
      </div>
      </>}
    </div>
  )
}
