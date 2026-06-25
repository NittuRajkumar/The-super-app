import { useEffect, useState, useCallback } from 'react'
import { fetchWeather } from '../services/weatherApi'

function useWeather(location = 'New York') {
  const [weather, setWeather] = useState(null)
  const [error, setError] = useState(null)
  const [loading, setLoading] = useState(true)

  const loadWeather = useCallback(async () => {
    setLoading(true)
    setError(null)

    try {
      const data = await fetchWeather(location)
      setWeather(data)
    } catch (err) {
      setError(err?.response?.data?.message || 'Unable to load weather data.')
    } finally {
      setLoading(false)
    }
  }, [location])

  useEffect(() => {
    loadWeather()
  }, [loadWeather])

  return { weather, error, loading, retry: loadWeather }
}

export default useWeather
