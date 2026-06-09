import React from 'react'
import { Outlet } from 'react-router-dom'
import Nav from './components/Nav'

const Layout = () => {
  return (
    <div className="min-h-screen bg-slate-950 text-slate-100">
      <Nav />

      <main className="max-w-6xl mx-auto px-4 py-8">
        <div className="min-h-[calc(100vh-116px)]">
          <Outlet />
        </div>
      </main>
    </div>
  )
}

export default Layout