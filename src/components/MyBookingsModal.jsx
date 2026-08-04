import React from 'react';
import { X, Ticket, Calendar, Clock, MapPin, Snowflake, Wind, Trash2, ChevronRight, Eye } from 'lucide-react';

export default function MyBookingsModal({ bookings, onClose, onViewReceipt, onDeleteBooking }) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/85 backdrop-blur-md overflow-y-auto">
      <div className="relative w-full max-w-3xl bg-slate-900 rounded-3xl border border-slate-800 shadow-2xl overflow-hidden my-auto max-h-[90vh] flex flex-col">
        
        {/* Header */}
        <div className="px-6 py-4 border-b border-slate-800 bg-slate-950/90 flex items-center justify-between shrink-0">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-rose-600/20 text-rose-500 border border-rose-500/30 flex items-center justify-center">
              <Ticket className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-extrabold text-white text-base">My Customer Bookings & Receipts</h3>
              <p className="text-xs text-slate-400">Total {bookings.length} ticket receipt(s) stored in your session</p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-2 rounded-xl bg-slate-800 text-slate-400 hover:text-white hover:bg-slate-700 transition"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content */}
        <div className="p-6 overflow-y-auto flex-1 space-y-4">
          {bookings.length === 0 ? (
            <div className="text-center py-16 bg-slate-950/60 rounded-2xl border border-slate-800">
              <Ticket className="w-12 h-12 text-slate-600 mx-auto mb-3" />
              <h4 className="font-bold text-slate-300">No Bookings Yet</h4>
              <p className="text-xs text-slate-500 mt-1">Book movie tickets to view your digital receipts here.</p>
            </div>
          ) : (
            bookings.map((b, idx) => (
              <div
                key={b.bookingNo || idx}
                className="p-5 rounded-2xl bg-slate-950/80 border border-slate-800/80 hover:border-rose-500/40 transition flex flex-col md:flex-row items-start md:items-center justify-between gap-4 group"
              >
                {/* Poster & Info */}
                <div className="flex items-center gap-4">
                  <img
                    src={b.poster}
                    alt={b.movieTitle}
                    className="w-16 h-20 object-cover rounded-xl border border-slate-800 shadow"
                  />
                  <div>
                    <div className="flex items-center gap-2 mb-1">
                      <span className="font-mono font-bold text-xs text-amber-400 bg-amber-400/10 px-2 py-0.5 rounded border border-amber-400/20">
                        {b.bookingNo}
                      </span>
                      {b.isAC ? (
                        <span className="px-2 py-0.5 rounded bg-cyan-950 text-cyan-300 border border-cyan-500/40 text-[10px] font-bold flex items-center gap-1">
                          <Snowflake className="w-3 h-3" /> AC Screen
                        </span>
                      ) : (
                        <span className="px-2 py-0.5 rounded bg-amber-950 text-amber-300 border border-amber-500/40 text-[10px] font-bold flex items-center gap-1">
                          <Wind className="w-3 h-3" /> Non-AC Screen
                        </span>
                      )}
                    </div>

                    <h4 className="font-extrabold text-white text-base leading-snug group-hover:text-rose-400 transition-colors">
                      {b.movieTitle}
                    </h4>

                    <div className="flex flex-wrap items-center gap-3 text-xs text-slate-400 mt-1 font-medium">
                      <span>Customer: <strong className="text-slate-200">{b.customerName}</strong></span>
                      <span>•</span>
                      <span>Seats: <strong className="text-rose-400">{b.seats?.join(', ')}</strong></span>
                      <span>•</span>
                      <span>{b.date} @ {b.time}</span>
                    </div>
                  </div>
                </div>

                {/* Actions & Price */}
                <div className="flex items-center justify-between md:justify-end w-full md:w-auto gap-4 pt-3 md:pt-0 border-t md:border-t-0 border-slate-800">
                  <div className="text-left md:text-right">
                    <span className="text-[10px] text-slate-500 uppercase font-bold block">Total Paid</span>
                    <span className="text-base font-black text-white">${b.pricing?.totalAmount?.toFixed(2)}</span>
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => onViewReceipt(b)}
                      className="px-4 py-2 rounded-xl bg-rose-600 hover:bg-rose-500 text-white text-xs font-bold flex items-center gap-1.5 shadow transition"
                    >
                      <Eye className="w-3.5 h-3.5" /> View Receipt
                    </button>

                    <button
                      onClick={() => onDeleteBooking(b.bookingNo)}
                      className="p-2 rounded-xl bg-slate-800 text-slate-400 hover:text-rose-400 hover:bg-slate-700 transition"
                      title="Delete Receipt"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>

              </div>
            ))
          )}
        </div>

      </div>
    </div>
  );
}
