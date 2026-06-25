import { memo } from 'react'

function MovieCard({ movie, onSelect }) {
  return (
    <button
      type="button"
      onClick={() => onSelect(movie.imdbID)}
      className="group relative overflow-hidden rounded-[2rem] border border-slate-800 bg-slate-900/95 text-left shadow-soft transition duration-300 hover:-translate-y-1 hover:shadow-xl focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-400"
    >
      <div className="relative h-80 w-full overflow-hidden bg-slate-950">
        <img
          src={movie.Poster !== 'N/A' ? movie.Poster : 'https://via.placeholder.com/400x600?text=No+Poster'}
          alt={movie.Title}
          className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
        />
      </div>
      <div className="space-y-3 p-5">
        <h3 className="text-lg font-semibold text-slate-100">{movie.Title}</h3>
        <p className="text-sm text-slate-400">{movie.Year}</p>
      </div>
    </button>
  )
}

export default memo(MovieCard)
