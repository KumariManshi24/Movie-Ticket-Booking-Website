import React from 'react';
import { Film, MapPin, Search, Ticket, Sparkles, Snowflake, Wind } from 'lucide-react';
import { CITIES } from '../data/moviesData';

export default function Navbar({ 
  selectedCity, 
  setSelectedCity, 
  searchQuery, 
  setSearchQuery, 
  bookingsCount, 
  onOpenMyBookings 
}) {
  return (
    <header className="sticky top-0 z-40 w-full glass-panel border-b border-slate-800/80 shadow-2xl">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between gap-4">
        
        {/* Brand Logo */}
        <div className="flex items-center gap-3 cursor-pointer group" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
          <div className="relative w-11 h-11 rounded-xl bg-gradient-to-tr from-rose-600 via-pink-600 to-amber-500 flex items-center justify-center shadow-lg shadow-rose-600/30 group-hover:scale-105 transition-transform duration-300">
            <Film className="w-6 h-6 text-white" />
            <span className="absolute -top-1 -right-1 w-3 h-3 bg-cyan-400 rounded-full animate-ping" />
          </div>
          <div>
            <div className="flex items-center gap-1.5">
              <span className="font-extrabold text-2xl tracking-wider text-transparent bg-clip-text bg-gradient-to-r from-white via-slate-100 to-slate-300 font-sans">
                CINE<span className="text-rose-500">PULSE</span>
              </span>
              <span className="text-[10px] uppercase font-bold tracking-widest px-1.5 py-0.5 rounded bg-rose-500/20 text-rose-400 border border-rose-500/30">
                PRO
              </span>
            </div>
            <p className="text-xs text-slate-400 font-medium hidden sm:block">Multiplex Ticket Booking & Receipts</p>
          </div>
        </div>

        {/* Location Dropdown */}
        <div className="hidden md:flex items-center gap-2 bg-slate-900/90 border border-slate-800 px-3 py-2 rounded-xl text-slate-300 text-sm hover:border-slate-700 transition">
          <MapPin className="w-4 h-4 text-rose-400 shrink-0" />
          <select 
            value={selectedCity} 
            onChange={(e) => setSelectedCity(e.target.value)}
            className="bg-transparent text-slate-200 focus:outline-none cursor-pointer text-sm font-medium pr-2"
          >
            {CITIES.map(city => (
              <option key={city} value={city} className="bg-slate-900 text-slate-200">
                {city}
              </option>
            ))}
          </select>
        </div>

        {/* Search Bar */}
        <div className="flex-1 max-w-md relative hidden sm:block">
          <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
          <input
            type="text"
            placeholder="Search movies, genres, cast..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full bg-slate-900/90 border border-slate-800 rounded-xl pl-10 pr-4 py-2 text-sm text-slate-100 placeholder-slate-500 focus:outline-none focus:border-rose-500 focus:ring-1 focus:ring-rose-500 transition shadow-inner"
          />
          {searchQuery && (
            <button 
              onClick={() => setSearchQuery('')}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-xs text-slate-400 hover:text-white"
            >
              Clear
            </button>
          )}
        </div>

        {/* Action Controls & My Bookings Button */}
        <div className="flex items-center gap-3">
          
          {/* Quick AC / Non-AC Indicator Banner */}
          <div className="hidden lg:flex items-center gap-2 px-3 py-1.5 rounded-xl bg-slate-900/80 border border-slate-800 text-xs text-slate-300">
            <span className="flex items-center gap-1 text-cyan-400 font-semibold">
              <Snowflake className="w-3.5 h-3.5" /> AC Screens
            </span>
            <span className="text-slate-600">|</span>
            <span className="flex items-center gap-1 text-amber-400 font-semibold">
              <Wind className="w-3.5 h-3.5" /> Non-AC Screens
            </span>
          </div>

          {/* My Bookings Button */}
          <button
            onClick={onOpenMyBookings}
            className="relative flex items-center gap-2 bg-gradient-to-r from-rose-600 to-pink-600 hover:from-rose-500 hover:to-pink-500 text-white px-4 py-2.5 rounded-xl text-sm font-semibold shadow-lg shadow-rose-600/25 active:scale-95 transition duration-200"
          >
            <Ticket className="w-4 h-4" />
            <span>My Bookings</span>
            {bookingsCount > 0 && (
              <span className="w-5 h-5 rounded-full bg-white text-rose-600 font-extrabold text-xs flex items-center justify-center shadow">
                {bookingsCount}
              </span>
            )}
          </button>
        </div>

      </div>
    </header>
  );
}
