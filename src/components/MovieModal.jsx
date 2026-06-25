import { useEffect, useState } from 'react'
import { fetchMovieDetails } from '../services/movieApi'
import ErrorMessage from './ErrorMessage'
import Loader from './Loader'

function MovieModal({ imdbID, onClose }) {
  const [movie, setMovie] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    async function loadDetails() {
      setLoading(true)
      setError(null)
      try {
        const result = await fetchMovieDetails(imdbID)
        if (result.Response === 'False') {
          setError(result.Error || 'Unable to load movie details.')
        } else {
          setMovie(result)
        }
      } catch (err) {
        setError(err?.response?.data?.Error || 'Unable to load movie details.')
      } finally {
        setLoading(false)
      }
    }

    loadDetails()
  }, [imdbID])

  useEffect(() => {
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        onClose()
      }
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [onClose])

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/90 p-4">
      <div className="relative w-full max-w-4xl overflow-hidden rounded-[2rem] bg-slate-900 shadow-soft">
        <button
          type="button"
          onClick={onClose}
          className="absolute right-4 top-4 rounded-full border border-slate-700 bg-slate-950/90 p-3 text-slate-200 transition hover:bg-slate-800"
          aria-label="Close movie details"
        >
          ×
        </button>

        <div className="grid gap-6 p-6 lg:grid-cols-[320px_1fr]">
          {loading ? (
            <Loader />
          ) : error ? (
            <ErrorMessage message={error} />
          ) : movie ? (
            <>
              <div className="rounded-[2rem] bg-slate-950 p-4">
                <img
                  src={movie.Poster !== 'N/A' ? movie.Poster : 'https://via.placeholder.com/400x600?text=No+Poster'}
                  alt={movie.Title}
                  className="h-full w-full rounded-[1.5rem] object-cover"
                />
              </div>
              <div className="space-y-5 text-slate-100">
                <div>
                  <p className="text-sm uppercase tracking-[0.32em] text-sky-400/80">{movie.Genre}</p>
                  <h2 className="mt-2 text-3xl font-semibold">{movie.Title}</h2>
                  <p className="mt-2 text-sm text-slate-400">{movie.Year} · {movie.Runtime} · Rated {movie.Rated}</p>
                </div>
                <div className="grid gap-3 sm:grid-cols-2">
                  <div className="rounded-3xl bg-slate-950/80 p-4">
                    <p className="text-xs uppercase tracking-[0.3em] text-slate-400">Actors</p>
                    <p className="mt-2 text-sm text-slate-100">{movie.Actors}</p>
                  </div>
                  <div className="rounded-3xl bg-slate-950/80 p-4">
                    <p className="text-xs uppercase tracking-[0.3em] text-slate-400">Director</p>
                    <p className="mt-2 text-sm text-slate-100">{movie.Director}</p>
                  </div>
                </div>
                <div className="rounded-3xl bg-slate-950/80 p-4">
                  <p className="text-xs uppercase tracking-[0.3em] text-slate-400">Plot</p>
                  <p className="mt-2 text-sm leading-6 text-slate-300">{movie.Plot}</p>
                </div>
              </div>
            </>
          ) : null}
        </div>
      </div>
    </div>
  )
}

export default MovieModal
