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

// ─── Booking + Payment Modal ──────────────────────────────────────────────────
function BookingModal({ car, onClose, onSuccess }) {
  const { user } = useAuth();
  const [step, setStep] = useState(1);
  const [booking, setBooking] = useState({
    pickupDate: '', returnDate: '', withDriver: false,
    pickupLocation: '', dropoffLocation: '', notes: ''
  });
  // ✅ FIX BUG-005: BANK_TRANSFER → NET_BANKING to match backend accepted values
  const [paymentMethod, setPaymentMethod] = useState('CASH');
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');
  const [createdBooking, setCreatedBooking] = useState(null);

  const calcDays = () => {
    if (!booking.pickupDate || !booking.returnDate) return 0;
    return Math.max(0, Math.floor((new Date(booking.returnDate) - new Date(booking.pickupDate)) / 86400000));
  };

  const days = calcDays();
  const carCost = days * Number(car.dailyRate || 0);
  const driverCost = booking.withDriver ? days * 500 : 0;
  const deposit = Number(car.dailyRate || 0) * 3;
  const subtotal = carCost + driverCost;
  const gst = Math.round(subtotal * 0.18);
  const total = subtotal + gst;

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

  const handlePayment = async () => {
    if (!createdBooking) return;
    setSaving(true); setError('');
    try {
      const res = await paymentsAPI.process(createdBooking.id, paymentMethod);
      if (res.success) {
        onSuccess(createdBooking);
      } else {
        setError(res.message || 'Payment failed');
      }
    } catch (e) { setError(e.message); }
    finally { setSaving(false); }
  };

  // ✅ FIX BUG-005: Changed BANK_TRANSFER → NET_BANKING to match backend enum
  const PAYMENT_METHODS = [
    { id: 'CASH', icon: '💵', label: 'Cash on Pickup' },
    { id: 'UPI', icon: '📱', label: 'UPI' },
    { id: 'CARD', icon: '💳', label: 'Credit/Debit Card' },
    { id: 'NET_BANKING', icon: '🏦', label: 'Net Banking' },
  ];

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
            <div>
              <label style={{ fontSize: 12, fontWeight: 700, color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.5px', display: 'block', marginBottom: 6 }}>Pickup Location *</label>
              <input className="form-input" placeholder="e.g. Mumbai Airport" value={booking.pickupLocation}
                onChange={e => setBooking(b => ({ ...b, pickupLocation: e.target.value }))} />
            </div>
            <div>
              <label style={{ fontSize: 12, fontWeight: 700, color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.5px', display: 'block', marginBottom: 6 }}>Drop-off Location *</label>
              <input className="form-input" placeholder="e.g. Pune Station" value={booking.dropoffLocation}
                onChange={e => setBooking(b => ({ ...b, dropoffLocation: e.target.value }))} />
            </div>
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
              <div style={{ fontSize: 12, fontWeight: 700, color: 'var(--text-muted)', textTransform: 'uppercase', marginBottom: 10 }}>Cost Breakdown</div>
              {[
                [`Car rental (${days} day${days > 1 ? 's' : ''} × ₹${Number(car.dailyRate).toLocaleString('en-IN')})`, carCost],
                booking.withDriver ? [`Driver charge (${days} day${days > 1 ? 's' : ''} × ₹500)`, driverCost] : null,
                ['GST (18%)', gst],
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
          {/* Booking Confirmation */}
          <div style={{ background: 'rgba(16,185,129,0.07)', border: '1px solid rgba(16,185,129,0.2)', borderRadius: 12, padding: '14px 18px', marginBottom: 20 }}>
            <div style={{ fontSize: 13, fontWeight: 700, color: '#059669', marginBottom: 4 }}>✅ Booking Created!</div>
            <div style={{ fontFamily: 'var(--font-mono)', fontSize: 16, fontWeight: 800, color: 'var(--text-primary)' }}>
              {createdBooking.bookingNumber || `#${createdBooking.id}`}
            </div>
            <div style={{ fontSize: 13, color: 'var(--text-muted)', marginTop: 4 }}>
              {car.brand} {car.model} • {days} day{days > 1 ? 's' : ''} • ₹{total.toLocaleString('en-IN')}
            </div>
          </div>

          {/* Payment Method */}
          <div style={{ marginBottom: 20 }}>
            <div style={{ fontSize: 13, fontWeight: 700, color: 'var(--text-secondary)', marginBottom: 12 }}>SELECT PAYMENT METHOD</div>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
              {PAYMENT_METHODS.map(pm => (
                <button key={pm.id} onClick={() => setPaymentMethod(pm.id)}
                  style={{
                    padding: '14px 12px', borderRadius: 12, border: `2px solid ${paymentMethod === pm.id ? 'var(--primary)' : 'var(--border)'}`,
                    background: paymentMethod === pm.id ? 'var(--primary-light)' : 'var(--bg)',
                    cursor: 'pointer', textAlign: 'left', transition: 'all 0.2s', fontFamily: 'var(--font)'
                  }}>
                  <div style={{ fontSize: 22, marginBottom: 4 }}>{pm.icon}</div>
                  <div style={{ fontSize: 13, fontWeight: 700, color: paymentMethod === pm.id ? 'var(--primary)' : 'var(--text-primary)' }}>{pm.label}</div>
                </button>
              ))}
            </div>
          </div>

          {/* UPI/Card Inputs (simulated) */}
          {paymentMethod === 'UPI' && (
            <div style={{ marginBottom: 16 }}>
              <label style={{ fontSize: 12, fontWeight: 700, color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.5px', display: 'block', marginBottom: 6 }}>UPI ID</label>
              <input className="form-input" placeholder="yourname@upi" />
            </div>
          )}
          {paymentMethod === 'CARD' && (
            <div style={{ marginBottom: 16, display: 'flex', flexDirection: 'column', gap: 10 }}>
              <input className="form-input" placeholder="Card Number" maxLength={19} />
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
                <input className="form-input" placeholder="MM / YY" />
                <input className="form-input" placeholder="CVV" maxLength={3} />
              </div>
              <input className="form-input" placeholder="Name on Card" />
            </div>
          )}

          {/* Amount Due */}
          <div style={{ background: 'var(--primary-light)', borderRadius: 12, padding: '14px 18px', marginBottom: 20, display: 'flex', justifyContent: 'space-between', alignItems: 'center', border: '1px solid rgba(37,99,235,0.12)' }}>
            <div>
              <div style={{ fontSize: 12, color: 'var(--text-muted)', fontWeight: 700 }}>AMOUNT DUE</div>
              <div style={{ fontFamily: 'var(--font-display)', fontSize: 28, fontWeight: 800, color: 'var(--primary)' }}>
                ₹{total.toLocaleString('en-IN')}
              </div>
            </div>
            <div style={{ fontSize: 32 }}>
              {PAYMENT_METHODS.find(p => p.id === paymentMethod)?.icon}
            </div>
          </div>

          <div style={{ display: 'flex', gap: 10 }}>
            <button onClick={() => setStep(1)} style={{ flex: 1, padding: '12px', border: '1px solid var(--border)', borderRadius: 10, background: 'none', cursor: 'pointer', fontWeight: 600, fontSize: 14, color: 'var(--text-secondary)', fontFamily: 'var(--font)' }}>
              ← Back
            </button>
            <button onClick={handlePayment} disabled={saving}
              style={{ flex: 2, padding: '12px', borderRadius: 10, border: 'none', cursor: 'pointer', background: 'var(--primary)', color: '#fff', fontWeight: 700, fontSize: 14, fontFamily: 'var(--font)' }}>
              {saving ? 'Processing Payment...' : `Pay ₹${total.toLocaleString('en-IN')} →`}
            </button>
          </div>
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