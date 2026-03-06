
// import React, { useEffect, useState, useCallback } from 'react';
// import { customerAPI } from '../../services/api';
// import { useAuth } from '../../context/AuthContext';
// import { Loading, Alert } from '../../components/common/UIComponents';

// /* ── helpers ──────────────────────────────────────────────── */
// const fmt = (n) => `₹${Number(n || 0).toLocaleString('en-IN')}`;
// const fmtDate = (d) => d
//     ? new Date(d).toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: '2-digit' })
//     : '—';

// // ✅ FIX: backend (JdbcTemplate) returns snake_case. These helpers
// //         read both formats so either works.
// const g = (obj, camel, snake) => obj?.[camel] ?? obj?.[snake];

// const STATUS_COLORS = {
//     PENDING: { bg: '#fef3c7', color: '#92400e', border: '#fcd34d' },
//     CONFIRMED: { bg: '#dbeafe', color: '#1e40af', border: '#93c5fd' },
//     ACTIVE: { bg: '#d1fae5', color: '#065f46', border: '#6ee7b7' },
//     COMPLETED: { bg: '#f0fdf4', color: '#166534', border: '#86efac' },
//     CANCELLED: { bg: '#fee2e2', color: '#991b1b', border: '#fca5a5' },
// };

// const Badge = ({ status }) => {
//     const s = STATUS_COLORS[status] || { bg: '#f3f4f6', color: '#374151', border: '#d1d5db' };
//     return (
//         <span style={{
//             background: s.bg, color: s.color, border: `1px solid ${s.border}`,
//             padding: '3px 10px', borderRadius: 20, fontSize: 11, fontWeight: 700,
//             textTransform: 'uppercase', letterSpacing: '0.05em', whiteSpace: 'nowrap',
//         }}>{status}</span>
//     );
// };

// /* ═══════════════════════════════════════════════════════════
//    DASHBOARD PAGE  (default export)
// ═══════════════════════════════════════════════════════════ */
// export default function CustomerDashboardPage({ onNavigate }) {
//     const { user } = useAuth();
//     const [data, setData] = useState(null);
//     const [profile, setProfile] = useState(null);
//     const [loading, setLoading] = useState(true);
//     const [error, setError] = useState('');

//     useEffect(() => {
//         Promise.all([
//             customerAPI.getDashboard(),
//             customerAPI.getProfile(),
//         ]).then(([dashRes, profileRes]) => {
//             if (dashRes.success !== false) setData(dashRes.data);
//             if (profileRes.success !== false) setProfile(profileRes.data);
//         }).catch(e => setError(e.message))
//             .finally(() => setLoading(false));
//     }, []);

//     if (loading) return <Loading />;

//     const stats = data?.stats || {};
//     const activeBooking = data?.activeBooking?.[0];

//     // ✅ FIX: backend returns full_name (snake_case)
//     const name = g(profile, 'fullName', 'full_name') || user?.fullName || 'Customer';
//     const licenseStatus = g(profile, 'licenseStatus', 'license_status') || 'NOT_SUBMITTED';

//     return (
//         <div className="page-container">
//             <div className="page-header">
//                 <div>
//                     <h1 className="page-title">My Dashboard</h1>
//                     <p className="page-subtitle">Welcome back, {name.split(' ')[0]}!</p>
//                 </div>
//                 <button className="btn-primary" onClick={() => onNavigate?.('browse-cars')}>🚘 Browse Cars</button>
//             </div>

//             {error && <Alert type="error">{error}</Alert>}

//             {/* License Warning Banner */}
//             {licenseStatus !== 'VERIFIED' && (
//                 <div style={{
//                     background: 'rgba(245,158,11,0.08)', border: '1px solid rgba(245,158,11,0.3)',
//                     borderRadius: 12, padding: '14px 18px', marginBottom: 20,
//                     display: 'flex', alignItems: 'center', gap: 12,
//                 }}>
//                     <span style={{ fontSize: 24 }}>⚠️</span>
//                     <div style={{ flex: 1 }}>
//                         <div style={{ fontWeight: 700, color: '#d97706', fontSize: 14 }}>
//                             {licenseStatus === 'NOT_SUBMITTED' ? 'License Not Submitted' : `License ${licenseStatus}`}
//                         </div>
//                         <div style={{ fontSize: 13, color: 'var(--text-muted)' }}>
//                             Submit your driving license to unlock all booking features
//                         </div>
//                     </div>
//                     <button className="btn-primary" style={{ fontSize: 12, flexShrink: 0 }}
//                         onClick={() => onNavigate?.('customer-profile')}>
//                         Submit License →
//                     </button>
//                 </div>
//             )}

//             {/* Active Booking Banner */}
//             {activeBooking && (
//                 <div style={{
//                     background: 'linear-gradient(135deg, var(--primary) 0%, #1d4ed8 100%)',
//                     borderRadius: 16, padding: 24, marginBottom: 24, color: '#fff',
//                 }}>
//                     <div style={{ fontSize: 12, fontWeight: 700, opacity: 0.7, textTransform: 'uppercase', letterSpacing: 1, marginBottom: 8 }}>
//                         Active Booking
//                     </div>
//                     <div style={{ fontSize: 20, fontWeight: 800, marginBottom: 4 }}>
//                         {/* backend aliases: brand, model (set in JOIN) */}
//                         {activeBooking.brand} {activeBooking.model}
//                     </div>
//                     <div style={{ opacity: 0.8, fontSize: 14, marginBottom: 16 }}>
//                         Booking #{g(activeBooking, 'bookingNumber', 'booking_number')} • {activeBooking.status}
//                     </div>
//                     <button onClick={() => onNavigate?.('track-booking')} style={{
//                         background: 'rgba(255,255,255,0.2)', border: '1px solid rgba(255,255,255,0.3)',
//                         color: '#fff', padding: '8px 18px', borderRadius: 8,
//                         fontWeight: 700, cursor: 'pointer', fontSize: 13, fontFamily: 'var(--font)',
//                     }}>
//                         Track This Booking →
//                     </button>
//                 </div>
//             )}

//             {/* Stats */}
//             <div className="grid-4" style={{ marginBottom: 24 }}>
//                 {[
//                     { icon: '📋', label: 'Total Bookings', value: stats.totalBookings || 0, accent: 'blue' },
//                     { icon: '✅', label: 'Completed', value: stats.completedBookings || 0, accent: 'green' },
//                     { icon: '⏳', label: 'Pending', value: stats.pendingBookings || 0, accent: 'gold' },
//                     { icon: '❌', label: 'Cancelled', value: stats.cancelledBookings || 0, accent: 'red' },
//                 ].map(({ icon, label, value }) => (
//                     <div key={label} style={{
//                         background: 'var(--card-bg)', border: '1px solid var(--border)',
//                         borderRadius: 'var(--radius-lg)', padding: 20,
//                     }}>
//                         <div style={{ fontSize: 28 }}>{icon}</div>
//                         <div style={{ fontSize: 28, fontWeight: 800, color: 'var(--text-primary)', fontFamily: 'var(--font-display)' }}>{value}</div>
//                         <div style={{ fontSize: 13, color: 'var(--text-muted)', fontWeight: 600 }}>{label}</div>
//                     </div>
//                 ))}
//             </div>

//             {/* Quick Links */}
//             <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: 14 }}>
//                 {[
//                     { icon: '🚘', label: 'Browse & Book Cars', page: 'browse-cars', color: '#2563eb' },
//                     { icon: '📋', label: 'My Bookings', page: 'my-bookings', color: '#16a34a' },
//                     { icon: '🔍', label: 'Track Booking', page: 'track-booking', color: '#d97706' },
//                     { icon: '👤', label: 'My Profile', page: 'customer-profile', color: '#7c3aed' },
//                     {
//                         icon: '🔔', label: `Notifications${stats.unreadNotifications > 0 ? ` (${stats.unreadNotifications})` : ''}`,
//                         page: 'notifications', color: '#ea580c'
//                     },
//                     { icon: '⚖️', label: 'My Disputes', page: 'customer-disputes', color: '#0891b2' },
//                 ].map(({ icon, label, page, color }) => (
//                     <button key={page} onClick={() => onNavigate?.(page)} style={{
//                         padding: '16px 18px', borderRadius: 12, border: `1px solid ${color}20`,
//                         background: `${color}08`, cursor: 'pointer', textAlign: 'left',
//                         fontFamily: 'var(--font)', transition: 'all 0.2s',
//                     }}
//                         onMouseEnter={e => e.currentTarget.style.background = `${color}15`}
//                         onMouseLeave={e => e.currentTarget.style.background = `${color}08`}
//                     >
//                         <div style={{ fontSize: 24, marginBottom: 8 }}>{icon}</div>
//                         <div style={{ fontSize: 14, fontWeight: 700, color }}>{label}</div>
//                     </button>
//                 ))}
//             </div>
//         </div>
//     );
// }

// /* ═══════════════════════════════════════════════════════════
//    MY BOOKINGS PAGE  (named export)
// ═══════════════════════════════════════════════════════════ */
// export function CustomerBookingsPage({ onNavigate }) {
//     const [bookings, setBookings] = useState([]);
//     const [loading, setLoading] = useState(true);
//     const [error, setError] = useState('');
//     const [statusFilter, setStatusFilter] = useState('');
//     const [search, setSearch] = useState('');
//     const [cancellingId, setCancellingId] = useState(null);
//     const [successMsg, setSuccessMsg] = useState('');

//     const load = useCallback(() => {
//         setLoading(true);
//         customerAPI.getBookings(0, 50, statusFilter)
//             .then(r => { if (r.success !== false) setBookings(r.data || []); else setError(r.message); })
//             .catch(e => setError(e.message))
//             .finally(() => setLoading(false));
//     }, [statusFilter]);

//     useEffect(() => { load(); }, [load]);

//     const handleCancel = async (id) => {
//         if (!window.confirm('Are you sure you want to cancel this booking?')) return;
//         setCancellingId(id);
//         try {
//             // POST /api/customer/bookings/{id}/cancel  (or use bookingsAPI if available)
//             const res = await customerAPI.cancelBooking(id);
//             if (res.success !== false) { setSuccessMsg('Booking cancelled.'); load(); }
//             else setError(res.message || 'Cancel failed');
//         } catch (e) { setError(e.message); }
//         finally {
//             setCancellingId(null);
//             setTimeout(() => setSuccessMsg(''), 3000);
//         }
//     };

//     const filtered = bookings.filter(b => {
//         const txt = `${g(b, 'bookingNumber', 'booking_number') || ''} ${g(b, 'carBrand', 'car_brand') || ''} ${g(b, 'carModel', 'car_model') || ''}`.toLowerCase();
//         return !search || txt.includes(search.toLowerCase());
//     });

//     if (loading) return <Loading text="Loading your bookings..." />;

//     return (
//         <div className="page-container">
//             <div className="page-header">
//                 <div>
//                     <h1 className="page-title">My Bookings</h1>
//                     <p className="page-subtitle">{bookings.length} booking{bookings.length !== 1 ? 's' : ''}</p>
//                 </div>
//                 <button className="btn-primary" onClick={() => onNavigate?.('browse-cars')}>+ New Booking</button>
//             </div>

//             {error && <Alert type="error">{error}</Alert>}
//             {successMsg && <Alert type="success">{successMsg}</Alert>}

//             {/* Filters */}
//             <div style={{ display: 'flex', gap: 10, marginBottom: 20, flexWrap: 'wrap' }}>
//                 <input
//                     placeholder="🔍 Search by booking #, car name..."
//                     value={search} onChange={e => setSearch(e.target.value)}
//                     style={{
//                         flex: 1, minWidth: 220, padding: '9px 14px', borderRadius: 8,
//                         border: '1px solid var(--border)', background: 'var(--surface)',
//                         color: 'var(--text-primary)', fontSize: 13,
//                     }}
//                 />
//                 <select value={statusFilter} onChange={e => setStatusFilter(e.target.value)}
//                     style={{
//                         padding: '9px 14px', borderRadius: 8, border: '1px solid var(--border)',
//                         background: 'var(--surface)', color: 'var(--text-primary)', fontSize: 13,
//                     }}>
//                     {['', 'PENDING', 'CONFIRMED', 'ACTIVE', 'COMPLETED', 'CANCELLED'].map(s => (
//                         <option key={s} value={s}>{s || 'All Statuses'}</option>
//                     ))}
//                 </select>
//             </div>

//             {/* Status Pills */}
//             <div style={{ display: 'flex', gap: 10, marginBottom: 20, flexWrap: 'wrap' }}>
//                 {[
//                     { label: 'Pending', color: '#f59e0b' },
//                     { label: 'Active', color: '#10b981' },
//                     { label: 'Completed', color: '#059669' },
//                     { label: 'Cancelled', color: '#ef4444' },
//                 ].map(({ label, color }) => (
//                     <div key={label}
//                         onClick={() => setStatusFilter(statusFilter === label.toUpperCase() ? '' : label.toUpperCase())}
//                         style={{
//                             background: 'var(--surface)',
//                             border: `1px solid ${statusFilter === label.toUpperCase() ? color : 'var(--border)'}`,
//                             borderRadius: 8, padding: '8px 14px',
//                             display: 'flex', gap: 8, alignItems: 'center', cursor: 'pointer',
//                         }}>
//                         <span style={{ fontSize: 15, fontWeight: 800, color }}>
//                             {bookings.filter(b => b.status === label.toUpperCase()).length}
//                         </span>
//                         <span style={{ fontSize: 11, color: 'var(--text-muted)', fontWeight: 600 }}>{label}</span>
//                     </div>
//                 ))}
//                 {statusFilter && (
//                     <button onClick={() => setStatusFilter('')} className="btn-secondary" style={{ fontSize: 11 }}>✕ Clear</button>
//                 )}
//             </div>

//             {/* Empty state */}
//             {filtered.length === 0 ? (
//                 <div style={{ textAlign: 'center', padding: 60, color: 'var(--text-muted)' }}>
//                     <div style={{ fontSize: 52, marginBottom: 14 }}>📋</div>
//                     <div style={{ fontWeight: 700, fontSize: 16, marginBottom: 8 }}>No bookings found</div>
//                     <button className="btn-primary" onClick={() => onNavigate?.('browse-cars')}>Browse Cars →</button>
//                 </div>
//             ) : (
//                 <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
//                     {filtered.map(b => {
//                         // ✅ FIX: read both camelCase and snake_case for every field
//                         const bookingNo = g(b, 'bookingNumber', 'booking_number') || `#${b.id}`;
//                         const carName = `${g(b, 'carBrand', 'car_brand') || ''} ${g(b, 'carModel', 'car_model') || ''}`.trim() || '—';
//                         const pickup = g(b, 'pickupDate', 'pickup_date');
//                         const returns = g(b, 'returnDate', 'return_date');
//                         const amount = g(b, 'totalAmount', 'total_amount');
//                         const days = g(b, 'totalDays', 'total_days');
//                         const vendor = g(b, 'vendorName', 'vendor_name') || b.vendorCompanyName;
//                         const driver = g(b, 'driverName', 'driver_name');
//                         const regNo = g(b, 'registrationNo', 'registration_no');
//                         const payStatus = g(b, 'paymentStatus', 'payment_status');
//                         const payMethod = g(b, 'paymentMethod', 'payment_method');
//                         const pickupLoc = g(b, 'pickupLocation', 'pickup_location');
//                         const dropLoc = g(b, 'dropoffLocation', 'dropoff_location');
//                         const canCancel = b.status === 'PENDING' || b.status === 'CONFIRMED';

//                         return (
//                             <div key={b.id} style={{
//                                 background: 'var(--surface)', borderRadius: 14,
//                                 border: '1px solid var(--border)', overflow: 'hidden',
//                                 transition: 'box-shadow 0.2s',
//                             }}
//                                 onMouseEnter={e => e.currentTarget.style.boxShadow = '0 4px 20px rgba(0,0,0,0.08)'}
//                                 onMouseLeave={e => e.currentTarget.style.boxShadow = 'none'}
//                             >
//                                 {/* Header */}
//                                 <div style={{
//                                     display: 'flex', alignItems: 'center', justifyContent: 'space-between',
//                                     padding: '12px 20px', borderBottom: '1px solid var(--border)', background: 'var(--bg2)',
//                                 }}>
//                                     <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
//                                         <span style={{ fontFamily: 'monospace', fontSize: 13, color: 'var(--primary)', fontWeight: 700 }}>{bookingNo}</span>
//                                         <Badge status={b.status} />
//                                     </div>
//                                     <div style={{ fontWeight: 800, fontSize: 16, color: 'var(--text-primary)' }}>{fmt(amount)}</div>
//                                 </div>

//                                 {/* Body */}
//                                 <div style={{ padding: '16px 20px' }}>
//                                     <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))', gap: 14 }}>
//                                         <div>
//                                             <div style={labelStyle}>Car</div>
//                                             <div style={{ fontWeight: 700, fontSize: 15 }}>{carName}</div>
//                                             {regNo && <div style={{ fontSize: 11, color: 'var(--text-muted)', fontFamily: 'monospace' }}>{regNo}</div>}
//                                         </div>
//                                         <div>
//                                             <div style={labelStyle}>Dates</div>
//                                             <div style={{ fontWeight: 600, fontSize: 13 }}>{fmtDate(pickup)} → {fmtDate(returns)}</div>
//                                             {days ? <div style={{ fontSize: 11, color: 'var(--text-muted)' }}>{days} days</div> : null}
//                                         </div>
//                                         {vendor && (
//                                             <div>
//                                                 <div style={labelStyle}>Vendor</div>
//                                                 <div style={{ fontWeight: 600, fontSize: 13 }}>{vendor}</div>
//                                             </div>
//                                         )}
//                                         {driver && (
//                                             <div>
//                                                 <div style={labelStyle}>Driver</div>
//                                                 <div style={{ fontWeight: 600, fontSize: 13 }}>🧑‍✈️ {driver}</div>
//                                             </div>
//                                         )}
//                                         <div>
//                                             <div style={labelStyle}>Payment</div>
//                                             <div style={{ fontWeight: 600, fontSize: 13 }}>{payMethod || '—'}</div>
//                                             <div style={{ fontSize: 11, color: payStatus === 'SUCCESS' ? '#059669' : 'var(--text-muted)' }}>
//                                                 {payStatus || '—'}
//                                             </div>
//                                         </div>
//                                     </div>

//                                     {pickupLoc && (
//                                         <div style={{
//                                             marginTop: 10, padding: '9px 14px',
//                                             background: 'var(--bg2)', borderRadius: 8,
//                                             fontSize: 12, color: 'var(--text-secondary)',
//                                         }}>
//                                             📍 {pickupLoc}{dropLoc ? ` → ${dropLoc}` : ''}
//                                         </div>
//                                     )}

//                                     {/* Actions */}
//                                     <div style={{ display: 'flex', gap: 10, marginTop: 14, flexWrap: 'wrap' }}>
//                                         {canCancel && (
//                                             <button onClick={() => handleCancel(b.id)} disabled={cancellingId === b.id}
//                                                 style={{
//                                                     padding: '7px 16px', borderRadius: 8, border: 'none',
//                                                     background: '#fee2e2', color: '#991b1b', fontWeight: 700,
//                                                     fontSize: 12, cursor: 'pointer', fontFamily: 'var(--font)',
//                                                 }}>
//                                                 {cancellingId === b.id ? 'Cancelling...' : '✕ Cancel'}
//                                             </button>
//                                         )}
//                                         {b.status === 'COMPLETED' && (
//                                             <button onClick={() => onNavigate?.('browse-cars')}
//                                                 style={{
//                                                     padding: '7px 16px', borderRadius: 8, border: 'none',
//                                                     background: '#d1fae5', color: '#065f46', fontWeight: 700,
//                                                     fontSize: 12, cursor: 'pointer', fontFamily: 'var(--font)',
//                                                 }}>
//                                                 🔄 Book Again
//                                             </button>
//                                         )}
//                                         {(b.status === 'CONFIRMED' || b.status === 'ACTIVE') && (
//                                             <button onClick={() => onNavigate?.('track-booking')}
//                                                 style={{
//                                                     padding: '7px 16px', borderRadius: 8, border: 'none',
//                                                     background: '#dbeafe', color: '#1e40af', fontWeight: 700,
//                                                     fontSize: 12, cursor: 'pointer', fontFamily: 'var(--font)',
//                                                 }}>
//                                                 🔍 Track
//                                             </button>
//                                         )}
//                                     </div>
//                                 </div>
//                             </div>
//                         );
//                     })}
//                 </div>
//             )}
//         </div>
//     );
// }

// const labelStyle = {
//     fontSize: 11, color: 'var(--text-muted)',
//     fontWeight: 600, marginBottom: 4,
//     textTransform: 'uppercase', letterSpacing: '0.5px',
// };

import React, { useEffect, useState, useCallback } from 'react';
import { customerAPI, bookingsAPI, reviewsAPI } from '../../services/api';
import { useAuth } from '../../context/AuthContext';
import { Loading, Alert } from '../../components/common/UIComponents';

/* ── helpers ──────────────────────────────────────────────── */
const fmt = (n) => `₹${Number(n || 0).toLocaleString('en-IN')}`;
const fmtDate = (d) => d
    ? new Date(d).toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: '2-digit' })
    : '—';

// ✅ FIX: backend (JdbcTemplate) returns snake_case. These helpers
//         read both formats so either works.
const g = (obj, camel, snake) => obj?.[camel] ?? obj?.[snake];

const STATUS_COLORS = {
    PENDING: { bg: '#fef3c7', color: '#92400e', border: '#fcd34d' },
    CONFIRMED: { bg: '#dbeafe', color: '#1e40af', border: '#93c5fd' },
    ACTIVE: { bg: '#d1fae5', color: '#065f46', border: '#6ee7b7' },
    COMPLETED: { bg: '#f0fdf4', color: '#166534', border: '#86efac' },
    CANCELLED: { bg: '#fee2e2', color: '#991b1b', border: '#fca5a5' },
};

const Badge = ({ status }) => {
    const s = STATUS_COLORS[status] || { bg: '#f3f4f6', color: '#374151', border: '#d1d5db' };
    return (
        <span style={{
            background: s.bg, color: s.color, border: `1px solid ${s.border}`,
            padding: '3px 10px', borderRadius: 20, fontSize: 11, fontWeight: 700,
            textTransform: 'uppercase', letterSpacing: '0.05em', whiteSpace: 'nowrap',
        }}>{status}</span>
    );
};

/* ═══════════════════════════════════════════════════════════
   DASHBOARD PAGE  (default export)
═══════════════════════════════════════════════════════════ */
export default function CustomerDashboardPage({ onNavigate }) {
    const { user } = useAuth();
    const [data, setData] = useState(null);
    const [profile, setProfile] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    useEffect(() => {
        Promise.all([
            customerAPI.getDashboard(),
            customerAPI.getProfile(),
        ]).then(([dashRes, profileRes]) => {
            if (dashRes.success !== false) setData(dashRes.data);
            if (profileRes.success !== false) setProfile(profileRes.data);
        }).catch(e => setError(e.message))
            .finally(() => setLoading(false));
    }, []);

    if (loading) return <Loading />;

    const stats = data?.stats || {};
    const activeBooking = data?.activeBooking?.[0];

    // ✅ FIX: backend returns full_name (snake_case)
    const name = g(profile, 'fullName', 'full_name') || user?.fullName || 'Customer';
    const licenseStatus = g(profile, 'licenseStatus', 'license_status') || 'NOT_SUBMITTED';

    return (
        <div className="page-container">
            <div className="page-header">
                <div>
                    <h1 className="page-title">My Dashboard</h1>
                    <p className="page-subtitle">Welcome back, {name.split(' ')[0]}!</p>
                </div>
                <button className="btn-primary" onClick={() => onNavigate?.('browse-cars')}>🚘 Browse Cars</button>
            </div>

            {error && <Alert type="error">{error}</Alert>}

            {/* License Warning Banner */}
            {licenseStatus !== 'VERIFIED' && (
                <div style={{
                    background: 'rgba(245,158,11,0.08)', border: '1px solid rgba(245,158,11,0.3)',
                    borderRadius: 12, padding: '14px 18px', marginBottom: 20,
                    display: 'flex', alignItems: 'center', gap: 12,
                }}>
                    <span style={{ fontSize: 24 }}>⚠️</span>
                    <div style={{ flex: 1 }}>
                        <div style={{ fontWeight: 700, color: '#d97706', fontSize: 14 }}>
                            {licenseStatus === 'NOT_SUBMITTED' ? 'License Not Submitted' : `License ${licenseStatus}`}
                        </div>
                        <div style={{ fontSize: 13, color: 'var(--text-muted)' }}>
                            Submit your driving license to unlock all booking features
                        </div>
                    </div>
                    <button className="btn-primary" style={{ fontSize: 12, flexShrink: 0 }}
                        onClick={() => onNavigate?.('customer-profile')}>
                        Submit License →
                    </button>
                </div>
            )}

            {/* Active Booking Banner */}
            {activeBooking && (
                <div style={{
                    background: 'linear-gradient(135deg, var(--primary) 0%, #1d4ed8 100%)',
                    borderRadius: 16, padding: 24, marginBottom: 24, color: '#fff',
                }}>
                    <div style={{ fontSize: 12, fontWeight: 700, opacity: 0.7, textTransform: 'uppercase', letterSpacing: 1, marginBottom: 8 }}>
                        Active Booking
                    </div>
                    <div style={{ fontSize: 20, fontWeight: 800, marginBottom: 4 }}>
                        {/* backend aliases: brand, model (set in JOIN) */}
                        {activeBooking.brand} {activeBooking.model}
                    </div>
                    <div style={{ opacity: 0.8, fontSize: 14, marginBottom: 16 }}>
                        Booking #{g(activeBooking, 'bookingNumber', 'booking_number')} • {activeBooking.status}
                    </div>
                    <button onClick={() => onNavigate?.('track-booking')} style={{
                        background: 'rgba(255,255,255,0.2)', border: '1px solid rgba(255,255,255,0.3)',
                        color: '#fff', padding: '8px 18px', borderRadius: 8,
                        fontWeight: 700, cursor: 'pointer', fontSize: 13, fontFamily: 'var(--font)',
                    }}>
                        Track This Booking →
                    </button>
                </div>
            )}

            {/* Stats */}
            <div className="grid-4" style={{ marginBottom: 24 }}>
                {[
                    { icon: '📋', label: 'Total Bookings', value: stats.totalBookings || 0, accent: 'blue' },
                    { icon: '✅', label: 'Completed', value: stats.completedBookings || 0, accent: 'green' },
                    { icon: '⏳', label: 'Pending', value: stats.pendingBookings || 0, accent: 'gold' },
                    { icon: '❌', label: 'Cancelled', value: stats.cancelledBookings || 0, accent: 'red' },
                ].map(({ icon, label, value }) => (
                    <div key={label} style={{
                        background: 'var(--card-bg)', border: '1px solid var(--border)',
                        borderRadius: 'var(--radius-lg)', padding: 20,
                    }}>
                        <div style={{ fontSize: 28 }}>{icon}</div>
                        <div style={{ fontSize: 28, fontWeight: 800, color: 'var(--text-primary)', fontFamily: 'var(--font-display)' }}>{value}</div>
                        <div style={{ fontSize: 13, color: 'var(--text-muted)', fontWeight: 600 }}>{label}</div>
                    </div>
                ))}
            </div>

            {/* Quick Links */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: 14 }}>
                {[
                    { icon: '🚘', label: 'Browse & Book Cars', page: 'browse-cars', color: '#2563eb' },
                    { icon: '📋', label: 'My Bookings', page: 'my-bookings', color: '#16a34a' },
                    { icon: '🔍', label: 'Track Booking', page: 'track-booking', color: '#d97706' },
                    { icon: '👤', label: 'My Profile', page: 'customer-profile', color: '#7c3aed' },
                    {
                        icon: '🔔', label: `Notifications${stats.unreadNotifications > 0 ? ` (${stats.unreadNotifications})` : ''}`,
                        page: 'notifications', color: '#ea580c'
                    },
                    { icon: '⚖️', label: 'My Disputes', page: 'customer-disputes', color: '#0891b2' },
                ].map(({ icon, label, page, color }) => (
                    <button key={page} onClick={() => onNavigate?.(page)} style={{
                        padding: '16px 18px', borderRadius: 12, border: `1px solid ${color}20`,
                        background: `${color}08`, cursor: 'pointer', textAlign: 'left',
                        fontFamily: 'var(--font)', transition: 'all 0.2s',
                    }}
                        onMouseEnter={e => e.currentTarget.style.background = `${color}15`}
                        onMouseLeave={e => e.currentTarget.style.background = `${color}08`}
                    >
                        <div style={{ fontSize: 24, marginBottom: 8 }}>{icon}</div>
                        <div style={{ fontSize: 14, fontWeight: 700, color }}>{label}</div>
                    </button>
                ))}
            </div>
        </div>
    );
}

/* ═══════════════════════════════════════════════════════════
   BOOKING DETAIL MODAL  — calls GET /api/bookings/{id}
═══════════════════════════════════════════════════════════ */
function BookingDetailModal({ bookingId, onClose }) {
    const [detail, setDetail] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    useEffect(() => {
        bookingsAPI.getById(bookingId)
            .then(r => { if (r.success !== false) setDetail(r.data); else setError(r.message || 'Failed to load'); })
            .catch(e => setError(e.message))
            .finally(() => setLoading(false));
    }, [bookingId]);

    const fmt = (d) => d ? new Date(d).toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' }) : '—';
    const currency = (n) => `₹${Number(n || 0).toLocaleString('en-IN')}`;

    return (
        <div style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.65)', zIndex: 9999, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 16 }}
            onClick={e => e.target === e.currentTarget && onClose()}>
            <div style={{ background: 'var(--card-bg)', borderRadius: 16, width: '100%', maxWidth: 600, maxHeight: '90vh', overflowY: 'auto', border: '1px solid var(--border)', boxShadow: '0 32px 80px rgba(0,0,0,0.4)' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '20px 24px', borderBottom: '1px solid var(--border)', position: 'sticky', top: 0, background: 'var(--card-bg)', zIndex: 1 }}>
                    <div style={{ fontFamily: 'var(--font-display)', fontSize: 18, fontWeight: 800, color: 'var(--text-primary)' }}>Booking Details</div>
                    <button onClick={onClose} style={{ background: 'none', border: 'none', fontSize: 22, cursor: 'pointer', color: 'var(--text-muted)' }}>✕</button>
                </div>
                <div style={{ padding: 24 }}>
                    {loading && <div style={{ textAlign: 'center', padding: 40, color: 'var(--text-muted)' }}>Loading...</div>}
                    {error && <div style={{ background: 'rgba(220,38,38,0.08)', border: '1px solid rgba(220,38,38,0.25)', color: '#dc2626', borderRadius: 10, padding: '12px 16px', fontSize: 13.5 }}>{error}</div>}
                    {detail && (
                        <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
                            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '12px 16px', background: 'var(--bg2)', borderRadius: 10 }}>
                                <span style={{ fontFamily: 'monospace', fontSize: 14, color: 'var(--primary)', fontWeight: 800 }}>
                                    {detail.bookingNumber || `#${detail.id}`}
                                </span>
                                <span style={{ background: '#dbeafe', color: '#1e40af', padding: '3px 12px', borderRadius: 20, fontSize: 12, fontWeight: 700 }}>
                                    {detail.status}
                                </span>
                            </div>
                            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
                                {[
                                    ['Car', detail.carBrand ? `${detail.carBrand} ${detail.carModel || ''}` : `Car #${detail.carId}`],
                                    ['Registration', detail.registrationNo || '—'],
                                    ['Pickup Date', fmt(detail.pickupDate)],
                                    ['Return Date', fmt(detail.returnDate)],
                                    ['Duration', detail.totalDays ? `${detail.totalDays} days` : '—'],
                                    ['Daily Rate', currency(detail.dailyRate)],
                                    ['Pickup Location', detail.pickupLocation || '—'],
                                    ['Drop-off', detail.dropoffLocation || '—'],
                                    ['Driver', detail.withDriver ? `✅ Included${detail.driverName ? ` (${detail.driverName})` : ''}` : '—'],
                                    ['Discount', detail.discountAmount > 0 ? `-${currency(detail.discountAmount)}` : '—'],
                                    ['Payment Method', detail.paymentMethod || '—'],
                                    ['Payment Status', detail.paymentStatus || '—'],
                                ].map(([label, value]) => (
                                    <div key={label} style={{ background: 'var(--bg)', borderRadius: 10, padding: '12px 14px' }}>
                                        <div style={{ fontSize: 11, fontWeight: 700, color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.5px', marginBottom: 4 }}>{label}</div>
                                        <div style={{ fontSize: 13, fontWeight: 600, color: 'var(--text-primary)' }}>{value}</div>
                                    </div>
                                ))}
                            </div>
                            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '14px 18px', background: 'var(--primary-light)', borderRadius: 12, border: '1px solid rgba(37,99,235,0.12)' }}>
                                <span style={{ fontWeight: 700, color: 'var(--text-secondary)' }}>Total Amount</span>
                                <span style={{ fontFamily: 'var(--font-display)', fontSize: 24, fontWeight: 800, color: 'var(--primary)' }}>{currency(detail.totalAmount)}</span>
                            </div>
                            {detail.notes && (
                                <div style={{ padding: '12px 14px', background: 'var(--bg)', borderRadius: 10, fontSize: 13, color: 'var(--text-secondary)' }}>
                                    <strong>Notes: </strong>{detail.notes}
                                </div>
                            )}
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}

/* ═══════════════════════════════════════════════════════════
   REVIEW MODAL  — calls POST /api/reviews
═══════════════════════════════════════════════════════════ */
function ReviewModal({ booking, onClose, onSuccess }) {
    const [rating, setRating] = useState(5);
    const [comment, setComment] = useState('');
    const [saving, setSaving] = useState(false);
    const [error, setError] = useState('');

    // Extract carId from booking (supports both snake and camel)
    const carId = booking.carId || booking.car_id;
    const bookingId = booking.id;

    const handleSubmit = async () => {
        if (!comment.trim()) return setError('Please write a comment.');
        setSaving(true); setError('');
        try {
            const res = await reviewsAPI.add({ carId, bookingId, rating, comment });
            if (res.success !== false) {
                onSuccess?.();
                onClose();
            } else {
                setError(res.message || 'Failed to submit review');
            }
        } catch (e) { setError(e.message); }
        finally { setSaving(false); }
    };

    return (
        <div style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.65)', zIndex: 9999, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 16 }}
            onClick={e => e.target === e.currentTarget && onClose()}>
            <div style={{ background: 'var(--card-bg)', borderRadius: 16, width: '100%', maxWidth: 460, border: '1px solid var(--border)', boxShadow: '0 32px 80px rgba(0,0,0,0.4)' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '20px 24px', borderBottom: '1px solid var(--border)' }}>
                    <div style={{ fontFamily: 'var(--font-display)', fontSize: 18, fontWeight: 800, color: 'var(--text-primary)' }}>✍️ Write a Review</div>
                    <button onClick={onClose} style={{ background: 'none', border: 'none', fontSize: 22, cursor: 'pointer', color: 'var(--text-muted)' }}>✕</button>
                </div>
                <div style={{ padding: 24 }}>
                    <div style={{ fontSize: 13, color: 'var(--text-muted)', marginBottom: 20 }}>
                        Booking <strong>{booking.bookingNumber || `#${booking.id}`}</strong> •{' '}
                        {(g(booking, 'carBrand', 'car_brand') || '')} {(g(booking, 'carModel', 'car_model') || '')}
                    </div>

                    {error && <div style={{ background: 'rgba(220,38,38,0.08)', border: '1px solid rgba(220,38,38,0.25)', color: '#dc2626', borderRadius: 10, padding: '12px 16px', marginBottom: 16, fontSize: 13 }}>{error}</div>}

                    <div style={{ marginBottom: 20 }}>
                        <div style={{ fontSize: 12, fontWeight: 700, color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.5px', marginBottom: 10 }}>Your Rating</div>
                        <div style={{ display: 'flex', gap: 8 }}>
                            {[1, 2, 3, 4, 5].map(star => (
                                <button key={star} onClick={() => setRating(star)}
                                    style={{ fontSize: 28, background: 'none', border: 'none', cursor: 'pointer', transition: 'transform 0.1s', color: star <= rating ? '#f59e0b' : 'var(--border)' }}
                                    onMouseEnter={e => e.currentTarget.style.transform = 'scale(1.2)'}
                                    onMouseLeave={e => e.currentTarget.style.transform = 'scale(1)'}>
                                    ★
                                </button>
                            ))}
                            <span style={{ alignSelf: 'center', fontSize: 13, color: 'var(--text-muted)', fontWeight: 600 }}>
                                {['', 'Poor', 'Fair', 'Good', 'Great', 'Excellent!'][rating]}
                            </span>
                        </div>
                    </div>

                    <div style={{ marginBottom: 20 }}>
                        <div style={{ fontSize: 12, fontWeight: 700, color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.5px', marginBottom: 6 }}>Your Review *</div>
                        <textarea
                            style={{ width: '100%', padding: '10px 14px', borderRadius: 10, border: '1px solid var(--border)', background: 'var(--bg)', color: 'var(--text-primary)', fontSize: 13, fontFamily: 'var(--font)', resize: 'vertical', minHeight: 100, boxSizing: 'border-box' }}
                            placeholder="Share your experience with this car..."
                            value={comment}
                            onChange={e => setComment(e.target.value)}
                        />
                    </div>

                    <div style={{ display: 'flex', gap: 10 }}>
                        <button onClick={onClose} style={{ flex: 1, padding: '12px', border: '1px solid var(--border)', borderRadius: 10, background: 'none', cursor: 'pointer', fontWeight: 600, fontSize: 14, color: 'var(--text-secondary)', fontFamily: 'var(--font)' }}>
                            Cancel
                        </button>
                        <button onClick={handleSubmit} disabled={saving}
                            style={{ flex: 2, padding: '12px', borderRadius: 10, border: 'none', cursor: 'pointer', background: 'var(--primary)', color: '#fff', fontWeight: 700, fontSize: 14, fontFamily: 'var(--font)' }}>
                            {saving ? 'Submitting...' : '⭐ Submit Review'}
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
}

/* ═══════════════════════════════════════════════════════════
   MY BOOKINGS PAGE  (named export)
═══════════════════════════════════════════════════════════ */
export function CustomerBookingsPage({ onNavigate }) {
    const [bookings, setBookings] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');
    const [statusFilter, setStatusFilter] = useState('');
    const [search, setSearch] = useState('');
    const [cancellingId, setCancellingId] = useState(null);
    const [successMsg, setSuccessMsg] = useState('');
    const [detailBookingId, setDetailBookingId] = useState(null);
    const [reviewBooking, setReviewBooking] = useState(null);

    const load = useCallback(() => {
        setLoading(true);
        customerAPI.getBookings(0, 50, statusFilter)
            .then(r => { if (r.success !== false) setBookings(r.data || []); else setError(r.message); })
            .catch(e => setError(e.message))
            .finally(() => setLoading(false));
    }, [statusFilter]);

    useEffect(() => { load(); }, [load]);

    const handleCancel = async (id) => {
        if (!window.confirm('Are you sure you want to cancel this booking?')) return;
        setCancellingId(id);
        try {
            // POST /api/customer/bookings/{id}/cancel  (or use bookingsAPI if available)
            const res = await customerAPI.cancelBooking(id);
            if (res.success !== false) { setSuccessMsg('Booking cancelled.'); load(); }
            else setError(res.message || 'Cancel failed');
        } catch (e) { setError(e.message); }
        finally {
            setCancellingId(null);
            setTimeout(() => setSuccessMsg(''), 3000);
        }
    };

    const filtered = bookings.filter(b => {
        const txt = `${g(b, 'bookingNumber', 'booking_number') || ''} ${g(b, 'carBrand', 'car_brand') || ''} ${g(b, 'carModel', 'car_model') || ''}`.toLowerCase();
        return !search || txt.includes(search.toLowerCase());
    });

    if (loading) return <Loading text="Loading your bookings..." />;

    return (
        <div className="page-container">
            <div className="page-header">
                <div>
                    <h1 className="page-title">My Bookings</h1>
                    <p className="page-subtitle">{bookings.length} booking{bookings.length !== 1 ? 's' : ''}</p>
                </div>
                <button className="btn-primary" onClick={() => onNavigate?.('browse-cars')}>+ New Booking</button>
            </div>

            {error && <Alert type="error">{error}</Alert>}
            {successMsg && <Alert type="success">{successMsg}</Alert>}

            {/* Filters */}
            <div style={{ display: 'flex', gap: 10, marginBottom: 20, flexWrap: 'wrap' }}>
                <input
                    placeholder="🔍 Search by booking #, car name..."
                    value={search} onChange={e => setSearch(e.target.value)}
                    style={{
                        flex: 1, minWidth: 220, padding: '9px 14px', borderRadius: 8,
                        border: '1px solid var(--border)', background: 'var(--surface)',
                        color: 'var(--text-primary)', fontSize: 13,
                    }}
                />
                <select value={statusFilter} onChange={e => setStatusFilter(e.target.value)}
                    style={{
                        padding: '9px 14px', borderRadius: 8, border: '1px solid var(--border)',
                        background: 'var(--surface)', color: 'var(--text-primary)', fontSize: 13,
                    }}>
                    {['', 'PENDING', 'CONFIRMED', 'ACTIVE', 'COMPLETED', 'CANCELLED'].map(s => (
                        <option key={s} value={s}>{s || 'All Statuses'}</option>
                    ))}
                </select>
            </div>

            {/* Status Pills */}
            <div style={{ display: 'flex', gap: 10, marginBottom: 20, flexWrap: 'wrap' }}>
                {[
                    { label: 'Pending', color: '#f59e0b' },
                    { label: 'Active', color: '#10b981' },
                    { label: 'Completed', color: '#059669' },
                    { label: 'Cancelled', color: '#ef4444' },
                ].map(({ label, color }) => (
                    <div key={label}
                        onClick={() => setStatusFilter(statusFilter === label.toUpperCase() ? '' : label.toUpperCase())}
                        style={{
                            background: 'var(--surface)',
                            border: `1px solid ${statusFilter === label.toUpperCase() ? color : 'var(--border)'}`,
                            borderRadius: 8, padding: '8px 14px',
                            display: 'flex', gap: 8, alignItems: 'center', cursor: 'pointer',
                        }}>
                        <span style={{ fontSize: 15, fontWeight: 800, color }}>
                            {bookings.filter(b => b.status === label.toUpperCase()).length}
                        </span>
                        <span style={{ fontSize: 11, color: 'var(--text-muted)', fontWeight: 600 }}>{label}</span>
                    </div>
                ))}
                {statusFilter && (
                    <button onClick={() => setStatusFilter('')} className="btn-secondary" style={{ fontSize: 11 }}>✕ Clear</button>
                )}
            </div>

            {/* Empty state */}
            {filtered.length === 0 ? (
                <div style={{ textAlign: 'center', padding: 60, color: 'var(--text-muted)' }}>
                    <div style={{ fontSize: 52, marginBottom: 14 }}>📋</div>
                    <div style={{ fontWeight: 700, fontSize: 16, marginBottom: 8 }}>No bookings found</div>
                    <button className="btn-primary" onClick={() => onNavigate?.('browse-cars')}>Browse Cars →</button>
                </div>
            ) : (
                <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
                    {filtered.map(b => {
                        // ✅ FIX: read both camelCase and snake_case for every field
                        const bookingNo = g(b, 'bookingNumber', 'booking_number') || `#${b.id}`;
                        const carName = `${g(b, 'carBrand', 'car_brand') || ''} ${g(b, 'carModel', 'car_model') || ''}`.trim() || '—';
                        const pickup = g(b, 'pickupDate', 'pickup_date');
                        const returns = g(b, 'returnDate', 'return_date');
                        const amount = g(b, 'totalAmount', 'total_amount');
                        const days = g(b, 'totalDays', 'total_days');
                        const vendor = g(b, 'vendorName', 'vendor_name') || b.vendorCompanyName;
                        const driver = g(b, 'driverName', 'driver_name');
                        const regNo = g(b, 'registrationNo', 'registration_no');
                        const payStatus = g(b, 'paymentStatus', 'payment_status');
                        const payMethod = g(b, 'paymentMethod', 'payment_method');
                        const pickupLoc = g(b, 'pickupLocation', 'pickup_location');
                        const dropLoc = g(b, 'dropoffLocation', 'dropoff_location');
                        const canCancel = b.status === 'PENDING' || b.status === 'CONFIRMED';

                        return (
                            <div key={b.id} style={{
                                background: 'var(--surface)', borderRadius: 14,
                                border: '1px solid var(--border)', overflow: 'hidden',
                                transition: 'box-shadow 0.2s',
                            }}
                                onMouseEnter={e => e.currentTarget.style.boxShadow = '0 4px 20px rgba(0,0,0,0.08)'}
                                onMouseLeave={e => e.currentTarget.style.boxShadow = 'none'}
                            >
                                {/* Header */}
                                <div style={{
                                    display: 'flex', alignItems: 'center', justifyContent: 'space-between',
                                    padding: '12px 20px', borderBottom: '1px solid var(--border)', background: 'var(--bg2)',
                                }}>
                                    <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                                        <span style={{ fontFamily: 'monospace', fontSize: 13, color: 'var(--primary)', fontWeight: 700 }}>{bookingNo}</span>
                                        <Badge status={b.status} />
                                    </div>
                                    <div style={{ fontWeight: 800, fontSize: 16, color: 'var(--text-primary)' }}>{fmt(amount)}</div>
                                </div>

                                {/* Body */}
                                <div style={{ padding: '16px 20px' }}>
                                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))', gap: 14 }}>
                                        <div>
                                            <div style={labelStyle}>Car</div>
                                            <div style={{ fontWeight: 700, fontSize: 15 }}>{carName}</div>
                                            {regNo && <div style={{ fontSize: 11, color: 'var(--text-muted)', fontFamily: 'monospace' }}>{regNo}</div>}
                                        </div>
                                        <div>
                                            <div style={labelStyle}>Dates</div>
                                            <div style={{ fontWeight: 600, fontSize: 13 }}>{fmtDate(pickup)} → {fmtDate(returns)}</div>
                                            {days ? <div style={{ fontSize: 11, color: 'var(--text-muted)' }}>{days} days</div> : null}
                                        </div>
                                        {vendor && (
                                            <div>
                                                <div style={labelStyle}>Vendor</div>
                                                <div style={{ fontWeight: 600, fontSize: 13 }}>{vendor}</div>
                                            </div>
                                        )}
                                        {driver && (
                                            <div>
                                                <div style={labelStyle}>Driver</div>
                                                <div style={{ fontWeight: 600, fontSize: 13 }}>🧑‍✈️ {driver}</div>
                                            </div>
                                        )}
                                        <div>
                                            <div style={labelStyle}>Payment</div>
                                            <div style={{ fontWeight: 600, fontSize: 13 }}>{payMethod || '—'}</div>
                                            <div style={{ fontSize: 11, color: payStatus === 'SUCCESS' ? '#059669' : 'var(--text-muted)' }}>
                                                {payStatus || '—'}
                                            </div>
                                        </div>
                                    </div>

                                    {pickupLoc && (
                                        <div style={{
                                            marginTop: 10, padding: '9px 14px',
                                            background: 'var(--bg2)', borderRadius: 8,
                                            fontSize: 12, color: 'var(--text-secondary)',
                                        }}>
                                            📍 {pickupLoc}{dropLoc ? ` → ${dropLoc}` : ''}
                                        </div>
                                    )}

                                    {/* Actions */}
                                    <div style={{ display: 'flex', gap: 10, marginTop: 14, flexWrap: 'wrap' }}>
                                        {/* ✅ NEW: View booking detail — calls GET /api/bookings/{id} */}
                                        <button onClick={() => setDetailBookingId(b.id)}
                                            style={{ padding: '7px 16px', borderRadius: 8, border: 'none', background: 'var(--bg2)', color: 'var(--text-primary)', fontWeight: 700, fontSize: 12, cursor: 'pointer', fontFamily: 'var(--font)' }}>
                                            🔎 Details
                                        </button>
                                        {canCancel && (
                                            <button onClick={() => handleCancel(b.id)} disabled={cancellingId === b.id}
                                                style={{ padding: '7px 16px', borderRadius: 8, border: 'none', background: '#fee2e2', color: '#991b1b', fontWeight: 700, fontSize: 12, cursor: 'pointer', fontFamily: 'var(--font)' }}>
                                                {cancellingId === b.id ? 'Cancelling...' : '✕ Cancel'}
                                            </button>
                                        )}
                                        {b.status === 'COMPLETED' && (
                                            <>
                                                <button onClick={() => onNavigate?.('browse-cars')}
                                                    style={{ padding: '7px 16px', borderRadius: 8, border: 'none', background: '#d1fae5', color: '#065f46', fontWeight: 700, fontSize: 12, cursor: 'pointer', fontFamily: 'var(--font)' }}>
                                                    🔄 Book Again
                                                </button>
                                                {/* ✅ NEW: Leave a review — calls POST /api/reviews */}
                                                <button onClick={() => setReviewBooking(b)}
                                                    style={{ padding: '7px 16px', borderRadius: 8, border: 'none', background: '#fef3c7', color: '#92400e', fontWeight: 700, fontSize: 12, cursor: 'pointer', fontFamily: 'var(--font)' }}>
                                                    ⭐ Review
                                                </button>
                                            </>
                                        )}
                                        {(b.status === 'CONFIRMED' || b.status === 'ACTIVE') && (
                                            <button onClick={() => onNavigate?.('track-booking')}
                                                style={{ padding: '7px 16px', borderRadius: 8, border: 'none', background: '#dbeafe', color: '#1e40af', fontWeight: 700, fontSize: 12, cursor: 'pointer', fontFamily: 'var(--font)' }}>
                                                🔍 Track
                                            </button>
                                        )}
                                    </div>
                                </div>
                            </div>
                        );
                    })}
                </div>
            )}

            {/* ✅ Booking Detail Modal — GET /api/bookings/{id} */}
            {detailBookingId && (
                <BookingDetailModal
                    bookingId={detailBookingId}
                    onClose={() => setDetailBookingId(null)}
                />
            )}

            {/* ✅ Review Modal — POST /api/reviews */}
            {reviewBooking && (
                <ReviewModal
                    booking={reviewBooking}
                    onClose={() => setReviewBooking(null)}
                    onSuccess={() => { setSuccessMsg('Review submitted! Thank you.'); setTimeout(() => setSuccessMsg(''), 4000); }}
                />
            )}
        </div>
    );
}

const labelStyle = {
    fontSize: 11, color: 'var(--text-muted)',
    fontWeight: 600, marginBottom: 4,
    textTransform: 'uppercase', letterSpacing: '0.5px',
};