import React, { useState } from 'react';
import { bookingsAPI, paymentsAPI } from '../../services/api';
import { Alert, StatusBadge, Loading } from '../../components/common/UIComponents';

const STEPS = ['PENDING', 'CONFIRMED', 'ACTIVE', 'COMPLETED'];

export default function TrackBookingPage() {
  const [bookingNumber, setBookingNumber] = useState('');
  const [booking, setBooking] = useState(null);
  const [payment, setPayment] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleTrack = async (e) => {
    e.preventDefault();
    if (!bookingNumber.trim()) return;
    setLoading(true); setError(''); setBooking(null); setPayment(null);
    try {
      const res = await bookingsAPI.track(bookingNumber.trim());
      if (res.success) {
        setBooking(res.data);
        // Also try to fetch payment info
        paymentsAPI.getByBooking(res.data.id)
          .then(pr => { if (pr.success) setPayment(pr.data); })
          .catch(() => { });
      } else {
        setError(res.message || 'Booking not found');
      }
    } catch (e) { setError(e.message); }
    finally { setLoading(false); }
  };

  // ✅ FIX: Backend returns pickupDate/returnDate as LocalDate (array or string)
  const fmt = (d) => {
    if (!d) return '—';
    // Handle both string "2025-01-01" and array [2025, 1, 1] formats from Jackson
    if (Array.isArray(d)) {
      const [yr, mo, day] = d;
      return new Date(yr, mo - 1, day).toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' });
    }
    return new Date(d).toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' });
  };

  const currency = (n) => `₹${Number(n || 0).toLocaleString('en-IN')}`;
  const stepIdx = booking ? STEPS.indexOf(booking.status) : -1;

  // ✅ FIX: Backend Booking model fields reference helper
  // Backend sends: bookingNumber, carId, pickupDate, returnDate, pickupLocation,
  //                dropoffLocation, totalDays, dailyRate, totalAmount, status,
  //                withDriver, driverCharge, discountAmount, carBrand, carModel (joined if present)

  return (
    <div className="page-container">
      <div className="page-header">
        <div>
          <h1 className="page-title">Track Booking</h1>
          <p className="page-subtitle">Enter your booking number to see live status</p>
        </div>
      </div>

      <div style={{ maxWidth: 640, margin: '0 auto' }}>
        <form onSubmit={handleTrack} style={{ background: 'var(--card-bg)', border: '1px solid var(--border)', borderRadius: 'var(--radius-lg)', padding: 28, boxShadow: 'var(--shadow-sm)', marginBottom: 24 }}>
          <label className="form-label">Booking Number</label>
          <div style={{ display: 'flex', gap: 10, marginTop: 4 }}>
            <input
              className="form-input"
              placeholder="e.g. BK-A1B2C3D4"
              value={bookingNumber}
              onChange={e => setBookingNumber(e.target.value.toUpperCase())}
              style={{ flex: 1, fontSize: 15, fontFamily: 'var(--font-mono)', letterSpacing: 1 }}
            />
            <button className="btn-primary" type="submit" disabled={loading} style={{ whiteSpace: 'nowrap' }}>
              {loading ? '...' : '🔍 Track'}
            </button>
          </div>
        </form>

        {error && <Alert type="error">{error}</Alert>}
        {loading && <Loading text="Fetching booking details..." />}

        {booking && (
          <div className="card">
            {/* Header */}
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 20 }}>
              <div>
                <div style={{ fontFamily: 'var(--font-mono)', fontSize: 13, color: 'var(--primary)', fontWeight: 700, background: 'var(--primary-light)', padding: '3px 10px', borderRadius: 6, display: 'inline-block', marginBottom: 6 }}>
                  {booking.bookingNumber}
                </div>
                {/* ✅ FIX: Backend sends `carBrand` + `carModel` (joined), fallback to carId */}
                <div style={{ fontFamily: 'var(--font-display)', fontSize: 20, fontWeight: 800, color: 'var(--text-primary)' }}>
                  {booking.carBrand
                    ? `${booking.carBrand} ${booking.carModel || ''}`
                    : `Car #${booking.carId}`}
                </div>
              </div>
              <StatusBadge status={booking.status} />
            </div>

            {/* Progress Bar */}
            {booking.status !== 'CANCELLED' && (
              <div style={{ marginBottom: 28 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', position: 'relative' }}>
                  {/* Connector line behind steps */}
                  <div style={{ position: 'absolute', top: 13, left: '7%', right: '7%', height: 3, background: 'var(--bg2)', borderRadius: 999, zIndex: 0 }}>
                    <div style={{
                      height: '100%', background: 'var(--primary)', borderRadius: 999,
                      width: stepIdx >= 0 ? `${(stepIdx / (STEPS.length - 1)) * 100}%` : '0%',
                      transition: 'width 0.5s ease'
                    }} />
                  </div>
                  {STEPS.map((step, i) => (
                    <div key={step} style={{ textAlign: 'center', flex: 1, zIndex: 1 }}>
                      <div style={{
                        width: 28, height: 28, borderRadius: '50%', margin: '0 auto 6px',
                        background: i <= stepIdx ? 'var(--primary)' : 'var(--card-bg)',
                        border: `2px solid ${i <= stepIdx ? 'var(--primary)' : 'var(--border2)'}`,
                        display: 'flex', alignItems: 'center', justifyContent: 'center',
                        fontSize: 12, color: i <= stepIdx ? '#fff' : 'var(--text-muted)',
                        fontWeight: 800, transition: 'all 0.3s'
                      }}>
                        {i < stepIdx ? '✓' : i === stepIdx ? '●' : (i + 1)}
                      </div>
                      <div style={{ fontSize: 10, fontWeight: 700, color: i <= stepIdx ? 'var(--primary)' : 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.5px' }}>
                        {step}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {booking.status === 'CANCELLED' && (
              <div style={{ background: 'rgba(220,38,38,0.08)', border: '1px solid rgba(220,38,38,0.2)', borderRadius: 10, padding: '12px 16px', marginBottom: 20, color: 'var(--danger)', fontWeight: 600, fontSize: 14 }}>
                ❌ This booking has been cancelled.
                {booking.cancellationReason && <div style={{ fontWeight: 400, marginTop: 4, fontSize: 13 }}>{booking.cancellationReason}</div>}
              </div>
            )}

            {/* Details Grid */}
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
              {[
                // ✅ FIX: All field names corrected to match backend Booking model
                ['Booking ID', `#${booking.id}`],
                ['Customer ID', booking.customerId ? `#${booking.customerId}` : '—'],
                // ✅ FIX: pickupDate not startDate
                ['Pickup Date', fmt(booking.pickupDate)],
                // ✅ FIX: returnDate not endDate
                ['Return Date', fmt(booking.returnDate)],
                ['Pickup Location', booking.pickupLocation || '—'],
                ['Drop-off Location', booking.dropoffLocation || '—'],
                ['Duration', booking.totalDays ? `${booking.totalDays} day${booking.totalDays > 1 ? 's' : ''}` : '—'],
                ['Daily Rate', booking.dailyRate ? currency(booking.dailyRate) : '—'],
                ['Driver', booking.withDriver ? `✅ With Driver` : '—'],
                // ✅ FIX: driverName (joined field, may be null if not fetched with join)
                ['Driver Name', booking.driverName || (booking.driverId ? `Driver #${booking.driverId}` : '—')],
                ['Discount', booking.discountAmount && Number(booking.discountAmount) > 0 ? `-${currency(booking.discountAmount)}` : '—'],
                ['Total Amount', currency(booking.totalAmount)],
              ].map(([label, value]) => (
                <div key={label} style={{ background: 'var(--bg)', borderRadius: 10, padding: '12px 16px' }}>
                  <div style={{ fontSize: 11, fontWeight: 700, color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.8px', marginBottom: 4 }}>{label}</div>
                  <div style={{ fontSize: 14, fontWeight: 600, color: 'var(--text-primary)', wordBreak: 'break-word' }}>{value}</div>
                </div>
              ))}
            </div>

            {/* Payment Info */}
            {payment && (
              <div style={{ marginTop: 18, padding: '14px 18px', background: 'rgba(16, 185, 129, 0.07)', border: '1px solid rgba(16,185,129,0.2)', borderRadius: 12 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <div>
                    <div style={{ fontWeight: 700, marginBottom: 4, fontSize: 14 }}>
                      💳 Payment: <span style={{ color: payment.paymentStatus === 'SUCCESS' ? 'var(--success)' : 'var(--danger)' }}>{payment.paymentStatus}</span>
                    </div>
                    <div style={{ fontFamily: 'var(--font-mono)', fontSize: 12, color: 'var(--text-muted)' }}>
                      {payment.transactionId || '—'} • {payment.paymentMethod}
                    </div>
                  </div>
                  <div style={{ fontFamily: 'var(--font-display)', fontSize: 24, fontWeight: 800, color: 'var(--success)' }}>
                    {currency(payment.amount)}
                  </div>
                </div>
              </div>
            )}

            {/* Notes */}
            {booking.notes && (
              <div style={{ marginTop: 14, padding: '12px 16px', background: 'var(--bg)', borderRadius: 10, fontSize: 13, color: 'var(--text-secondary)' }}>
                <span style={{ fontWeight: 700 }}>Notes: </span>{booking.notes}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
