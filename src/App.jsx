import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import HeroBanner from './components/HeroBanner';
import MovieGrid from './components/MovieGrid';
import BookingModal from './components/BookingModal';
import CheckoutReceiptModal from './components/CheckoutReceiptModal';
import MyBookingsModal from './components/MyBookingsModal';
import TrailerModal from './components/TrailerModal';
import { MOVIES, CITIES, INITIAL_BOOKINGS } from './data/moviesData';
import { Sparkles, ShieldCheck, Film, Snowflake, Wind, Heart } from 'lucide-react';

export default function App() {
  const [selectedCity, setSelectedCity] = useState(CITIES[0]);
  const [searchQuery, setSearchQuery] = useState('');
  
  // Modals state
  const [selectedMovieForBooking, setSelectedMovieForBooking] = useState(null);
  const [activeReceipt, setActiveReceipt] = useState(null);
  const [activeTrailerUrl, setActiveTrailerUrl] = useState(null);
  const [showMyBookings, setShowMyBookings] = useState(false);

  // Bookings list state with localStorage persistence
  const [bookings, setBookings] = useState(() => {
    try {
      const saved = localStorage.getItem('cinepulse_bookings');
      return saved ? JSON.parse(saved) : INITIAL_BOOKINGS;
    } catch (e) {
      return INITIAL_BOOKINGS;
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem('cinepulse_bookings', JSON.stringify(bookings));
    } catch (e) {
      console.error('Could not save to localStorage', e);
    }
  }, [bookings]);

  // Handle opening booking modal for a movie
  const handleSelectMovie = (movie) => {
    setSelectedMovieForBooking(movie);
  };

  // Handle completed checkout receipt creation
  const handleCheckoutComplete = (newBooking) => {
    // Add to bookings list
    setBookings(prev => [newBooking, ...prev]);
    // Close booking modal
    setSelectedMovieForBooking(null);
    // Show instant receipt modal
    setActiveReceipt(newBooking);
  };

  // Delete booking receipt
  const handleDeleteBooking = (bookingNo) => {
    setBookings(prev => prev.filter(b => b.bookingNo !== bookingNo));
  };

  return (
    <div className="min-h-screen flex flex-col font-sans">
      
      {/* Top Navbar */}
      <Navbar
        selectedCity={selectedCity}
        setSelectedCity={setSelectedCity}
        searchQuery={searchQuery}
        setSearchQuery={setSearchQuery}
        bookingsCount={bookings.length}
        onOpenMyBookings={() => setShowMyBookings(true)}
      />

      {/* Main Page Container */}
      <main className="flex-1 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 w-full">
        
        {/* Featured Hero Carousel Banner */}
        <HeroBanner
          movies={MOVIES}
          onSelectMovie={handleSelectMovie}
          onPlayTrailer={(url) => setActiveTrailerUrl(url)}
        />

        {/* Now Showing Movie Grid */}
        <MovieGrid
          movies={MOVIES}
          searchQuery={searchQuery}
          onSelectMovie={handleSelectMovie}
          onPlayTrailer={(url) => setActiveTrailerUrl(url)}
        />

        {/* Features / Experience Banner */}
        <section className="my-12 p-8 rounded-3xl glass-panel border border-slate-800 grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="flex items-start gap-4">
            <div className="w-12 h-12 rounded-2xl bg-cyan-500/20 text-cyan-400 border border-cyan-500/30 flex items-center justify-center shrink-0">
              <Snowflake className="w-6 h-6" />
            </div>
            <div>
              <h4 className="font-extrabold text-white text-base">AC & Non-AC Screen Choices</h4>
              <p className="text-xs text-slate-400 mt-1 leading-relaxed">Choose between full AC Recliner Luxury screens or classic budget Non-AC halls.</p>
            </div>
          </div>

          <div className="flex items-start gap-4">
            <div className="w-12 h-12 rounded-2xl bg-rose-500/20 text-rose-400 border border-rose-500/30 flex items-center justify-center shrink-0">
              <ShieldCheck className="w-6 h-6" />
            </div>
            <div>
              <h4 className="font-extrabold text-white text-base">Instant Digital Receipts</h4>
              <p className="text-xs text-slate-400 mt-1 leading-relaxed">Every checkout immediately generates a full receipt with booking number, seat codes, and QR barcode.</p>
            </div>
          </div>

          <div className="flex items-start gap-4">
            <div className="w-12 h-12 rounded-2xl bg-amber-500/20 text-amber-400 border border-amber-500/30 flex items-center justify-center shrink-0">
              <Sparkles className="w-6 h-6" />
            </div>
            <div>
              <h4 className="font-extrabold text-white text-base">Interactive Seat Matrix</h4>
              <p className="text-xs text-slate-400 mt-1 leading-relaxed">Live seat maps showing seat numbers, categories, and real-time total price calculation.</p>
            </div>
          </div>
        </section>

      </main>

      {/* Footer */}
      <footer className="w-full glass-panel border-t border-slate-800/80 py-8 text-center text-xs text-slate-400 mt-auto">
        <div className="max-w-7xl mx-auto px-4 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <Film className="w-5 h-5 text-rose-500" />
            <span className="font-extrabold text-white">CINEPULSE TICKETING</span>
          </div>
          <p>© 2026 Movie Ticket Booking Website. Customer Ticket & Receipt Management System.</p>
          <div className="flex items-center gap-4 text-slate-400">
            <span>Terms & Conditions</span>
            <span>•</span>
            <span>Privacy Policy</span>
          </div>
        </div>
      </footer>

      {/* MODALS */}

      {/* 1. Interactive Booking Flow Modal */}
      {selectedMovieForBooking && (
        <BookingModal
          movie={selectedMovieForBooking}
          selectedCity={selectedCity}
          onClose={() => setSelectedMovieForBooking(null)}
          onCheckoutComplete={handleCheckoutComplete}
        />
      )}

      {/* 2. Checkout Receipt Modal (Displays Booking No, Name, Seats, AC/Non-AC) */}
      {activeReceipt && (
        <CheckoutReceiptModal
          booking={activeReceipt}
          onClose={() => setActiveReceipt(null)}
        />
      )}

      {/* 3. My Bookings / Saved Receipts Drawer */}
      {showMyBookings && (
        <MyBookingsModal
          bookings={bookings}
          onClose={() => setShowMyBookings(false)}
          onViewReceipt={(receipt) => {
            setShowMyBookings(false);
            setActiveReceipt(receipt);
          }}
          onDeleteBooking={handleDeleteBooking}
        />
      )}

      {/* 4. Trailer Player Modal */}
      {activeTrailerUrl && (
        <TrailerModal
          trailerUrl={activeTrailerUrl}
          onClose={() => setActiveTrailerUrl(null)}
        />
      )}

    </div>
  );
}
