import { useEffect, useMemo, useState } from 'react'
import useNews from '../hooks/useNews'
import ErrorMessage from './ErrorMessage'
import Loader from './Loader'

function NewsWidget() {
  const { articles, error, loading, retry } = useNews()
  const [activeIndex, setActiveIndex] = useState(0)

  const currentArticle = useMemo(() => articles[activeIndex] || null, [articles, activeIndex])

  useEffect(() => {
    if (!articles.length) {
      return undefined
    }

    const interval = window.setInterval(() => {
      setActiveIndex((current) => (current + 1) % articles.length)
    }, 2000)

    return () => window.clearInterval(interval)
  }, [articles])

  return (
    <section className="rounded-[2rem] border border-slate-800 bg-slate-900/85 p-6 shadow-soft">
      <div className="mb-6 flex items-center justify-between">
        <div>
          <p className="text-sm uppercase tracking-[0.28em] text-sky-400/80">News</p>
          <h2 className="mt-2 text-xl font-semibold text-slate-100">Top headlines</h2>
        </div>
        <button
          type="button"
          onClick={retry}
          className="rounded-full border border-slate-700 bg-slate-950 px-3 py-2 text-xs text-slate-300 transition hover:border-slate-500 hover:bg-slate-900"
        >
          Refresh
        </button>
      </div>

      {loading ? (
        <Loader />
      ) : error ? (
        <ErrorMessage message={error} />
      ) : currentArticle ? (
        <article className="grid gap-5 sm:grid-cols-[120px_1fr]">
          <img
            src={currentArticle.urlToImage || 'https://via.placeholder.com/150'}
            alt={currentArticle.title}
            className="h-36 w-full rounded-3xl object-cover"
          />
          <div className="flex flex-col justify-between gap-4">
            <div>
              <p className="text-sm font-semibold text-slate-300">{currentArticle.source.name}</p>
              <h3 className="mt-2 text-lg font-semibold text-slate-100">{currentArticle.title}</h3>
              <p className="mt-3 text-sm leading-6 text-slate-400">{currentArticle.description || 'No description available.'}</p>
            </div>
            <a
              href={currentArticle.url}
              target="_blank"
              rel="noreferrer"
              className="text-sm font-semibold text-sky-400 transition hover:text-sky-300"
            >
              Read full story
            </a>
          </div>
        </article>
      ) : (
        <ErrorMessage message="No articles available at this time." />
      )}
    </section>
  )
}

export default NewsWidget
