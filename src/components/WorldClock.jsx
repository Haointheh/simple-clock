import React, { useState, useEffect } from 'react'

const timeZones = [
  { label: 'Local', value: 'Local' },
  { label: 'UTC', value: 'UTC' },
  { label: 'New York (EST)', value: 'America/New_York' },
  { label: 'Tokyo (JST)', value: 'Asia/Tokyo' },
]

const WorldClock = () => {
  const [time, setTime] = useState(new Date())
  const [timeZone, setTimeZone] = useState('Local')
  const [is24hour, setIs24hour] = useState(true)

  useEffect(() => {
    const timer = setInterval(() => {
      setTime(new Date())
    }, 1000)

    return () => clearInterval(timer)
  }, [])

  const getTimeInTimezone = (date, tz) => {
    if (tz === 'Local') return date
    return new Date(date.toLocaleString('en-US', { timeZone: tz }))
  }

  const handleTimezoneChange = (e) => {
    setTimeZone(e.target.value)
  }

  return (
    <div className="flex items-center justify-center min-h-[85vh] px-4 py-6">
      <div className="w-full max-w-3xl rounded-3xl bg-slate-100/95 p-10 text-slate-950 shadow-[0_40px_120px_rgba(15,23,42,0.22)] ring-1 ring-slate-200/60">
        <div className="text-center mb-8">
          <h1 className="text-5xl font-bold tracking-tight">
            {timeZone === 'Local' ? 'Local' : 'World'} Clock
          </h1>
          <p className="mt-3 text-slate-500">
            view the timeeeeee
          </p>
        </div>

        <div className="flex justify-center mb-12">
          <div className="rounded-4xl bg-slate-950 px-12 py-10 text-center shadow-2xl shadow-slate-950/30">
            <h1 className="text-6xl font-mono tracking-[0.12em] text-white">
              {getTimeInTimezone(time, timeZone).toLocaleTimeString('en-US', {
                hour12: !is24hour,
                hour: 'numeric',
                minute: '2-digit',
                second: '2-digit',
              })}
            </h1>
          </div>
        </div>

        <div className="grid gap-4 md:grid-cols-[1.5fr_1fr]">
          <select
            value={timeZone}
            onChange={handleTimezoneChange}
            className="rounded-2xl border border-slate-300/60 bg-slate-100 px-5 py-3 text-slate-900 outline-none transition focus:border-slate-500"
          >
            {timeZones.map((zone) => (
              <option key={zone.value} value={zone.value}>
                {zone.label}
              </option>
            ))}
          </select>

          <button
            type="button"
            onClick={() => setIs24hour((prev) => !prev)}
            className="rounded-2xl bg-slate-950 px-6 py-3 text-sm font-semibold text-white transition hover:bg-slate-800"
          >
            {is24hour ? 'Switch to 12-hour' : 'Switch to 24-hour'}
          </button>
        </div>
      </div>
    </div>
  )
}

export default WorldClock