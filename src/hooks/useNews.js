import { useEffect, useState, useCallback } from 'react'
import { fetchTopNews } from '../services/newsApi'

function useNews() {
  const [articles, setArticles] = useState([])
  const [error, setError] = useState(null)
  const [loading, setLoading] = useState(true)

  const loadNews = useCallback(async () => {
    setLoading(true)
    setError(null)

    try {
      const data = await fetchTopNews()
      setArticles(data.articles || [])
    } catch (err) {
      setError(err?.response?.data?.message || 'Unable to load news articles.')
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    loadNews()
  }, [loadNews])

  return { articles, error, loading, retry: loadNews }
}

export default useNews
