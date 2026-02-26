// // 

// import React, { useEffect, useState } from 'react';
// import { customerAPI } from '../../services/api';
// import { useAuth } from '../../context/AuthContext';
// import { Loading, Alert } from '../../components/common/UIComponents';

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
//     const fmt = (n) => `₹${Number(n || 0).toLocaleString('en-IN')}`;

//     return (
//         <div className="page-container">
//             <div className="page-header">
//                 <div>
//                     <h1 className="page-title">My Dashboard</h1>
//                     <p className="page-subtitle">Welcome back, {profile?.fullName?.split(' ')[0] || user?.fullName?.split(' ')[0]}!</p>
//                 </div>
//                 <button className="btn-primary" onClick={() => onNavigate?.('browse-cars')}>🚘 Browse Cars</button>
//             </div>

//             {error && <Alert type="error">{error}</Alert>}

//             {/* License Status Banner */}
//             {profile?.licenseStatus !== 'VERIFIED' && (
//                 <div style={{
//                     background: 'rgba(245,158,11,0.08)', border: '1px solid rgba(245,158,11,0.3)',
//                     borderRadius: 12, padding: '14px 18px', marginBottom: 20,
//                     display: 'flex', alignItems: 'center', gap: 12
//                 }}>
//                     <span style={{ fontSize: 24 }}>⚠️</span>
//                     <div>
//                         <div style={{ fontWeight: 700, color: '#d97706', fontSize: 14 }}>
//                             {profile?.licenseStatus === 'NOT_SUBMITTED' ? 'License Not Submitted' : `License ${profile?.licenseStatus || 'Pending'}`}
//                         </div>
//                         <div style={{ fontSize: 13, color: 'var(--text-muted)' }}>
//                             Submit your driving license to unlock all booking features
//                         </div>
//                     </div>
//                     <button className="btn-primary" style={{ marginLeft: 'auto', fontSize: 12 }} onClick={() => onNavigate?.('customer-profile')}>
//                         Submit License →
//                     </button>
//                 </div>
//             )}

//             {/* Active Booking Card */}
//             {activeBooking && (
//                 <div style={{
//                     background: 'linear-gradient(135deg, var(--primary) 0%, #1d4ed8 100%)',
//                     borderRadius: 16, padding: 24, marginBottom: 24, color: '#fff'
//                 }}>
//                     <div style={{ fontSize: 12, fontWeight: 700, opacity: 0.7, textTransform: 'uppercase', letterSpacing: 1, marginBottom: 8 }}>Active Booking</div>
//                     <div style={{ fontSize: 20, fontWeight: 800, marginBottom: 4 }}>
//                         {activeBooking.brand} {activeBooking.model}
//                     </div>
//                     <div style={{ opacity: 0.8, fontSize: 14, marginBottom: 16 }}>
//                         Booking #{activeBooking.bookingNumber} • Status: {activeBooking.status}
//                     </div>
//                     <button onClick={() => onNavigate?.('track-booking')}
//                         style={{ background: 'rgba(255,255,255,0.2)', border: '1px solid rgba(255,255,255,0.3)', color: '#fff', padding: '8px 18px', borderRadius: 8, fontWeight: 700, cursor: 'pointer', fontSize: 13, fontFamily: 'var(--font)' }}>
//                         Track This Booking →
//                     </button>
//                 </div>
//             )}

//             {/* Stats Grid */}
//             <div className="grid-4" style={{ marginBottom: 24 }}>
//                 {[
//                     { icon: '📋', label: 'Total Bookings', value: stats.totalBookings || 0, accent: 'blue' },
//                     { icon: '✅', label: 'Completed', value: stats.completedBookings || 0, accent: 'green' },
//                     { icon: '⏳', label: 'Pending', value: stats.pendingBookings || 0, accent: 'gold' },
//                     { icon: '❌', label: 'Cancelled', value: stats.cancelledBookings || 0, accent: 'red' },
//                 ].map(({ icon, label, value, accent }) => (
//                     <div key={label} className="stat-card" style={{ background: 'var(--card-bg)', border: '1px solid var(--border)', borderRadius: 'var(--radius-lg)', padding: 20 }}>
//                         <div style={{ fontSize: 28 }}>{icon}</div>
//                         <div style={{ fontSize: 28, fontWeight: 800, color: 'var(--text-primary)', fontFamily: 'var(--font-display)' }}>{value}</div>
//                         <div style={{ fontSize: 13, color: 'var(--text-muted)', fontWeight: 600 }}>{label}</div>
//                     </div>
//                 ))}
//             </div>

//             {/* Quick Links */}
//             <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: 14 }}>
//                 {[
//                     { icon: '🚘', label: 'Browse & Book Cars', page: 'browse-cars', color: '#2563eb' },
//                     { icon: '📋', label: 'My Bookings', page: 'my-bookings', color: '#16a34a' },
//                     { icon: '🔍', label: 'Track Booking', page: 'track-booking', color: '#d97706' },
//                     { icon: '👤', label: 'My Profile', page: 'customer-profile', color: '#7c3aed' },
//                     { icon: '🔔', label: `Notifications ${stats.unreadNotifications > 0 ? `(${stats.unreadNotifications})` : ''}`, page: 'notifications', color: '#ea580c' },
//                     { icon: '⚖️', label: 'My Disputes', page: 'customer-disputes', color: '#0891b2' },
//                 ].map(({ icon, label, page, color }) => (
//                     <button key={page} onClick={() => onNavigate?.(page)}
//                         style={{
//                             padding: '16px 18px', borderRadius: 12, border: `1px solid ${color}20`,
//                             background: `${color}08`, cursor: 'pointer', textAlign: 'left',
//                             fontFamily: 'var(--font)', transition: 'all 0.2s'
//                         }}>
//                         <div style={{ fontSize: 24, marginBottom: 8 }}>{icon}</div>
//                         <div style={{ fontSize: 14, fontWeight: 700, color }}>{label}</div>
//                     </button>
//                 ))}
//             </div>
//         </div>
//     );
// }

import React, { useEffect, useState, useCallback } from 'react';
import { customerAPI } from '../../services/api';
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
                                        {canCancel && (
                                            <button onClick={() => handleCancel(b.id)} disabled={cancellingId === b.id}
                                                style={{
                                                    padding: '7px 16px', borderRadius: 8, border: 'none',
                                                    background: '#fee2e2', color: '#991b1b', fontWeight: 700,
                                                    fontSize: 12, cursor: 'pointer', fontFamily: 'var(--font)',
                                                }}>
                                                {cancellingId === b.id ? 'Cancelling...' : '✕ Cancel'}
                                            </button>
                                        )}
                                        {b.status === 'COMPLETED' && (
                                            <button onClick={() => onNavigate?.('browse-cars')}
                                                style={{
                                                    padding: '7px 16px', borderRadius: 8, border: 'none',
                                                    background: '#d1fae5', color: '#065f46', fontWeight: 700,
                                                    fontSize: 12, cursor: 'pointer', fontFamily: 'var(--font)',
                                                }}>
                                                🔄 Book Again
                                            </button>
                                        )}
                                        {(b.status === 'CONFIRMED' || b.status === 'ACTIVE') && (
                                            <button onClick={() => onNavigate?.('track-booking')}
                                                style={{
                                                    padding: '7px 16px', borderRadius: 8, border: 'none',
                                                    background: '#dbeafe', color: '#1e40af', fontWeight: 700,
                                                    fontSize: 12, cursor: 'pointer', fontFamily: 'var(--font)',
                                                }}>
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
        </div>
    );
}

const labelStyle = {
    fontSize: 11, color: 'var(--text-muted)',
    fontWeight: 600, marginBottom: 4,
    textTransform: 'uppercase', letterSpacing: '0.5px',
};