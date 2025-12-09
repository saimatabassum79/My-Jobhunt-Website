import React, { useState } from "react";
import { NavLink, Link, Links } from "react-router-dom";
import { useSelector } from "react-redux";
import { FiHeart } from "react-icons/fi";

export default function Navbar() {
  const [open, setOpen] = useState(false);

  
  const savedJobs = useSelector((state) => state.savedJobs.items);

  return (
    <nav className="w-full fixed top-0 z-50 bg-indigo-600 shadow-lg">
      <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
        {/* Logo */}
        <Link to="/"><div className="flex items-center gap-3 text-2xl font-extrabold text-white">
          <span className="bg-white text-indigo-600 px-2 py-1 rounded-md shadow-md">JobHunt</span>
        </div></Link>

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
          <li>
            <NavLink
              to="/contact"
              className={({ isActive }) => isActive ? 'text-yellow-300 underline underline-offset-4' : 'text-white hover:text-yellow-300 transition'}
            >Contact</NavLink>
          </li>
        </ul>

        
        <div className="hidden md:flex items-center gap-4">
         
          <Link to="/saved-jobs" className="relative">
            <FiHeart size={24} className="text-white cursor-pointer hover:text-yellow-300 transition" />
            {savedJobs.length > 0 && (
              <span className="absolute -top-2 -right-2 bg-red-600 text-white text-xs px-2 py-0.5 rounded-full">
                {savedJobs.length}
              </span>
            )}
          </Link>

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
        <div className="md:hidden bg-gradient-to-t from-purple-500 to-indigo-600 shadow-lg p-6 space-y-5">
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
             <li>
            <NavLink
              to="/contact"
              className={({ isActive }) => isActive ? 'text-yellow-300 underline underline-offset-4' : 'text-white hover:text-yellow-300 transition'}
            >Contact</NavLink>
          </li>
          </ul>

          
          <div className="flex flex-col gap-4 mt-4">
            <Link to="/saved-jobs" className="flex items-center justify-center gap-2 bg-red-600 text-white py-2 rounded-xl hover:bg-red-700 transition">
              <FiHeart size={20} />
              Saved Jobs ({savedJobs.length})
            </Link>
            <NavLink to="/login" className="w-full bg-yellow-300 text-purple-700 py-3 rounded-xl font-semibold shadow-lg hover:bg-yellow-400 transition text-center">
              Login
            </NavLink>
          </div>
        </div>
      )}
    </nav>
  );
}
