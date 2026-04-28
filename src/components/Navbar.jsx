import React from 'react'
import {
  Menu,
  Search,
  Plus,
  Moon,
  Sun,
  Bell,
  Settings,
  SlidersHorizontal,
  ChevronDown,
} from 'lucide-react'

export default function Navbar({ toggleSidebar, darkMode, toggleDarkMode }) {
  return (
    <header className="h-16 bg-white dark:bg-slate-800 border-b border-slate-200 dark:border-slate-700 flex items-center px-5 gap-4 sticky top-0 z-20 shadow-sm">

      {/* Hamburger menu toggle */}
      <button
        onClick={toggleSidebar}
        className="text-slate-500 dark:text-slate-400 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors"
      >
        <Menu size={22} />
      </button>

      {/* Page Title */}
      <div className="flex-shrink-0">
        <h2 className="text-lg font-bold text-slate-800 dark:text-white leading-tight">
          Dashboard
        </h2>
        <p className="text-xs text-slate-400 dark:text-slate-400 hidden sm:block">
          Welcome back, Hunain! Here's what's happening today.
        </p>
      </div>

      {/* Search Bar */}
      <div className="flex-1 max-w-md mx-auto hidden md:flex items-center bg-slate-100 dark:bg-slate-700 rounded-xl px-4 py-2 gap-2 border border-slate-200 dark:border-slate-600 focus-within:border-indigo-400 dark:focus-within:border-indigo-500 transition-colors">
        <Search size={16} className="text-slate-400" />
        <input
          type="text"
          placeholder="Search anything..."
          className="bg-transparent text-sm text-slate-700 dark:text-slate-200 placeholder-slate-400 outline-none flex-1"
        />
        <SlidersHorizontal size={16} className="text-slate-400 cursor-pointer hover:text-indigo-500 transition-colors" />
      </div>

      {/* Right side icons */}
      <div className="ml-auto flex items-center gap-2">

        {/* + New Button */}
        <button className="hidden sm:flex items-center gap-1.5 bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-medium px-4 py-2 rounded-xl shadow-md shadow-indigo-500/30 transition-all duration-200 hover:scale-105">
          <Plus size={16} />
          New
        </button>

        {/* Dark Mode Toggle */}
        <button
          onClick={toggleDarkMode}
          className="w-9 h-9 flex items-center justify-center rounded-xl text-slate-500 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-700 transition-colors"
        >
          {darkMode ? <Sun size={18} /> : <Moon size={18} />}
        </button>

        {/* Notifications */}
        <button className="relative w-9 h-9 flex items-center justify-center rounded-xl text-slate-500 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-700 transition-colors">
          <Bell size={18} />
          <span className="absolute top-1.5 right-1.5 w-4 h-4 bg-red-500 text-white text-[10px] font-bold rounded-full flex items-center justify-center">
            3
          </span>
        </button>

        {/* Settings */}
        <button className="w-9 h-9 flex items-center justify-center rounded-xl text-slate-500 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-700 transition-colors">
          <Settings size={18} />
        </button>

        {/* User Profile */}
        <div className="flex items-center gap-2 ml-1 cursor-pointer group">
          <img
            src="src\components\Hunain.png"
            alt="Hunain Mazhar"
            className="w-8 h-8 rounded-full ring-2 ring-indigo-200 dark:ring-indigo-700"
          />
          <div className="hidden lg:block">
            <p className="text-sm font-semibold text-slate-800 dark:text-white leading-tight">Hunain Mazhar</p>
            <p className="text-xs text-slate-400">Administrator</p>
          </div>
          <ChevronDown size={14} className="text-slate-400 hidden lg:block" />
        </div>
      </div>
    </header>
  )
}
