import axios from 'axios'

const API_KEY = 'YOUR_NEWSAPI_KEY'
const BASE_URL = 'https://newsapi.org/v2/top-headlines'

export async function fetchTopNews(country = 'us') {
  const response = await axios.get(BASE_URL, {
    params: {
      country,
      apiKey: API_KEY,
      pageSize: 5,
    },
  })

  return response.data
}
