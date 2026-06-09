import React from 'react'
import { BiWorld } from "react-icons/bi";
import { NavLink } from 'react-router-dom'
import { BiStopwatch } from "react-icons/bi";

const Nav = () => {
  return (
    <div className="sticky top-0 border-b border-slate-700/60 bg-slate-950/95 backdrop-blur-xl">
      <div className="flex items-center justify-center px-4 py-5 w-full max-w-xl mx-auto">
        <div className="flex justify-around flex-wrap gap-3 rounded-full border border-slate-700/70 bg-slate-900/85 p-2 shadow-[0_20px_50px_rgba(15,23,42,0.35)]">
          <NavLink
            to="/"
            className={({ isActive }) =>
              `flex items-center justify-center gap-2 px-7 py-3 rounded-full text-sm font-semibold transition-all duration-300 ${
                isActive
                  ? 'bg-slate-100 text-slate-950 shadow-lg'
                  : 'text-slate-200 hover:bg-slate-800 hover:text-white'
              }`
            }
          >
            <BiWorld /> World Clock
          </NavLink>

          <NavLink
            to="/stopwatch"
            className={({ isActive }) =>
              `flex items-center justify-center gap-2 px-7 py-3 rounded-full text-sm font-semibold transition-all duration-300 ${
                isActive
                  ? 'bg-slate-100 text-slate-950 shadow-lg'
                  : 'text-slate-200 hover:bg-slate-800 hover:text-white'
              }`
            }
          >
            <BiStopwatch /> Stopwatch
          </NavLink>
        </div>
      </div>
    </div>
  )
}

export default Nav