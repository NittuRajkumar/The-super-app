function Loader({ fullPage = false }) {
  return (
    <div className={`flex ${fullPage ? 'min-h-screen' : 'min-h-[180px]'} items-center justify-center bg-slate-950 px-4`}>
      <div className="rounded-3xl border border-slate-700 bg-slate-900 px-8 py-6 text-center shadow-soft">
        <p className="text-sm uppercase tracking-[0.25em] text-slate-400">Loading</p>
        <div className="mt-4 h-12 w-12 animate-spin rounded-full border-4 border-slate-700 border-t-sky-400"></div>
      </div>
    </div>
  )
}

export default Loader
