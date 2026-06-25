import { useEffect, useMemo, useState } from 'react'
import useStore from '../store/useStore'

const STORAGE_KEY = 'super-app-notes'

function NotesWidget() {
  const notes = useStore((state) => state.notes)
  const setNotes = useStore((state) => state.setNotes)
  const [draft, setDraft] = useState(notes || '')

  useEffect(() => {
    const stored = window.localStorage.getItem(STORAGE_KEY)
    if (stored) {
      setDraft(stored)
      setNotes(stored)
    }
  }, [setNotes])

  useEffect(() => {
    const timeout = window.setTimeout(() => {
      window.localStorage.setItem(STORAGE_KEY, draft)
      setNotes(draft)
    }, 300)

    return () => window.clearTimeout(timeout)
  }, [draft, setNotes])

  const count = useMemo(() => draft.length, [draft])

  return (
    <section className="rounded-[2rem] border border-slate-800 bg-slate-900/85 p-6 shadow-soft">
      <div className="mb-6 flex items-center justify-between gap-4">
        <div>
          <p className="text-sm uppercase tracking-[0.28em] text-sky-400/80">Notes</p>
          <h2 className="mt-2 text-xl font-semibold text-slate-100">Journal your ideas</h2>
        </div>
        <button
          type="button"
          onClick={() => setDraft('')}
          className="rounded-full border border-slate-700 bg-slate-950 px-3 py-2 text-xs text-slate-300 transition hover:border-slate-500 hover:bg-slate-900"
        >
          Clear notes
        </button>
      </div>

      <textarea
        value={draft}
        onChange={(event) => setDraft(event.target.value)}
        rows={8}
        className="w-full resize-none rounded-3xl border border-slate-700 bg-slate-950/80 px-4 py-4 text-sm text-slate-100 outline-none focus:border-sky-400 focus:ring-2 focus:ring-sky-400/20"
        placeholder="Write your movie ideas, reminders, or quick notes…"
        aria-label="Notes"
      />

      <div className="mt-3 flex items-center justify-between text-sm text-slate-400">
        <p>{count} character{count === 1 ? '' : 's'}</p>
        <p>Auto-saved locally</p>
      </div>
    </section>
  )
}

export default NotesWidget
