// import React, { useEffect, useState } from 'react';
// import { carsAPI, bookingsAPI, categoriesAPI, paymentsAPI } from '../../services/api';
// import { useAuth } from '../../context/AuthContext';

// // ─── Inline Modal ─────────────────────────────────────────────────────────────
// function Modal({ title, children, onClose, size = '520px' }) {
//   useEffect(() => {
//     document.body.style.overflow = 'hidden';
//     return () => { document.body.style.overflow = ''; };
//   }, []);
//   return (
//     <div style={{
//       position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.65)',
//       zIndex: 9999, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 16
//     }} onClick={e => e.target === e.currentTarget && onClose()}>
//       <div style={{
//         background: 'var(--card-bg)', borderRadius: 'var(--radius-lg)',
//         width: '100%', maxWidth: size, maxHeight: '90vh', overflowY: 'auto',
//         border: '1px solid var(--border)', boxShadow: '0 32px 80px rgba(0,0,0,0.4)'
//       }}>
//         <div style={{
//           display: 'flex', justifyContent: 'space-between', alignItems: 'center',
//           padding: '20px 24px', borderBottom: '1px solid var(--border)',
//           position: 'sticky', top: 0, background: 'var(--card-bg)', zIndex: 1
//         }}>
//           <div style={{ fontFamily: 'var(--font-display)', fontSize: 18, fontWeight: 800, color: 'var(--text-primary)' }}>{title}</div>
//           <button onClick={onClose} style={{ background: 'none', border: 'none', fontSize: 22, cursor: 'pointer', color: 'var(--text-muted)', lineHeight: 1, padding: '0 4px' }}>✕</button>
//         </div>
//         <div style={{ padding: 24 }}>{children}</div>
//       </div>
//     </div>
//   );
// }

// // ─── Alert ────────────────────────────────────────────────────────────────────
// function Alert({ type = 'error', children }) {
//   const colors = {
//     error: { bg: 'rgba(220,38,38,0.08)', border: 'rgba(220,38,38,0.25)', color: '#dc2626' },
//     success: { bg: 'rgba(16,185,129,0.08)', border: 'rgba(16,185,129,0.25)', color: '#059669' },
//     info: { bg: 'rgba(59,130,246,0.08)', border: 'rgba(59,130,246,0.25)', color: '#2563eb' },
//     warning: { bg: 'rgba(245,158,11,0.08)', border: 'rgba(245,158,11,0.25)', color: '#d97706' },
//   };
//   const c = colors[type] || colors.error;
//   return (
//     <div style={{ background: c.bg, border: `1px solid ${c.border}`, color: c.color, borderRadius: 10, padding: '12px 16px', marginBottom: 16, fontSize: 13.5, fontWeight: 600 }}>
//       {children}
//     </div>
//   );
// }

// // ─── Star Rating ──────────────────────────────────────────────────────────────
// function Stars({ rating = 0 }) {
//   return (
//     <span style={{ color: '#f59e0b', fontSize: 14 }}>
//       {'★'.repeat(Math.floor(rating))}{'☆'.repeat(5 - Math.floor(rating))}
//       <span style={{ color: 'var(--text-muted)', fontSize: 12, marginLeft: 4 }}>({Number(rating).toFixed(1)})</span>
//     </span>
//   );
// }

// // ─── Car Detail Modal ─────────────────────────────────────────────────────────
// function CarDetailModal({ car, onClose, onBook }) {
//   // ✅ FIX BUG-004: Use car.isAvailable (matches backend @JsonProperty("isAvailable"))
//   const isAvailable = car.isAvailable;

//   const specs = [
//     { icon: '⛽', label: 'Fuel', value: car.fuelType },
//     { icon: '⚙️', label: 'Transmission', value: car.transmission },
//     { icon: '👥', label: 'Seats', value: car.seats ? `${car.seats} seats` : null },
//     { icon: '🎨', label: 'Color', value: car.color },
//     { icon: '📅', label: 'Year', value: car.year },
//     { icon: '🏷️', label: 'Category', value: car.categoryName },
//   ].filter(s => s.value);

//   return (
//     <Modal title={`${car.brand} ${car.model}`} onClose={onClose} size="640px">
//       {/* Car Image */}
//       <div style={{
//         width: '100%', height: 220, borderRadius: 14, overflow: 'hidden',
//         background: 'linear-gradient(135deg, var(--primary-light), var(--accent-light))',
//         display: 'flex', alignItems: 'center', justifyContent: 'center',
//         marginBottom: 20, position: 'relative'
//       }}>
//         {car.imageUrl ? (
//           <img src={car.imageUrl} alt={`${car.brand} ${car.model}`}
//             style={{ width: '100%', height: '100%', objectFit: 'cover' }}
//             onError={e => { e.target.style.display = 'none'; }} />
//         ) : (
//           <span style={{ fontSize: 96, opacity: 0.25 }}>🚘</span>
//         )}
//         {/* ✅ FIX BUG-004: was car.available, now car.isAvailable */}
//         <div style={{
//           position: 'absolute', top: 12, right: 12,
//           background: isAvailable ? '#dcfce7' : '#fee2e2',
//           color: isAvailable ? '#16a34a' : '#dc2626',
//           fontWeight: 700, fontSize: 12, padding: '4px 12px', borderRadius: 999
//         }}>
//           {isAvailable ? '✓ Available' : '✗ Unavailable'}
//         </div>
//         <div style={{
//           position: 'absolute', bottom: 12, left: 12,
//           background: 'rgba(0,0,0,0.6)', color: '#fff',
//           fontFamily: 'var(--font-display)', fontSize: 22, fontWeight: 800,
//           padding: '4px 14px', borderRadius: 8, backdropFilter: 'blur(8px)'
//         }}>
//           ₹{Number(car.dailyRate || 0).toLocaleString('en-IN')}<span style={{ fontSize: 13, fontWeight: 500 }}>/day</span>
//         </div>
//       </div>

//       {/* Title & Rating */}
//       <div style={{ marginBottom: 16 }}>
//         <h2 style={{ fontFamily: 'var(--font-display)', fontSize: 22, fontWeight: 800, color: 'var(--text-primary)', margin: 0 }}>
//           {car.brand} {car.model}
//         </h2>
//         <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginTop: 6 }}>
//           <Stars rating={car.rating || 4.2} />
//           <span style={{ fontSize: 12, color: 'var(--text-muted)' }}>•</span>
//           <span style={{ fontSize: 13, color: 'var(--text-muted)', fontWeight: 600 }}>Reg: {car.registrationNo || '—'}</span>
//         </div>
//       </div>

//       {/* Specs Grid */}
//       <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 10, marginBottom: 20 }}>
//         {specs.map(s => (
//           <div key={s.label} style={{
//             background: 'var(--bg)', borderRadius: 10, padding: '12px 14px',
//             border: '1px solid var(--border)'
//           }}>
//             <div style={{ fontSize: 18, marginBottom: 4 }}>{s.icon}</div>
//             <div style={{ fontSize: 10, fontWeight: 700, color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.8px' }}>{s.label}</div>
//             <div style={{ fontSize: 13, fontWeight: 700, color: 'var(--text-primary)', marginTop: 2 }}>{s.value}</div>
//           </div>
//         ))}
//       </div>

//       {/* Pricing Breakdown */}
//       <div style={{
//         background: 'var(--primary-light)', borderRadius: 12, padding: '16px 18px',
//         border: '1px solid rgba(37,99,235,0.12)', marginBottom: 20
//       }}>
//         <div style={{ fontSize: 13, fontWeight: 700, color: 'var(--text-secondary)', marginBottom: 10 }}>PRICING</div>
//         {[
//           ['Daily Rate', `₹${Number(car.dailyRate || 0).toLocaleString('en-IN')}`],
//           ['With Driver (+)', '₹500/day'],
//           ['Security Deposit (Refundable)', `₹${(Number(car.dailyRate || 0) * 3).toLocaleString('en-IN')}`],
//         ].map(([label, value]) => (
//           <div key={label} style={{ display: 'flex', justifyContent: 'space-between', fontSize: 13, padding: '4px 0', borderBottom: '1px solid rgba(37,99,235,0.08)' }}>
//             <span style={{ color: 'var(--text-secondary)' }}>{label}</span>
//             <span style={{ fontWeight: 700, color: 'var(--primary)' }}>{value}</span>
//           </div>
//         ))}
//       </div>

//       <div style={{ display: 'flex', gap: 10 }}>
//         <button onClick={onClose}
//           style={{ flex: 1, padding: '12px', border: '1px solid var(--border)', borderRadius: 10, background: 'none', cursor: 'pointer', fontWeight: 600, fontSize: 14, color: 'var(--text-secondary)', fontFamily: 'var(--font)' }}>
//           Close
//         </button>
//         {/* ✅ FIX BUG-001 + BUG-004: guard for login + use isAvailable */}
//         <button onClick={() => { onClose(); onBook(car); }}
//           disabled={!isAvailable}
//           style={{
//             flex: 2, padding: '12px', borderRadius: 10, border: 'none', cursor: isAvailable ? 'pointer' : 'not-allowed',
//             background: isAvailable ? 'var(--primary)' : 'var(--bg2)',
//             color: isAvailable ? '#fff' : 'var(--text-muted)',
//             fontWeight: 700, fontSize: 14, fontFamily: 'var(--font)'
//           }}>
//           {isAvailable ? '🚀 Book This Car' : 'Currently Unavailable'}
//         </button>
//       </div>
//     </Modal>
//   );
// }

// // ─── Booking + Payment Modal ──────────────────────────────────────────────────
// function BookingModal({ car, onClose, onSuccess }) {
//   const { user } = useAuth();
//   const [step, setStep] = useState(1);
//   const [booking, setBooking] = useState({
//     pickupDate: '', returnDate: '', withDriver: false,
//     pickupLocation: '', dropoffLocation: '', notes: ''
//   });
//   // ✅ FIX BUG-005: BANK_TRANSFER → NET_BANKING to match backend accepted values
//   const [paymentMethod, setPaymentMethod] = useState('CASH');
//   const [saving, setSaving] = useState(false);
//   const [error, setError] = useState('');
//   const [createdBooking, setCreatedBooking] = useState(null);

//   const calcDays = () => {
//     if (!booking.pickupDate || !booking.returnDate) return 0;
//     return Math.max(0, Math.floor((new Date(booking.returnDate) - new Date(booking.pickupDate)) / 86400000));
//   };

//   const days = calcDays();
//   const carCost = days * Number(car.dailyRate || 0);
//   const driverCost = booking.withDriver ? days * 500 : 0;
//   const deposit = Number(car.dailyRate || 0) * 3;
//   const subtotal = carCost + driverCost;
//   const gst = Math.round(subtotal * 0.18);
//   const total = subtotal + gst;

//   const handleCreateBooking = async () => {
//     if (!booking.pickupDate || !booking.returnDate) return setError('Please select pickup and return dates.');
//     if (days < 1) return setError('Return date must be after pickup date.');
//     if (!booking.pickupLocation.trim()) return setError('Please enter a pickup location.');
//     if (!booking.dropoffLocation.trim()) return setError('Please enter a drop-off location.');
//     setSaving(true); setError('');
//     try {
//       const res = await bookingsAPI.create({
//         carId: car.id,
//         pickupDate: booking.pickupDate,
//         returnDate: booking.returnDate,
//         withDriver: booking.withDriver,
//         pickupLocation: booking.pickupLocation,
//         dropoffLocation: booking.dropoffLocation,
//         notes: booking.notes,
//       });
//       if (res.success) {
//         setCreatedBooking(res.data);
//         setStep(2);
//       } else {
//         setError(res.message || 'Booking failed');
//       }
//     } catch (e) { setError(e.message); }
//     finally { setSaving(false); }
//   };

//   const handlePayment = async () => {
//     if (!createdBooking) return;
//     setSaving(true); setError('');
//     try {
//       const res = await paymentsAPI.process(createdBooking.id, paymentMethod);
//       if (res.success) {
//         onSuccess(createdBooking);
//       } else {
//         setError(res.message || 'Payment failed');
//       }
//     } catch (e) { setError(e.message); }
//     finally { setSaving(false); }
//   };

//   // ✅ FIX BUG-005: Changed BANK_TRANSFER → NET_BANKING to match backend enum
//   const PAYMENT_METHODS = [
//     { id: 'CASH', icon: '💵', label: 'Cash on Pickup' },
//     { id: 'UPI', icon: '📱', label: 'UPI' },
//     { id: 'CARD', icon: '💳', label: 'Credit/Debit Card' },
//     { id: 'NET_BANKING', icon: '🏦', label: 'Net Banking' },
//   ];

//   return (
//     <Modal title={step === 1 ? `Book — ${car.brand} ${car.model}` : 'Payment'} onClose={onClose} size="520px">
//       {/* Step Indicator */}
//       <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 24 }}>
//         {['Booking Details', 'Payment'].map((label, i) => (
//           <React.Fragment key={label}>
//             <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
//               <div style={{
//                 width: 26, height: 26, borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center',
//                 fontSize: 12, fontWeight: 800,
//                 background: step > i + 1 ? 'var(--success)' : step === i + 1 ? 'var(--primary)' : 'var(--bg2)',
//                 color: step >= i + 1 ? '#fff' : 'var(--text-muted)',
//               }}>
//                 {step > i + 1 ? '✓' : i + 1}
//               </div>
//               <span style={{ fontSize: 12.5, fontWeight: 700, color: step === i + 1 ? 'var(--primary)' : 'var(--text-muted)' }}>{label}</span>
//             </div>
//             {i === 0 && <div style={{ flex: 1, height: 2, background: step > 1 ? 'var(--primary)' : 'var(--border)', borderRadius: 999 }} />}
//           </React.Fragment>
//         ))}
//       </div>

//       {error && <Alert type="error">{error}</Alert>}

//       {step === 1 && (
//         <>
//           {/* Car Summary */}
//           <div style={{ display: 'flex', gap: 12, padding: '12px 16px', background: 'var(--bg)', borderRadius: 12, marginBottom: 20, alignItems: 'center' }}>
//             <span style={{ fontSize: 32 }}>🚘</span>
//             <div>
//               <div style={{ fontWeight: 800, fontSize: 15, color: 'var(--text-primary)' }}>{car.brand} {car.model}</div>
//               <div style={{ fontSize: 13, color: 'var(--text-muted)' }}>{car.year} • {car.fuelType} • {car.transmission}</div>
//               <div style={{ fontWeight: 800, color: 'var(--primary)', fontSize: 16, marginTop: 2 }}>₹{Number(car.dailyRate).toLocaleString('en-IN')}/day</div>
//             </div>
//           </div>

//           {/* Locations */}
//           <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12, marginBottom: 14 }}>
//             <div>
//               <label style={{ fontSize: 12, fontWeight: 700, color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.5px', display: 'block', marginBottom: 6 }}>Pickup Location *</label>
//               <input className="form-input" placeholder="e.g. Mumbai Airport" value={booking.pickupLocation}
//                 onChange={e => setBooking(b => ({ ...b, pickupLocation: e.target.value }))} />
//             </div>
//             <div>
//               <label style={{ fontSize: 12, fontWeight: 700, color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.5px', display: 'block', marginBottom: 6 }}>Drop-off Location *</label>
//               <input className="form-input" placeholder="e.g. Pune Station" value={booking.dropoffLocation}
//                 onChange={e => setBooking(b => ({ ...b, dropoffLocation: e.target.value }))} />
//             </div>
//           </div>

//           {/* Dates */}
//           <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12, marginBottom: 14 }}>
//             <div>
//               <label style={{ fontSize: 12, fontWeight: 700, color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.5px', display: 'block', marginBottom: 6 }}>Pickup Date *</label>
//               <input className="form-input" type="date" value={booking.pickupDate}
//                 min={new Date().toISOString().split('T')[0]}
//                 onChange={e => setBooking(b => ({ ...b, pickupDate: e.target.value }))} />
//             </div>
//             <div>
//               <label style={{ fontSize: 12, fontWeight: 700, color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.5px', display: 'block', marginBottom: 6 }}>Return Date *</label>
//               <input className="form-input" type="date" value={booking.returnDate}
//                 min={booking.pickupDate || new Date().toISOString().split('T')[0]}
//                 onChange={e => setBooking(b => ({ ...b, returnDate: e.target.value }))} />
//             </div>
//           </div>

//           {/* Driver */}
//           <label style={{ display: 'flex', alignItems: 'center', gap: 10, cursor: 'pointer', marginBottom: 14, padding: '12px 14px', background: 'var(--bg)', borderRadius: 10, border: `2px solid ${booking.withDriver ? 'var(--primary)' : 'var(--border)'}` }}>
//             <input type="checkbox" checked={booking.withDriver} onChange={e => setBooking(b => ({ ...b, withDriver: e.target.checked }))}
//               style={{ width: 16, height: 16, accentColor: 'var(--primary)' }} />
//             <span style={{ fontSize: 13.5, fontWeight: 600, color: 'var(--text-secondary)' }}>🧑‍✈️ Include Driver Service</span>
//             <span style={{ marginLeft: 'auto', fontSize: 13, fontWeight: 700, color: 'var(--primary)' }}>+₹500/day</span>
//           </label>

//           {/* Notes */}
//           <div style={{ marginBottom: 20 }}>
//             <label style={{ fontSize: 12, fontWeight: 700, color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.5px', display: 'block', marginBottom: 6 }}>Notes (optional)</label>
//             <textarea className="form-input" rows={2} placeholder="Any special requests..." value={booking.notes}
//               onChange={e => setBooking(b => ({ ...b, notes: e.target.value }))}
//               style={{ resize: 'vertical', minHeight: 60 }} />
//           </div>

//           {/* Cost Preview */}
//           {days > 0 && (
//             <div style={{ background: 'var(--primary-light)', borderRadius: 12, padding: '14px 18px', marginBottom: 20, border: '1px solid rgba(37,99,235,0.12)' }}>
//               <div style={{ fontSize: 12, fontWeight: 700, color: 'var(--text-muted)', textTransform: 'uppercase', marginBottom: 10 }}>Cost Breakdown</div>
//               {[
//                 [`Car rental (${days} day${days > 1 ? 's' : ''} × ₹${Number(car.dailyRate).toLocaleString('en-IN')})`, carCost],
//                 booking.withDriver ? [`Driver charge (${days} day${days > 1 ? 's' : ''} × ₹500)`, driverCost] : null,
//                 ['GST (18%)', gst],
//               ].filter(Boolean).map(([label, value]) => (
//                 <div key={label} style={{ display: 'flex', justifyContent: 'space-between', fontSize: 13, padding: '5px 0', borderBottom: '1px solid rgba(37,99,235,0.08)' }}>
//                   <span style={{ color: 'var(--text-secondary)' }}>{label}</span>
//                   <span style={{ fontWeight: 600 }}>₹{Number(value).toLocaleString('en-IN')}</span>
//                 </div>
//               ))}
//               <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 16, fontWeight: 800, paddingTop: 10, color: 'var(--primary)', fontFamily: 'var(--font-display)' }}>
//                 <span>Total</span>
//                 <span>₹{total.toLocaleString('en-IN')}</span>
//               </div>
//               <div style={{ fontSize: 11.5, color: 'var(--text-muted)', marginTop: 6 }}>
//                 + ₹{deposit.toLocaleString('en-IN')} refundable security deposit
//               </div>
//             </div>
//           )}

//           <div style={{ display: 'flex', gap: 10 }}>
//             <button onClick={onClose} style={{ flex: 1, padding: '12px', border: '1px solid var(--border)', borderRadius: 10, background: 'none', cursor: 'pointer', fontWeight: 600, fontSize: 14, color: 'var(--text-secondary)', fontFamily: 'var(--font)' }}>
//               Cancel
//             </button>
//             <button onClick={handleCreateBooking} disabled={saving || days < 1}
//               style={{ flex: 2, padding: '12px', borderRadius: 10, border: 'none', cursor: days >= 1 ? 'pointer' : 'not-allowed', background: days >= 1 ? 'var(--primary)' : 'var(--bg2)', color: days >= 1 ? '#fff' : 'var(--text-muted)', fontWeight: 700, fontSize: 14, fontFamily: 'var(--font)' }}>
//               {saving ? 'Creating Booking...' : days > 0 ? 'Continue to Payment →' : 'Select Dates First'}
//             </button>
//           </div>
//         </>
//       )}

//       {step === 2 && createdBooking && (
//         <>
//           {/* Booking Confirmation */}
//           <div style={{ background: 'rgba(16,185,129,0.07)', border: '1px solid rgba(16,185,129,0.2)', borderRadius: 12, padding: '14px 18px', marginBottom: 20 }}>
//             <div style={{ fontSize: 13, fontWeight: 700, color: '#059669', marginBottom: 4 }}>✅ Booking Created!</div>
//             <div style={{ fontFamily: 'var(--font-mono)', fontSize: 16, fontWeight: 800, color: 'var(--text-primary)' }}>
//               {createdBooking.bookingNumber || `#${createdBooking.id}`}
//             </div>
//             <div style={{ fontSize: 13, color: 'var(--text-muted)', marginTop: 4 }}>
//               {car.brand} {car.model} • {days} day{days > 1 ? 's' : ''} • ₹{total.toLocaleString('en-IN')}
//             </div>
//           </div>

//           {/* Payment Method */}
//           <div style={{ marginBottom: 20 }}>
//             <div style={{ fontSize: 13, fontWeight: 700, color: 'var(--text-secondary)', marginBottom: 12 }}>SELECT PAYMENT METHOD</div>
//             <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
//               {PAYMENT_METHODS.map(pm => (
//                 <button key={pm.id} onClick={() => setPaymentMethod(pm.id)}
//                   style={{
//                     padding: '14px 12px', borderRadius: 12, border: `2px solid ${paymentMethod === pm.id ? 'var(--primary)' : 'var(--border)'}`,
//                     background: paymentMethod === pm.id ? 'var(--primary-light)' : 'var(--bg)',
//                     cursor: 'pointer', textAlign: 'left', transition: 'all 0.2s', fontFamily: 'var(--font)'
//                   }}>
//                   <div style={{ fontSize: 22, marginBottom: 4 }}>{pm.icon}</div>
//                   <div style={{ fontSize: 13, fontWeight: 700, color: paymentMethod === pm.id ? 'var(--primary)' : 'var(--text-primary)' }}>{pm.label}</div>
//                 </button>
//               ))}
//             </div>
//           </div>

//           {/* UPI/Card Inputs (simulated) */}
//           {paymentMethod === 'UPI' && (
//             <div style={{ marginBottom: 16 }}>
//               <label style={{ fontSize: 12, fontWeight: 700, color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.5px', display: 'block', marginBottom: 6 }}>UPI ID</label>
//               <input className="form-input" placeholder="yourname@upi" />
//             </div>
//           )}
//           {paymentMethod === 'CARD' && (
//             <div style={{ marginBottom: 16, display: 'flex', flexDirection: 'column', gap: 10 }}>
//               <input className="form-input" placeholder="Card Number" maxLength={19} />
//               <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
//                 <input className="form-input" placeholder="MM / YY" />
//                 <input className="form-input" placeholder="CVV" maxLength={3} />
//               </div>
//               <input className="form-input" placeholder="Name on Card" />
//             </div>
//           )}

//           {/* Amount Due */}
//           <div style={{ background: 'var(--primary-light)', borderRadius: 12, padding: '14px 18px', marginBottom: 20, display: 'flex', justifyContent: 'space-between', alignItems: 'center', border: '1px solid rgba(37,99,235,0.12)' }}>
//             <div>
//               <div style={{ fontSize: 12, color: 'var(--text-muted)', fontWeight: 700 }}>AMOUNT DUE</div>
//               <div style={{ fontFamily: 'var(--font-display)', fontSize: 28, fontWeight: 800, color: 'var(--primary)' }}>
//                 ₹{total.toLocaleString('en-IN')}
//               </div>
//             </div>
//             <div style={{ fontSize: 32 }}>
//               {PAYMENT_METHODS.find(p => p.id === paymentMethod)?.icon}
//             </div>
//           </div>

//           <div style={{ display: 'flex', gap: 10 }}>
//             <button onClick={() => setStep(1)} style={{ flex: 1, padding: '12px', border: '1px solid var(--border)', borderRadius: 10, background: 'none', cursor: 'pointer', fontWeight: 600, fontSize: 14, color: 'var(--text-secondary)', fontFamily: 'var(--font)' }}>
//               ← Back
//             </button>
//             <button onClick={handlePayment} disabled={saving}
//               style={{ flex: 2, padding: '12px', borderRadius: 10, border: 'none', cursor: 'pointer', background: 'var(--primary)', color: '#fff', fontWeight: 700, fontSize: 14, fontFamily: 'var(--font)' }}>
//               {saving ? 'Processing Payment...' : `Pay ₹${total.toLocaleString('en-IN')} →`}
//             </button>
//           </div>
//         </>
//       )}
//     </Modal>
//   );
// }

// // ─── Success Modal ────────────────────────────────────────────────────────────
// function SuccessModal({ booking, car, onClose, onTrack }) {
//   return (
//     <Modal title="Booking Confirmed!" onClose={onClose} size="440px">
//       <div style={{ textAlign: 'center', padding: '8px 0 20px' }}>
//         <div style={{ fontSize: 64, marginBottom: 12 }}>🎉</div>
//         <div style={{ fontFamily: 'var(--font-display)', fontSize: 20, fontWeight: 800, color: 'var(--text-primary)', marginBottom: 8 }}>
//           You're all set!
//         </div>
//         <div style={{ fontSize: 14, color: 'var(--text-muted)', marginBottom: 20 }}>
//           Your {car.brand} {car.model} has been booked successfully
//         </div>
//         <div style={{ background: 'var(--bg)', borderRadius: 12, padding: '16px', marginBottom: 20 }}>
//           <div style={{ fontSize: 11, color: 'var(--text-muted)', fontWeight: 700, textTransform: 'uppercase', marginBottom: 6 }}>Booking Number</div>
//           <div style={{ fontFamily: 'var(--font-mono)', fontSize: 22, fontWeight: 800, color: 'var(--primary)' }}>
//             {booking?.bookingNumber || `#${booking?.id}`}
//           </div>
//         </div>
//         <div style={{ fontSize: 13, color: 'var(--text-muted)', marginBottom: 24 }}>
//           A confirmation has been recorded. You can track your booking status at any time.
//         </div>
//       </div>
//       <div style={{ display: 'flex', gap: 10 }}>
//         <button onClick={onClose}
//           style={{ flex: 1, padding: '12px', border: '1px solid var(--border)', borderRadius: 10, background: 'none', cursor: 'pointer', fontWeight: 600, fontSize: 14, color: 'var(--text-secondary)', fontFamily: 'var(--font)' }}>
//           Browse More
//         </button>
//         <button onClick={onTrack}
//           style={{ flex: 1, padding: '12px', borderRadius: 10, border: 'none', cursor: 'pointer', background: 'var(--primary)', color: '#fff', fontWeight: 700, fontSize: 14, fontFamily: 'var(--font)' }}>
//           Track Booking →
//         </button>
//       </div>
//     </Modal>
//   );
// }

// // ─── Main Page ────────────────────────────────────────────────────────────────
// export default function BrowseCarsPage({ onNavigate, onBack }) {
//   const { user } = useAuth();
//   const [cars, setCars] = useState([]);
//   const [categories, setCategories] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState('');
//   const [page, setPage] = useState(0);
//   const [hasMore, setHasMore] = useState(true); // ✅ FIX BUG-003: proper "has more" tracking
//   const [filter, setFilter] = useState({ category: '', search: '', fuel: '', transmission: '' });
//   const [detailCar, setDetailCar] = useState(null);
//   const [bookingCar, setBookingCar] = useState(null);
//   const [successData, setSuccessData] = useState(null);

//   useEffect(() => {
//     const load = async () => {
//       setLoading(true);
//       try {
//         const [carsRes, catRes] = await Promise.all([
//           carsAPI.getAvailable(page),
//           categoriesAPI.getAll(),
//         ]);
//         if (carsRes.success) {
//           const data = carsRes.data || [];
//           setCars(data);
//           // ✅ FIX BUG-003: disable Next when fewer than page size returned
//           setHasMore(data.length >= 12);
//         }
//         if (catRes.success) setCategories(catRes.data || []);
//       } catch (e) { setError(e.message); }
//       finally { setLoading(false); }
//     };
//     load();
//   }, [page]);

//   const filtered = cars.filter(c => {
//     const matchSearch = !filter.search || `${c.brand} ${c.model}`.toLowerCase().includes(filter.search.toLowerCase());
//     const matchCat = !filter.category || String(c.categoryId) === filter.category;
//     const matchFuel = !filter.fuel || c.fuelType === filter.fuel;
//     const matchTx = !filter.transmission || c.transmission === filter.transmission;
//     return matchSearch && matchCat && matchFuel && matchTx;
//   });

//   const handleBookSuccess = (booking) => {
//     setSuccessData({ booking, car: bookingCar });
//     setBookingCar(null);
//   };

//   // ✅ FIX BUG-002: check role before opening BookingModal
//   const handleBookClick = (car) => {
//     if (!user) {
//       setError('Please log in to book a car.');
//       return;
//     }
//     const role = user.role || user.authorities?.[0]?.authority;
//     if (role && role !== 'ROLE_CUSTOMER' && role !== 'ROLE_ADMIN') {
//       setError('Only customers can book cars.');
//       return;
//     }
//     setBookingCar(car);
//   };

//   return (
//     <div className="page-container">
//       {/* Header */}
//       <div className="page-header" style={{ marginBottom: 20 }}>
//         <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
//           {onBack && (
//             <button onClick={onBack}
//               style={{ background: 'var(--bg2)', border: '1px solid var(--border)', borderRadius: 10, padding: '8px 14px', cursor: 'pointer', fontSize: 13, fontWeight: 600, color: 'var(--text-secondary)', display: 'flex', alignItems: 'center', gap: 6, fontFamily: 'var(--font)' }}>
//               ← Back
//             </button>
//           )}
//           <div>
//             <h1 className="page-title">Browse Cars</h1>
//             <p className="page-subtitle">{filtered.length} vehicle{filtered.length !== 1 ? 's' : ''} available for booking</p>
//           </div>
//         </div>
//       </div>

//       {error && <Alert type="error">{error}</Alert>}
//       {!user && (
//         <Alert type="info">
//           👋 You're browsing as a guest. <strong>Log in</strong> to book a car.
//         </Alert>
//       )}

//       {/* Filters */}
//       <div style={{
//         background: 'var(--card-bg)', border: '1px solid var(--border)', borderRadius: 'var(--radius-lg)',
//         padding: '16px 20px', marginBottom: 24, display: 'flex', gap: 12, flexWrap: 'wrap', alignItems: 'center',
//         boxShadow: 'var(--shadow-sm)'
//       }}>
//         <div style={{ position: 'relative', flex: 1, minWidth: 200 }}>
//           <span style={{ position: 'absolute', left: 12, top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }}>🔍</span>
//           <input className="form-input" placeholder="Search brand, model..."
//             value={filter.search} onChange={e => setFilter(f => ({ ...f, search: e.target.value }))}
//             style={{ paddingLeft: 36 }} />
//         </div>
//         <select className="form-select" style={{ width: 160 }} value={filter.category}
//           onChange={e => setFilter(f => ({ ...f, category: e.target.value }))}>
//           <option value="">All Categories</option>
//           {categories.map(c => <option key={c.id} value={String(c.id)}>{c.name}</option>)}
//         </select>
//         <select className="form-select" style={{ width: 140 }} value={filter.fuel}
//           onChange={e => setFilter(f => ({ ...f, fuel: e.target.value }))}>
//           <option value="">All Fuels</option>
//           {['PETROL', 'DIESEL', 'ELECTRIC', 'HYBRID'].map(f => <option key={f} value={f}>{f}</option>)}
//         </select>
//         <select className="form-select" style={{ width: 150 }} value={filter.transmission}
//           onChange={e => setFilter(f => ({ ...f, transmission: e.target.value }))}>
//           <option value="">All Transmissions</option>
//           <option value="MANUAL">Manual</option>
//           <option value="AUTOMATIC">Automatic</option>
//         </select>
//         {(filter.search || filter.category || filter.fuel || filter.transmission) && (
//           <button className="btn-secondary" onClick={() => setFilter({ category: '', search: '', fuel: '', transmission: '' })}>
//             ✕ Clear
//           </button>
//         )}
//       </div>

//       {loading ? (
//         <div style={{ textAlign: 'center', padding: 60, color: 'var(--text-muted)', fontSize: 14 }}>
//           <div style={{ fontSize: 36, marginBottom: 12 }}>🔄</div>
//           Loading available cars...
//         </div>
//       ) : filtered.length === 0 ? (
//         <div style={{ textAlign: 'center', padding: 60 }}>
//           <div style={{ fontSize: 64, marginBottom: 12, opacity: 0.3 }}>🚘</div>
//           <div style={{ fontSize: 18, fontWeight: 700, color: 'var(--text-primary)', marginBottom: 8 }}>No cars found</div>
//           <div style={{ fontSize: 14, color: 'var(--text-muted)' }}>Try adjusting your filters</div>
//         </div>
//       ) : (
//         <div className="car-grid">
//           {filtered.map(car => (
//             <div key={car.id} className="car-card" style={{ cursor: 'pointer' }}>
//               {/* Image */}
//               <div className="car-card-image" onClick={() => setDetailCar(car)}>
//                 {car.imageUrl ? (
//                   <img src={car.imageUrl} alt={`${car.brand} ${car.model}`}
//                     style={{ width: '100%', height: '100%', objectFit: 'cover' }}
//                     onError={e => { e.target.style.display = 'none'; }} />
//                 ) : (
//                   <span style={{ fontSize: 72, opacity: 0.3 }}>🚘</span>
//                 )}
//                 {/* ✅ FIX BUG-004: was car.available, now car.isAvailable */}
//                 <div style={{ position: 'absolute', top: 10, right: 10 }}>
//                   <span style={{
//                     background: car.isAvailable ? '#dcfce7' : '#fee2e2',
//                     color: car.isAvailable ? '#16a34a' : '#dc2626',
//                     fontWeight: 700, fontSize: 11, padding: '3px 10px', borderRadius: 999
//                   }}>
//                     {car.isAvailable ? '✓ Available' : '✗ Unavailable'}
//                   </span>
//                 </div>
//                 <div style={{
//                   position: 'absolute', inset: 0, background: 'rgba(0,0,0,0)',
//                   display: 'flex', alignItems: 'center', justifyContent: 'center',
//                   transition: 'background 0.2s', borderRadius: 'inherit'
//                 }}
//                   onMouseEnter={e => e.currentTarget.style.background = 'rgba(0,0,0,0.25)'}
//                   onMouseLeave={e => e.currentTarget.style.background = 'rgba(0,0,0,0)'}>
//                 </div>
//               </div>

//               {/* Body */}
//               <div className="car-card-body">
//                 <div className="car-name">{car.brand} {car.model}</div>
//                 <div className="car-model">{car.year} • {car.color || 'N/A'}</div>
//                 <div className="car-tags">
//                   {car.seats && <span className="car-tag">👥 {car.seats}</span>}
//                   {car.fuelType && <span className="car-tag">⛽ {car.fuelType}</span>}
//                   {car.transmission && <span className="car-tag">⚙️ {car.transmission}</span>}
//                 </div>
//                 <div style={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between', marginTop: 8 }}>
//                   <div>
//                     <div className="car-price">₹{Number(car.dailyRate || 0).toLocaleString('en-IN')}</div>
//                     <div className="car-price-label">per day</div>
//                   </div>
//                   <div style={{ display: 'flex', gap: 8 }}>
//                     <button style={{
//                       padding: '8px 12px', border: '1px solid var(--border)', borderRadius: 8,
//                       background: 'none', cursor: 'pointer', fontSize: 12, fontWeight: 600,
//                       color: 'var(--text-secondary)', fontFamily: 'var(--font)'
//                     }} onClick={() => setDetailCar(car)}>
//                       Details
//                     </button>
//                     {/* ✅ FIX BUG-001 + BUG-004: login guard + isAvailable check */}
//                     <button
//                       className="btn-primary"
//                       style={{ fontSize: 12.5, padding: '8px 14px', opacity: car.isAvailable ? 1 : 0.5 }}
//                       disabled={!car.isAvailable}
//                       onClick={(e) => { e.stopPropagation(); handleBookClick(car); }}>
//                       Book →
//                     </button>
//                   </div>
//                 </div>
//               </div>
//             </div>
//           ))}
//         </div>
//       )}

//       {/* ✅ FIX BUG-003: Next disabled when hasMore is false */}
//       {!loading && (
//         <div style={{ display: 'flex', justifyContent: 'center', gap: 8, marginTop: 28 }}>
//           <button className="btn-secondary" disabled={page === 0} onClick={() => setPage(p => p - 1)}>← Prev</button>
//           <span style={{ padding: '9px 16px', fontSize: 13, fontWeight: 600, color: 'var(--text-muted)' }}>Page {page + 1}</span>
//           <button className="btn-secondary" disabled={!hasMore} onClick={() => setPage(p => p + 1)}>Next →</button>
//         </div>
//       )}

//       {/* Modals */}
//       {detailCar && (
//         <CarDetailModal
//           car={detailCar}
//           onClose={() => setDetailCar(null)}
//           onBook={(car) => {
//             handleBookClick(car);
//           }}
//         />
//       )}

//       {bookingCar && (
//         <BookingModal
//           car={bookingCar}
//           onClose={() => setBookingCar(null)}
//           onSuccess={handleBookSuccess}
//         />
//       )}

//       {successData && (
//         <SuccessModal
//           booking={successData.booking}
//           car={successData.car}
//           onClose={() => setSuccessData(null)}
//           onTrack={() => {
//             setSuccessData(null);
//             onNavigate && onNavigate('track-booking');
//           }}
//         />
//       )}
//     </div>
//   );
// }


// import React, { useEffect, useState } from 'react';
// import { carsAPI, bookingsAPI, categoriesAPI, paymentsAPI } from '../../services/api';
// import { useAuth } from '../../context/AuthContext';

// // ─── Inline Modal ─────────────────────────────────────────────────────────────
// function Modal({ title, children, onClose, size = '520px' }) {
//   useEffect(() => {
//     document.body.style.overflow = 'hidden';
//     return () => { document.body.style.overflow = ''; };
//   }, []);
//   return (
//     <div style={{
//       position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.65)',
//       zIndex: 9999, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 16
//     }} onClick={e => e.target === e.currentTarget && onClose()}>
//       <div style={{
//         background: 'var(--card-bg)', borderRadius: 'var(--radius-lg)',
//         width: '100%', maxWidth: size, maxHeight: '90vh', overflowY: 'auto',
//         border: '1px solid var(--border)', boxShadow: '0 32px 80px rgba(0,0,0,0.4)'
//       }}>
//         <div style={{
//           display: 'flex', justifyContent: 'space-between', alignItems: 'center',
//           padding: '20px 24px', borderBottom: '1px solid var(--border)',
//           position: 'sticky', top: 0, background: 'var(--card-bg)', zIndex: 1
//         }}>
//           <div style={{ fontFamily: 'var(--font-display)', fontSize: 18, fontWeight: 800, color: 'var(--text-primary)' }}>{title}</div>
//           <button onClick={onClose} style={{ background: 'none', border: 'none', fontSize: 22, cursor: 'pointer', color: 'var(--text-muted)', lineHeight: 1, padding: '0 4px' }}>✕</button>
//         </div>
//         <div style={{ padding: 24 }}>{children}</div>
//       </div>
//     </div>
//   );
// }

// // ─── Alert ────────────────────────────────────────────────────────────────────
// function Alert({ type = 'error', children }) {
//   const colors = {
//     error: { bg: 'rgba(220,38,38,0.08)', border: 'rgba(220,38,38,0.25)', color: '#dc2626' },
//     success: { bg: 'rgba(16,185,129,0.08)', border: 'rgba(16,185,129,0.25)', color: '#059669' },
//     info: { bg: 'rgba(59,130,246,0.08)', border: 'rgba(59,130,246,0.25)', color: '#2563eb' },
//     warning: { bg: 'rgba(245,158,11,0.08)', border: 'rgba(245,158,11,0.25)', color: '#d97706' },
//   };
//   const c = colors[type] || colors.error;
//   return (
//     <div style={{ background: c.bg, border: `1px solid ${c.border}`, color: c.color, borderRadius: 10, padding: '12px 16px', marginBottom: 16, fontSize: 13.5, fontWeight: 600 }}>
//       {children}
//     </div>
//   );
// }

// // ─── Star Rating ──────────────────────────────────────────────────────────────
// function Stars({ rating = 0 }) {
//   return (
//     <span style={{ color: '#f59e0b', fontSize: 14 }}>
//       {'★'.repeat(Math.floor(rating))}{'☆'.repeat(5 - Math.floor(rating))}
//       <span style={{ color: 'var(--text-muted)', fontSize: 12, marginLeft: 4 }}>({Number(rating).toFixed(1)})</span>
//     </span>
//   );
// }

// // ─── Car Detail Modal ─────────────────────────────────────────────────────────
// function CarDetailModal({ car, onClose, onBook }) {
//   const specs = [
//     { icon: '⛽', label: 'Fuel', value: car.fuelType },
//     { icon: '⚙️', label: 'Transmission', value: car.transmission },
//     { icon: '👥', label: 'Seats', value: car.seats ? `${car.seats} seats` : null },
//     { icon: '🎨', label: 'Color', value: car.color },
//     { icon: '📅', label: 'Year', value: car.year },
//     { icon: '🏷️', label: 'Category', value: car.categoryName },
//   ].filter(s => s.value);

//   return (
//     <Modal title={`${car.brand} ${car.model}`} onClose={onClose} size="640px">
//       {/* Car Image */}
//       <div style={{
//         width: '100%', height: 220, borderRadius: 14, overflow: 'hidden',
//         background: 'linear-gradient(135deg, var(--primary-light), var(--accent-light))',
//         display: 'flex', alignItems: 'center', justifyContent: 'center',
//         marginBottom: 20, position: 'relative'
//       }}>
//         {car.imageUrl ? (
//           <img src={car.imageUrl} alt={`${car.brand} ${car.model}`}
//             style={{ width: '100%', height: '100%', objectFit: 'cover' }}
//             onError={e => { e.target.style.display = 'none'; }} />
//         ) : (
//           <span style={{ fontSize: 96, opacity: 0.25 }}>🚘</span>
//         )}
//         <div style={{
//           position: 'absolute', top: 12, right: 12,
//           background: car.available ? '#dcfce7' : '#fee2e2',
//           color: car.available ? '#16a34a' : '#dc2626',
//           fontWeight: 700, fontSize: 12, padding: '4px 12px', borderRadius: 999
//         }}>
//           {car.available ? '✓ Available' : '✗ Unavailable'}
//         </div>
//         <div style={{
//           position: 'absolute', bottom: 12, left: 12,
//           background: 'rgba(0,0,0,0.6)', color: '#fff',
//           fontFamily: 'var(--font-display)', fontSize: 22, fontWeight: 800,
//           padding: '4px 14px', borderRadius: 8, backdropFilter: 'blur(8px)'
//         }}>
//           ₹{Number(car.dailyRate || 0).toLocaleString('en-IN')}<span style={{ fontSize: 13, fontWeight: 500 }}>/day</span>
//         </div>
//       </div>

//       {/* Title & Rating */}
//       <div style={{ marginBottom: 16 }}>
//         <h2 style={{ fontFamily: 'var(--font-display)', fontSize: 22, fontWeight: 800, color: 'var(--text-primary)', margin: 0 }}>
//           {car.brand} {car.model}
//         </h2>
//         <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginTop: 6 }}>
//           <Stars rating={car.rating || 4.2} />
//           <span style={{ fontSize: 12, color: 'var(--text-muted)' }}>•</span>
//           <span style={{ fontSize: 13, color: 'var(--text-muted)', fontWeight: 600 }}>Reg: {car.registrationNo || '—'}</span>
//         </div>
//       </div>

//       {/* Specs Grid */}
//       <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 10, marginBottom: 20 }}>
//         {specs.map(s => (
//           <div key={s.label} style={{
//             background: 'var(--bg)', borderRadius: 10, padding: '12px 14px',
//             border: '1px solid var(--border)'
//           }}>
//             <div style={{ fontSize: 18, marginBottom: 4 }}>{s.icon}</div>
//             <div style={{ fontSize: 10, fontWeight: 700, color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.8px' }}>{s.label}</div>
//             <div style={{ fontSize: 13, fontWeight: 700, color: 'var(--text-primary)', marginTop: 2 }}>{s.value}</div>
//           </div>
//         ))}
//       </div>

//       {/* Pricing Breakdown */}
//       <div style={{
//         background: 'var(--primary-light)', borderRadius: 12, padding: '16px 18px',
//         border: '1px solid rgba(37,99,235,0.12)', marginBottom: 20
//       }}>
//         <div style={{ fontSize: 13, fontWeight: 700, color: 'var(--text-secondary)', marginBottom: 10 }}>PRICING</div>
//         {[
//           ['Daily Rate', `₹${Number(car.dailyRate || 0).toLocaleString('en-IN')}`],
//           ['With Driver (+)', '₹500/day'],
//           ['Security Deposit (Refundable)', `₹${(Number(car.dailyRate || 0) * 3).toLocaleString('en-IN')}`],
//         ].map(([label, value]) => (
//           <div key={label} style={{ display: 'flex', justifyContent: 'space-between', fontSize: 13, padding: '4px 0', borderBottom: '1px solid rgba(37,99,235,0.08)' }}>
//             <span style={{ color: 'var(--text-secondary)' }}>{label}</span>
//             <span style={{ fontWeight: 700, color: 'var(--primary)' }}>{value}</span>
//           </div>
//         ))}
//       </div>

//       <div style={{ display: 'flex', gap: 10 }}>
//         <button onClick={onClose}
//           style={{ flex: 1, padding: '12px', border: '1px solid var(--border)', borderRadius: 10, background: 'none', cursor: 'pointer', fontWeight: 600, fontSize: 14, color: 'var(--text-secondary)', fontFamily: 'var(--font)' }}>
//           Close
//         </button>
//         <button onClick={() => { onClose(); onBook(car); }}
//           disabled={!car.available}
//           style={{
//             flex: 2, padding: '12px', borderRadius: 10, border: 'none', cursor: car.available ? 'pointer' : 'not-allowed',
//             background: car.available ? 'var(--primary)' : 'var(--bg2)',
//             color: car.available ? '#fff' : 'var(--text-muted)',
//             fontWeight: 700, fontSize: 14, fontFamily: 'var(--font)'
//           }}>
//           {car.available ? '🚀 Book This Car' : 'Currently Unavailable'}
//         </button>
//       </div>
//     </Modal>
//   );
// }

// // ─── Booking + Payment Modal ──────────────────────────────────────────────────
// function BookingModal({ car, onClose, onSuccess }) {
//   const { user } = useAuth();
//   const [step, setStep] = useState(1); // 1=details, 2=payment
//   const [booking, setBooking] = useState({
//     pickupDate: '', returnDate: '', withDriver: false,
//     pickupLocation: '', dropoffLocation: '', notes: ''
//   });
//   const [paymentMethod, setPaymentMethod] = useState('CASH');
//   const [saving, setSaving] = useState(false);
//   const [error, setError] = useState('');
//   const [createdBooking, setCreatedBooking] = useState(null);

//   const calcDays = () => {
//     if (!booking.pickupDate || !booking.returnDate) return 0;
//     return Math.max(0, Math.floor((new Date(booking.returnDate) - new Date(booking.pickupDate)) / 86400000));
//   };

//   const days = calcDays();
//   const carCost = days * Number(car.dailyRate || 0);
//   const driverCost = booking.withDriver ? days * 500 : 0;
//   const deposit = Number(car.dailyRate || 0) * 3;
//   const subtotal = carCost + driverCost;
//   const gst = Math.round(subtotal * 0.18);
//   const total = subtotal + gst;

//   const handleCreateBooking = async () => {
//     if (!booking.pickupDate || !booking.returnDate) return setError('Please select pickup and return dates.');
//     if (days < 1) return setError('Return date must be after pickup date.');
//     if (!booking.pickupLocation.trim()) return setError('Please enter a pickup location.');
//     if (!booking.dropoffLocation.trim()) return setError('Please enter a drop-off location.');
//     setSaving(true); setError('');
//     try {
//       const res = await bookingsAPI.create({
//         carId: car.id,
//         pickupDate: booking.pickupDate,
//         returnDate: booking.returnDate,
//         withDriver: booking.withDriver,
//         pickupLocation: booking.pickupLocation,
//         dropoffLocation: booking.dropoffLocation,
//         notes: booking.notes,
//       });
//       if (res.success) {
//         setCreatedBooking(res.data);
//         setStep(2);
//       } else {
//         setError(res.message || 'Booking failed');
//       }
//     } catch (e) { setError(e.message); }
//     finally { setSaving(false); }
//   };

//   const handlePayment = async () => {
//     if (!createdBooking) return;
//     setSaving(true); setError('');
//     try {
//       const res = await paymentsAPI.process(createdBooking.id, paymentMethod);
//       if (res.success) {
//         onSuccess(createdBooking);
//       } else {
//         setError(res.message || 'Payment failed');
//       }
//     } catch (e) { setError(e.message); }
//     finally { setSaving(false); }
//   };

//   const PAYMENT_METHODS = [
//     { id: 'CASH', icon: '💵', label: 'Cash on Pickup' },
//     { id: 'UPI', icon: '📱', label: 'UPI' },
//     { id: 'CARD', icon: '💳', label: 'Credit/Debit Card' },
//     { id: 'BANK_TRANSFER', icon: '🏦', label: 'Bank Transfer' },
//   ];

//   return (
//     <Modal title={step === 1 ? `Book — ${car.brand} ${car.model}` : 'Payment'} onClose={onClose} size="520px">
//       {/* Step Indicator */}
//       <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 24 }}>
//         {['Booking Details', 'Payment'].map((label, i) => (
//           <React.Fragment key={label}>
//             <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
//               <div style={{
//                 width: 26, height: 26, borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center',
//                 fontSize: 12, fontWeight: 800,
//                 background: step > i + 1 ? 'var(--success)' : step === i + 1 ? 'var(--primary)' : 'var(--bg2)',
//                 color: step >= i + 1 ? '#fff' : 'var(--text-muted)',
//               }}>
//                 {step > i + 1 ? '✓' : i + 1}
//               </div>
//               <span style={{ fontSize: 12.5, fontWeight: 700, color: step === i + 1 ? 'var(--primary)' : 'var(--text-muted)' }}>{label}</span>
//             </div>
//             {i === 0 && <div style={{ flex: 1, height: 2, background: step > 1 ? 'var(--primary)' : 'var(--border)', borderRadius: 999 }} />}
//           </React.Fragment>
//         ))}
//       </div>

//       {error && <Alert type="error">{error}</Alert>}

//       {step === 1 && (
//         <>
//           {/* Car Summary */}
//           <div style={{ display: 'flex', gap: 12, padding: '12px 16px', background: 'var(--bg)', borderRadius: 12, marginBottom: 20, alignItems: 'center' }}>
//             <span style={{ fontSize: 32 }}>🚘</span>
//             <div>
//               <div style={{ fontWeight: 800, fontSize: 15, color: 'var(--text-primary)' }}>{car.brand} {car.model}</div>
//               <div style={{ fontSize: 13, color: 'var(--text-muted)' }}>{car.year} • {car.fuelType} • {car.transmission}</div>
//               <div style={{ fontWeight: 800, color: 'var(--primary)', fontSize: 16, marginTop: 2 }}>₹{Number(car.dailyRate).toLocaleString('en-IN')}/day</div>
//             </div>
//           </div>

//           {/* Locations */}
//           <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12, marginBottom: 14 }}>
//             <div>
//               <label style={{ fontSize: 12, fontWeight: 700, color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.5px', display: 'block', marginBottom: 6 }}>Pickup Location *</label>
//               <input className="form-input" placeholder="e.g. Mumbai Airport" value={booking.pickupLocation}
//                 onChange={e => setBooking(b => ({ ...b, pickupLocation: e.target.value }))} />
//             </div>
//             <div>
//               <label style={{ fontSize: 12, fontWeight: 700, color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.5px', display: 'block', marginBottom: 6 }}>Drop-off Location *</label>
//               <input className="form-input" placeholder="e.g. Pune Station" value={booking.dropoffLocation}
//                 onChange={e => setBooking(b => ({ ...b, dropoffLocation: e.target.value }))} />
//             </div>
//           </div>

//           {/* Dates */}
//           <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12, marginBottom: 14 }}>
//             <div>
//               <label style={{ fontSize: 12, fontWeight: 700, color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.5px', display: 'block', marginBottom: 6 }}>Pickup Date *</label>
//               <input className="form-input" type="date" value={booking.pickupDate}
//                 min={new Date().toISOString().split('T')[0]}
//                 onChange={e => setBooking(b => ({ ...b, pickupDate: e.target.value }))} />
//             </div>
//             <div>
//               <label style={{ fontSize: 12, fontWeight: 700, color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.5px', display: 'block', marginBottom: 6 }}>Return Date *</label>
//               <input className="form-input" type="date" value={booking.returnDate}
//                 min={booking.pickupDate || new Date().toISOString().split('T')[0]}
//                 onChange={e => setBooking(b => ({ ...b, returnDate: e.target.value }))} />
//             </div>
//           </div>

//           {/* Driver */}
//           <label style={{ display: 'flex', alignItems: 'center', gap: 10, cursor: 'pointer', marginBottom: 14, padding: '12px 14px', background: 'var(--bg)', borderRadius: 10, border: `2px solid ${booking.withDriver ? 'var(--primary)' : 'var(--border)'}` }}>
//             <input type="checkbox" checked={booking.withDriver} onChange={e => setBooking(b => ({ ...b, withDriver: e.target.checked }))}
//               style={{ width: 16, height: 16, accentColor: 'var(--primary)' }} />
//             <span style={{ fontSize: 13.5, fontWeight: 600, color: 'var(--text-secondary)' }}>🧑‍✈️ Include Driver Service</span>
//             <span style={{ marginLeft: 'auto', fontSize: 13, fontWeight: 700, color: 'var(--primary)' }}>+₹500/day</span>
//           </label>

//           {/* Notes */}
//           <div style={{ marginBottom: 20 }}>
//             <label style={{ fontSize: 12, fontWeight: 700, color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.5px', display: 'block', marginBottom: 6 }}>Notes (optional)</label>
//             <textarea className="form-input" rows={2} placeholder="Any special requests..." value={booking.notes}
//               onChange={e => setBooking(b => ({ ...b, notes: e.target.value }))}
//               style={{ resize: 'vertical', minHeight: 60 }} />
//           </div>

//           {/* Cost Preview */}
//           {days > 0 && (
//             <div style={{ background: 'var(--primary-light)', borderRadius: 12, padding: '14px 18px', marginBottom: 20, border: '1px solid rgba(37,99,235,0.12)' }}>
//               <div style={{ fontSize: 12, fontWeight: 700, color: 'var(--text-muted)', textTransform: 'uppercase', marginBottom: 10 }}>Cost Breakdown</div>
//               {[
//                 [`Car rental (${days} day${days > 1 ? 's' : ''} × ₹${Number(car.dailyRate).toLocaleString('en-IN')})`, carCost],
//                 booking.withDriver ? [`Driver charge (${days} day${days > 1 ? 's' : ''} × ₹500)`, driverCost] : null,
//                 ['GST (18%)', gst],
//               ].filter(Boolean).map(([label, value]) => (
//                 <div key={label} style={{ display: 'flex', justifyContent: 'space-between', fontSize: 13, padding: '5px 0', borderBottom: '1px solid rgba(37,99,235,0.08)' }}>
//                   <span style={{ color: 'var(--text-secondary)' }}>{label}</span>
//                   <span style={{ fontWeight: 600 }}>₹{Number(value).toLocaleString('en-IN')}</span>
//                 </div>
//               ))}
//               <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 16, fontWeight: 800, paddingTop: 10, color: 'var(--primary)', fontFamily: 'var(--font-display)' }}>
//                 <span>Total</span>
//                 <span>₹{total.toLocaleString('en-IN')}</span>
//               </div>
//               <div style={{ fontSize: 11.5, color: 'var(--text-muted)', marginTop: 6 }}>
//                 + ₹{deposit.toLocaleString('en-IN')} refundable security deposit
//               </div>
//             </div>
//           )}

//           <div style={{ display: 'flex', gap: 10 }}>
//             <button onClick={onClose} style={{ flex: 1, padding: '12px', border: '1px solid var(--border)', borderRadius: 10, background: 'none', cursor: 'pointer', fontWeight: 600, fontSize: 14, color: 'var(--text-secondary)', fontFamily: 'var(--font)' }}>
//               Cancel
//             </button>
//             <button onClick={handleCreateBooking} disabled={saving || days < 1}
//               style={{ flex: 2, padding: '12px', borderRadius: 10, border: 'none', cursor: days >= 1 ? 'pointer' : 'not-allowed', background: days >= 1 ? 'var(--primary)' : 'var(--bg2)', color: days >= 1 ? '#fff' : 'var(--text-muted)', fontWeight: 700, fontSize: 14, fontFamily: 'var(--font)' }}>
//               {saving ? 'Creating Booking...' : days > 0 ? `Continue to Payment →` : 'Select Dates First'}
//             </button>
//           </div>
//         </>
//       )}

//       {step === 2 && createdBooking && (
//         <>
//           {/* Booking Confirmation */}
//           <div style={{ background: 'rgba(16,185,129,0.07)', border: '1px solid rgba(16,185,129,0.2)', borderRadius: 12, padding: '14px 18px', marginBottom: 20 }}>
//             <div style={{ fontSize: 13, fontWeight: 700, color: '#059669', marginBottom: 4 }}>✅ Booking Created!</div>
//             <div style={{ fontFamily: 'var(--font-mono)', fontSize: 16, fontWeight: 800, color: 'var(--text-primary)' }}>
//               {createdBooking.bookingNumber || `#${createdBooking.id}`}
//             </div>
//             <div style={{ fontSize: 13, color: 'var(--text-muted)', marginTop: 4 }}>
//               {car.brand} {car.model} • {days} day{days > 1 ? 's' : ''} • ₹{total.toLocaleString('en-IN')}
//             </div>
//           </div>

//           {/* Payment Method */}
//           <div style={{ marginBottom: 20 }}>
//             <div style={{ fontSize: 13, fontWeight: 700, color: 'var(--text-secondary)', marginBottom: 12 }}>SELECT PAYMENT METHOD</div>
//             <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
//               {PAYMENT_METHODS.map(pm => (
//                 <button key={pm.id} onClick={() => setPaymentMethod(pm.id)}
//                   style={{
//                     padding: '14px 12px', borderRadius: 12, border: `2px solid ${paymentMethod === pm.id ? 'var(--primary)' : 'var(--border)'}`,
//                     background: paymentMethod === pm.id ? 'var(--primary-light)' : 'var(--bg)',
//                     cursor: 'pointer', textAlign: 'left', transition: 'all 0.2s', fontFamily: 'var(--font)'
//                   }}>
//                   <div style={{ fontSize: 22, marginBottom: 4 }}>{pm.icon}</div>
//                   <div style={{ fontSize: 13, fontWeight: 700, color: paymentMethod === pm.id ? 'var(--primary)' : 'var(--text-primary)' }}>{pm.label}</div>
//                 </button>
//               ))}
//             </div>
//           </div>

//           {/* UPI/Card Inputs (simulated) */}
//           {paymentMethod === 'UPI' && (
//             <div style={{ marginBottom: 16 }}>
//               <label style={{ fontSize: 12, fontWeight: 700, color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.5px', display: 'block', marginBottom: 6 }}>UPI ID</label>
//               <input className="form-input" placeholder="yourname@upi" />
//             </div>
//           )}
//           {paymentMethod === 'CARD' && (
//             <div style={{ marginBottom: 16, display: 'flex', flexDirection: 'column', gap: 10 }}>
//               <input className="form-input" placeholder="Card Number" maxLength={19} />
//               <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
//                 <input className="form-input" placeholder="MM / YY" />
//                 <input className="form-input" placeholder="CVV" maxLength={3} />
//               </div>
//               <input className="form-input" placeholder="Name on Card" />
//             </div>
//           )}

//           {/* Amount Due */}
//           <div style={{ background: 'var(--primary-light)', borderRadius: 12, padding: '14px 18px', marginBottom: 20, display: 'flex', justifyContent: 'space-between', alignItems: 'center', border: '1px solid rgba(37,99,235,0.12)' }}>
//             <div>
//               <div style={{ fontSize: 12, color: 'var(--text-muted)', fontWeight: 700 }}>AMOUNT DUE</div>
//               <div style={{ fontFamily: 'var(--font-display)', fontSize: 28, fontWeight: 800, color: 'var(--primary)' }}>
//                 ₹{total.toLocaleString('en-IN')}
//               </div>
//             </div>
//             <div style={{ fontSize: 32 }}>
//               {PAYMENT_METHODS.find(p => p.id === paymentMethod)?.icon}
//             </div>
//           </div>

//           <div style={{ display: 'flex', gap: 10 }}>
//             <button onClick={() => setStep(1)} style={{ flex: 1, padding: '12px', border: '1px solid var(--border)', borderRadius: 10, background: 'none', cursor: 'pointer', fontWeight: 600, fontSize: 14, color: 'var(--text-secondary)', fontFamily: 'var(--font)' }}>
//               ← Back
//             </button>
//             <button onClick={handlePayment} disabled={saving}
//               style={{ flex: 2, padding: '12px', borderRadius: 10, border: 'none', cursor: 'pointer', background: 'var(--primary)', color: '#fff', fontWeight: 700, fontSize: 14, fontFamily: 'var(--font)' }}>
//               {saving ? 'Processing Payment...' : `Pay ₹${total.toLocaleString('en-IN')} →`}
//             </button>
//           </div>
//         </>
//       )}
//     </Modal>
//   );
// }

// // ─── Success Modal ────────────────────────────────────────────────────────────
// function SuccessModal({ booking, car, onClose, onTrack }) {
//   return (
//     <Modal title="Booking Confirmed!" onClose={onClose} size="440px">
//       <div style={{ textAlign: 'center', padding: '8px 0 20px' }}>
//         <div style={{ fontSize: 64, marginBottom: 12 }}>🎉</div>
//         <div style={{ fontFamily: 'var(--font-display)', fontSize: 20, fontWeight: 800, color: 'var(--text-primary)', marginBottom: 8 }}>
//           You're all set!
//         </div>
//         <div style={{ fontSize: 14, color: 'var(--text-muted)', marginBottom: 20 }}>
//           Your {car.brand} {car.model} has been booked successfully
//         </div>
//         <div style={{ background: 'var(--bg)', borderRadius: 12, padding: '16px', marginBottom: 20 }}>
//           <div style={{ fontSize: 11, color: 'var(--text-muted)', fontWeight: 700, textTransform: 'uppercase', marginBottom: 6 }}>Booking Number</div>
//           <div style={{ fontFamily: 'var(--font-mono)', fontSize: 22, fontWeight: 800, color: 'var(--primary)' }}>
//             {booking?.bookingNumber || `#${booking?.id}`}
//           </div>
//         </div>
//         <div style={{ fontSize: 13, color: 'var(--text-muted)', marginBottom: 24 }}>
//           A confirmation has been recorded. You can track your booking status at any time.
//         </div>
//       </div>
//       <div style={{ display: 'flex', gap: 10 }}>
//         <button onClick={onClose}
//           style={{ flex: 1, padding: '12px', border: '1px solid var(--border)', borderRadius: 10, background: 'none', cursor: 'pointer', fontWeight: 600, fontSize: 14, color: 'var(--text-secondary)', fontFamily: 'var(--font)' }}>
//           Browse More
//         </button>
//         <button onClick={onTrack}
//           style={{ flex: 1, padding: '12px', borderRadius: 10, border: 'none', cursor: 'pointer', background: 'var(--primary)', color: '#fff', fontWeight: 700, fontSize: 14, fontFamily: 'var(--font)' }}>
//           Track Booking →
//         </button>
//       </div>
//     </Modal>
//   );
// }

// // ─── Main Page ────────────────────────────────────────────────────────────────
// export default function BrowseCarsPage({ onNavigate, onBack }) {
//   const { user } = useAuth();
//   const [cars, setCars] = useState([]);
//   const [categories, setCategories] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState('');
//   const [page, setPage] = useState(0);
//   const [filter, setFilter] = useState({ category: '', search: '', fuel: '', transmission: '' });
//   const [detailCar, setDetailCar] = useState(null);   // car detail modal
//   const [bookingCar, setBookingCar] = useState(null); // booking modal
//   const [successData, setSuccessData] = useState(null); // success modal

//   useEffect(() => {
//     const load = async () => {
//       setLoading(true);
//       try {
//         const [carsRes, catRes] = await Promise.all([
//           carsAPI.getAvailable(page),
//           categoriesAPI.getAll(),
//         ]);
//         if (carsRes.success) setCars(carsRes.data || []);
//         if (catRes.success) setCategories(catRes.data || []);
//       } catch (e) { setError(e.message); }
//       finally { setLoading(false); }
//     };
//     load();
//   }, [page]);

//   const filtered = cars.filter(c => {
//     const matchSearch = !filter.search || `${c.brand} ${c.model}`.toLowerCase().includes(filter.search.toLowerCase());
//     const matchCat = !filter.category || String(c.categoryId) === filter.category;
//     const matchFuel = !filter.fuel || c.fuelType === filter.fuel;
//     const matchTx = !filter.transmission || c.transmission === filter.transmission;
//     return matchSearch && matchCat && matchFuel && matchTx;
//   });

//   const handleBookSuccess = (booking) => {
//     setSuccessData({ booking, car: bookingCar });
//     setBookingCar(null);
//   };

//   return (
//     <div className="page-container">
//       {/* Header with back button */}
//       <div className="page-header" style={{ marginBottom: 20 }}>
//         <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
//           {onBack && (
//             <button onClick={onBack}
//               style={{ background: 'var(--bg2)', border: '1px solid var(--border)', borderRadius: 10, padding: '8px 14px', cursor: 'pointer', fontSize: 13, fontWeight: 600, color: 'var(--text-secondary)', display: 'flex', alignItems: 'center', gap: 6, fontFamily: 'var(--font)' }}>
//               ← Back
//             </button>
//           )}
//           <div>
//             <h1 className="page-title">Browse Cars</h1>
//             <p className="page-subtitle">{filtered.length} vehicle{filtered.length !== 1 ? 's' : ''} available for booking</p>
//           </div>
//         </div>
//       </div>

//       {error && <Alert type="error">{error}</Alert>}
//       {!user && (
//         <Alert type="info">
//           👋 You're browsing as a guest. <strong>Log in</strong> to book a car.
//         </Alert>
//       )}

//       {/* Filters */}
//       <div style={{
//         background: 'var(--card-bg)', border: '1px solid var(--border)', borderRadius: 'var(--radius-lg)',
//         padding: '16px 20px', marginBottom: 24, display: 'flex', gap: 12, flexWrap: 'wrap', alignItems: 'center',
//         boxShadow: 'var(--shadow-sm)'
//       }}>
//         <div style={{ position: 'relative', flex: 1, minWidth: 200 }}>
//           <span style={{ position: 'absolute', left: 12, top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }}>🔍</span>
//           <input className="form-input" placeholder="Search brand, model..."
//             value={filter.search} onChange={e => setFilter(f => ({ ...f, search: e.target.value }))}
//             style={{ paddingLeft: 36 }} />
//         </div>
//         <select className="form-select" style={{ width: 160 }} value={filter.category}
//           onChange={e => setFilter(f => ({ ...f, category: e.target.value }))}>
//           <option value="">All Categories</option>
//           {categories.map(c => <option key={c.id} value={String(c.id)}>{c.name}</option>)}
//         </select>
//         <select className="form-select" style={{ width: 140 }} value={filter.fuel}
//           onChange={e => setFilter(f => ({ ...f, fuel: e.target.value }))}>
//           <option value="">All Fuels</option>
//           {['PETROL', 'DIESEL', 'ELECTRIC', 'HYBRID'].map(f => <option key={f} value={f}>{f}</option>)}
//         </select>
//         <select className="form-select" style={{ width: 150 }} value={filter.transmission}
//           onChange={e => setFilter(f => ({ ...f, transmission: e.target.value }))}>
//           <option value="">All Transmissions</option>
//           <option value="MANUAL">Manual</option>
//           <option value="AUTOMATIC">Automatic</option>
//         </select>
//         {(filter.search || filter.category || filter.fuel || filter.transmission) && (
//           <button className="btn-secondary" onClick={() => setFilter({ category: '', search: '', fuel: '', transmission: '' })}>
//             ✕ Clear
//           </button>
//         )}
//       </div>

//       {loading ? (
//         <div style={{ textAlign: 'center', padding: 60, color: 'var(--text-muted)', fontSize: 14 }}>
//           <div style={{ fontSize: 36, marginBottom: 12 }}>🔄</div>
//           Loading available cars...
//         </div>
//       ) : filtered.length === 0 ? (
//         <div style={{ textAlign: 'center', padding: 60 }}>
//           <div style={{ fontSize: 64, marginBottom: 12, opacity: 0.3 }}>🚘</div>
//           <div style={{ fontSize: 18, fontWeight: 700, color: 'var(--text-primary)', marginBottom: 8 }}>No cars found</div>
//           <div style={{ fontSize: 14, color: 'var(--text-muted)' }}>Try adjusting your filters</div>
//         </div>
//       ) : (
//         <div className="car-grid">
//           {filtered.map(car => (
//             <div key={car.id} className="car-card" style={{ cursor: 'pointer' }}>
//               {/* Image */}
//               <div className="car-card-image" onClick={() => setDetailCar(car)}>
//                 {car.imageUrl ? (
//                   <img src={car.imageUrl} alt={`${car.brand} ${car.model}`}
//                     style={{ width: '100%', height: '100%', objectFit: 'cover' }}
//                     onError={e => { e.target.style.display = 'none'; }} />
//                 ) : (
//                   <span style={{ fontSize: 72, opacity: 0.3 }}>🚘</span>
//                 )}
//                 <div style={{ position: 'absolute', top: 10, right: 10 }}>
//                   <span style={{
//                     background: car.available ? '#dcfce7' : '#fee2e2',
//                     color: car.available ? '#16a34a' : '#dc2626',
//                     fontWeight: 700, fontSize: 11, padding: '3px 10px', borderRadius: 999
//                   }}>
//                     {car.available ? '✓ Available' : '✗ Unavailable'}
//                   </span>
//                 </div>
//                 {/* View Details overlay */}
//                 <div style={{
//                   position: 'absolute', inset: 0, background: 'rgba(0,0,0,0)',
//                   display: 'flex', alignItems: 'center', justifyContent: 'center',
//                   transition: 'background 0.2s', borderRadius: 'inherit'
//                 }}
//                   onMouseEnter={e => e.currentTarget.style.background = 'rgba(0,0,0,0.25)'}
//                   onMouseLeave={e => e.currentTarget.style.background = 'rgba(0,0,0,0)'}>
//                   <span style={{
//                     background: 'rgba(255,255,255,0.9)', color: 'var(--primary)',
//                     fontWeight: 700, fontSize: 12, padding: '6px 14px', borderRadius: 20, opacity: 0
//                   }}
//                     className="view-details-btn">
//                     View Details
//                   </span>
//                 </div>
//               </div>

//               {/* Body */}
//               <div className="car-card-body">
//                 <div className="car-name">{car.brand} {car.model}</div>
//                 <div className="car-model">{car.year} • {car.color || 'N/A'}</div>
//                 <div className="car-tags">
//                   {car.seats && <span className="car-tag">👥 {car.seats}</span>}
//                   {car.fuelType && <span className="car-tag">⛽ {car.fuelType}</span>}
//                   {car.transmission && <span className="car-tag">⚙️ {car.transmission}</span>}
//                 </div>
//                 <div style={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between', marginTop: 8 }}>
//                   <div>
//                     <div className="car-price">₹{Number(car.dailyRate || 0).toLocaleString('en-IN')}</div>
//                     <div className="car-price-label">per day</div>
//                   </div>
//                   <div style={{ display: 'flex', gap: 8 }}>
//                     <button style={{
//                       padding: '8px 12px', border: '1px solid var(--border)', borderRadius: 8,
//                       background: 'none', cursor: 'pointer', fontSize: 12, fontWeight: 600,
//                       color: 'var(--text-secondary)', fontFamily: 'var(--font)'
//                     }} onClick={() => setDetailCar(car)}>
//                       Details
//                     </button>
//                     <button
//                       className="btn-primary"
//                       style={{ fontSize: 12.5, padding: '8px 14px', opacity: car.available ? 1 : 0.5 }}
//                       disabled={!car.available}
//                       onClick={(e) => { e.stopPropagation(); setBookingCar(car); }}>
//                       Book →
//                     </button>
//                   </div>
//                 </div>
//               </div>
//             </div>
//           ))}
//         </div>
//       )}

//       {/* Pagination */}
//       {!loading && (
//         <div style={{ display: 'flex', justifyContent: 'center', gap: 8, marginTop: 28 }}>
//           <button className="btn-secondary" disabled={page === 0} onClick={() => setPage(p => p - 1)}>← Prev</button>
//           <span style={{ padding: '9px 16px', fontSize: 13, fontWeight: 600, color: 'var(--text-muted)' }}>Page {page + 1}</span>
//           <button className="btn-secondary" disabled={cars.length < 12} onClick={() => setPage(p => p + 1)}>Next →</button>
//         </div>
//       )}

//       {/* Modals */}
//       {detailCar && (
//         <CarDetailModal
//           car={detailCar}
//           onClose={() => setDetailCar(null)}
//           onBook={(car) => {
//             if (!user) { setError('Please log in to book a car.'); return; }
//             setBookingCar(car);
//           }}
//         />
//       )}

//       {bookingCar && (
//         <BookingModal
//           car={bookingCar}
//           onClose={() => setBookingCar(null)}
//           onSuccess={handleBookSuccess}
//         />
//       )}

//       {successData && (
//         <SuccessModal
//           booking={successData.booking}
//           car={successData.car}
//           onClose={() => setSuccessData(null)}
//           onTrack={() => {
//             setSuccessData(null);
//             onNavigate && onNavigate('track-booking');
//           }}
//         />
//       )}
//     </div>
//   );
// }

import React, { useEffect, useState } from 'react';
import { carsAPI, bookingsAPI, categoriesAPI, paymentsAPI } from '../../services/api';
import { useAuth } from '../../context/AuthContext';

// ─── Inline Modal ─────────────────────────────────────────────────────────────
function Modal({ title, children, onClose, size = '520px' }) {
  useEffect(() => {
    document.body.style.overflow = 'hidden';
    return () => { document.body.style.overflow = ''; };
  }, []);
  return (
    <div style={{
      position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.65)',
      zIndex: 9999, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 16
    }} onClick={e => e.target === e.currentTarget && onClose()}>
      <div style={{
        background: 'var(--card-bg)', borderRadius: 'var(--radius-lg)',
        width: '100%', maxWidth: size, maxHeight: '90vh', overflowY: 'auto',
        border: '1px solid var(--border)', boxShadow: '0 32px 80px rgba(0,0,0,0.4)'
      }}>
        <div style={{
          display: 'flex', justifyContent: 'space-between', alignItems: 'center',
          padding: '20px 24px', borderBottom: '1px solid var(--border)',
          position: 'sticky', top: 0, background: 'var(--card-bg)', zIndex: 1
        }}>
          <div style={{ fontFamily: 'var(--font-display)', fontSize: 18, fontWeight: 800, color: 'var(--text-primary)' }}>{title}</div>
          <button onClick={onClose} style={{ background: 'none', border: 'none', fontSize: 22, cursor: 'pointer', color: 'var(--text-muted)', lineHeight: 1, padding: '0 4px' }}>✕</button>
        </div>
        <div style={{ padding: 24 }}>{children}</div>
      </div>
    </div>
  );
}

// ─── Alert ────────────────────────────────────────────────────────────────────
function Alert({ type = 'error', children }) {
  const colors = {
    error: { bg: 'rgba(220,38,38,0.08)', border: 'rgba(220,38,38,0.25)', color: '#dc2626' },
    success: { bg: 'rgba(16,185,129,0.08)', border: 'rgba(16,185,129,0.25)', color: '#059669' },
    info: { bg: 'rgba(59,130,246,0.08)', border: 'rgba(59,130,246,0.25)', color: '#2563eb' },
    warning: { bg: 'rgba(245,158,11,0.08)', border: 'rgba(245,158,11,0.25)', color: '#d97706' },
  };
  const c = colors[type] || colors.error;
  return (
    <div style={{ background: c.bg, border: `1px solid ${c.border}`, color: c.color, borderRadius: 10, padding: '12px 16px', marginBottom: 16, fontSize: 13.5, fontWeight: 600 }}>
      {children}
    </div>
  );
}

// ─── Star Rating ──────────────────────────────────────────────────────────────
function Stars({ rating = 0 }) {
  return (
    <span style={{ color: '#f59e0b', fontSize: 14 }}>
      {'★'.repeat(Math.floor(rating))}{'☆'.repeat(5 - Math.floor(rating))}
      <span style={{ color: 'var(--text-muted)', fontSize: 12, marginLeft: 4 }}>({Number(rating).toFixed(1)})</span>
    </span>
  );
}

// ─── Car Detail Modal ─────────────────────────────────────────────────────────
function CarDetailModal({ car, onClose, onBook }) {
  // ✅ FIX BUG-004: Use car.isAvailable (matches backend @JsonProperty("isAvailable"))
  const isAvailable = car.isAvailable;

  const specs = [
    { icon: '⛽', label: 'Fuel', value: car.fuelType },
    { icon: '⚙️', label: 'Transmission', value: car.transmission },
    { icon: '👥', label: 'Seats', value: car.seats ? `${car.seats} seats` : null },
    { icon: '🎨', label: 'Color', value: car.color },
    { icon: '📅', label: 'Year', value: car.year },
    { icon: '🏷️', label: 'Category', value: car.categoryName },
  ].filter(s => s.value);

  return (
    <Modal title={`${car.brand} ${car.model}`} onClose={onClose} size="640px">
      {/* Car Image */}
      <div style={{
        width: '100%', height: 220, borderRadius: 14, overflow: 'hidden',
        background: 'linear-gradient(135deg, var(--primary-light), var(--accent-light))',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        marginBottom: 20, position: 'relative'
      }}>
        {car.imageUrl ? (
          <img src={car.imageUrl} alt={`${car.brand} ${car.model}`}
            style={{ width: '100%', height: '100%', objectFit: 'cover' }}
            onError={e => { e.target.style.display = 'none'; }} />
        ) : (
          <span style={{ fontSize: 96, opacity: 0.25 }}>🚘</span>
        )}
        {/* ✅ FIX BUG-004: was car.available, now car.isAvailable */}
        <div style={{
          position: 'absolute', top: 12, right: 12,
          background: isAvailable ? '#dcfce7' : '#fee2e2',
          color: isAvailable ? '#16a34a' : '#dc2626',
          fontWeight: 700, fontSize: 12, padding: '4px 12px', borderRadius: 999
        }}>
          {isAvailable ? '✓ Available' : '✗ Unavailable'}
        </div>
        <div style={{
          position: 'absolute', bottom: 12, left: 12,
          background: 'rgba(0,0,0,0.6)', color: '#fff',
          fontFamily: 'var(--font-display)', fontSize: 22, fontWeight: 800,
          padding: '4px 14px', borderRadius: 8, backdropFilter: 'blur(8px)'
        }}>
          ₹{Number(car.dailyRate || 0).toLocaleString('en-IN')}<span style={{ fontSize: 13, fontWeight: 500 }}>/day</span>
        </div>
      </div>

      {/* Title & Rating */}
      <div style={{ marginBottom: 16 }}>
        <h2 style={{ fontFamily: 'var(--font-display)', fontSize: 22, fontWeight: 800, color: 'var(--text-primary)', margin: 0 }}>
          {car.brand} {car.model}
        </h2>
        <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginTop: 6 }}>
          <Stars rating={car.rating || 4.2} />
          <span style={{ fontSize: 12, color: 'var(--text-muted)' }}>•</span>
          <span style={{ fontSize: 13, color: 'var(--text-muted)', fontWeight: 600 }}>Reg: {car.registrationNo || '—'}</span>
        </div>
      </div>

      {/* Specs Grid */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 10, marginBottom: 20 }}>
        {specs.map(s => (
          <div key={s.label} style={{
            background: 'var(--bg)', borderRadius: 10, padding: '12px 14px',
            border: '1px solid var(--border)'
          }}>
            <div style={{ fontSize: 18, marginBottom: 4 }}>{s.icon}</div>
            <div style={{ fontSize: 10, fontWeight: 700, color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.8px' }}>{s.label}</div>
            <div style={{ fontSize: 13, fontWeight: 700, color: 'var(--text-primary)', marginTop: 2 }}>{s.value}</div>
          </div>
        ))}
      </div>

      {/* Pricing Breakdown */}
      <div style={{
        background: 'var(--primary-light)', borderRadius: 12, padding: '16px 18px',
        border: '1px solid rgba(37,99,235,0.12)', marginBottom: 20
      }}>
        <div style={{ fontSize: 13, fontWeight: 700, color: 'var(--text-secondary)', marginBottom: 10 }}>PRICING</div>
        {[
          ['Daily Rate', `₹${Number(car.dailyRate || 0).toLocaleString('en-IN')}`],
          ['With Driver (+)', '₹500/day'],
          ['Security Deposit (Refundable)', `₹${(Number(car.dailyRate || 0) * 3).toLocaleString('en-IN')}`],
        ].map(([label, value]) => (
          <div key={label} style={{ display: 'flex', justifyContent: 'space-between', fontSize: 13, padding: '4px 0', borderBottom: '1px solid rgba(37,99,235,0.08)' }}>
            <span style={{ color: 'var(--text-secondary)' }}>{label}</span>
            <span style={{ fontWeight: 700, color: 'var(--primary)' }}>{value}</span>
          </div>
        ))}
      </div>

      <div style={{ display: 'flex', gap: 10 }}>
        <button onClick={onClose}
          style={{ flex: 1, padding: '12px', border: '1px solid var(--border)', borderRadius: 10, background: 'none', cursor: 'pointer', fontWeight: 600, fontSize: 14, color: 'var(--text-secondary)', fontFamily: 'var(--font)' }}>
          Close
        </button>
        {/* ✅ FIX BUG-001 + BUG-004: guard for login + use isAvailable */}
        <button onClick={() => { onClose(); onBook(car); }}
          disabled={!isAvailable}
          style={{
            flex: 2, padding: '12px', borderRadius: 10, border: 'none', cursor: isAvailable ? 'pointer' : 'not-allowed',
            background: isAvailable ? 'var(--primary)' : 'var(--bg2)',
            color: isAvailable ? '#fff' : 'var(--text-muted)',
            fontWeight: 700, fontSize: 14, fontFamily: 'var(--font)'
          }}>
          {isAvailable ? '🚀 Book This Car' : 'Currently Unavailable'}
        </button>
      </div>
    </Modal>
  );
}

// ─── Location Autocomplete Input ─────────────────────────────────────────────
const WORLD_LOCATIONS = [
  // ── INDIA ──────────────────────────────────────────────────────────────────
  { city: 'Mumbai', country: 'India', place: 'Chhatrapati Shivaji Maharaj International Airport', tag: 'Airport' },
  { city: 'Mumbai', country: 'India', place: 'Mumbai Central Railway Station', tag: 'Station' },
  { city: 'Mumbai', country: 'India', place: 'Bandra Kurla Complex', tag: 'Business' },
  { city: 'Mumbai', country: 'India', place: 'Dadar', tag: 'Area' },
  { city: 'Mumbai', country: 'India', place: 'Andheri', tag: 'Area' },
  { city: 'Mumbai', country: 'India', place: 'Borivali', tag: 'Area' },
  { city: 'Mumbai', country: 'India', place: 'Churchgate', tag: 'Station' },
  { city: 'Mumbai', country: 'India', place: 'Kurla', tag: 'Area' },
  { city: 'Pune', country: 'India', place: 'Pune International Airport', tag: 'Airport' },
  { city: 'Pune', country: 'India', place: 'Pune Junction Railway Station', tag: 'Station' },
  { city: 'Pune', country: 'India', place: 'Hinjewadi IT Park', tag: 'Business' },
  { city: 'Pune', country: 'India', place: 'Shivajinagar', tag: 'Area' },
  { city: 'Pune', country: 'India', place: 'Kothrud', tag: 'Area' },
  { city: 'Pune', country: 'India', place: 'Baner', tag: 'Area' },
  { city: 'Pune', country: 'India', place: 'Viman Nagar', tag: 'Area' },
  { city: 'Pune', country: 'India', place: 'Wakad', tag: 'Area' },
  { city: 'Pimpri-Chinchwad', country: 'India', place: 'Chinchwad Railway Station', tag: 'Station' },
  { city: 'Pimpri-Chinchwad', country: 'India', place: 'Akurdi', tag: 'Area' },
  { city: 'Pimpri-Chinchwad', country: 'India', place: 'Nigdi', tag: 'Area' },
  { city: 'Delhi', country: 'India', place: 'Indira Gandhi International Airport', tag: 'Airport' },
  { city: 'Delhi', country: 'India', place: 'New Delhi Railway Station', tag: 'Station' },
  { city: 'Delhi', country: 'India', place: 'Connaught Place', tag: 'Area' },
  { city: 'Delhi', country: 'India', place: 'Dwarka', tag: 'Area' },
  { city: 'Delhi', country: 'India', place: 'Noida Sector 18', tag: 'Area' },
  { city: 'Gurgaon', country: 'India', place: 'Gurgaon Cyber City', tag: 'Business' },
  { city: 'Bangalore', country: 'India', place: 'Kempegowda International Airport', tag: 'Airport' },
  { city: 'Bangalore', country: 'India', place: 'Bangalore City Railway Station', tag: 'Station' },
  { city: 'Bangalore', country: 'India', place: 'Electronic City', tag: 'Business' },
  { city: 'Bangalore', country: 'India', place: 'Whitefield', tag: 'Area' },
  { city: 'Bangalore', country: 'India', place: 'Koramangala', tag: 'Area' },
  { city: 'Bangalore', country: 'India', place: 'MG Road', tag: 'Area' },
  { city: 'Chennai', country: 'India', place: 'Chennai International Airport', tag: 'Airport' },
  { city: 'Chennai', country: 'India', place: 'Chennai Central Station', tag: 'Station' },
  { city: 'Chennai', country: 'India', place: 'T Nagar', tag: 'Area' },
  { city: 'Chennai', country: 'India', place: 'Anna Nagar', tag: 'Area' },
  { city: 'Hyderabad', country: 'India', place: 'Rajiv Gandhi International Airport', tag: 'Airport' },
  { city: 'Hyderabad', country: 'India', place: 'Secunderabad Station', tag: 'Station' },
  { city: 'Hyderabad', country: 'India', place: 'HITEC City', tag: 'Business' },
  { city: 'Hyderabad', country: 'India', place: 'Banjara Hills', tag: 'Area' },
  { city: 'Kolkata', country: 'India', place: 'Netaji Subhas Chandra Bose Airport', tag: 'Airport' },
  { city: 'Kolkata', country: 'India', place: 'Howrah Station', tag: 'Station' },
  { city: 'Kolkata', country: 'India', place: 'Park Street', tag: 'Area' },
  { city: 'Ahmedabad', country: 'India', place: 'Sardar Vallabhbhai Patel Airport', tag: 'Airport' },
  { city: 'Ahmedabad', country: 'India', place: 'Ahmedabad Railway Station', tag: 'Station' },
  { city: 'Jaipur', country: 'India', place: 'Jaipur International Airport', tag: 'Airport' },
  { city: 'Jaipur', country: 'India', place: 'Jaipur Junction Station', tag: 'Station' },
  { city: 'Jaipur', country: 'India', place: 'Hawa Mahal', tag: 'Landmark' },
  { city: 'Goa', country: 'India', place: 'Goa International Airport (Dabolim)', tag: 'Airport' },
  { city: 'Goa', country: 'India', place: 'Mopa Airport (Manohar)', tag: 'Airport' },
  { city: 'Goa', country: 'India', place: 'Panaji City', tag: 'City' },
  { city: 'Goa', country: 'India', place: 'Calangute Beach', tag: 'Landmark' },
  { city: 'Nagpur', country: 'India', place: 'Nagpur Airport (Dr. Babasaheb Ambedkar)', tag: 'Airport' },
  { city: 'Nagpur', country: 'India', place: 'Nagpur Railway Station', tag: 'Station' },
  { city: 'Nashik', country: 'India', place: 'Nashik Road Railway Station', tag: 'Station' },
  { city: 'Nashik', country: 'India', place: 'Ozar Airport Nashik', tag: 'Airport' },
  { city: 'Surat', country: 'India', place: 'Surat Airport', tag: 'Airport' },
  { city: 'Lucknow', country: 'India', place: 'Chaudhary Charan Singh Airport Lucknow', tag: 'Airport' },
  { city: 'Lucknow', country: 'India', place: 'Lucknow Charbagh Station', tag: 'Station' },
  { city: 'Bhopal', country: 'India', place: 'Raja Bhoj Airport Bhopal', tag: 'Airport' },
  { city: 'Indore', country: 'India', place: 'Devi Ahilya Bai Airport Indore', tag: 'Airport' },
  { city: 'Kochi', country: 'India', place: 'Cochin International Airport', tag: 'Airport' },
  { city: 'Thiruvananthapuram', country: 'India', place: 'Trivandrum International Airport', tag: 'Airport' },
  { city: 'Coimbatore', country: 'India', place: 'Coimbatore International Airport', tag: 'Airport' },
  { city: 'Udaipur', country: 'India', place: 'Maharana Pratap Airport Udaipur', tag: 'Airport' },
  { city: 'Agra', country: 'India', place: 'Agra Cantonment Railway Station', tag: 'Station' },
  { city: 'Agra', country: 'India', place: 'Taj Mahal', tag: 'Landmark' },
  { city: 'Varanasi', country: 'India', place: 'Lal Bahadur Shastri Airport Varanasi', tag: 'Airport' },
  { city: 'Amritsar', country: 'India', place: 'Sri Guru Ram Dass Jee Airport Amritsar', tag: 'Airport' },
  { city: 'Amritsar', country: 'India', place: 'Golden Temple', tag: 'Landmark' },
  { city: 'Chandigarh', country: 'India', place: 'Chandigarh Airport', tag: 'Airport' },
  { city: 'Lonavala', country: 'India', place: 'Lonavala Hill Station', tag: 'City' },
  { city: 'Kolhapur', country: 'India', place: 'Kolhapur Airport', tag: 'Airport' },
  { city: 'Mysore', country: 'India', place: 'Mysore Airport', tag: 'Airport' },
  { city: 'Mysore', country: 'India', place: 'Mysore Palace', tag: 'Landmark' },
  // ── USA ────────────────────────────────────────────────────────────────────
  { city: 'New York', country: 'USA', place: 'John F. Kennedy International Airport', tag: 'Airport' },
  { city: 'New York', country: 'USA', place: 'LaGuardia Airport', tag: 'Airport' },
  { city: 'New York', country: 'USA', place: 'Newark Liberty International Airport', tag: 'Airport' },
  { city: 'New York', country: 'USA', place: 'Grand Central Terminal', tag: 'Station' },
  { city: 'New York', country: 'USA', place: 'Penn Station New York', tag: 'Station' },
  { city: 'New York', country: 'USA', place: 'Manhattan Midtown', tag: 'Area' },
  { city: 'New York', country: 'USA', place: 'Times Square', tag: 'Landmark' },
  { city: 'New York', country: 'USA', place: 'Brooklyn', tag: 'Area' },
  { city: 'Los Angeles', country: 'USA', place: 'Los Angeles International Airport (LAX)', tag: 'Airport' },
  { city: 'Los Angeles', country: 'USA', place: 'Hollywood', tag: 'Area' },
  { city: 'Los Angeles', country: 'USA', place: 'Beverly Hills', tag: 'Area' },
  { city: 'Los Angeles', country: 'USA', place: 'Santa Monica', tag: 'Area' },
  { city: 'Chicago', country: 'USA', place: "O'Hare International Airport", tag: 'Airport' },
  { city: 'Chicago', country: 'USA', place: 'Midway International Airport', tag: 'Airport' },
  { city: 'Chicago', country: 'USA', place: 'Chicago Union Station', tag: 'Station' },
  { city: 'Chicago', country: 'USA', place: 'The Loop Chicago', tag: 'Area' },
  { city: 'San Francisco', country: 'USA', place: 'San Francisco International Airport', tag: 'Airport' },
  { city: 'San Francisco', country: 'USA', place: 'Golden Gate Bridge', tag: 'Landmark' },
  { city: 'San Francisco', country: 'USA', place: 'Downtown San Francisco', tag: 'Area' },
  { city: 'Miami', country: 'USA', place: 'Miami International Airport', tag: 'Airport' },
  { city: 'Miami', country: 'USA', place: 'Miami Beach', tag: 'Area' },
  { city: 'Miami', country: 'USA', place: 'Brickell Miami', tag: 'Business' },
  { city: 'Las Vegas', country: 'USA', place: 'Harry Reid International Airport Las Vegas', tag: 'Airport' },
  { city: 'Las Vegas', country: 'USA', place: 'Las Vegas Strip', tag: 'Landmark' },
  { city: 'Seattle', country: 'USA', place: 'Seattle-Tacoma International Airport', tag: 'Airport' },
  { city: 'Seattle', country: 'USA', place: 'Downtown Seattle', tag: 'Area' },
  { city: 'Boston', country: 'USA', place: 'Logan International Airport Boston', tag: 'Airport' },
  { city: 'Boston', country: 'USA', place: 'South Station Boston', tag: 'Station' },
  { city: 'Washington DC', country: 'USA', place: 'Dulles International Airport', tag: 'Airport' },
  { city: 'Washington DC', country: 'USA', place: 'Ronald Reagan Washington National Airport', tag: 'Airport' },
  { city: 'Washington DC', country: 'USA', place: 'The White House', tag: 'Landmark' },
  { city: 'Houston', country: 'USA', place: 'George Bush Intercontinental Airport', tag: 'Airport' },
  { city: 'Dallas', country: 'USA', place: 'Dallas/Fort Worth International Airport', tag: 'Airport' },
  { city: 'Atlanta', country: 'USA', place: 'Hartsfield-Jackson Atlanta International Airport', tag: 'Airport' },
  { city: 'Denver', country: 'USA', place: 'Denver International Airport', tag: 'Airport' },
  { city: 'Phoenix', country: 'USA', place: 'Phoenix Sky Harbor International Airport', tag: 'Airport' },
  { city: 'Orlando', country: 'USA', place: 'Orlando International Airport', tag: 'Airport' },
  { city: 'Orlando', country: 'USA', place: 'Walt Disney World', tag: 'Landmark' },
  // ── UK ─────────────────────────────────────────────────────────────────────
  { city: 'London', country: 'UK', place: 'Heathrow Airport London', tag: 'Airport' },
  { city: 'London', country: 'UK', place: 'Gatwick Airport London', tag: 'Airport' },
  { city: 'London', country: 'UK', place: 'Stansted Airport', tag: 'Airport' },
  { city: 'London', country: 'UK', place: 'London Luton Airport', tag: 'Airport' },
  { city: 'London', country: 'UK', place: 'London City Airport', tag: 'Airport' },
  { city: 'London', country: 'UK', place: 'London St Pancras Station', tag: 'Station' },
  { city: 'London', country: 'UK', place: 'London Paddington Station', tag: 'Station' },
  { city: 'London', country: 'UK', place: 'London Waterloo Station', tag: 'Station' },
  { city: 'London', country: 'UK', place: 'Canary Wharf', tag: 'Business' },
  { city: 'London', country: 'UK', place: 'London Bridge', tag: 'Landmark' },
  { city: 'London', country: 'UK', place: 'Oxford Street', tag: 'Area' },
  { city: 'Manchester', country: 'UK', place: 'Manchester Airport', tag: 'Airport' },
  { city: 'Manchester', country: 'UK', place: 'Manchester Piccadilly Station', tag: 'Station' },
  { city: 'Edinburgh', country: 'UK', place: 'Edinburgh Airport', tag: 'Airport' },
  { city: 'Edinburgh', country: 'UK', place: 'Edinburgh Castle', tag: 'Landmark' },
  { city: 'Birmingham', country: 'UK', place: 'Birmingham Airport', tag: 'Airport' },
  { city: 'Glasgow', country: 'UK', place: 'Glasgow Airport', tag: 'Airport' },
  { city: 'Bristol', country: 'UK', place: 'Bristol Airport', tag: 'Airport' },
  // ── UAE ────────────────────────────────────────────────────────────────────
  { city: 'Dubai', country: 'UAE', place: 'Dubai International Airport (DXB)', tag: 'Airport' },
  { city: 'Dubai', country: 'UAE', place: 'Al Maktoum International Airport (DWC)', tag: 'Airport' },
  { city: 'Dubai', country: 'UAE', place: 'Burj Khalifa', tag: 'Landmark' },
  { city: 'Dubai', country: 'UAE', place: 'Dubai Mall', tag: 'Landmark' },
  { city: 'Dubai', country: 'UAE', place: 'Dubai Marina', tag: 'Area' },
  { city: 'Dubai', country: 'UAE', place: 'Jumeirah Beach', tag: 'Area' },
  { city: 'Dubai', country: 'UAE', place: 'Business Bay Dubai', tag: 'Business' },
  { city: 'Dubai', country: 'UAE', place: 'Downtown Dubai', tag: 'Area' },
  { city: 'Abu Dhabi', country: 'UAE', place: 'Abu Dhabi International Airport', tag: 'Airport' },
  { city: 'Abu Dhabi', country: 'UAE', place: 'Sheikh Zayed Grand Mosque', tag: 'Landmark' },
  { city: 'Sharjah', country: 'UAE', place: 'Sharjah International Airport', tag: 'Airport' },
  // ── SINGAPORE ──────────────────────────────────────────────────────────────
  { city: 'Singapore', country: 'Singapore', place: 'Changi Airport Singapore', tag: 'Airport' },
  { city: 'Singapore', country: 'Singapore', place: 'Marina Bay Sands', tag: 'Landmark' },
  { city: 'Singapore', country: 'Singapore', place: 'Orchard Road', tag: 'Area' },
  { city: 'Singapore', country: 'Singapore', place: 'Raffles Place', tag: 'Business' },
  { city: 'Singapore', country: 'Singapore', place: 'Sentosa Island', tag: 'Landmark' },
  // ── FRANCE ─────────────────────────────────────────────────────────────────
  { city: 'Paris', country: 'France', place: 'Charles de Gaulle Airport Paris', tag: 'Airport' },
  { city: 'Paris', country: 'France', place: 'Orly Airport Paris', tag: 'Airport' },
  { city: 'Paris', country: 'France', place: 'Paris Gare du Nord', tag: 'Station' },
  { city: 'Paris', country: 'France', place: 'Paris Gare de Lyon', tag: 'Station' },
  { city: 'Paris', country: 'France', place: 'Eiffel Tower', tag: 'Landmark' },
  { city: 'Paris', country: 'France', place: 'Champs-Élysées', tag: 'Area' },
  { city: 'Paris', country: 'France', place: 'Louvre Museum', tag: 'Landmark' },
  { city: 'Nice', country: 'France', place: "Nice Côte d'Azur Airport", tag: 'Airport' },
  { city: 'Lyon', country: 'France', place: 'Lyon Saint-Exupéry Airport', tag: 'Airport' },
  // ── GERMANY ────────────────────────────────────────────────────────────────
  { city: 'Frankfurt', country: 'Germany', place: 'Frankfurt Airport', tag: 'Airport' },
  { city: 'Frankfurt', country: 'Germany', place: 'Frankfurt Hauptbahnhof', tag: 'Station' },
  { city: 'Berlin', country: 'Germany', place: 'Berlin Brandenburg Airport', tag: 'Airport' },
  { city: 'Berlin', country: 'Germany', place: 'Berlin Hauptbahnhof', tag: 'Station' },
  { city: 'Berlin', country: 'Germany', place: 'Brandenburg Gate', tag: 'Landmark' },
  { city: 'Munich', country: 'Germany', place: 'Munich International Airport', tag: 'Airport' },
  { city: 'Munich', country: 'Germany', place: 'Munich Hauptbahnhof', tag: 'Station' },
  { city: 'Hamburg', country: 'Germany', place: 'Hamburg Airport', tag: 'Airport' },
  // ── ITALY ──────────────────────────────────────────────────────────────────
  { city: 'Rome', country: 'Italy', place: 'Leonardo da Vinci Airport Rome (Fiumicino)', tag: 'Airport' },
  { city: 'Rome', country: 'Italy', place: 'Roma Termini Station', tag: 'Station' },
  { city: 'Rome', country: 'Italy', place: 'Colosseum Rome', tag: 'Landmark' },
  { city: 'Rome', country: 'Italy', place: 'Vatican City', tag: 'Landmark' },
  { city: 'Milan', country: 'Italy', place: 'Milan Malpensa Airport', tag: 'Airport' },
  { city: 'Milan', country: 'Italy', place: 'Milan Linate Airport', tag: 'Airport' },
  { city: 'Milan', country: 'Italy', place: 'Milano Centrale Station', tag: 'Station' },
  { city: 'Venice', country: 'Italy', place: 'Venice Marco Polo Airport', tag: 'Airport' },
  { city: 'Venice', country: 'Italy', place: 'Venice Santa Lucia Station', tag: 'Station' },
  { city: 'Florence', country: 'Italy', place: 'Florence Airport (Peretola)', tag: 'Airport' },
  // ── SPAIN ──────────────────────────────────────────────────────────────────
  { city: 'Madrid', country: 'Spain', place: 'Adolfo Suárez Madrid–Barajas Airport', tag: 'Airport' },
  { city: 'Madrid', country: 'Spain', place: 'Madrid Atocha Station', tag: 'Station' },
  { city: 'Madrid', country: 'Spain', place: 'Puerta del Sol', tag: 'Landmark' },
  { city: 'Barcelona', country: 'Spain', place: 'Barcelona El Prat Airport', tag: 'Airport' },
  { city: 'Barcelona', country: 'Spain', place: 'Barcelona Sants Station', tag: 'Station' },
  { city: 'Barcelona', country: 'Spain', place: 'Sagrada Família', tag: 'Landmark' },
  { city: 'Barcelona', country: 'Spain', place: 'Las Ramblas', tag: 'Area' },
  // ── JAPAN ──────────────────────────────────────────────────────────────────
  { city: 'Tokyo', country: 'Japan', place: 'Narita International Airport Tokyo', tag: 'Airport' },
  { city: 'Tokyo', country: 'Japan', place: 'Tokyo Haneda Airport', tag: 'Airport' },
  { city: 'Tokyo', country: 'Japan', place: 'Tokyo Station', tag: 'Station' },
  { city: 'Tokyo', country: 'Japan', place: 'Shinjuku Station', tag: 'Station' },
  { city: 'Tokyo', country: 'Japan', place: 'Shibuya Crossing', tag: 'Landmark' },
  { city: 'Tokyo', country: 'Japan', place: 'Akihabara', tag: 'Area' },
  { city: 'Osaka', country: 'Japan', place: 'Osaka Kansai International Airport', tag: 'Airport' },
  { city: 'Osaka', country: 'Japan', place: 'Osaka Station', tag: 'Station' },
  { city: 'Kyoto', country: 'Japan', place: 'Kyoto Station', tag: 'Station' },
  { city: 'Kyoto', country: 'Japan', place: 'Fushimi Inari Shrine', tag: 'Landmark' },
  // ── AUSTRALIA ──────────────────────────────────────────────────────────────
  { city: 'Sydney', country: 'Australia', place: 'Sydney Kingsford Smith Airport', tag: 'Airport' },
  { city: 'Sydney', country: 'Australia', place: 'Sydney Central Station', tag: 'Station' },
  { city: 'Sydney', country: 'Australia', place: 'Sydney Opera House', tag: 'Landmark' },
  { city: 'Sydney', country: 'Australia', place: 'Bondi Beach', tag: 'Landmark' },
  { city: 'Melbourne', country: 'Australia', place: 'Melbourne Tullamarine Airport', tag: 'Airport' },
  { city: 'Melbourne', country: 'Australia', place: 'Melbourne Southern Cross Station', tag: 'Station' },
  { city: 'Brisbane', country: 'Australia', place: 'Brisbane Airport', tag: 'Airport' },
  { city: 'Perth', country: 'Australia', place: 'Perth Airport', tag: 'Airport' },
  // ── CANADA ─────────────────────────────────────────────────────────────────
  { city: 'Toronto', country: 'Canada', place: 'Toronto Pearson International Airport', tag: 'Airport' },
  { city: 'Toronto', country: 'Canada', place: 'Toronto Union Station', tag: 'Station' },
  { city: 'Toronto', country: 'Canada', place: 'CN Tower Toronto', tag: 'Landmark' },
  { city: 'Vancouver', country: 'Canada', place: 'Vancouver International Airport', tag: 'Airport' },
  { city: 'Vancouver', country: 'Canada', place: 'Downtown Vancouver', tag: 'Area' },
  { city: 'Montreal', country: 'Canada', place: 'Montréal-Trudeau International Airport', tag: 'Airport' },
  { city: 'Calgary', country: 'Canada', place: 'Calgary International Airport', tag: 'Airport' },
  // ── CHINA ──────────────────────────────────────────────────────────────────
  { city: 'Beijing', country: 'China', place: 'Beijing Capital International Airport', tag: 'Airport' },
  { city: 'Beijing', country: 'China', place: 'Beijing Daxing International Airport', tag: 'Airport' },
  { city: 'Beijing', country: 'China', place: 'Beijing Railway Station', tag: 'Station' },
  { city: 'Beijing', country: 'China', place: 'Tiananmen Square', tag: 'Landmark' },
  { city: 'Beijing', country: 'China', place: 'The Great Wall', tag: 'Landmark' },
  { city: 'Shanghai', country: 'China', place: 'Shanghai Pudong International Airport', tag: 'Airport' },
  { city: 'Shanghai', country: 'China', place: 'Shanghai Hongqiao Airport', tag: 'Airport' },
  { city: 'Shanghai', country: 'China', place: 'Shanghai Hongqiao Station', tag: 'Station' },
  { city: 'Shanghai', country: 'China', place: 'The Bund Shanghai', tag: 'Landmark' },
  { city: 'Hong Kong', country: 'China', place: 'Hong Kong International Airport', tag: 'Airport' },
  { city: 'Hong Kong', country: 'China', place: 'Hung Hom Station Hong Kong', tag: 'Station' },
  // ── SOUTH KOREA ────────────────────────────────────────────────────────────
  { city: 'Seoul', country: 'South Korea', place: 'Incheon International Airport Seoul', tag: 'Airport' },
  { city: 'Seoul', country: 'South Korea', place: 'Seoul Station', tag: 'Station' },
  { city: 'Seoul', country: 'South Korea', place: 'Myeongdong Seoul', tag: 'Area' },
  { city: 'Busan', country: 'South Korea', place: 'Gimhae International Airport Busan', tag: 'Airport' },
  // ── THAILAND ───────────────────────────────────────────────────────────────
  { city: 'Bangkok', country: 'Thailand', place: 'Suvarnabhumi Airport Bangkok', tag: 'Airport' },
  { city: 'Bangkok', country: 'Thailand', place: 'Don Mueang International Airport', tag: 'Airport' },
  { city: 'Bangkok', country: 'Thailand', place: 'Hua Lamphong Station Bangkok', tag: 'Station' },
  { city: 'Bangkok', country: 'Thailand', place: 'Khao San Road', tag: 'Area' },
  { city: 'Phuket', country: 'Thailand', place: 'Phuket International Airport', tag: 'Airport' },
  { city: 'Chiang Mai', country: 'Thailand', place: 'Chiang Mai International Airport', tag: 'Airport' },
  // ── MALAYSIA ───────────────────────────────────────────────────────────────
  { city: 'Kuala Lumpur', country: 'Malaysia', place: 'Kuala Lumpur International Airport (KLIA)', tag: 'Airport' },
  { city: 'Kuala Lumpur', country: 'Malaysia', place: 'KL Sentral Station', tag: 'Station' },
  { city: 'Kuala Lumpur', country: 'Malaysia', place: 'Petronas Twin Towers', tag: 'Landmark' },
  { city: 'Kuala Lumpur', country: 'Malaysia', place: 'Bukit Bintang', tag: 'Area' },
  // ── INDONESIA ──────────────────────────────────────────────────────────────
  { city: 'Jakarta', country: 'Indonesia', place: 'Soekarno-Hatta International Airport', tag: 'Airport' },
  { city: 'Bali', country: 'Indonesia', place: 'Ngurah Rai International Airport Bali', tag: 'Airport' },
  { city: 'Bali', country: 'Indonesia', place: 'Kuta Beach Bali', tag: 'Landmark' },
  { city: 'Bali', country: 'Indonesia', place: 'Ubud Bali', tag: 'City' },
  // ── SOUTH AFRICA ───────────────────────────────────────────────────────────
  { city: 'Cape Town', country: 'South Africa', place: 'Cape Town International Airport', tag: 'Airport' },
  { city: 'Cape Town', country: 'South Africa', place: 'Table Mountain', tag: 'Landmark' },
  { city: 'Cape Town', country: 'South Africa', place: 'V&A Waterfront Cape Town', tag: 'Area' },
  { city: 'Johannesburg', country: 'South Africa', place: 'OR Tambo International Airport Johannesburg', tag: 'Airport' },
  { city: 'Johannesburg', country: 'South Africa', place: 'Sandton City Johannesburg', tag: 'Business' },
  // ── BRAZIL ─────────────────────────────────────────────────────────────────
  { city: 'São Paulo', country: 'Brazil', place: 'São Paulo Guarulhos Airport', tag: 'Airport' },
  { city: 'São Paulo', country: 'Brazil', place: 'São Paulo Congonhas Airport', tag: 'Airport' },
  { city: 'Rio de Janeiro', country: 'Brazil', place: 'Rio de Janeiro Galeão Airport', tag: 'Airport' },
  { city: 'Rio de Janeiro', country: 'Brazil', place: 'Christ the Redeemer', tag: 'Landmark' },
  { city: 'Rio de Janeiro', country: 'Brazil', place: 'Copacabana Beach', tag: 'Landmark' },
  // ── NETHERLANDS ────────────────────────────────────────────────────────────
  { city: 'Amsterdam', country: 'Netherlands', place: 'Amsterdam Schiphol Airport', tag: 'Airport' },
  { city: 'Amsterdam', country: 'Netherlands', place: 'Amsterdam Centraal Station', tag: 'Station' },
  { city: 'Amsterdam', country: 'Netherlands', place: 'Anne Frank House', tag: 'Landmark' },
  // ── SWITZERLAND ────────────────────────────────────────────────────────────
  { city: 'Zurich', country: 'Switzerland', place: 'Zurich Airport', tag: 'Airport' },
  { city: 'Zurich', country: 'Switzerland', place: 'Zurich Hauptbahnhof', tag: 'Station' },
  { city: 'Geneva', country: 'Switzerland', place: 'Geneva Airport', tag: 'Airport' },
  // ── TURKEY ─────────────────────────────────────────────────────────────────
  { city: 'Istanbul', country: 'Turkey', place: 'Istanbul Airport', tag: 'Airport' },
  { city: 'Istanbul', country: 'Turkey', place: 'Istanbul Sabiha Gökçen Airport', tag: 'Airport' },
  { city: 'Istanbul', country: 'Turkey', place: 'Hagia Sophia', tag: 'Landmark' },
  { city: 'Istanbul', country: 'Turkey', place: 'Grand Bazaar Istanbul', tag: 'Landmark' },
  // ── EGYPT ──────────────────────────────────────────────────────────────────
  { city: 'Cairo', country: 'Egypt', place: 'Cairo International Airport', tag: 'Airport' },
  { city: 'Cairo', country: 'Egypt', place: 'Pyramids of Giza', tag: 'Landmark' },
  // ── SAUDI ARABIA ───────────────────────────────────────────────────────────
  { city: 'Riyadh', country: 'Saudi Arabia', place: 'King Khalid International Airport Riyadh', tag: 'Airport' },
  { city: 'Jeddah', country: 'Saudi Arabia', place: 'King Abdulaziz International Airport Jeddah', tag: 'Airport' },
  // ── PORTUGAL ───────────────────────────────────────────────────────────────
  { city: 'Lisbon', country: 'Portugal', place: 'Lisbon Humberto Delgado Airport', tag: 'Airport' },
  { city: 'Lisbon', country: 'Portugal', place: 'Lisbon Santa Apolónia Station', tag: 'Station' },
  // ── GREECE ─────────────────────────────────────────────────────────────────
  { city: 'Athens', country: 'Greece', place: 'Athens Eleftherios Venizelos Airport', tag: 'Airport' },
  { city: 'Athens', country: 'Greece', place: 'Acropolis of Athens', tag: 'Landmark' },
  // ── RUSSIA ─────────────────────────────────────────────────────────────────
  { city: 'Moscow', country: 'Russia', place: 'Sheremetyevo International Airport Moscow', tag: 'Airport' },
  { city: 'Moscow', country: 'Russia', place: 'Domodedovo Airport Moscow', tag: 'Airport' },
  { city: 'Moscow', country: 'Russia', place: 'Moscow Kremlin', tag: 'Landmark' },
  { city: 'Moscow', country: 'Russia', place: 'Red Square Moscow', tag: 'Landmark' },
  // ── MEXICO ─────────────────────────────────────────────────────────────────
  { city: 'Mexico City', country: 'Mexico', place: 'Mexico City International Airport (AICM)', tag: 'Airport' },
  { city: 'Cancún', country: 'Mexico', place: 'Cancún International Airport', tag: 'Airport' },
  { city: 'Cancún', country: 'Mexico', place: 'Cancún Hotel Zone', tag: 'Area' },
  // ── NEW ZEALAND ────────────────────────────────────────────────────────────
  { city: 'Auckland', country: 'New Zealand', place: 'Auckland Airport', tag: 'Airport' },
  { city: 'Auckland', country: 'New Zealand', place: 'Sky Tower Auckland', tag: 'Landmark' },
  { city: 'Queenstown', country: 'New Zealand', place: 'Queenstown Airport', tag: 'Airport' },
  // ── KENYA ──────────────────────────────────────────────────────────────────
  { city: 'Nairobi', country: 'Kenya', place: 'Jomo Kenyatta International Airport Nairobi', tag: 'Airport' },
  { city: 'Nairobi', country: 'Kenya', place: 'Nairobi City Centre', tag: 'City' },
  // ── NIGERIA ────────────────────────────────────────────────────────────────
  { city: 'Lagos', country: 'Nigeria', place: 'Murtala Muhammed International Airport Lagos', tag: 'Airport' },
  { city: 'Abuja', country: 'Nigeria', place: 'Nnamdi Azikiwe International Airport Abuja', tag: 'Airport' },
  // ── ARGENTINA ──────────────────────────────────────────────────────────────
  { city: 'Buenos Aires', country: 'Argentina', place: 'Ezeiza International Airport Buenos Aires', tag: 'Airport' },
  { city: 'Buenos Aires', country: 'Argentina', place: 'Retiro Station Buenos Aires', tag: 'Station' },
  // ── PAKISTAN ───────────────────────────────────────────────────────────────
  { city: 'Karachi', country: 'Pakistan', place: 'Jinnah International Airport Karachi', tag: 'Airport' },
  { city: 'Lahore', country: 'Pakistan', place: 'Allama Iqbal International Airport Lahore', tag: 'Airport' },
  { city: 'Islamabad', country: 'Pakistan', place: 'Islamabad International Airport', tag: 'Airport' },
  // ── BANGLADESH ─────────────────────────────────────────────────────────────
  { city: 'Dhaka', country: 'Bangladesh', place: 'Hazrat Shahjalal International Airport Dhaka', tag: 'Airport' },
  // ── SRI LANKA ──────────────────────────────────────────────────────────────
  { city: 'Colombo', country: 'Sri Lanka', place: 'Bandaranaike International Airport Colombo', tag: 'Airport' },
  // ── NEPAL ──────────────────────────────────────────────────────────────────
  { city: 'Kathmandu', country: 'Nepal', place: 'Tribhuvan International Airport Kathmandu', tag: 'Airport' },
  { city: 'Kathmandu', country: 'Nepal', place: 'Thamel Kathmandu', tag: 'Area' },
  // ── PHILIPPINES ────────────────────────────────────────────────────────────
  { city: 'Manila', country: 'Philippines', place: 'Ninoy Aquino International Airport Manila', tag: 'Airport' },
  { city: 'Cebu', country: 'Philippines', place: 'Mactan-Cebu International Airport', tag: 'Airport' },
  // ── VIETNAM ────────────────────────────────────────────────────────────────
  { city: 'Ho Chi Minh City', country: 'Vietnam', place: 'Tan Son Nhat International Airport', tag: 'Airport' },
  { city: 'Hanoi', country: 'Vietnam', place: 'Noi Bai International Airport Hanoi', tag: 'Airport' },
  // ── SWEDEN ─────────────────────────────────────────────────────────────────
  { city: 'Stockholm', country: 'Sweden', place: 'Stockholm Arlanda Airport', tag: 'Airport' },
  { city: 'Stockholm', country: 'Sweden', place: 'Stockholm Central Station', tag: 'Station' },
  // ── NORWAY ─────────────────────────────────────────────────────────────────
  { city: 'Oslo', country: 'Norway', place: 'Oslo Gardermoen Airport', tag: 'Airport' },
  // ── DENMARK ────────────────────────────────────────────────────────────────
  { city: 'Copenhagen', country: 'Denmark', place: 'Copenhagen Airport', tag: 'Airport' },
  { city: 'Copenhagen', country: 'Denmark', place: 'Copenhagen Central Station', tag: 'Station' },
  // ── AUSTRIA ────────────────────────────────────────────────────────────────
  { city: 'Vienna', country: 'Austria', place: 'Vienna International Airport', tag: 'Airport' },
  { city: 'Vienna', country: 'Austria', place: 'Vienna Hauptbahnhof', tag: 'Station' },
  // ── BELGIUM ────────────────────────────────────────────────────────────────
  { city: 'Brussels', country: 'Belgium', place: 'Brussels Airport', tag: 'Airport' },
  { city: 'Brussels', country: 'Belgium', place: 'Brussels-Midi Station', tag: 'Station' },
  // ── ISRAEL ─────────────────────────────────────────────────────────────────
  { city: 'Tel Aviv', country: 'Israel', place: 'Ben Gurion International Airport Tel Aviv', tag: 'Airport' },
  { city: 'Jerusalem', country: 'Israel', place: 'Old City Jerusalem', tag: 'Landmark' },
];

// Smart search: prioritize by match position + tag weight

const TAG_ICONS = { Airport: '✈️', Station: '🚉', Business: '🏢', Area: '📍', City: '🏙️', Landmark: '🗺️' };

function LocationInput({ label, placeholder, value, onChange }) {
  const [query, setQuery] = React.useState(value || '');
  const [suggestions, setSuggestions] = React.useState([]);
  const [open, setOpen] = React.useState(false);
  const [focused, setFocused] = React.useState(false);
  const wrapperRef = React.useRef(null);

  // Close dropdown when clicking outside
  React.useEffect(() => {
    function handleClick(e) {
      if (wrapperRef.current && !wrapperRef.current.contains(e.target)) {
        setOpen(false);
      }
    }
    document.addEventListener('mousedown', handleClick);
    return () => document.removeEventListener('mousedown', handleClick);
  }, []);

  // Sync if parent changes value
  React.useEffect(() => { setQuery(value || ''); }, [value]);

  const handleChange = (e) => {
    const val = e.target.value;
    setQuery(val);
    onChange(val);
    if (val.trim().length < 2) { setSuggestions([]); setOpen(false); return; }
    const q = val.toLowerCase();
    const matches = WORLD_LOCATIONS.filter(loc =>
      loc.city.toLowerCase().includes(q) ||
      loc.place.toLowerCase().includes(q) ||
      loc.country.toLowerCase().includes(q) ||
      loc.tag.toLowerCase().includes(q)
    ).slice(0, 8);
    setSuggestions(matches);
    setOpen(matches.length > 0);
  };

  const handleSelect = (loc) => {
    const selected = `${loc.place}, ${loc.city}, ${loc.country}`;
    setQuery(selected);
    onChange(selected);
    setSuggestions([]);
    setOpen(false);
  };

  return (
    <div ref={wrapperRef} style={{ position: 'relative' }}>
      <label style={{ fontSize: 12, fontWeight: 700, color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.5px', display: 'block', marginBottom: 6 }}>
        {label}
      </label>
      <input
        className="form-input"
        placeholder={placeholder}
        value={query}
        autoComplete="off"
        onFocus={() => {
          setFocused(true);
          if (suggestions.length > 0) setOpen(true);
        }}
        onBlur={() => setFocused(false)}
        onChange={handleChange}
        style={{ width: '100%', boxSizing: 'border-box' }}
      />

      {/* Suggestions Dropdown */}
      {open && suggestions.length > 0 && (
        <div style={{
          position: 'absolute', top: '100%', left: 0, right: 0, zIndex: 9999,
          background: 'var(--card-bg, #fff)', border: '1px solid var(--border, #e5e7eb)',
          borderRadius: 12, boxShadow: '0 8px 32px rgba(0,0,0,0.18)',
          marginTop: 4, overflow: 'hidden',
        }}>
          {/* Header like Goibibo "Nearby" */}
          <div style={{ padding: '8px 14px 4px', fontSize: 11, fontWeight: 700, color: 'var(--text-muted, #888)', textTransform: 'uppercase', letterSpacing: '0.6px', background: 'var(--bg, #f9fafb)', borderBottom: '1px solid var(--border, #e5e7eb)' }}>
            📍 Suggestions
          </div>
          {suggestions.map((loc, i) => (
            <div
              key={i}
              onMouseDown={() => handleSelect(loc)}
              style={{
                display: 'flex', alignItems: 'center', gap: 12,
                padding: '11px 14px', cursor: 'pointer',
                borderBottom: i < suggestions.length - 1 ? '1px solid var(--border, #f3f4f6)' : 'none',
                transition: 'background 0.15s',
              }}
              onMouseEnter={e => e.currentTarget.style.background = 'var(--primary-light, #eff6ff)'}
              onMouseLeave={e => e.currentTarget.style.background = 'transparent'}
            >
              {/* Icon circle */}
              <div style={{
                width: 36, height: 36, borderRadius: '50%', flexShrink: 0,
                background: 'var(--bg, #f3f4f6)',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontSize: 16,
              }}>
                {TAG_ICONS[loc.tag] || '📍'}
              </div>

              {/* Text */}
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ fontSize: 13, fontWeight: 700, color: 'var(--text-primary, #111)', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                  {loc.place}
                </div>
                <div style={{ fontSize: 11, color: 'var(--text-muted, #888)', marginTop: 1 }}>
                  {loc.city}, {loc.country}
                </div>
              </div>

              {/* Tag badge */}
              <span style={{
                fontSize: 10, fontWeight: 700, padding: '2px 8px', borderRadius: 999,
                background: loc.tag === 'Airport' ? '#dbeafe' : loc.tag === 'Station' ? '#dcfce7' : '#f3f4f6',
                color: loc.tag === 'Airport' ? '#1d4ed8' : loc.tag === 'Station' ? '#15803d' : '#6b7280',
                textTransform: 'uppercase', letterSpacing: '0.4px', flexShrink: 0,
              }}>
                {loc.tag}
              </span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

// ─── Booking + Payment Modal ──────────────────────────────────────────────────
function BookingModal({ car, onClose, onSuccess }) {
  const { user } = useAuth();
  const [step, setStep] = useState(1);
  const [booking, setBooking] = useState({
    pickupDate: '', returnDate: '', withDriver: false,
    pickupLocation: '', dropoffLocation: '', notes: ''
  });
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');
  const [createdBooking, setCreatedBooking] = useState(null);

  const calcDays = () => {
    if (!booking.pickupDate || !booking.returnDate) return 0;
    return Math.max(0, Math.floor((new Date(booking.returnDate) - new Date(booking.pickupDate)) / 86400000));
  };

  const days = calcDays();
  const [costPreview, setCostPreview] = React.useState(null);
  const [costLoading, setCostLoading] = React.useState(false);

  React.useEffect(() => {
    if (days < 1 || !booking.pickupDate || !booking.returnDate) { setCostPreview(null); return; }
    setCostLoading(true);
    bookingsAPI.getCostPreviewGet({
      carId: car.id,
      pickupDate: booking.pickupDate,
      returnDate: booking.returnDate,
      withDriver: booking.withDriver,
    }).then(res => {
      if (res.success !== false && res.data) setCostPreview(res.data);
      else setCostPreview(null);
    }).catch(() => setCostPreview(null))
      .finally(() => setCostLoading(false));
  }, [booking.pickupDate, booking.returnDate, booking.withDriver, car.id]);

  // Use API preview if available, fall back to local estimate
  const carCost = costPreview ? Number(costPreview.baseRent || 0) : days * Number(car.dailyRate || 0);
  const driverCost = costPreview ? Number(costPreview.driverChargeTotal || 0) : booking.withDriver ? days * 500 : 0;
  const deposit = costPreview ? Number(costPreview.refundableDeposit || costPreview.securityDeposit || 0) : Number(car.dailyRate || 0) * 3;
  const gst = costPreview ? Number(costPreview.taxAmount || costPreview.totalTax || 0) : Math.round((carCost + driverCost) * 0.18);
  const total = costPreview ? Number(costPreview.grandTotal || 0) : (carCost + driverCost + gst);

  const handleCreateBooking = async () => {
    if (!booking.pickupDate || !booking.returnDate) return setError('Please select pickup and return dates.');
    if (days < 1) return setError('Return date must be after pickup date.');
    if (!booking.pickupLocation.trim()) return setError('Please enter a pickup location.');
    if (!booking.dropoffLocation.trim()) return setError('Please enter a drop-off location.');
    setSaving(true); setError('');
    try {
      const res = await bookingsAPI.create({
        carId: car.id,
        pickupDate: booking.pickupDate,
        returnDate: booking.returnDate,
        withDriver: booking.withDriver,
        pickupLocation: booking.pickupLocation,
        dropoffLocation: booking.dropoffLocation,
        notes: booking.notes,
      });
      if (res.success) {
        setCreatedBooking(res.data);
        setStep(2);
      } else {
        setError(res.message || 'Booking failed');
      }
    } catch (e) { setError(e.message); }
    finally { setSaving(false); }
  };

  // ─── RAZORPAY PAYMENT ───────────────────────────────────────────────────────
  const handleRazorpayPayment = async () => {
    if (!createdBooking) return;
    setSaving(true); setError('');

    try {
      // STEP 1: Create Razorpay order from backend
      const orderRes = await fetch('http://localhost:8080/api/razorpay/create-order', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${localStorage.getItem('token') || sessionStorage.getItem('token') || ''}`,
        },
        body: JSON.stringify({ bookingId: createdBooking.id }),
      });
      const orderData = await orderRes.json();

      if (!orderData.success) {
        setError(orderData.message || 'Failed to create payment order');
        setSaving(false);
        return;
      }

      const order = orderData.data;

      // STEP 2: Check Razorpay SDK is loaded
      if (!window.Razorpay) {
        setError('Razorpay SDK not loaded. Please add the Razorpay script to index.html');
        setSaving(false);
        return;
      }

      // STEP 3: Open Razorpay checkout popup
      const options = {
        key: order.keyId,
        amount: order.amountInPaise,
        currency: order.currency || 'INR',
        name: 'CarGoRent',
        description: `Booking #${order.bookingNumber}`,
        order_id: order.razorpayOrderId,

        // STEP 4: On payment success — verify with backend
        handler: async function (response) {
          try {
            const verifyRes = await fetch('http://localhost:8080/api/razorpay/verify', {
              method: 'POST',
              headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${localStorage.getItem('token') || sessionStorage.getItem('token') || ''}`,
              },
              body: JSON.stringify({
                razorpayOrderId: response.razorpay_order_id,
                razorpayPaymentId: response.razorpay_payment_id,
                razorpaySignature: response.razorpay_signature,
                bookingId: createdBooking.id,
              }),
            });
            const verifyData = await verifyRes.json();
            if (verifyData.success) {
              onSuccess(createdBooking);
            } else {
              setError('Payment verification failed: ' + (verifyData.message || 'Unknown error'));
            }
          } catch (e) {
            setError('Payment verification error: ' + e.message);
          } finally {
            setSaving(false);
          }
        },

        prefill: { name: user?.name || '', email: user?.email || '' },
        theme: { color: '#2563eb' },
        modal: {
          ondismiss: () => {
            setSaving(false);
            setError('Payment was cancelled. You can try again.');
          },
        },
      };

      const rzp = new window.Razorpay(options);
      rzp.open();

    } catch (e) {
      setError('Payment error: ' + e.message);
      setSaving(false);
    }
  };

  return (
    <Modal title={step === 1 ? `Book — ${car.brand} ${car.model}` : 'Payment'} onClose={onClose} size="520px">
      {/* Step Indicator */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 24 }}>
        {['Booking Details', 'Payment'].map((label, i) => (
          <React.Fragment key={label}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
              <div style={{
                width: 26, height: 26, borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontSize: 12, fontWeight: 800,
                background: step > i + 1 ? 'var(--success)' : step === i + 1 ? 'var(--primary)' : 'var(--bg2)',
                color: step >= i + 1 ? '#fff' : 'var(--text-muted)',
              }}>
                {step > i + 1 ? '✓' : i + 1}
              </div>
              <span style={{ fontSize: 12.5, fontWeight: 700, color: step === i + 1 ? 'var(--primary)' : 'var(--text-muted)' }}>{label}</span>
            </div>
            {i === 0 && <div style={{ flex: 1, height: 2, background: step > 1 ? 'var(--primary)' : 'var(--border)', borderRadius: 999 }} />}
          </React.Fragment>
        ))}
      </div>

      {error && <Alert type="error">{error}</Alert>}

      {step === 1 && (
        <>
          {/* Car Summary */}
          <div style={{ display: 'flex', gap: 12, padding: '12px 16px', background: 'var(--bg)', borderRadius: 12, marginBottom: 20, alignItems: 'center' }}>
            <span style={{ fontSize: 32 }}>🚘</span>
            <div>
              <div style={{ fontWeight: 800, fontSize: 15, color: 'var(--text-primary)' }}>{car.brand} {car.model}</div>
              <div style={{ fontSize: 13, color: 'var(--text-muted)' }}>{car.year} • {car.fuelType} • {car.transmission}</div>
              <div style={{ fontWeight: 800, color: 'var(--primary)', fontSize: 16, marginTop: 2 }}>₹{Number(car.dailyRate).toLocaleString('en-IN')}/day</div>
            </div>
          </div>

          {/* Locations */}
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12, marginBottom: 14 }}>
            <LocationInput
              label="Pickup Location *"
              placeholder="e.g. Mumbai Airport"
              value={booking.pickupLocation}
              onChange={val => setBooking(b => ({ ...b, pickupLocation: val }))}
            />
            <LocationInput
              label="Drop-off Location *"
              placeholder="e.g. Pune Station"
              value={booking.dropoffLocation}
              onChange={val => setBooking(b => ({ ...b, dropoffLocation: val }))}
            />
          </div>

          {/* Dates */}
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12, marginBottom: 14 }}>
            <div>
              <label style={{ fontSize: 12, fontWeight: 700, color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.5px', display: 'block', marginBottom: 6 }}>Pickup Date *</label>
              <input className="form-input" type="date" value={booking.pickupDate}
                min={new Date().toISOString().split('T')[0]}
                onChange={e => setBooking(b => ({ ...b, pickupDate: e.target.value }))} />
            </div>
            <div>
              <label style={{ fontSize: 12, fontWeight: 700, color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.5px', display: 'block', marginBottom: 6 }}>Return Date *</label>
              <input className="form-input" type="date" value={booking.returnDate}
                min={booking.pickupDate || new Date().toISOString().split('T')[0]}
                onChange={e => setBooking(b => ({ ...b, returnDate: e.target.value }))} />
            </div>
          </div>

          {/* Driver */}
          <label style={{ display: 'flex', alignItems: 'center', gap: 10, cursor: 'pointer', marginBottom: 14, padding: '12px 14px', background: 'var(--bg)', borderRadius: 10, border: `2px solid ${booking.withDriver ? 'var(--primary)' : 'var(--border)'}` }}>
            <input type="checkbox" checked={booking.withDriver} onChange={e => setBooking(b => ({ ...b, withDriver: e.target.checked }))}
              style={{ width: 16, height: 16, accentColor: 'var(--primary)' }} />
            <span style={{ fontSize: 13.5, fontWeight: 600, color: 'var(--text-secondary)' }}>🧑‍✈️ Include Driver Service</span>
            <span style={{ marginLeft: 'auto', fontSize: 13, fontWeight: 700, color: 'var(--primary)' }}>+₹500/day</span>
          </label>

          {/* Notes */}
          <div style={{ marginBottom: 20 }}>
            <label style={{ fontSize: 12, fontWeight: 700, color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.5px', display: 'block', marginBottom: 6 }}>Notes (optional)</label>
            <textarea className="form-input" rows={2} placeholder="Any special requests..." value={booking.notes}
              onChange={e => setBooking(b => ({ ...b, notes: e.target.value }))}
              style={{ resize: 'vertical', minHeight: 60 }} />
          </div>

          {/* Cost Preview */}
          {days > 0 && (
            <div style={{ background: 'var(--primary-light)', borderRadius: 12, padding: '14px 18px', marginBottom: 20, border: '1px solid rgba(37,99,235,0.12)' }}>
              <div style={{ fontSize: 12, fontWeight: 700, color: 'var(--text-muted)', textTransform: 'uppercase', marginBottom: 10 }}>
                Cost Breakdown {costLoading ? '⏳' : costPreview ? '✅ (Live)' : '(Estimated)'}
              </div>
              {[
                [`Car rental (${days} day${days > 1 ? 's' : ''})`, carCost],
                booking.withDriver ? [`Driver charge`, driverCost] : null,
                costPreview?.estimatedToll > 0 ? ['Toll charges (est.)', costPreview.estimatedToll] : null,
                costPreview?.insuranceTotal > 0 ? ['Insurance', costPreview.insuranceTotal] : null,
                [`GST / Tax`, gst],
              ].filter(Boolean).map(([label, value]) => (
                <div key={label} style={{ display: 'flex', justifyContent: 'space-between', fontSize: 13, padding: '5px 0', borderBottom: '1px solid rgba(37,99,235,0.08)' }}>
                  <span style={{ color: 'var(--text-secondary)' }}>{label}</span>
                  <span style={{ fontWeight: 600 }}>₹{Number(value).toLocaleString('en-IN')}</span>
                </div>
              ))}
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 16, fontWeight: 800, paddingTop: 10, color: 'var(--primary)', fontFamily: 'var(--font-display)' }}>
                <span>Total</span>
                <span>₹{total.toLocaleString('en-IN')}</span>
              </div>
              <div style={{ fontSize: 11.5, color: 'var(--text-muted)', marginTop: 6 }}>
                + ₹{deposit.toLocaleString('en-IN')} refundable security deposit
              </div>
            </div>
          )}

          <div style={{ display: 'flex', gap: 10 }}>
            <button onClick={onClose} style={{ flex: 1, padding: '12px', border: '1px solid var(--border)', borderRadius: 10, background: 'none', cursor: 'pointer', fontWeight: 600, fontSize: 14, color: 'var(--text-secondary)', fontFamily: 'var(--font)' }}>
              Cancel
            </button>
            <button onClick={handleCreateBooking} disabled={saving || days < 1}
              style={{ flex: 2, padding: '12px', borderRadius: 10, border: 'none', cursor: days >= 1 ? 'pointer' : 'not-allowed', background: days >= 1 ? 'var(--primary)' : 'var(--bg2)', color: days >= 1 ? '#fff' : 'var(--text-muted)', fontWeight: 700, fontSize: 14, fontFamily: 'var(--font)' }}>
              {saving ? 'Creating Booking...' : days > 0 ? 'Continue to Payment →' : 'Select Dates First'}
            </button>
          </div>
        </>
      )}

      {step === 2 && createdBooking && (
        <>
          {/* Booking Confirmation Banner */}
          <div style={{ background: 'rgba(16,185,129,0.07)', border: '1px solid rgba(16,185,129,0.2)', borderRadius: 12, padding: '14px 18px', marginBottom: 20 }}>
            <div style={{ fontSize: 13, fontWeight: 700, color: '#059669', marginBottom: 4 }}>✅ Booking Created!</div>
            <div style={{ fontFamily: 'var(--font-mono)', fontSize: 16, fontWeight: 800, color: 'var(--text-primary)' }}>
              {createdBooking.bookingNumber || `#${createdBooking.id}`}
            </div>
            <div style={{ fontSize: 13, color: 'var(--text-muted)', marginTop: 4 }}>
              {car.brand} {car.model} • {days} day{days > 1 ? 's' : ''} • ₹{total.toLocaleString('en-IN')}
            </div>
          </div>

          {/* Amount Due */}
          <div style={{ background: 'var(--primary-light)', borderRadius: 12, padding: '20px 18px', marginBottom: 20, border: '1px solid rgba(37,99,235,0.12)', textAlign: 'center' }}>
            <div style={{ fontSize: 12, color: 'var(--text-muted)', fontWeight: 700, textTransform: 'uppercase', marginBottom: 8 }}>Total Amount Due</div>
            <div style={{ fontFamily: 'var(--font-display)', fontSize: 36, fontWeight: 800, color: 'var(--primary)' }}>
              ₹{total.toLocaleString('en-IN')}
            </div>
            <div style={{ fontSize: 12, color: 'var(--text-muted)', marginTop: 6 }}>
              + ₹{deposit.toLocaleString('en-IN')} refundable security deposit
            </div>
          </div>

          {/* Razorpay Pay Button */}
          <button
            onClick={handleRazorpayPayment}
            disabled={saving}
            style={{
              width: '100%', padding: '16px', borderRadius: 12, border: 'none',
              background: saving ? '#93c5fd' : '#2563eb',
              color: '#fff', fontWeight: 800, fontSize: 16,
              fontFamily: 'var(--font)', cursor: saving ? 'not-allowed' : 'pointer',
              marginBottom: 12, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 10,
              transition: 'background 0.2s',
            }}
          >
            {saving ? (
              <>⏳ Opening Razorpay...</>
            ) : (
              <>🔐 Pay ₹{total.toLocaleString('en-IN')} with Razorpay</>
            )}
          </button>

          {/* Razorpay badge */}
          <div style={{ textAlign: 'center', fontSize: 12, color: 'var(--text-muted)', marginBottom: 16 }}>
            🔒 Secured by Razorpay · UPI · Cards · NetBanking · Wallets
          </div>

          {/* Test mode helper box */}
          <div style={{ background: '#fffde7', border: '1px solid #ffe082', borderRadius: 10, padding: '12px 16px', fontSize: 12, color: '#555', marginBottom: 20 }}>
            <strong>🧪 Test Mode — Use these credentials:</strong><br />
            Card: <code style={{ background: '#f5f5f5', padding: '1px 6px', borderRadius: 4 }}>4111 1111 1111 1111</code> &nbsp;
            Expiry: <code style={{ background: '#f5f5f5', padding: '1px 6px', borderRadius: 4 }}>12/26</code> &nbsp;
            CVV: <code style={{ background: '#f5f5f5', padding: '1px 6px', borderRadius: 4 }}>123</code> &nbsp;
            OTP: <code style={{ background: '#f5f5f5', padding: '1px 6px', borderRadius: 4 }}>1234</code>
          </div>

          <button onClick={() => setStep(1)} style={{ width: '100%', padding: '11px', border: '1px solid var(--border)', borderRadius: 10, background: 'none', cursor: 'pointer', fontWeight: 600, fontSize: 14, color: 'var(--text-secondary)', fontFamily: 'var(--font)' }}>
            ← Back to Booking Details
          </button>
        </>
      )}
    </Modal>
  );
}

// ─── Success Modal ────────────────────────────────────────────────────────────
function SuccessModal({ booking, car, onClose, onTrack }) {
  return (
    <Modal title="Booking Confirmed!" onClose={onClose} size="440px">
      <div style={{ textAlign: 'center', padding: '8px 0 20px' }}>
        <div style={{ fontSize: 64, marginBottom: 12 }}>🎉</div>
        <div style={{ fontFamily: 'var(--font-display)', fontSize: 20, fontWeight: 800, color: 'var(--text-primary)', marginBottom: 8 }}>
          You're all set!
        </div>
        <div style={{ fontSize: 14, color: 'var(--text-muted)', marginBottom: 20 }}>
          Your {car.brand} {car.model} has been booked successfully
        </div>
        <div style={{ background: 'var(--bg)', borderRadius: 12, padding: '16px', marginBottom: 20 }}>
          <div style={{ fontSize: 11, color: 'var(--text-muted)', fontWeight: 700, textTransform: 'uppercase', marginBottom: 6 }}>Booking Number</div>
          <div style={{ fontFamily: 'var(--font-mono)', fontSize: 22, fontWeight: 800, color: 'var(--primary)' }}>
            {booking?.bookingNumber || `#${booking?.id}`}
          </div>
        </div>
        <div style={{ fontSize: 13, color: 'var(--text-muted)', marginBottom: 24 }}>
          A confirmation has been recorded. You can track your booking status at any time.
        </div>
      </div>
      <div style={{ display: 'flex', gap: 10 }}>
        <button onClick={onClose}
          style={{ flex: 1, padding: '12px', border: '1px solid var(--border)', borderRadius: 10, background: 'none', cursor: 'pointer', fontWeight: 600, fontSize: 14, color: 'var(--text-secondary)', fontFamily: 'var(--font)' }}>
          Browse More
        </button>
        <button onClick={onTrack}
          style={{ flex: 1, padding: '12px', borderRadius: 10, border: 'none', cursor: 'pointer', background: 'var(--primary)', color: '#fff', fontWeight: 700, fontSize: 14, fontFamily: 'var(--font)' }}>
          Track Booking →
        </button>
      </div>
    </Modal>
  );
}

// ─── Main Page ────────────────────────────────────────────────────────────────
export default function BrowseCarsPage({ onNavigate, onBack }) {
  const { user } = useAuth();
  const [cars, setCars] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [page, setPage] = useState(0);
  const [hasMore, setHasMore] = useState(true); // ✅ FIX BUG-003: proper "has more" tracking
  const [filter, setFilter] = useState({ category: '', search: '', fuel: '', transmission: '' });
  const [detailCar, setDetailCar] = useState(null);
  const [bookingCar, setBookingCar] = useState(null);
  const [successData, setSuccessData] = useState(null);

  useEffect(() => {
    const load = async () => {
      setLoading(true);
      try {
        const [carsRes, catRes] = await Promise.all([
          carsAPI.getAvailable(page),
          categoriesAPI.getAll(),
        ]);
        if (carsRes.success) {
          const data = carsRes.data || [];
          setCars(data);
          // ✅ FIX BUG-003: disable Next when fewer than page size returned
          setHasMore(data.length >= 12);
        }
        if (catRes.success) setCategories(catRes.data || []);
      } catch (e) { setError(e.message); }
      finally { setLoading(false); }
    };
    load();
  }, [page]);

  const filtered = cars.filter(c => {
    const matchSearch = !filter.search || `${c.brand} ${c.model}`.toLowerCase().includes(filter.search.toLowerCase());
    const matchCat = !filter.category || String(c.categoryId) === filter.category;
    const matchFuel = !filter.fuel || c.fuelType === filter.fuel;
    const matchTx = !filter.transmission || c.transmission === filter.transmission;
    return matchSearch && matchCat && matchFuel && matchTx;
  });

  const handleBookSuccess = (booking) => {
    setSuccessData({ booking, car: bookingCar });
    setBookingCar(null);
  };

  // ✅ FIX BUG-002: check role before opening BookingModal
  const handleBookClick = (car) => {
    if (!user) {
      setError('Please log in to book a car.');
      return;
    }
    const role = user.role || user.authorities?.[0]?.authority;
    if (role && role !== 'ROLE_CUSTOMER' && role !== 'ROLE_ADMIN') {
      setError('Only customers can book cars.');
      return;
    }
    setBookingCar(car);
  };

  return (
    <div className="page-container">
      {/* Header */}
      <div className="page-header" style={{ marginBottom: 20 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
          {onBack && (
            <button onClick={onBack}
              style={{ background: 'var(--bg2)', border: '1px solid var(--border)', borderRadius: 10, padding: '8px 14px', cursor: 'pointer', fontSize: 13, fontWeight: 600, color: 'var(--text-secondary)', display: 'flex', alignItems: 'center', gap: 6, fontFamily: 'var(--font)' }}>
              ← Back
            </button>
          )}
          <div>
            <h1 className="page-title">Browse Cars</h1>
            <p className="page-subtitle">{filtered.length} vehicle{filtered.length !== 1 ? 's' : ''} available for booking</p>
          </div>
        </div>
      </div>

      {error && <Alert type="error">{error}</Alert>}
      {!user && (
        <Alert type="info">
          👋 You're browsing as a guest. <strong>Log in</strong> to book a car.
        </Alert>
      )}

      {/* Filters */}
      <div style={{
        background: 'var(--card-bg)', border: '1px solid var(--border)', borderRadius: 'var(--radius-lg)',
        padding: '16px 20px', marginBottom: 24, display: 'flex', gap: 12, flexWrap: 'wrap', alignItems: 'center',
        boxShadow: 'var(--shadow-sm)'
      }}>
        <div style={{ position: 'relative', flex: 1, minWidth: 200 }}>
          <span style={{ position: 'absolute', left: 12, top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }}>🔍</span>
          <input className="form-input" placeholder="Search brand, model..."
            value={filter.search} onChange={e => setFilter(f => ({ ...f, search: e.target.value }))}
            style={{ paddingLeft: 36 }} />
        </div>
        <select className="form-select" style={{ width: 160 }} value={filter.category}
          onChange={e => setFilter(f => ({ ...f, category: e.target.value }))}>
          <option value="">All Categories</option>
          {categories.map(c => <option key={c.id} value={String(c.id)}>{c.name}</option>)}
        </select>
        <select className="form-select" style={{ width: 140 }} value={filter.fuel}
          onChange={e => setFilter(f => ({ ...f, fuel: e.target.value }))}>
          <option value="">All Fuels</option>
          {['PETROL', 'DIESEL', 'ELECTRIC', 'HYBRID'].map(f => <option key={f} value={f}>{f}</option>)}
        </select>
        <select className="form-select" style={{ width: 150 }} value={filter.transmission}
          onChange={e => setFilter(f => ({ ...f, transmission: e.target.value }))}>
          <option value="">All Transmissions</option>
          <option value="MANUAL">Manual</option>
          <option value="AUTOMATIC">Automatic</option>
        </select>
        {(filter.search || filter.category || filter.fuel || filter.transmission) && (
          <button className="btn-secondary" onClick={() => setFilter({ category: '', search: '', fuel: '', transmission: '' })}>
            ✕ Clear
          </button>
        )}
      </div>

      {loading ? (
        <div style={{ textAlign: 'center', padding: 60, color: 'var(--text-muted)', fontSize: 14 }}>
          <div style={{ fontSize: 36, marginBottom: 12 }}>🔄</div>
          Loading available cars...
        </div>
      ) : filtered.length === 0 ? (
        <div style={{ textAlign: 'center', padding: 60 }}>
          <div style={{ fontSize: 64, marginBottom: 12, opacity: 0.3 }}>🚘</div>
          <div style={{ fontSize: 18, fontWeight: 700, color: 'var(--text-primary)', marginBottom: 8 }}>No cars found</div>
          <div style={{ fontSize: 14, color: 'var(--text-muted)' }}>Try adjusting your filters</div>
        </div>
      ) : (
        <div className="car-grid">
          {filtered.map(car => (
            <div key={car.id} className="car-card" style={{ cursor: 'pointer' }}>
              {/* Image */}
              <div className="car-card-image" onClick={() => setDetailCar(car)}>
                {car.imageUrl ? (
                  <img src={car.imageUrl} alt={`${car.brand} ${car.model}`}
                    style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                    onError={e => { e.target.style.display = 'none'; }} />
                ) : (
                  <span style={{ fontSize: 72, opacity: 0.3 }}>🚘</span>
                )}
                {/* ✅ FIX BUG-004: was car.available, now car.isAvailable */}
                <div style={{ position: 'absolute', top: 10, right: 10 }}>
                  <span style={{
                    background: car.isAvailable ? '#dcfce7' : '#fee2e2',
                    color: car.isAvailable ? '#16a34a' : '#dc2626',
                    fontWeight: 700, fontSize: 11, padding: '3px 10px', borderRadius: 999
                  }}>
                    {car.isAvailable ? '✓ Available' : '✗ Unavailable'}
                  </span>
                </div>
                <div style={{
                  position: 'absolute', inset: 0, background: 'rgba(0,0,0,0)',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  transition: 'background 0.2s', borderRadius: 'inherit'
                }}
                  onMouseEnter={e => e.currentTarget.style.background = 'rgba(0,0,0,0.25)'}
                  onMouseLeave={e => e.currentTarget.style.background = 'rgba(0,0,0,0)'}>
                </div>
              </div>

              {/* Body */}
              <div className="car-card-body">
                <div className="car-name">{car.brand} {car.model}</div>
                <div className="car-model">{car.year} • {car.color || 'N/A'}</div>
                <div className="car-tags">
                  {car.seats && <span className="car-tag">👥 {car.seats}</span>}
                  {car.fuelType && <span className="car-tag">⛽ {car.fuelType}</span>}
                  {car.transmission && <span className="car-tag">⚙️ {car.transmission}</span>}
                </div>
                <div style={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between', marginTop: 8 }}>
                  <div>
                    <div className="car-price">₹{Number(car.dailyRate || 0).toLocaleString('en-IN')}</div>
                    <div className="car-price-label">per day</div>
                  </div>
                  <div style={{ display: 'flex', gap: 8 }}>
                    <button style={{
                      padding: '8px 12px', border: '1px solid var(--border)', borderRadius: 8,
                      background: 'none', cursor: 'pointer', fontSize: 12, fontWeight: 600,
                      color: 'var(--text-secondary)', fontFamily: 'var(--font)'
                    }} onClick={() => setDetailCar(car)}>
                      Details
                    </button>
                    {/* ✅ FIX BUG-001 + BUG-004: login guard + isAvailable check */}
                    <button
                      className="btn-primary"
                      style={{ fontSize: 12.5, padding: '8px 14px', opacity: car.isAvailable ? 1 : 0.5 }}
                      disabled={!car.isAvailable}
                      onClick={(e) => { e.stopPropagation(); handleBookClick(car); }}>
                      Book →
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* ✅ FIX BUG-003: Next disabled when hasMore is false */}
      {!loading && (
        <div style={{ display: 'flex', justifyContent: 'center', gap: 8, marginTop: 28 }}>
          <button className="btn-secondary" disabled={page === 0} onClick={() => setPage(p => p - 1)}>← Prev</button>
          <span style={{ padding: '9px 16px', fontSize: 13, fontWeight: 600, color: 'var(--text-muted)' }}>Page {page + 1}</span>
          <button className="btn-secondary" disabled={!hasMore} onClick={() => setPage(p => p + 1)}>Next →</button>
        </div>
      )}

      {/* Modals */}
      {detailCar && (
        <CarDetailModal
          car={detailCar}
          onClose={() => setDetailCar(null)}
          onBook={(car) => {
            handleBookClick(car);
          }}
        />
      )}

      {bookingCar && (
        <BookingModal
          car={bookingCar}
          onClose={() => setBookingCar(null)}
          onSuccess={handleBookSuccess}
        />
      )}

      {successData && (
        <SuccessModal
          booking={successData.booking}
          car={successData.car}
          onClose={() => setSuccessData(null)}
          onTrack={() => {
            setSuccessData(null);
            onNavigate && onNavigate('track-booking');
          }}
        />
      )}
    </div>
  );
}