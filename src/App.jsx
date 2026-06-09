import React from 'react'
import { BrowserRouter, Routes, Route } from 'react-router-dom'

import Layout from './Layout'
import WorldClock from './components/WorldClock'
import StopWatch from './components/StopWatch'

const App = () => {
  return (
    <BrowserRouter>

      <Routes>

        <Route path="/" element={<Layout />}>

          <Route index element={<WorldClock />} />
          <Route path="stopwatch" element={<StopWatch />} />

        </Route>

      </Routes>

    </BrowserRouter>
  )
}

export default App

