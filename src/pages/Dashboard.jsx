import { Link } from 'react-router-dom'
import useStore from '../store/useStore'
import ProfileWidget from '../components/ProfileWidget'
import WeatherWidget from '../components/WeatherWidget'
import NewsWidget from '../components/NewsWidget'
import NotesWidget from '../components/NotesWidget'
import TimerWidget from '../components/TimerWidget'

function Dashboard() {
  const { user, categories } = useStore((state) => ({ user: state.user, categories: state.categories }))

  return (
    <main className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950 px-4 py-10 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl space-y-6">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-sm uppercase tracking-[0.32em] text-sky-400/80">Super Dashboard</p>
            <h1 className="mt-3 text-3xl font-semibold text-slate-100 sm:text-4xl">Everything you need in one view.</h1>
          </div>
          <Link
            to="/movies"
            className="inline-flex items-center justify-center rounded-3xl bg-sky-500 px-6 py-3 text-sm font-semibold text-slate-950 transition hover:bg-sky-400"
          >
            Discover movies
          </Link>
        </div>

        <div className="grid gap-6 xl:grid-cols-3">
          <ProfileWidget user={user} categories={categories} />
          <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-1">
            <WeatherWidget />
            <NewsWidget />
          </div>
          <div className="grid gap-6 sm:grid-cols-1">
            <NotesWidget />
            <TimerWidget />
          </div>
        </div>
      </div>
    </main>
  )
}

export default Dashboard
