import React, { useState } from 'react';
import { Star, Clock, Sparkles, Snowflake, Wind, Film, Ticket } from 'lucide-react';
import { GENRES, SCREENS } from '../data/moviesData';

export default function MovieGrid({ movies, searchQuery, onSelectMovie, onPlayTrailer }) {
  const [selectedGenre, setSelectedGenre] = useState('All');

  // Filter movies by genre & search query
  const filteredMovies = movies.filter(movie => {
    const matchesGenre = selectedGenre === 'All' || movie.genre === selectedGenre;
    const matchesSearch = 
      movie.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      movie.genre.toLowerCase().includes(searchQuery.toLowerCase()) ||
      movie.cast.some(c => c.toLowerCase().includes(searchQuery.toLowerCase()));
    return matchesGenre && matchesSearch;
  });

  return (
    <section className="mb-16">
      
      {/* Section Header & Genre Chips */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
        <div>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight flex items-center gap-2">
            <Film className="w-6 h-6 text-rose-500" />
            <span>Now Showing In Cinemas</span>
          </h2>
          <p className="text-slate-400 text-sm mt-1">Select a movie to choose your showtime, AC / Non-AC seats, and book tickets instantly.</p>
        </div>

        {/* Genre Filter Tabs */}
        <div className="flex items-center gap-2 overflow-x-auto pb-2 md:pb-0 no-scrollbar">
          {GENRES.map(genre => (
            <button
              key={genre}
              onClick={() => setSelectedGenre(genre)}
              className={`px-4 py-2 rounded-xl text-xs font-bold transition whitespace-nowrap ${
                selectedGenre === genre
                  ? 'bg-rose-600 text-white shadow-lg shadow-rose-600/30'
                  : 'bg-slate-900/90 text-slate-400 hover:text-slate-200 border border-slate-800'
              }`}
            >
              {genre}
            </button>
          ))}
        </div>
      </div>

      {/* Movies Grid */}
      {filteredMovies.length === 0 ? (
        <div className="text-center py-16 glass-panel rounded-3xl border border-slate-800">
          <Film className="w-12 h-12 text-slate-600 mx-auto mb-3" />
          <h3 className="text-lg font-bold text-slate-300">No movies found</h3>
          <p className="text-sm text-slate-500">Try adjusting your search or genre filter.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-3 gap-6 sm:gap-8">
          {filteredMovies.map(movie => {
            // Find which screens have AC vs Non-AC for this movie
            const screenObjs = movie.availableScreens.map(sId => SCREENS.find(s => s.id === sId));
            const hasAC = screenObjs.some(s => s?.isAC);
            const hasNonAC = screenObjs.some(s => !s?.isAC);

            return (
              <div
                key={movie.id}
                className="group relative rounded-2xl glass-card border border-slate-800/80 overflow-hidden hover:border-rose-500/50 hover:shadow-2xl hover:shadow-rose-950/40 transition-all duration-300 flex flex-col justify-between"
              >
                <div>
                  {/* Poster Container */}
                  <div className="relative h-80 sm:h-96 w-full overflow-hidden bg-slate-900">
                    <img
                      src={movie.poster}
                      alt={movie.title}
                      className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/20 to-transparent" />

                    {/* Rating Badge */}
                    <div className="absolute top-3 left-3 flex items-center gap-1 bg-slate-950/80 backdrop-blur-md border border-slate-800 px-2.5 py-1 rounded-lg text-amber-400 text-xs font-bold shadow">
                      <Star className="w-3.5 h-3.5 fill-amber-400" />
                      <span>{movie.rating}</span>
                    </div>

                    {/* Age Rating & Duration */}
                    <div className="absolute top-3 right-3 flex items-center gap-1.5">
                      <span className="bg-rose-500/80 text-white font-extrabold text-[10px] px-2 py-0.5 rounded uppercase backdrop-blur-md">
                        {movie.ageRating}
                      </span>
                    </div>

                    {/* AC / Non-AC Indicator Badge */}
                    <div className="absolute bottom-3 left-3 right-3 flex flex-wrap items-center gap-1.5">
                      {hasAC && (
                        <span className="px-2.5 py-1 rounded-md bg-cyan-950/90 border border-cyan-500/40 text-cyan-300 text-[11px] font-semibold flex items-center gap-1 backdrop-blur-md shadow">
                          <Snowflake className="w-3 h-3 text-cyan-400" /> AC Screen
                        </span>
                      )}
                      {hasNonAC && (
                        <span className="px-2.5 py-1 rounded-md bg-amber-950/90 border border-amber-500/40 text-amber-300 text-[11px] font-semibold flex items-center gap-1 backdrop-blur-md shadow">
                          <Wind className="w-3 h-3 text-amber-400" /> Non-AC Screen
                        </span>
                      )}
                    </div>
                  </div>

                  {/* Card Content */}
                  <div className="p-5">
                    <div className="flex items-center justify-between gap-2 text-xs text-slate-400 mb-1">
                      <span className="font-semibold text-rose-400">{movie.genre}</span>
                      <span className="flex items-center gap-1 text-slate-400">
                        <Clock className="w-3.5 h-3.5" /> {movie.duration}
                      </span>
                    </div>

                    <h3 className="text-xl font-extrabold text-white mb-2 line-clamp-1 group-hover:text-rose-400 transition-colors">
                      {movie.title}
                    </h3>

                    <p className="text-xs text-slate-400 line-clamp-2 mb-4 leading-relaxed">
                      {movie.description}
                    </p>

                    <div className="text-xs text-slate-300 bg-slate-900/60 p-2.5 rounded-xl border border-slate-800/60 mb-4">
                      <span className="text-slate-400 font-semibold">Starring: </span>
                      <span>{movie.cast.join(', ')}</span>
                    </div>
                  </div>
                </div>

                {/* Footer & Booking Button */}
                <div className="p-5 pt-0 flex items-center justify-between border-t border-slate-800/60 pt-4 mt-auto">
                  <div>
                    <span className="text-[10px] text-slate-400 uppercase font-bold tracking-wider block">Starts from</span>
                    <span className="text-lg font-black text-white">${movie.basePrice}</span>
                  </div>

                  <button
                    onClick={() => onSelectMovie(movie)}
                    className="bg-gradient-to-r from-rose-600 to-pink-600 hover:from-rose-500 hover:to-pink-500 text-white font-extrabold px-5 py-2.5 rounded-xl text-xs tracking-wider flex items-center gap-2 shadow-lg shadow-rose-600/25 active:scale-95 transition duration-200"
                  >
                    <Ticket className="w-4 h-4" />
                    <span>BOOK NOW</span>
                  </button>
                </div>

              </div>
            );
          })}
        </div>
      )}

    </section>
  );
}
