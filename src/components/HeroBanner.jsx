import React, { useState } from 'react';
import { Star, Play, Calendar, Clock, Sparkles, Snowflake, Wind, ShieldCheck, ChevronRight } from 'lucide-react';

export default function HeroBanner({ movies, onSelectMovie, onPlayTrailer }) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const featured = movies.filter(m => m.featured);
  const current = featured[currentIndex] || movies[0];

  return (
    <div className="relative w-full overflow-hidden rounded-3xl border border-slate-800/80 shadow-2xl bg-slate-900 mb-10">
      
      {/* Background Image backdrop with overlay gradient */}
      <div className="relative h-[480px] sm:h-[520px] w-full overflow-hidden">
        <img 
          src={current.backdrop} 
          alt={current.title}
          className="w-full h-full object-cover object-center scale-105 transition-all duration-700 filter brightness-90"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/70 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-r from-slate-950 via-slate-950/80 to-transparent" />
      </div>

      {/* Hero Content Overlay */}
      <div className="absolute inset-0 max-w-7xl mx-auto px-6 sm:px-10 py-10 flex flex-col justify-end">
        <div className="max-w-2xl">
          
          {/* Badges */}
          <div className="flex flex-wrap items-center gap-2 mb-3">
            <span className="px-3 py-1 rounded-full bg-rose-500/20 text-rose-400 border border-rose-500/30 text-xs font-bold uppercase tracking-wider flex items-center gap-1">
              <Sparkles className="w-3.5 h-3.5" /> Featured Premiere
            </span>
            <span className="px-3 py-1 rounded-full bg-cyan-500/20 text-cyan-300 border border-cyan-500/30 text-xs font-semibold flex items-center gap-1">
              <Snowflake className="w-3.5 h-3.5 text-cyan-400" /> AC / Non-AC Screens
            </span>
            <span className="px-2.5 py-1 rounded-md bg-slate-800/90 text-slate-300 text-xs font-semibold">
              {current.ageRating}
            </span>
          </div>

          {/* Title */}
          <h1 className="text-3xl sm:text-5xl font-black text-white tracking-tight mb-2 leading-tight drop-shadow-md">
            {current.title}
          </h1>

          {/* Tagline */}
          <p className="text-rose-400 font-semibold text-sm sm:text-base italic mb-3">
            "{current.tagline}"
          </p>

          {/* Metadata Bar */}
          <div className="flex flex-wrap items-center gap-4 text-xs sm:text-sm text-slate-300 mb-4 font-medium">
            <div className="flex items-center gap-1 text-amber-400 font-bold">
              <Star className="w-4 h-4 fill-amber-400" />
              <span>{current.rating}</span>
              <span className="text-slate-400 font-normal">({current.reviewsCount})</span>
            </div>
            <span>•</span>
            <div className="flex items-center gap-1 text-slate-300">
              <Clock className="w-4 h-4 text-slate-400" />
              <span>{current.duration}</span>
            </div>
            <span>•</span>
            <span className="px-2 py-0.5 rounded bg-slate-800/80 text-rose-300 font-medium">
              {current.genre}
            </span>
            <span>•</span>
            <span className="text-slate-300">{current.language}</span>
          </div>

          {/* Description */}
          <p className="text-slate-300 text-sm line-clamp-2 sm:line-clamp-3 mb-6 max-w-xl leading-relaxed">
            {current.description}
          </p>

          {/* Action Buttons */}
          <div className="flex flex-wrap items-center gap-4">
            <button
              onClick={() => onSelectMovie(current)}
              className="bg-gradient-to-r from-rose-600 via-pink-600 to-amber-500 hover:from-rose-500 hover:to-amber-400 text-white font-extrabold px-6 py-3.5 rounded-xl shadow-xl shadow-rose-600/30 flex items-center gap-2 transition duration-200 active:scale-95 group"
            >
              <span>BOOK TICKETS NOW</span>
              <ChevronRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </button>

            <button
              onClick={() => onPlayTrailer(current.trailerUrl)}
              className="glass-panel hover:bg-slate-800/80 text-slate-200 font-semibold px-5 py-3.5 rounded-xl border border-slate-700/80 flex items-center gap-2 transition active:scale-95"
            >
              <Play className="w-4 h-4 text-rose-500 fill-rose-500" />
              <span>Watch Trailer</span>
            </button>
          </div>

        </div>
      </div>

      {/* Carousel Selector dots */}
      <div className="absolute right-6 bottom-6 flex items-center gap-2 z-10">
        {featured.map((_, idx) => (
          <button
            key={idx}
            onClick={() => setCurrentIndex(idx)}
            className={`h-2.5 rounded-full transition-all duration-300 ${
              idx === currentIndex ? 'w-8 bg-rose-500' : 'w-2.5 bg-slate-700 hover:bg-slate-500'
            }`}
            aria-label={`Go to slide ${idx + 1}`}
          />
        ))}
      </div>

    </div>
  );
}
