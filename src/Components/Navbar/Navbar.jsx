import React, { useState } from "react";
import { NavLink } from "react-router-dom";

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <nav className="w-full fixed top-0 z-50 bg-gradient-to-r from-purple-600 to-indigo-600 shadow-lg">
      <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
        {/* Logo */}
        <div className="flex items-center gap-3 text-2xl font-extrabold text-white">
          <span className="bg-white text-purple-600 px-2 py-1 rounded-md shadow-md">JobHunt</span>
        </div>

        {/* Desktop Menu */}
        <ul className="hidden md:flex items-center gap-10 font-medium">
          <li>
            <NavLink
              to="/"
              className={({ isActive }) => isActive ? 'text-yellow-300 underline underline-offset-4' : 'text-white hover:text-yellow-300 transition'}
            >Home</NavLink>
          </li>
          <li>
            <NavLink
              to="/jobs"
              className={({ isActive }) => isActive ? 'text-yellow-300 underline underline-offset-4' : 'text-white hover:text-yellow-300 transition'}
            >Jobs</NavLink>
          </li>
          <li>
            <NavLink
              to="/companies"
              className={({ isActive }) => isActive ? 'text-yellow-300 underline underline-offset-4' : 'text-white hover:text-yellow-300 transition'}
            >Companies</NavLink>
          </li>
          <li>
            <NavLink
              to="/about"
              className={({ isActive }) => isActive ? 'text-yellow-300 underline underline-offset-4' : 'text-white hover:text-yellow-300 transition'}
            >About</NavLink>
          </li>
         
        </ul>

        {/* Right Side Button */}
        <div className="hidden md:flex items-center gap-4">
          <NavLink to="/login" className="bg-yellow-300 text-purple-700 px-5 py-2 rounded-xl font-semibold shadow-lg hover:bg-yellow-400 transition">
            Login
          </NavLink>
        </div>

        {/* Mobile Menu Button */}
        <button
          className="md:hidden p-2 text-white text-3xl hover:text-yellow-300 transition"
          onClick={() => setOpen(!open)}
        >
          {open ? '×' : '☰'}
        </button>
      </div>

      {/* Mobile Dropdown */}
      {open && (
        <div className="md:hidden bg-gradient-to-r from-purple-600 to-indigo-600 shadow-lg p-6 space-y-5">
          <ul className="flex flex-col gap-6 font-medium">
            <li>
              <NavLink to="/" className={({ isActive }) => isActive ? 'text-yellow-300 underline underline-offset-4' : 'text-white hover:text-yellow-300 transition'}>Home</NavLink>
            </li>
            <li>
              <NavLink to="/jobs" className={({ isActive }) => isActive ? 'text-yellow-300 underline underline-offset-4' : 'text-white hover:text-yellow-300 transition'}>Jobs</NavLink>
            </li>
            <li>
              <NavLink to="/companies" className={({ isActive }) => isActive ? 'text-yellow-300 underline underline-offset-4' : 'text-white hover:text-yellow-300 transition'}>Companies</NavLink>
            </li>
            <li>
              <NavLink to="/about" className={({ isActive }) => isActive ? 'text-yellow-300 underline underline-offset-4' : 'text-white hover:text-yellow-300 transition'}>About</NavLink>
            </li>
          </ul>

          <NavLink to="/login" className="w-full bg-yellow-300 text-purple-700 py-3 rounded-xl font-semibold shadow-lg hover:bg-yellow-400 transition text-center">
            Login
          </NavLink>
        </div>
      )}
    </nav>
  );
}