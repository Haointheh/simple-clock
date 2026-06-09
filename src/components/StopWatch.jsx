import React, { useState, useEffect } from 'react'

const StopWatch = () => {
  const [elapsed, setElapsed] = useState(0)
  const [isRunning, setIsRunning] = useState(false)

  useEffect(() => {
    if (!isRunning) return undefined

    const interval = setInterval(() => {
      setElapsed((prev) => prev + 10)
    }, 10)

    return () => clearInterval(interval)
  }, [isRunning])

  const formatTime = () => {
    const minutes = Math.floor(elapsed / 60000)
    const seconds = Math.floor((elapsed % 60000) / 1000)
    const centiseconds = Math.floor((elapsed % 1000) / 10)

    const pad = (value) => String(value).padStart(2, '0')
    return `${pad(minutes)}:${pad(seconds)}.${pad(centiseconds)}`
  }

  const toggleStartStop = () => {
    setIsRunning((prev) => !prev)
  }

  const reset = () => {
    setIsRunning(false)
    setElapsed(0)
  }

  return (
    <div className="flex items-center justify-center min-h-[85vh] px-4 py-6">
      <div className="w-full max-w-3xl rounded-3xl bg-slate-100/95 p-10 text-slate-950 shadow-[0_40px_120px_rgba(15,23,42,0.25)] ring-1 ring-slate-200/60">
        <div className="text-center mb-10">
          <h1 className="text-5xl font-bold tracking-tight">
            Stopwatch
          </h1>
          <p className="mt-3 text-slate-500">
            Sleek time tracking with start, stop, and reset.
          </p>
        </div>

        <div className="flex justify-center mb-12">
          <div className="rounded-4xl bg-slate-950 px-14 py-10 text-center shadow-2xl shadow-slate-950/30">
            <h1 className="text-6xl font-mono tracking-[0.2em] text-white">
              {formatTime()}
            </h1>
          </div>
        </div>

        <div className="flex flex-col gap-4 md:flex-row md:justify-center">
          <button
            type="button"
            onClick={reset}
            className="rounded-2xl bg-slate-100 px-8 py-3 text-sm font-semibold text-slate-950 transition hover:bg-slate-300"
          >
            Reset
          </button>

          <button
            type="button"
            onClick={toggleStartStop}
            className="rounded-2xl bg-slate-950 px-10 py-3 text-sm font-semibold text-white transition hover:bg-slate-800"
          >
            {isRunning ? 'Stop' : elapsed > 0 ? 'Resume' : 'Start'}
          </button>
        </div>
      </div>
    </div>
  )
}

export default StopWatch