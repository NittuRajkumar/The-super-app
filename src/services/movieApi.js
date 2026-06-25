import axios from 'axios'

const API_KEY = 'YOUR_OMDB_API_KEY'
const BASE_URL = 'https://www.omdbapi.com/'

export async function fetchMoviesByCategory(category) {
  const response = await axios.get(BASE_URL, {
    params: {
      apikey: API_KEY,
      s: category,
      type: 'movie',
    },
  })
  return response.data
}

export async function fetchMovieDetails(imdbID) {
  const response = await axios.get(BASE_URL, {
    params: {
      apikey: API_KEY,
      i: imdbID,
      plot: 'full',
    },
  })
  return response.data
}
