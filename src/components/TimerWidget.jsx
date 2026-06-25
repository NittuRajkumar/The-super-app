import { useEffect, useMemo, useState } from 'react'

const pad = (value) => String(value).padStart(2, '0')

function TimerWidget() {
  const [hours, setHours] = useState(0)
  const [minutes, setMinutes] = useState(0)
  const [seconds, setSeconds] = useState(0)
  const [remaining, setRemaining] = useState(0)
  const [status, setStatus] = useState('stopped')

  useEffect(() => {
    let interval = null
    if (status === 'running' && remaining > 0) {
      interval = window.setInterval(() => {
        setRemaining((current) => current - 1)
      }, 1000)
    }

    if (remaining === 0 && status === 'running') {
      setStatus('finished')
    }

    return () => window.clearInterval(interval)
  }, [remaining, status])

  const display = useMemo(() => {
    const hrs = Math.floor(remaining / 3600)
    const mins = Math.floor((remaining % 3600) / 60)
    const secs = remaining % 60
    return `${pad(hrs)}:${pad(mins)}:${pad(secs)}`
  }, [remaining])

  const isValidInput = hours >= 0 && minutes >= 0 && seconds >= 0

  function startTimer() {
    if (!isValidInput) return
    const total = hours * 3600 + minutes * 60 + seconds
    if (total <= 0) return
    setRemaining(total)
    setStatus('running')
  }

  function pauseTimer() {
    if (status === 'running') {
      setStatus('paused')
    }
  }

  function resumeTimer() {
    if (status === 'paused') {
      setStatus('running')
    }
  }

  function resetTimer() {
    setStatus('stopped')
    setRemaining(0)
    setHours(0)
    setMinutes(0)
    setSeconds(0)
  }

  return (
    <section className="rounded-[2rem] border border-slate-800 bg-slate-900/85 p-6 shadow-soft">
      <div className="mb-6 flex items-center justify-between gap-4">
        <div>
          <p className="text-sm uppercase tracking-[0.28em] text-sky-400/80">Timer</p>
          <h2 className="mt-2 text-xl font-semibold text-slate-100">Focus countdown</h2>
        </div>
        <p className="rounded-full bg-slate-950/80 px-3 py-2 text-xs uppercase tracking-[0.28em] text-slate-400">
          {status === 'running' ? 'Running' : status === 'paused' ? 'Paused' : 'Ready'}
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-3">
        <label className="space-y-2 text-sm text-slate-300">
          <span>Hours</span>
          <input
            type="number"
            min="0"
            value={hours}
            onChange={(event) => setHours(Math.max(0, Number(event.target.value)))}
            className="w-full rounded-3xl border border-slate-700 bg-slate-950/80 px-4 py-3 text-slate-100 outline-none focus:border-sky-400 focus:ring-2 focus:ring-sky-400/20"
          />
        </label>
        <label className="space-y-2 text-sm text-slate-300">
          <span>Minutes</span>
          <input
            type="number"
            min="0"
            max="59"
            value={minutes}
            onChange={(event) => setMinutes(Math.min(59, Math.max(0, Number(event.target.value))))}
            className="w-full rounded-3xl border border-slate-700 bg-slate-950/80 px-4 py-3 text-slate-100 outline-none focus:border-sky-400 focus:ring-2 focus:ring-sky-400/20"
          />
        </label>
        <label className="space-y-2 text-sm text-slate-300">
          <span>Seconds</span>
          <input
            type="number"
            min="0"
            max="59"
            value={seconds}
            onChange={(event) => setSeconds(Math.min(59, Math.max(0, Number(event.target.value))))}
            className="w-full rounded-3xl border border-slate-700 bg-slate-950/80 px-4 py-3 text-slate-100 outline-none focus:border-sky-400 focus:ring-2 focus:ring-sky-400/20"
          />
        </label>
      </div>

      <div className="mt-6 rounded-3xl bg-slate-950/80 p-6 text-center">
        <p className="text-5xl font-semibold text-slate-100">{display}</p>
        <p className="mt-2 text-sm text-slate-400">Countdown stops at zero and will not go negative.</p>
      </div>

      <div className="mt-6 flex flex-wrap gap-3">
        <button
          type="button"
          onClick={startTimer}
          className="rounded-3xl bg-sky-500 px-5 py-3 text-sm font-semibold text-slate-950 transition hover:bg-sky-400"
        >
          Start
        </button>
        <button
          type="button"
          onClick={pauseTimer}
          className="rounded-3xl bg-slate-800 px-5 py-3 text-sm font-semibold text-slate-100 transition hover:bg-slate-700"
        >
          Pause
        </button>
        <button
          type="button"
          onClick={resumeTimer}
          className="rounded-3xl bg-slate-800 px-5 py-3 text-sm font-semibold text-slate-100 transition hover:bg-slate-700"
        >
          Resume
        </button>
        <button
          type="button"
          onClick={resetTimer}
          className="rounded-3xl border border-slate-700 bg-slate-900 px-5 py-3 text-sm font-semibold text-slate-100 transition hover:border-slate-500 hover:bg-slate-800"
        >
          Reset
        </button>
      </div>

      {status === 'finished' ? (
        <p className="mt-4 rounded-3xl bg-emerald-500/10 px-4 py-3 text-sm text-emerald-300">Time’s up! Great work completing your countdown.</p>
      ) : null}
    </section>
  )
}

export default TimerWidget
