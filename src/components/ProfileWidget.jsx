import { memo } from 'react'

function ProfileWidget({ user, categories }) {
  return (
    <section className="rounded-[2rem] border border-slate-800 bg-slate-900/85 p-6 shadow-soft">
      <div className="mb-6 flex items-start justify-between gap-4">
        <div>
          <p className="text-sm uppercase tracking-[0.28em] text-sky-400/80">Profile</p>
          <h2 className="mt-3 text-2xl font-semibold text-slate-100">Welcome back, {user.name}</h2>
          <p className="mt-2 text-sm text-slate-400">Your selected categories will shape recommendations across the app.</p>
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div className="rounded-3xl bg-slate-950/70 p-4">
          <p className="text-xs uppercase tracking-[0.3em] text-slate-400">Username</p>
          <p className="mt-2 text-sm text-slate-100">{user.username}</p>
        </div>
        <div className="rounded-3xl bg-slate-950/70 p-4">
          <p className="text-xs uppercase tracking-[0.3em] text-slate-400">Email</p>
          <p className="mt-2 text-sm text-slate-100">{user.email}</p>
        </div>
        <div className="rounded-3xl bg-slate-950/70 p-4">
          <p className="text-xs uppercase tracking-[0.3em] text-slate-400">Mobile</p>
          <p className="mt-2 text-sm text-slate-100">{user.mobile}</p>
        </div>
      </div>

      <div className="mt-6">
        <p className="text-xs uppercase tracking-[0.3em] text-slate-400">Interests</p>
        <div className="mt-4 flex flex-wrap gap-2">
          {categories.map((category) => (
            <span key={category} className="rounded-full bg-slate-800/95 px-4 py-2 text-xs text-slate-100">
              {category}
            </span>
          ))}
        </div>
      </div>
    </section>
  )
}

export default memo(ProfileWidget)
