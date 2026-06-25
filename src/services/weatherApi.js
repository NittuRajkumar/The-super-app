import axios from 'axios'

const API_KEY = 'YOUR_OPENWEATHER_API_KEY'
const BASE_URL = 'https://api.openweathermap.org/data/2.5/weather'

export async function fetchWeather(location = 'London') {
  const params = {
    q: location,
    appid: API_KEY,
    units: 'metric',
  }

  const response = await axios.get(BASE_URL, { params })
  return response.data
}
