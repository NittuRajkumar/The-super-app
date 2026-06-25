import { useEffect, useState, useCallback } from 'react'
import { fetchMoviesByCategory } from '../services/movieApi'

function useMovies(initialCategories = []) {
  const [movies, setMovies] = useState([])
  const [error, setError] = useState(null)
  const [loading, setLoading] = useState(true)

  const loadMovies = useCallback(async () => {
    setLoading(true)
    setError(null)

    try {
      if (!initialCategories.length) {
        setMovies([])
        return
      }

      const requests = initialCategories.slice(0, 3).map((category) => fetchMoviesByCategory(category))
      const responses = await Promise.all(requests)
      const allMovies = responses.flatMap((result) => (result.Search || []))
      setMovies(allMovies)
    } catch (err) {
      setError(err?.response?.data?.Error || 'Unable to load movies.')
    } finally {
      setLoading(false)
    }
  }, [initialCategories])

  useEffect(() => {
    loadMovies()
  }, [loadMovies])

  return { movies, error, loading, retry: loadMovies }
}

export default useMovies
