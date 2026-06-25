import { lazy, Suspense, useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import useStore from '../store/useStore'
import useMovies from '../hooks/useMovies'
import Loader from '../components/Loader'
import ErrorMessage from '../components/ErrorMessage'
import MovieCard from '../components/MovieCard'

const MovieModalComponent = lazy(() => import('../components/MovieModal'))

function Movies() {
  const categories = useStore((state) => state.categories)
  const [activeMovieId, setActiveMovieId] = useState(null)
  const { movies, error, loading, retry } = useMovies(categories)

  const groupedMovies = useMemo(
    () => movies.filter(Boolean),
    [movies]
  )

  function handleSelectMovie(id) {
    setActiveMovieId(id)
  }

  function closeModal() {
    setActiveMovieId(null)
  }

  return (
    <main className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950 px-4 py-10 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl space-y-6">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-sm uppercase tracking-[0.32em] text-sky-400/80">Movie Discovery</p>
            <h1 className="mt-3 text-3xl font-semibold text-slate-100 sm:text-4xl">Explore films by your interests.</h1>
            <p className="mt-3 max-w-2xl text-sm leading-7 text-slate-400">
              Based on your selected categories, these picks are ready for deeper discovery.
            </p>
          </div>
          <Link
            to="/dashboard"
            className="inline-flex items-center justify-center rounded-3xl bg-slate-800 px-6 py-3 text-sm font-semibold text-slate-100 transition hover:bg-slate-700"
          >
            Back to dashboard
          </Link>
        </div>

        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {loading ? (
            <div className="col-span-full">
              <Loader />
            </div>
          ) : error ? (
            <div className="col-span-full">
              <ErrorMessage message={error} />
              <button
                type="button"
                onClick={retry}
                className="mt-4 rounded-3xl bg-sky-500 px-5 py-3 text-sm font-semibold text-slate-950 transition hover:bg-sky-400"
              >
                Retry
              </button>
            </div>
          ) : groupedMovies.length ? (
            groupedMovies.map((movie) => (
              <MovieCard key={movie.imdbID} movie={movie} onSelect={handleSelectMovie} />
            ))
          ) : (
            <div className="col-span-full rounded-[2rem] border border-slate-800 bg-slate-900/85 p-8 text-center text-slate-300">
              <p>No movies found for your selected categories.</p>
            </div>
          )}
        </div>
      </div>

      {activeMovieId ? (
        <Suspense fallback={<Loader />}>
          <MovieModalComponent imdbID={activeMovieId} onClose={closeModal} />
        </Suspense>
      ) : null}
    </main>
  )
}

export default Movies
