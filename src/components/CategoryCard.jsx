import { memo } from 'react'

function CategoryCard({ label, selected, onClick }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`group relative flex h-28 w-full items-center justify-center rounded-3xl border p-4 text-center transition duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-400 ${
        selected
          ? 'border-sky-400 bg-sky-500/15 text-sky-100 shadow-soft'
          : 'border-slate-700 bg-slate-900 text-slate-200 hover:border-slate-500 hover:bg-slate-800'
      }`}
      aria-pressed={selected}
    >
      <span className="text-lg font-semibold tracking-wide">{label}</span>
      <span className="pointer-events-none absolute inset-x-0 bottom-3 text-xs text-slate-400 transition-opacity duration-300 group-hover:opacity-100 opacity-0">
        {selected ? 'Selected' : 'Tap to choose'}
      </span>
    </button>
  )
}

export default memo(CategoryCard)
