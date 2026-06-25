import ErrorMessage from './ErrorMessage'
import Loader from './Loader'
import useWeather from '../hooks/useWeather'

function WeatherWidget() {
  const { weather, error, loading, retry } = useWeather('New York')

  return (
    <section className="rounded-[2rem] border border-slate-800 bg-slate-900/85 p-6 shadow-soft">
      <div className="mb-6 flex items-center justify-between">
        <div>
          <p className="text-sm uppercase tracking-[0.28em] text-sky-400/80">Weather</p>
          <h2 className="mt-2 text-xl font-semibold text-slate-100">Current conditions</h2>
        </div>
        <button
          type="button"
          onClick={retry}
          className="rounded-full border border-slate-700 bg-slate-950 px-3 py-2 text-xs text-slate-300 transition hover:border-slate-500 hover:bg-slate-900"
        >
          Retry
        </button>
      </div>

      {loading ? (
        <Loader />
      ) : error ? (
        <ErrorMessage message={error} />
      ) : weather ? (
        <div className="grid gap-4 sm:grid-cols-2">
          <div className="rounded-3xl bg-slate-950/80 p-5">
            <div className="flex items-center gap-4">
              <img
                src={`https://openweathermap.org/img/wn/${weather.weather?.[0]?.icon}@2x.png`}
                alt={weather.weather?.[0]?.description || 'weather icon'}
                className="h-20 w-20"
              />
              <div>
                <p className="text-4xl font-semibold text-slate-100">{Math.round(weather.main.temp)}°C</p>
                <p className="text-sm text-slate-400">{weather.weather?.[0]?.main}</p>
              </div>
            </div>
          </div>
          <div className="grid gap-3 rounded-3xl bg-slate-950/80 p-5">
            <div className="flex items-center justify-between text-sm text-slate-300">
              <span>Humidity</span>
              <span>{weather.main.humidity}%</span>
            </div>
            <div className="flex items-center justify-between text-sm text-slate-300">
              <span>Pressure</span>
              <span>{weather.main.pressure} hPa</span>
            </div>
            <div className="flex items-center justify-between text-sm text-slate-300">
              <span>Wind</span>
              <span>{Math.round(weather.wind.speed)} m/s</span>
            </div>
          </div>
        </div>
      ) : (
        <ErrorMessage message="Weather service returned no data." />
      )}
    </section>
  )
}

export default WeatherWidget
