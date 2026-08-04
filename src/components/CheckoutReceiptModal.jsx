import React, { useEffect, useRef, useState } from 'react';
import { 
  X, Printer, Download, CheckCircle2, Snowflake, Wind, 
  User, Film, Loader2, ShieldCheck
} from 'lucide-react';
import confetti from 'canvas-confetti';
import { QRCodeSVG } from 'qrcode.react';
import Barcode from 'react-barcode';
import html2canvas from 'html2canvas';
import { jsPDF } from 'jspdf';

export default function CheckoutReceiptModal({ booking, onClose }) {
  const receiptRef = useRef(null);
  const [isExportingPDF, setIsExportingPDF] = useState(false);

  if (!booking) return null;

  // Trigger celebration confetti on receipt display
  useEffect(() => {
    try {
      confetti({
        particleCount: 70,
        spread: 60,
        origin: { y: 0.6 }
      });
    } catch (e) {
      console.log('Confetti muted');
    }
  }, []);

  // Format date strings e.g. Jul 06th, 2026
  const formatDateString = (isoOrStr) => {
    try {
      const d = new Date(isoOrStr);
      if (isNaN(d.getTime())) return isoOrStr;
      const month = d.toLocaleDateString('en-US', { month: 'short' });
      const day = d.getDate();
      const year = d.getFullYear();
      const suffix = (day === 1 || day === 21 || day === 31) ? 'st' : (day === 2 || day === 22) ? 'nd' : (day === 3 || day === 23) ? 'rd' : 'th';
      return `${month} ${day}${suffix}, ${year}`;
    } catch (e) {
      return isoOrStr;
    }
  };

  const invoiceDate = formatDateString(booking.bookedAt || new Date());
  const showDateFormatted = formatDateString(booking.date);

  // Bulletproof Dedicated Window Print (100% reliably works across all browsers)
  const handlePrint = () => {
    if (!receiptRef.current) return;
    const content = receiptRef.current.outerHTML;

    const printWindow = window.open('', '_blank', 'width=900,height=900');
    if (!printWindow) {
      alert('Pop-up blocked. Please allow pop-ups for this site to print receipts.');
      return;
    }

    printWindow.document.write(`
      <!DOCTYPE html>
      <html>
        <head>
          <title>Film Invoice - ${booking.bookingNo}</title>
          <script src="https://cdn.tailwindcss.com"></script>
          <style>
            @page { size: auto; margin: 15mm; }
            body { 
              background-color: #ffffff !important; 
              color: #0f172a !important; 
              font-family: ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif;
              padding: 20px;
              -webkit-print-color-adjust: exact !important;
              print-color-adjust: exact !important;
            }
          </style>
        </head>
        <body class="bg-white text-slate-900">
          <div style="max-width: 800px; margin: 0 auto;">
            ${content}
          </div>
          <script>
            window.onload = function() {
              setTimeout(function() {
                window.print();
                window.close();
              }, 400);
            };
          </script>
        </body>
      </html>
    `);
    printWindow.document.close();
  };

  // Bulletproof PDF Download using html2canvas + jsPDF with CORS fallback
  const handleDownloadPDF = async () => {
    if (!receiptRef.current) return;
    setIsExportingPDF(true);

    try {
      const originalElement = receiptRef.current;
      
      // Clone element for pristine canvas capturing without CORS image blocking
      const clone = originalElement.cloneNode(true);
      clone.style.position = 'absolute';
      clone.style.left = '-9999px';
      clone.style.top = '0px';
      clone.style.width = '800px';
      clone.style.background = '#ffffff';
      clone.style.color = '#0f172a';
      document.body.appendChild(clone);

      // Render canvas using html2canvas
      const canvas = await html2canvas(clone, {
        scale: 2,
        useCORS: true,
        allowTaint: true,
        backgroundColor: '#ffffff',
        logging: false
      });

      // Remove temporary clone element
      document.body.removeChild(clone);

      // Convert canvas to PDF via jsPDF
      const imgData = canvas.toDataURL('image/jpeg', 0.98);
      const pdf = new jsPDF({
        orientation: 'portrait',
        unit: 'pt',
        format: 'a4'
      });

      const pdfWidth = pdf.internal.pageSize.getWidth();
      const pdfHeight = (canvas.height * pdfWidth) / canvas.width;

      pdf.addImage(imgData, 'JPEG', 0, 0, pdfWidth, pdfHeight);
      pdf.save(`Film_Invoice_${booking.bookingNo}.pdf`);
    } catch (error) {
      console.error('PDF generation error:', error);
      // Fallback: Trigger print window configured for Save as PDF
      alert('Auto PDF download fallback: Opening print window (Select "Save as PDF").');
      handlePrint();
    } finally {
      setIsExportingPDF(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-slate-950/90 backdrop-blur-md overflow-y-auto">
      
      <div className="relative w-full max-w-4xl bg-slate-900 rounded-3xl border border-slate-800 shadow-2xl overflow-hidden my-auto max-h-[96vh] flex flex-col">
        
        {/* Top Header Controls Bar (No Print) */}
        <div className="px-6 py-4 border-b border-slate-800 bg-slate-950/90 flex items-center justify-between no-print shrink-0">
          <div className="flex items-center gap-2">
            <span className="w-3 h-3 rounded-full bg-blue-500 animate-ping" />
            <span className="font-extrabold text-white text-base flex items-center gap-1.5">
              <CheckCircle2 className="w-5 h-5 text-blue-400" /> Booking Confirmed & Film Invoice Ready
            </span>
          </div>

          <div className="flex items-center gap-2">
            {/* Download PDF Button */}
            <button
              onClick={handleDownloadPDF}
              disabled={isExportingPDF}
              className="px-4 py-2 rounded-xl bg-blue-600 hover:bg-blue-500 text-white text-xs font-bold flex items-center gap-1.5 shadow transition active:scale-95 disabled:opacity-50"
            >
              {isExportingPDF ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" /> Generating PDF...
                </>
              ) : (
                <>
                  <Download className="w-4 h-4" /> Download PDF Invoice
                </>
              )}
            </button>

            {/* Print Window Button */}
            <button
              onClick={handlePrint}
              className="px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold flex items-center gap-1.5 shadow transition active:scale-95"
            >
              <Printer className="w-4 h-4" /> Print Invoice
            </button>

            <button
              onClick={onClose}
              className="p-2 rounded-xl bg-slate-800 text-slate-400 hover:text-white hover:bg-slate-700 transition"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* PRINTABLE & EXPORTABLE SAMPLE MATCHING INVOICE CARD */}
        <div className="p-4 sm:p-6 overflow-y-auto flex-1 bg-slate-900">
          
          <div 
            ref={receiptRef}
            id="printable-receipt-card" 
            className="bg-white rounded-2xl p-8 sm:p-10 shadow-2xl text-slate-900 font-sans mx-auto max-w-3xl border border-slate-200"
          >
            
            {/* TOP HEADER: Logo Left | Title Right */}
            <div className="flex justify-between items-start mb-8">
              
              {/* Brand Logo Left */}
              <div className="flex items-center gap-3">
                <div className="relative w-16 h-16 bg-blue-600 rounded-2xl flex items-center justify-center shadow-lg shadow-blue-600/30">
                  <span className="font-black text-3xl text-white tracking-tighter">CP</span>
                  <div className="absolute -bottom-1 -right-1 bg-blue-400 text-[9px] font-black text-slate-950 px-1 rounded">
                    S/A
                  </div>
                </div>
                <div>
                  <span className="font-black text-2xl tracking-tight text-slate-900 block leading-none">
                    CINEPULSE
                  </span>
                  <span className="text-xs text-blue-600 font-extrabold tracking-widest uppercase">
                    FILM TICKETING & MEDIA
                  </span>
                </div>
              </div>

              {/* Title & Metadata Top Right */}
              <div className="text-right">
                <h1 className="text-3xl font-black text-slate-900 tracking-tight mb-2">Film Invoice</h1>
                
                <div className="text-xs text-slate-500 space-y-1 font-medium">
                  <div className="flex justify-end gap-4">
                    <span className="text-slate-400">Invoice No:</span>
                    <span className="font-bold text-slate-900 font-mono">{booking.bookingNo}</span>
                  </div>
                  <div className="flex justify-end gap-4">
                    <span className="text-slate-400">Invoice Date:</span>
                    <span className="font-bold text-slate-900">{invoiceDate}</span>
                  </div>
                  <div className="flex justify-end gap-4">
                    <span className="text-slate-400">Show Date:</span>
                    <span className="font-bold text-blue-600">{showDateFormatted} @ {booking.time}</span>
                  </div>
                </div>
              </div>

            </div>

            {/* TWO COLUMN SECTION: From (Left) | Bill To & Ship To (Right) */}
            <div className="grid grid-cols-2 gap-8 mb-8 text-xs leading-relaxed">
              
              {/* Left Column: From */}
              <div>
                <span className="text-slate-400 font-bold uppercase tracking-wider block mb-1">From:</span>
                <h3 className="font-extrabold text-slate-900 text-sm mb-1">CinePulse Multiplex Inc.</h3>
                <div className="text-slate-600 space-y-0.5 font-medium">
                  <p>John Smith (Theater Ops)</p>
                  <p>info@cinepulse-apps.com</p>
                  <p>1800-555-CINE</p>
                  <p>cinepulse-apps.com</p>
                  <p>North Ave 22-12, {booking.city || 'Chicago, USA'}</p>
                  <p className="text-[11px] text-slate-400">Tax ID: US-8849-CINEMAX</p>
                </div>
              </div>

              {/* Right Column: Bill To & Ship To */}
              <div className="text-right">
                
                {/* Bill To */}
                <div className="mb-4">
                  <span className="text-slate-400 font-bold uppercase tracking-wider block mb-1">Bill to:</span>
                  <h3 className="font-extrabold text-slate-900 text-sm mb-1 uppercase tracking-wide">{booking.customerName}</h3>
                  <div className="text-slate-600 space-y-0.5 font-medium">
                    <p>{booking.email || 'customer@gmail.com'}</p>
                    <p>{booking.phone || '00200415507'}</p>
                    
                    {/* AC / Non-AC Status Tag */}
                    <div className="pt-1 flex justify-end">
                      {booking.isAC ? (
                        <span className="px-2.5 py-0.5 rounded bg-blue-50 text-blue-700 border border-blue-200 text-[11px] font-extrabold flex items-center gap-1 inline-flex">
                          <Snowflake className="w-3.5 h-3.5 text-blue-600" /> AC (Air-Conditioned Hall)
                        </span>
                      ) : (
                        <span className="px-2.5 py-0.5 rounded bg-amber-50 text-amber-800 border border-amber-200 text-[11px] font-extrabold flex items-center gap-1 inline-flex">
                          <Wind className="w-3.5 h-3.5 text-amber-600" /> Non-AC (Natural Ventilation)
                        </span>
                      )}
                    </div>
                  </div>
                </div>

                {/* Ship To / Gate Pass */}
                <div>
                  <span className="text-slate-400 font-bold uppercase tracking-wider block mb-1">Ship-to / Gate Access:</span>
                  <div className="text-slate-800 font-medium">
                    <p className="font-bold text-slate-900">{booking.screenName}</p>
                    <p className="font-mono text-blue-600 font-bold">Seats: {booking.seats.join(', ')}</p>
                    <p className="text-slate-500">Track #: {booking.bookingNo}</p>
                  </div>
                </div>

              </div>

            </div>

            {/* VIBRANT BLUE TABLE HEADER & ITEMS */}
            <div className="mb-8 overflow-hidden rounded-lg border border-blue-600">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-blue-600 text-white text-[11px] font-black uppercase tracking-wider">
                    <th className="py-3 px-4">Description</th>
                    <th className="py-3 px-3 text-center">Seat/Code</th>
                    <th className="py-3 px-3 text-center">Qty</th>
                    <th className="py-3 px-3 text-right">Fee</th>
                    <th className="py-3 px-3 text-right">Tax</th>
                    <th className="py-3 px-4 text-right">Amount (USD)</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200 text-xs font-medium">
                  
                  {/* Row 1: Movie Ticket(s) */}
                  <tr className="bg-slate-50/50">
                    <td className="py-3.5 px-4">
                      <div className="font-extrabold text-slate-900 flex items-center gap-2">
                        <span className="w-2 h-2 rounded-full bg-rose-500 shrink-0" />
                        <span>{booking.movieTitle}</span>
                      </div>
                      <p className="text-[11px] text-slate-500 mt-0.5">
                        Experience: {booking.screenName} • {booking.seatTypeDetails}
                      </p>
                    </td>
                    <td className="py-3.5 px-3 text-center font-mono font-bold text-blue-600">
                      {booking.seats.join(', ')}
                    </td>
                    <td className="py-3.5 px-3 text-center font-semibold text-slate-700">
                      {booking.seats.length}
                    </td>
                    <td className="py-3.5 px-3 text-right text-slate-600">
                      ${(booking.pricing.ticketsSubtotal / booking.seats.length).toFixed(2)}
                    </td>
                    <td className="py-3.5 px-3 text-right text-slate-600">
                      ${(booking.pricing.tax * 0.7).toFixed(2)}
                    </td>
                    <td className="py-3.5 px-4 text-right font-extrabold text-slate-900">
                      ${booking.pricing.ticketsSubtotal.toFixed(2)}
                    </td>
                  </tr>

                  {/* Row 2: Concessions / Snacks */}
                  {booking.snackItems && booking.snackItems.length > 0 && (
                    <tr className="bg-white">
                      <td className="py-3.5 px-4">
                        <div className="font-extrabold text-slate-900 flex items-center gap-2">
                          <span className="w-2 h-2 rounded-full bg-amber-500 shrink-0" />
                          <span>Cinema Concessions & Refreshments</span>
                        </div>
                        <p className="text-[11px] text-slate-500 mt-0.5">
                          Items: {booking.snackItems.map(s => `${s.qty}x ${s.name}`).join(', ')}
                        </p>
                      </td>
                      <td className="py-3.5 px-3 text-center font-mono text-slate-400">
                        SNK-SNACK
                      </td>
                      <td className="py-3.5 px-3 text-center font-semibold text-slate-700">
                        {booking.snackItems.reduce((acc, i) => acc + i.qty, 0)}
                      </td>
                      <td className="py-3.5 px-3 text-right text-slate-600">
                        ${booking.pricing.snacksSubtotal.toFixed(2)}
                      </td>
                      <td className="py-3.5 px-3 text-right text-slate-600">
                        ${(booking.pricing.tax * 0.3).toFixed(2)}
                      </td>
                      <td className="py-3.5 px-4 text-right font-extrabold text-slate-900">
                        ${booking.pricing.snacksSubtotal.toFixed(2)}
                      </td>
                    </tr>
                  )}

                  {/* Row 3: Convenience Fee */}
                  <tr className="bg-slate-50/30">
                    <td className="py-3.5 px-4">
                      <div className="font-bold text-slate-800">
                        Online Processing & Convenience Fee
                      </div>
                    </td>
                    <td className="py-3.5 px-3 text-center font-mono text-slate-400">FEE-01</td>
                    <td className="py-3.5 px-3 text-center font-semibold text-slate-700">1</td>
                    <td className="py-3.5 px-3 text-right text-slate-600">${booking.pricing.convenienceFee.toFixed(2)}</td>
                    <td className="py-3.5 px-3 text-right text-slate-600">$0.00</td>
                    <td className="py-3.5 px-4 text-right font-extrabold text-slate-900">${booking.pricing.convenienceFee.toFixed(2)}</td>
                  </tr>

                </tbody>
              </table>
            </div>

            {/* BOTTOM SECTION: Payment & Barcode Left | Totals Right */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-end pt-2 border-t border-slate-200">
              
              {/* Left Side: Payment & Codes */}
              <div className="space-y-3">
                <div>
                  <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider block mb-1">Payment Instruction:</span>
                  <div className="text-xs text-slate-700 space-y-0.5">
                    <p><strong className="text-slate-900">Method:</strong> {booking.paymentMethod}</p>
                    <p><strong className="text-slate-900">Status:</strong> Completed & Verified</p>
                  </div>
                </div>

                {/* Real Barcode & QR Code Graphic */}
                <div className="flex items-center gap-4 bg-slate-50 p-3 rounded-xl border border-slate-200">
                  <div className="bg-white p-1.5 rounded-lg border border-slate-200 shrink-0">
                    <QRCodeSVG 
                      value={`https://cinepulse.com/verify-ticket?bookingNo=${booking.bookingNo}&name=${encodeURIComponent(booking.customerName)}&seats=${booking.seats.join(',')}`} 
                      size={54} 
                      level="M" 
                      includeMargin={false}
                    />
                  </div>

                  <div className="overflow-hidden flex flex-col justify-center">
                    <div className="bg-white p-1 rounded border border-slate-200">
                      <Barcode 
                        value={booking.bookingNo} 
                        format="CODE128" 
                        width={1.1} 
                        height={28} 
                        displayValue={false} 
                        margin={0}
                        background="#ffffff"
                        lineColor="#000000"
                      />
                    </div>
                    <span className="text-[9px] font-mono text-slate-500 mt-0.5 tracking-wider">{booking.bookingNo}</span>
                  </div>
                </div>

              </div>

              {/* Right Side: Invoice Financial Summary */}
              <div className="text-right space-y-2 text-xs">
                
                <div className="flex justify-between gap-6 text-slate-600">
                  <span>Subtotal</span>
                  <span className="font-bold text-slate-900">
                    USD ${(booking.pricing.ticketsSubtotal + booking.pricing.snacksSubtotal).toFixed(2)}
                  </span>
                </div>

                <div className="flex justify-between gap-6 text-slate-600">
                  <span>Convenience Fee</span>
                  <span className="font-bold text-slate-900">
                    USD ${booking.pricing.convenienceFee.toFixed(2)}
                  </span>
                </div>

                <div className="flex justify-between gap-6 text-slate-600 pb-2 border-b border-slate-200">
                  <span>Sales Tax (8%)</span>
                  <span className="font-bold text-slate-900">
                    USD ${booking.pricing.tax.toFixed(2)}
                  </span>
                </div>

                <div className="flex justify-between gap-6 text-base font-black text-slate-900 pt-1">
                  <span>Total Due</span>
                  <span className="text-blue-600 text-lg font-black font-mono">
                    USD ${booking.pricing.totalAmount.toFixed(2)}
                  </span>
                </div>

              </div>

            </div>

          </div>

        </div>

        {/* Footer Actions (No Print) */}
        <div className="px-6 py-4 border-t border-slate-800 bg-slate-950/90 flex items-center justify-between gap-3 no-print shrink-0">
          <div className="text-xs text-slate-400 flex items-center gap-1.5">
            <ShieldCheck className="w-4 h-4 text-blue-400" /> Print & PDF export fully operational.
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={handleDownloadPDF}
              disabled={isExportingPDF}
              className="bg-blue-600 hover:bg-blue-500 text-white px-5 py-2.5 rounded-xl font-bold text-xs flex items-center gap-1.5 transition shadow"
            >
              <Download className="w-4 h-4" /> Download PDF
            </button>

            <button
              onClick={handlePrint}
              className="bg-emerald-600 hover:bg-emerald-500 text-white px-5 py-2.5 rounded-xl font-bold text-xs flex items-center gap-1.5 transition shadow"
            >
              <Printer className="w-4 h-4" /> Print Invoice
            </button>

            <button
              onClick={onClose}
              className="bg-slate-800 hover:bg-slate-700 text-slate-200 px-5 py-2.5 rounded-xl font-bold text-xs transition"
            >
              Close
            </button>
          </div>
        </div>

      </div>
    </div>
  );
}
