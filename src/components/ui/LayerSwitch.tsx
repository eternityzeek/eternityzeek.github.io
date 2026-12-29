import { useEffect, useState } from 'react'

const layers = ['design', 'build', 'measure']

export default function LayerSwitch() {
  const [layer, setLayer] = useState('design')

  useEffect(() => {
    document.documentElement.dataset.layer = layer
    return () => {
      delete document.documentElement.dataset.layer
    }
  }, [layer])

  return (
    <div className="fixed inset-x-0 bottom-4 z-20 flex flex-col items-center gap-2 px-4">
      {layer === 'build' && (
        <p className="rounded-md border border-line bg-surface px-4 py-2 text-center text-sm">
          React, TypeScript, Tailwind CSS. Fonts: Bricolage Grotesque and Source Serif 4.
        </p>
      )}
      <div className="flex rounded-full border border-line bg-surface p-1 shadow-lg" role="group" aria-label="View layer">
        {layers.map((name) => (
          <button
            key={name}
            onClick={() => setLayer(name)}
            aria-pressed={layer === name}
            className={`cursor-pointer rounded-full px-4 py-2 capitalize ${
              layer === name ? 'bg-accent font-semibold text-page' : 'text-muted'
            }`}
          >
            {name}
          </button>
        ))}
      </div>
    </div>
  )
}
