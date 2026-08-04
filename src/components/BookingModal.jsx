import React, { useState } from 'react';
import { 
  X, Calendar, Clock, MapPin, Snowflake, Wind, Check, ChevronRight, 
  ChevronLeft, ShoppingBag, User, Mail, Phone, CreditCard, ShieldCheck, 
  Sparkles, Ticket, Info, CheckCircle2 
} from 'lucide-react';
import { SCREENS, SHOWTIMES, SNACKS, SEAT_TIERS } from '../data/moviesData';

export default function BookingModal({ movie, selectedCity, onClose, onCheckoutComplete }) {
  // Step state: 1 = Showtime & Screen, 2 = Seats, 3 = Snacks, 4 = Customer & Checkout
  const [step, setStep] = useState(1);

  // Form selections
  const [selectedDate, setSelectedDate] = useState(() => {
    const today = new Date();
    return today.toISOString().split('T')[0];
  });
  
  // Available screens for this movie
  const movieScreens = SCREENS.filter(s => movie.availableScreens.includes(s.id));
  const [selectedScreen, setSelectedScreen] = useState(movieScreens[0] || SCREENS[0]);
  const [selectedTime, setSelectedTime] = useState(SHOWTIMES[2]); // Default 4:30 PM

  // Seat selection: array of seat codes e.g. ['A4', 'A5']
  const [selectedSeats, setSelectedSeats] = useState(['A4', 'A5']);

  // Snack selections: { 'snk-1': 1, 'snk-3': 2 }
  const [selectedSnacks, setSelectedSnacks] = useState({ 'snk-1': 1 });

  // Customer checkout form
  const [customerName, setCustomerName] = useState('Alex Mercer');
  const [customerEmail, setCustomerEmail] = useState('alex.mercer@example.com');
  const [customerPhone, setCustomerPhone] = useState('+1 (555) 019-2834');
  const [paymentMethod, setPaymentMethod] = useState('Credit Card');

  // Dates options (Today, Tomorrow, Day + 2, Day + 3)
  const getDates = () => {
    const list = [];
    for (let i = 0; i < 4; i++) {
      const d = new Date();
      d.setDate(d.getDate() + i);
      const iso = d.toISOString().split('T')[0];
      const label = i === 0 ? 'Today' : i === 1 ? 'Tomorrow' : d.toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' });
      list.push({ iso, label });
    }
    return list;
  };
  const dateOptions = getDates();

  // Helper to determine seat category & price
  const getSeatInfo = (row) => {
    if (row === 'A' || row === 'B') {
      return { tier: SEAT_TIERS.RECLINER, price: movie.basePrice + 5 + selectedScreen.extraFee };
    } else if (row === 'C' || row === 'D') {
      return { tier: SEAT_TIERS.PRIME, price: movie.basePrice + 2 + selectedScreen.extraFee };
    } else {
      return { tier: SEAT_TIERS.CLASSIC, price: movie.basePrice + selectedScreen.extraFee };
    }
  };

  // Toggle seat selection
  const handleSeatClick = (seatCode) => {
    if (selectedSeats.includes(seatCode)) {
      setSelectedSeats(selectedSeats.filter(s => s !== seatCode));
    } else {
      if (selectedSeats.length >= 8) {
        alert('You can select up to 8 seats per booking.');
        return;
      }
      setSelectedSeats([...selectedSeats, seatCode]);
    }
  };

  // Calculate seat subtotal
  const calculateSeatSubtotal = () => {
    return selectedSeats.reduce((sum, seatCode) => {
      const row = seatCode.charAt(0);
      const info = getSeatInfo(row);
      return sum + info.price;
    }, 0);
  };

  // Calculate snack subtotal
  const calculateSnackSubtotal = () => {
    return Object.entries(selectedSnacks).reduce((sum, [snkId, qty]) => {
      const snk = SNACKS.find(s => s.id === snkId);
      return sum + (snk ? snk.price * qty : 0);
    }, 0);
  };

  const seatsSubtotal = calculateSeatSubtotal();
  const snacksSubtotal = calculateSnackSubtotal();
  const convenienceFee = selectedSeats.length > 0 ? 3.50 : 0.00;
  const tax = Number(((seatsSubtotal + snacksSubtotal) * 0.08).toFixed(2));
  const totalAmount = Number((seatsSubtotal + snacksSubtotal + convenienceFee + tax).toFixed(2));

  // Handle final checkout submit
  const handleCheckoutSubmit = (e) => {
    e.preventDefault();
    if (!customerName.trim()) {
      alert('Please enter your name for the booking receipt.');
      return;
    }
    if (selectedSeats.length === 0) {
      alert('Please select at least 1 seat.');
      return;
    }

    // Generate unique booking number
    const randomNum = Math.floor(100000 + Math.random() * 900000);
    const bookingNo = `CP-2026-${randomNum}`;

    // Collect snack items details
    const snackItems = Object.entries(selectedSnacks)
      .filter(([_, qty]) => qty > 0)
      .map(([snkId, qty]) => {
        const snk = SNACKS.find(s => s.id === snkId);
        return { name: snk.name, qty, price: snk.price };
      });

    // Determine seat type details string
    const rowsSelected = Array.from(new Set(selectedSeats.map(s => s.charAt(0))));
    const isRecliner = rowsSelected.some(r => r === 'A' || r === 'B');
    const seatTypeString = isRecliner ? 'AC Recliner Tiers' : selectedScreen.isAC ? 'AC Standard Tiers' : 'Non-AC Classic Tiers';

    const newBooking = {
      bookingNo,
      customerName: customerName.trim(),
      email: customerEmail.trim() || 'customer@cinepulse.com',
      phone: customerPhone.trim() || '+1 (555) 012-3456',
      movieTitle: movie.title,
      poster: movie.poster,
      screenName: selectedScreen.name,
      isAC: selectedScreen.isAC,
      acStatusText: selectedScreen.acLabel,
      environmentDetails: selectedScreen.environmentDescription,
      date: selectedDate,
      time: selectedTime,
      seats: selectedSeats.sort(),
      seatTypeDetails: `${seatTypeString} (Rows: ${rowsSelected.join(', ')})`,
      city: selectedCity,
      paymentMethod,
      snackItems,
      pricing: {
        ticketsSubtotal: seatsSubtotal,
        snacksSubtotal,
        convenienceFee,
        tax,
        totalAmount
      },
      bookedAt: new Date().toISOString()
    };

    onCheckoutComplete(newBooking);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-slate-950/85 backdrop-blur-md overflow-y-auto">
      <div className="relative w-full max-w-4xl bg-slate-900 rounded-3xl border border-slate-800 shadow-2xl overflow-hidden my-auto max-h-[92vh] flex flex-col">
        
        {/* Modal Header */}
        <div className="px-6 py-4 border-b border-slate-800 bg-slate-950/90 flex items-center justify-between shrink-0">
          <div className="flex items-center gap-3">
            <img src={movie.poster} alt={movie.title} className="w-10 h-12 object-cover rounded-lg shadow" />
            <div>
              <h3 className="font-extrabold text-white text-base leading-snug line-clamp-1">{movie.title}</h3>
              <p className="text-xs text-rose-400 font-semibold">{selectedCity}</p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            {/* Step progress pills */}
            <div className="hidden md:flex items-center gap-1.5 bg-slate-900 px-3 py-1.5 rounded-full border border-slate-800 text-xs">
              <span className={`px-2 py-0.5 rounded-full font-bold ${step === 1 ? 'bg-rose-600 text-white' : 'text-slate-500'}`}>1. Time</span>
              <span className="text-slate-700">›</span>
              <span className={`px-2 py-0.5 rounded-full font-bold ${step === 2 ? 'bg-rose-600 text-white' : 'text-slate-500'}`}>2. Seats</span>
              <span className="text-slate-700">›</span>
              <span className={`px-2 py-0.5 rounded-full font-bold ${step === 3 ? 'bg-rose-600 text-white' : 'text-slate-500'}`}>3. Snacks</span>
              <span className="text-slate-700">›</span>
              <span className={`px-2 py-0.5 rounded-full font-bold ${step === 4 ? 'bg-rose-600 text-white' : 'text-slate-500'}`}>4. Receipt Checkout</span>
            </div>

            <button
              onClick={onClose}
              className="p-2 rounded-xl bg-slate-800 text-slate-400 hover:text-white hover:bg-slate-700 transition"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Modal Body Container */}
        <div className="p-6 overflow-y-auto flex-1 text-slate-200">
          
          {/* STEP 1: Date, Showtime & Screen Selection (AC vs Non-AC) */}
          {step === 1 && (
            <div className="space-y-6 animate-fade-in">
              
              {/* 1. Date Picker */}
              <div>
                <label className="text-xs font-bold text-slate-400 uppercase tracking-wider block mb-3 flex items-center gap-1.5">
                  <Calendar className="w-4 h-4 text-rose-500" /> Select Show Date
                </label>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                  {dateOptions.map(opt => (
                    <button
                      key={opt.iso}
                      type="button"
                      onClick={() => setSelectedDate(opt.iso)}
                      className={`p-3 rounded-2xl border text-center transition font-semibold ${
                        selectedDate === opt.iso
                          ? 'bg-rose-600 border-rose-500 text-white shadow-lg shadow-rose-600/30'
                          : 'bg-slate-950/80 border-slate-800 text-slate-300 hover:border-slate-700'
                      }`}
                    >
                      <div className="text-xs opacity-80">{opt.label}</div>
                      <div className="text-sm font-extrabold mt-0.5">{opt.iso}</div>
                    </button>
                  ))}
                </div>
              </div>

              {/* 2. Screen Hall Selector with Prominent AC / Non-AC Badges */}
              <div>
                <label className="text-xs font-bold text-slate-400 uppercase tracking-wider block mb-3 flex items-center gap-1.5">
                  <Snowflake className="w-4 h-4 text-cyan-400" /> Select Screen & Experience (AC / Non-AC)
                </label>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {movieScreens.map(scr => {
                    const isSelected = selectedScreen.id === scr.id;
                    return (
                      <div
                        key={scr.id}
                        onClick={() => setSelectedScreen(scr)}
                        className={`cursor-pointer p-4 rounded-2xl border transition relative overflow-hidden flex flex-col justify-between ${
                          isSelected
                            ? 'bg-slate-800/90 border-rose-500 ring-2 ring-rose-500/50 shadow-xl'
                            : 'bg-slate-950/80 border-slate-800 hover:border-slate-700'
                        }`}
                      >
                        <div>
                          {/* AC or Non-AC Badge */}
                          <div className="flex items-center justify-between mb-2">
                            <span className="font-extrabold text-sm text-white">{scr.name}</span>
                            {scr.isAC ? (
                              <span className="px-2.5 py-0.5 rounded-full bg-cyan-950 border border-cyan-500/50 text-cyan-300 text-xs font-bold flex items-center gap-1">
                                <Snowflake className="w-3 h-3 text-cyan-400" /> AC
                              </span>
                            ) : (
                              <span className="px-2.5 py-0.5 rounded-full bg-amber-950 border border-amber-500/50 text-amber-300 text-xs font-bold flex items-center gap-1">
                                <Wind className="w-3 h-3 text-amber-400" /> Non-AC
                              </span>
                            )}
                          </div>

                          <p className="text-xs text-slate-400 mb-2">{scr.environmentDescription}</p>
                          <div className="text-[11px] text-slate-500 font-medium">Sound: {scr.sound}</div>
                        </div>

                        <div className="mt-3 pt-2 border-t border-slate-800 flex items-center justify-between text-xs">
                          <span className="text-rose-400 font-bold">Screen Type: {scr.type}</span>
                          {isSelected && <span className="text-rose-500 font-black flex items-center gap-1">Selected <CheckCircle2 className="w-3.5 h-3.5" /></span>}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* 3. Showtime Picker */}
              <div>
                <label className="text-xs font-bold text-slate-400 uppercase tracking-wider block mb-3 flex items-center gap-1.5">
                  <Clock className="w-4 h-4 text-rose-500" /> Select Showtime Slot
                </label>
                <div className="flex flex-wrap items-center gap-3">
                  {SHOWTIMES.map(t => (
                    <button
                      key={t}
                      type="button"
                      onClick={() => setSelectedTime(t)}
                      className={`px-5 py-3 rounded-xl border text-sm font-extrabold transition ${
                        selectedTime === t
                          ? 'bg-gradient-to-r from-rose-600 to-pink-600 border-rose-500 text-white shadow-lg shadow-rose-600/30'
                          : 'bg-slate-950/80 border-slate-800 text-slate-300 hover:border-slate-700'
                      }`}
                    >
                      {t}
                    </button>
                  ))}
                </div>
              </div>

            </div>
          )}

          {/* STEP 2: Interactive Seat Matrix */}
          {step === 2 && (
            <div className="space-y-6 animate-fade-in">
              
              {/* Theater Screen Curved Graphic */}
              <div className="w-full text-center">
                <div className="relative mx-auto w-3/4 h-8 screen-curve border-t-2 border-cyan-400/80 screen-glow flex items-center justify-center">
                  <span className="text-[11px] font-black uppercase tracking-widest text-cyan-300 drop-shadow">
                    CINEMA SCREEN THIS WAY
                  </span>
                </div>
                <p className="text-[11px] text-slate-500 mt-1">All eyes towards screen</p>
              </div>

              {/* Environment Indicator */}
              <div className="bg-slate-950/90 p-3 rounded-xl border border-slate-800 flex items-center justify-between text-xs">
                <div className="flex items-center gap-2">
                  <span className="font-bold text-white">{selectedScreen.name}</span>
                  {selectedScreen.isAC ? (
                    <span className="px-2 py-0.5 rounded bg-cyan-950 text-cyan-300 border border-cyan-500/40 text-[10px] font-bold flex items-center gap-1">
                      <Snowflake className="w-3 h-3" /> AC Climate Controlled
                    </span>
                  ) : (
                    <span className="px-2 py-0.5 rounded bg-amber-950 text-amber-300 border border-amber-500/40 text-[10px] font-bold flex items-center gap-1">
                      <Wind className="w-3 h-3" /> Non-AC Standard Hall
                    </span>
                  )}
                </div>
                <span className="text-slate-400">Selected Seats: <strong className="text-rose-400">{selectedSeats.join(', ') || 'None'}</strong></span>
              </div>

              {/* Seat Legend */}
              <div className="flex flex-wrap items-center justify-center gap-4 text-xs font-semibold text-slate-300 py-2 border-y border-slate-800">
                <div className="flex items-center gap-2">
                  <div className="w-4 h-4 rounded bg-purple-600 border border-purple-400" />
                  <span>AC Recliner (${movie.basePrice + 5 + selectedScreen.extraFee})</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-4 h-4 rounded bg-blue-600 border border-blue-400" />
                  <span>AC Prime (${movie.basePrice + 2 + selectedScreen.extraFee})</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-4 h-4 rounded bg-slate-700 border border-slate-500" />
                  <span>Classic (${movie.basePrice + selectedScreen.extraFee})</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-4 h-4 rounded bg-rose-600 ring-2 ring-rose-400" />
                  <span>Selected</span>
                </div>
              </div>

              {/* Seat Matrix Grid */}
              <div className="py-4 overflow-x-auto">
                <div className="min-w-[480px] flex flex-col items-center gap-2">
                  {selectedScreen.seatsRows.map(row => {
                    const info = getSeatInfo(row);
                    return (
                      <div key={row} className="flex items-center gap-2">
                        <span className="w-6 text-xs font-bold text-slate-400 text-center">{row}</span>
                        
                        <div className="flex items-center gap-1.5">
                          {Array.from({ length: selectedScreen.seatsCols }).map((_, cIdx) => {
                            const colNum = cIdx + 1;
                            const seatCode = `${row}${colNum}`;
                            const isSelected = selectedSeats.includes(seatCode);

                            return (
                              <button
                                key={seatCode}
                                type="button"
                                onClick={() => handleSeatClick(seatCode)}
                                className={`w-8 h-8 rounded-lg text-xs font-bold transition flex items-center justify-center border shadow-sm ${
                                  isSelected
                                    ? 'bg-rose-600 border-rose-400 text-white ring-2 ring-rose-400 scale-105'
                                    : `${info.tier.color} text-slate-100 hover:scale-105 opacity-90 hover:opacity-100`
                                }`}
                              >
                                {colNum}
                              </button>
                            );
                          })}
                        </div>

                        <span className="w-6 text-xs font-bold text-slate-400 text-center">{row}</span>
                      </div>
                    );
                  })}
                </div>
              </div>

            </div>
          )}

          {/* STEP 3: Snack Add-ons */}
          {step === 3 && (
            <div className="space-y-6 animate-fade-in">
              <div className="bg-slate-950/80 p-4 rounded-2xl border border-slate-800 flex items-center justify-between">
                <div>
                  <h4 className="font-extrabold text-white text-sm">Enhance Your Movie Experience</h4>
                  <p className="text-xs text-slate-400">Pre-order snacks and avoid long concession stand queues.</p>
                </div>
                <ShoppingBag className="w-6 h-6 text-rose-400" />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {SNACKS.map(snack => {
                  const qty = selectedSnacks[snack.id] || 0;
                  return (
                    <div
                      key={snack.id}
                      className="p-4 rounded-2xl bg-slate-950/90 border border-slate-800 flex items-center justify-between gap-3 hover:border-slate-700 transition"
                    >
                      <div className="flex items-center gap-3">
                        <span className="text-3xl">{snack.image}</span>
                        <div>
                          <div className="font-bold text-white text-sm">{snack.name}</div>
                          <div className="text-xs text-slate-400 line-clamp-1">{snack.description}</div>
                          <div className="text-xs font-extrabold text-rose-400 mt-1">${snack.price}.00</div>
                        </div>
                      </div>

                      {/* Quantity Controls */}
                      <div className="flex items-center gap-2 bg-slate-900 p-1.5 rounded-xl border border-slate-800">
                        <button
                          type="button"
                          onClick={() => {
                            const newQty = Math.max(0, qty - 1);
                            setSelectedSnacks({ ...selectedSnacks, [snack.id]: newQty });
                          }}
                          className="w-7 h-7 rounded-lg bg-slate-800 text-slate-300 hover:text-white flex items-center justify-center font-bold text-sm"
                        >
                          -
                        </button>
                        <span className="w-5 text-center font-bold text-sm text-white">{qty}</span>
                        <button
                          type="button"
                          onClick={() => {
                            setSelectedSnacks({ ...selectedSnacks, [snack.id]: qty + 1 });
                          }}
                          className="w-7 h-7 rounded-lg bg-rose-600 text-white flex items-center justify-center font-bold text-sm hover:bg-rose-500"
                        >
                          +
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* STEP 4: Customer Details & Checkout Form */}
          {step === 4 && (
            <form onSubmit={handleCheckoutSubmit} className="space-y-6 animate-fade-in">
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                
                {/* Customer Details Inputs */}
                <div className="space-y-4">
                  <h4 className="font-extrabold text-white text-sm border-b border-slate-800 pb-2 flex items-center gap-2">
                    <User className="w-4 h-4 text-rose-500" /> Customer Information
                  </h4>

                  <div>
                    <label className="text-xs font-bold text-slate-400 block mb-1">Customer Full Name *</label>
                    <div className="relative">
                      <User className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" />
                      <input
                        type="text"
                        required
                        placeholder="e.g. Alex Mercer"
                        value={customerName}
                        onChange={(e) => setCustomerName(e.target.value)}
                        className="w-full bg-slate-950 border border-slate-800 rounded-xl pl-9 pr-3 py-2.5 text-sm text-slate-100 placeholder-slate-600 focus:outline-none focus:border-rose-500"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="text-xs font-bold text-slate-400 block mb-1">Email Address</label>
                    <div className="relative">
                      <Mail className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" />
                      <input
                        type="email"
                        placeholder="alex@example.com"
                        value={customerEmail}
                        onChange={(e) => setCustomerEmail(e.target.value)}
                        className="w-full bg-slate-950 border border-slate-800 rounded-xl pl-9 pr-3 py-2.5 text-sm text-slate-100 placeholder-slate-600 focus:outline-none focus:border-rose-500"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="text-xs font-bold text-slate-400 block mb-1">Phone Number</label>
                    <div className="relative">
                      <Phone className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" />
                      <input
                        type="tel"
                        placeholder="+1 (555) 000-0000"
                        value={customerPhone}
                        onChange={(e) => setCustomerPhone(e.target.value)}
                        className="w-full bg-slate-950 border border-slate-800 rounded-xl pl-9 pr-3 py-2.5 text-sm text-slate-100 placeholder-slate-600 focus:outline-none focus:border-rose-500"
                      />
                    </div>
                  </div>

                  {/* Payment Method */}
                  <div>
                    <label className="text-xs font-bold text-slate-400 block mb-2">Payment Method</label>
                    <div className="grid grid-cols-2 gap-2">
                      {['Credit Card', 'Digital Wallet / UPI', 'Apple Pay', 'Net Banking'].map(pm => (
                        <button
                          key={pm}
                          type="button"
                          onClick={() => setPaymentMethod(pm)}
                          className={`p-2.5 rounded-xl border text-xs font-bold transition text-left ${
                            paymentMethod === pm
                              ? 'bg-rose-600 border-rose-500 text-white shadow'
                              : 'bg-slate-950 border-slate-800 text-slate-300 hover:border-slate-700'
                          }`}
                        >
                          {pm}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Summary Box */}
                <div className="bg-slate-950/90 p-5 rounded-2xl border border-slate-800 flex flex-col justify-between">
                  <div>
                    <h4 className="font-extrabold text-white text-sm border-b border-slate-800 pb-2 mb-3">
                      Booking Summary Preview
                    </h4>

                    <div className="space-y-2 text-xs text-slate-300">
                      <div className="flex justify-between">
                        <span className="text-slate-400">Movie:</span>
                        <span className="font-bold text-white text-right">{movie.title}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-slate-400">Screen:</span>
                        <span className="font-bold text-slate-200">{selectedScreen.name}</span>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="text-slate-400">Hall Environment:</span>
                        {selectedScreen.isAC ? (
                          <span className="px-2 py-0.5 bg-cyan-950 text-cyan-300 border border-cyan-500/40 rounded text-[10px] font-bold">
                            AC (Air Conditioned)
                          </span>
                        ) : (
                          <span className="px-2 py-0.5 bg-amber-950 text-amber-300 border border-amber-500/40 rounded text-[10px] font-bold">
                            Non-AC (Natural Ventilation)
                          </span>
                        )}
                      </div>
                      <div className="flex justify-between">
                        <span className="text-slate-400">Date & Showtime:</span>
                        <span className="font-bold text-slate-200">{selectedDate} @ {selectedTime}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-slate-400">Seats Selected ({selectedSeats.length}):</span>
                        <span className="font-bold text-rose-400">{selectedSeats.join(', ')}</span>
                      </div>
                    </div>

                    {/* Financial Breakdown */}
                    <div className="mt-4 pt-3 border-t border-slate-800 space-y-1.5 text-xs">
                      <div className="flex justify-between text-slate-400">
                        <span>Tickets Subtotal</span>
                        <span>${seatsSubtotal.toFixed(2)}</span>
                      </div>
                      {snacksSubtotal > 0 && (
                        <div className="flex justify-between text-slate-400">
                          <span>Snacks & Drinks</span>
                          <span>${snacksSubtotal.toFixed(2)}</span>
                        </div>
                      )}
                      <div className="flex justify-between text-slate-400">
                        <span>Convenience Fee</span>
                        <span>${convenienceFee.toFixed(2)}</span>
                      </div>
                      <div className="flex justify-between text-slate-400">
                        <span>Taxes (8%)</span>
                        <span>${tax.toFixed(2)}</span>
                      </div>
                      <div className="flex justify-between text-sm font-extrabold text-white pt-2 border-t border-slate-800">
                        <span>Total Amount Payable</span>
                        <span className="text-rose-400 text-base">${totalAmount.toFixed(2)}</span>
                      </div>
                    </div>
                  </div>

                  <div className="mt-4 pt-3 text-[11px] text-slate-500 flex items-center gap-1.5">
                    <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0" />
                    <span>Instant Digital Receipt & Ticket generation on confirmation.</span>
                  </div>
                </div>

              </div>

              {/* Submit Checkout Trigger */}
              <button
                type="submit"
                className="w-full bg-gradient-to-r from-rose-600 via-pink-600 to-amber-500 hover:from-rose-500 hover:to-amber-400 text-white font-extrabold py-4 rounded-2xl shadow-xl shadow-rose-600/30 flex items-center justify-center gap-2 text-base transition active:scale-98"
              >
                <Ticket className="w-5 h-5" />
                <span>CONFIRM & GENERATE RECEIPT (${totalAmount.toFixed(2)})</span>
              </button>

            </form>
          )}

        </div>

        {/* Modal Footer Controls (Next / Back) */}
        {step < 4 && (
          <div className="px-6 py-4 border-t border-slate-800 bg-slate-950/90 flex items-center justify-between shrink-0">
            {step > 1 ? (
              <button
                type="button"
                onClick={() => setStep(step - 1)}
                className="px-4 py-2.5 rounded-xl bg-slate-800 text-slate-300 hover:text-white text-xs font-bold flex items-center gap-1"
              >
                <ChevronLeft className="w-4 h-4" /> Back
              </button>
            ) : <div />}

            <div className="flex items-center gap-4">
              <div className="text-right">
                <span className="text-[10px] text-slate-400 block uppercase font-bold">Subtotal</span>
                <span className="text-base font-black text-white">${totalAmount.toFixed(2)}</span>
              </div>

              <button
                type="button"
                onClick={() => {
                  if (step === 2 && selectedSeats.length === 0) {
                    alert('Please select at least 1 seat to proceed.');
                    return;
                  }
                  setStep(step + 1);
                }}
                className="bg-rose-600 hover:bg-rose-500 text-white px-6 py-2.5 rounded-xl font-extrabold text-xs flex items-center gap-2 shadow-lg shadow-rose-600/25 active:scale-95 transition"
              >
                <span>Continue</span>
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}

      </div>
    </div>
  );
}
