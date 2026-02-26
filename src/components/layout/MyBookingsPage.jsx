// import { useState, useEffect } from "react";
// import { API } from "../api/index.js";
// import { Spinner, Alert, StatusBadge } from "../components/UI.jsx";

// export default function MyBookingsPage({ user }) {
//     const [bookings, setBookings] = useState([]);
//     const [loading, setLoading] = useState(true);
//     const [error, setError] = useState("");
//     const [reviewForm, setReviewForm] = useState({ bookingId: null, carId: null, rating: 5, comment: "" });
//     const [showReview, setShowReview] = useState(false);
//     const [reviewSuccess, setReviewSuccess] = useState("");

//     useEffect(() => {
//         API.myBookings()
//             .then(r => {
//                 if (r.success) setBookings(r.data || []);
//                 else setError(r.message);
//             })
//             .catch(e => setError(e.message))
//             .finally(() => setLoading(false));
//     }, []);

//     const submitReview = async (e) => {
//         e.preventDefault();
//         try {
//             const r = await API.addReview(reviewForm);
//             if (r.success) { setReviewSuccess("Review submitted! Thank you."); setShowReview(false); }
//         } catch (e) { setError(e.message); }
//     };

//     const fmt = (d) => d ? new Date(d).toLocaleDateString("en-IN", { day: "2-digit", month: "short", year: "numeric" }) : "—";

//     if (loading) return <Spinner />;

//     return (
//         <div style={{ paddingTop: 72 }}>
//             <div className="section">
//                 <div className="section-label">My Account</div>
//                 <h2 className="section-title">MY <span style={{ color: "var(--accent)" }}>BOOKINGS</span></h2>

//                 {error && <Alert type="error">{error}</Alert>}
//                 {reviewSuccess && <Alert type="success">{reviewSuccess}</Alert>}

//                 {bookings.length === 0 ? (
//                     <div className="empty-state">
//                         <div className="empty-icon">📅</div>
//                         <div className="empty-title">No Bookings Yet</div>
//                         <div>Browse our fleet and make your first booking!</div>
//                     </div>
//                 ) : (
//                     <div className="bookings-list">
//                         {bookings.map(b => (
//                             <div key={b.id} className="booking-card">
//                                 <div>
//                                     <div className="booking-num">{b.bookingNumber}</div>
//                                     <div className="booking-detail">🚗 Car #{b.carId} {b.withDriver ? "· 🧑‍✈️ With Driver" : ""}</div>
//                                     <div className="booking-detail">📍 {b.pickupLocation} → {b.dropoffLocation}</div>
//                                     <div className="booking-detail">📅 {fmt(b.pickupDate)} → {fmt(b.returnDate)} ({b.totalDays} days)</div>
//                                     {b.notes && <div className="booking-detail">📝 {b.notes}</div>}
//                                     {b.status === "COMPLETED" && (
//                                         <button className="btn-outline" style={{ marginTop: 12, fontSize: 12, padding: "6px 14px" }}
//                                             onClick={() => { setReviewForm({ bookingId: b.id, carId: b.carId, rating: 5, comment: "" }); setShowReview(true); }}>
//                                             ⭐ Leave Review
//                                         </button>
//                                     )}
//                                 </div>
//                                 <div style={{ textAlign: "right" }}>
//                                     <StatusBadge status={b.status} />
//                                     <div className="booking-amount" style={{ marginTop: 12 }}>
//                                         ₹{Number(b.totalAmount).toLocaleString("en-IN")}
//                                     </div>
//                                     <div style={{ fontSize: 11, color: "var(--text3)", marginTop: 4 }}>Total Amount</div>
//                                 </div>
//                             </div>
//                         ))}
//                     </div>
//                 )}
//             </div>

//             {showReview && (
//                 <div className="modal-overlay" onClick={e => e.target === e.currentTarget && setShowReview(false)}>
//                     <div className="book-panel" style={{ maxWidth: 480, width: "100%" }}>
//                         <div className="book-title">Leave a Review</div>
//                         <form onSubmit={submitReview}>
//                             <div className="form-group" style={{ marginBottom: 16 }}>
//                                 <label className="form-label">Rating</label>
//                                 <div>
//                                     {[1, 2, 3, 4, 5].map(n => (
//                                         <button key={n} type="button" onClick={() => setReviewForm({ ...reviewForm, rating: n })}
//                                             style={{ background: "none", border: "none", cursor: "pointer", color: reviewForm.rating >= n ? "#f5a623" : "var(--border2)", fontSize: 32 }}>
//                                             ★
//                                         </button>
//                                     ))}
//                                 </div>
//                             </div>
//                             <div className="form-group" style={{ marginBottom: 16 }}>
//                                 <label className="form-label">Your Experience</label>
//                                 <textarea className="form-input" rows={3} value={reviewForm.comment} onChange={e => setReviewForm({ ...reviewForm, comment: e.target.value })} />
//                             </div>
//                             <div style={{ display: "flex", gap: 10 }}>
//                                 <button type="button" className="btn-outline" style={{ flex: 1 }} onClick={() => setShowReview(false)}>Cancel</button>
//                                 <button type="submit" className="btn-primary" style={{ flex: 2 }}>⭐ Submit Review</button>
//                             </div>
//                         </form>
//                     </div>
//                 </div>
//             )}
//         </div>
//     );
// }

import { useState, useEffect } from "react";
import { customerAPI, reviewsAPI } from "../../services/api";
import { Loading, Alert } from "../../components/common/UIComponents";

// ── Status Badge ───────────────────────────────────────────────────────────────
const STATUS_COLORS = {
    PENDING: { color: '#d97706', bg: '#fef3c7', icon: '⏳' },
    CONFIRMED: { color: '#2563eb', bg: '#dbeafe', icon: '✅' },
    ACTIVE: { color: '#059669', bg: '#d1fae5', icon: '🚗' },
    COMPLETED: { color: '#7c3aed', bg: '#ede9fe', icon: '🏁' },
    CANCELLED: { color: '#dc2626', bg: '#fee2e2', icon: '❌' },
};

function StatusBadge({ status }) {
    const cfg = STATUS_COLORS[status] || { color: '#64748b', bg: '#f1f5f9', icon: '•' };
    return (
        <span style={{
            display: 'inline-flex', alignItems: 'center', gap: 5,
            background: cfg.bg, color: cfg.color,
            borderRadius: 999, padding: '4px 12px',
            fontSize: 12, fontWeight: 700,
        }}>
            {cfg.icon} {status}
        </span>
    );
}

const TABS = ['ALL', 'PENDING', 'CONFIRMED', 'ACTIVE', 'COMPLETED', 'CANCELLED'];

export default function MyBookingsPage({ onNavigate }) {
    const [bookings, setBookings] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');
    const [activeTab, setActiveTab] = useState('ALL');
    const [page, setPage] = useState(0);
    const [expanded, setExpanded] = useState(null);

    // Review modal
    const [showReview, setShowReview] = useState(false);
    const [reviewForm, setReviewForm] = useState({ bookingId: null, carId: null, rating: 5, comment: '' });
    const [reviewSuccess, setReviewSuccess] = useState('');
    const [reviewSaving, setReviewSaving] = useState(false);

    const fetchBookings = async () => {
        setLoading(true); setError('');
        try {
            const status = activeTab === 'ALL' ? '' : activeTab;
            // ✅ FIXED: /api/customer/bookings — correct for ROLE_CUSTOMER
            // Old code used API.myBookings() → /api/bookings → 403 for customers
            const res = await customerAPI.getBookings(page, 10, status);
            if (res.success !== false) {
                const list = Array.isArray(res.data) ? res.data
                    : Array.isArray(res.data?.content) ? res.data.content : [];
                setBookings(list);
            } else {
                setError(res.message || 'Failed to load bookings');
            }
        } catch (e) { setError(e.message); }
        finally { setLoading(false); }
    };

    useEffect(() => { fetchBookings(); }, [activeTab, page]);

    const handleTabChange = (tab) => { setActiveTab(tab); setPage(0); };

    const submitReview = async (e) => {
        e.preventDefault();
        setReviewSaving(true);
        try {
            const res = await reviewsAPI.add(reviewForm);
            if (res.success !== false) {
                setReviewSuccess('Review submitted! Thank you.');
                setShowReview(false);
            } else setError(res.message || 'Review failed');
        } catch (e) { setError(e.message); }
        finally { setReviewSaving(false); }
    };

    const fmt = (d) => {
        if (!d) return '—';
        if (Array.isArray(d)) {
            const [yr, mo, day] = d;
            return new Date(yr, mo - 1, day).toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' });
        }
        return new Date(d).toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' });
    };

    const currency = (n) => `₹${Number(n || 0).toLocaleString('en-IN')}`;

    return (
        <div className="page-container">
            {/* ── Header ── */}
            <div className="page-header">
                <div>
                    <h1 className="page-title">My Bookings</h1>
                    <p className="page-subtitle">Manage and track all your rental bookings</p>
                </div>
                <div style={{ display: 'flex', gap: 10, alignItems: 'center' }}>
                    <span style={{
                        padding: '8px 16px', background: 'var(--bg2)',
                        border: '1px solid var(--border)', borderRadius: 10,
                        fontSize: 13, fontWeight: 700, color: 'var(--text-muted)'
                    }}>
                        {bookings.length} records
                    </span>
                    <button className="btn-primary" onClick={() => onNavigate?.('browse-cars')}>
                        🚘 Book a Car
                    </button>
                </div>
            </div>

            {error && <Alert type="error">{error}</Alert>}
            {reviewSuccess && <Alert type="success">{reviewSuccess}</Alert>}

            {/* ── Tab Bar ── */}
            <div style={{ display: 'flex', gap: 6, marginBottom: 24, flexWrap: 'wrap' }}>
                {TABS.map(tab => {
                    const cfg = STATUS_COLORS[tab];
                    const isActive = activeTab === tab;
                    return (
                        <button key={tab} onClick={() => handleTabChange(tab)} style={{
                            padding: '8px 18px', borderRadius: 10,
                            border: `1px solid ${isActive ? (cfg?.color || 'var(--primary)') : 'var(--border)'}`,
                            background: isActive ? (cfg?.bg || 'var(--primary-light)') : 'var(--card-bg)',
                            color: isActive ? (cfg?.color || 'var(--primary)') : 'var(--text-muted)',
                            fontWeight: 700, fontSize: 13, cursor: 'pointer',
                            fontFamily: 'var(--font)', transition: 'all 0.15s',
                        }}>
                            {cfg?.icon && `${cfg.icon} `}{tab}
                        </button>
                    );
                })}
            </div>

            {/* ── Content ── */}
            {loading ? <Loading /> : bookings.length === 0 ? (
                <div style={{ textAlign: 'center', padding: 60 }}>
                    <div style={{ fontSize: 64, marginBottom: 12, opacity: 0.25 }}>📅</div>
                    <div style={{ fontSize: 18, fontWeight: 700, color: 'var(--text-primary)', marginBottom: 8 }}>
                        No bookings found
                    </div>
                    <div style={{ fontSize: 14, color: 'var(--text-muted)', marginBottom: 24 }}>
                        No bookings available
                    </div>
                    <button className="btn-primary" onClick={() => onNavigate?.('browse-cars')}>
                        🚘 Browse Cars
                    </button>
                </div>
            ) : (
                <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
                    {bookings.map(b => {
                        const cfg = STATUS_COLORS[b.status] || { color: '#64748b', bg: '#f1f5f9', icon: '•' };
                        const isExpanded = expanded === b.id;
                        return (
                            <div key={b.id} style={{
                                background: 'var(--card-bg)',
                                border: '1px solid var(--border)',
                                borderRadius: 16,
                                borderLeft: `4px solid ${cfg.color}`,
                                overflow: 'hidden',
                            }}>
                                {/* Main Row — click to expand */}
                                <div style={{ padding: '18px 20px', display: 'flex', gap: 16, alignItems: 'center', cursor: 'pointer' }}
                                    onClick={() => setExpanded(isExpanded ? null : b.id)}>

                                    {/* Car Image */}
                                    <div style={{
                                        width: 70, height: 50, borderRadius: 10, flexShrink: 0,
                                        background: 'var(--bg2)', overflow: 'hidden',
                                        display: 'flex', alignItems: 'center', justifyContent: 'center',
                                    }}>
                                        {b.image_url ? (
                                            <img src={b.image_url} alt={b.carBrand}
                                                style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                                                onError={e => e.target.style.display = 'none'} />
                                        ) : <span style={{ fontSize: 26 }}>🚘</span>}
                                    </div>

                                    {/* Info */}
                                    <div style={{ flex: 1, minWidth: 0 }}>
                                        <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 4, flexWrap: 'wrap' }}>
                                            <span style={{ fontWeight: 800, fontSize: 15, color: 'var(--text-primary)' }}>
                                                {b.carBrand} {b.carModel}
                                            </span>
                                            <StatusBadge status={b.status} />
                                        </div>
                                        <div style={{ fontFamily: 'var(--font-mono)', fontSize: 11, color: 'var(--primary)', fontWeight: 700, marginBottom: 5 }}>
                                            {b.bookingNumber || `#${b.id}`}
                                        </div>
                                        <div style={{ display: 'flex', gap: 14, flexWrap: 'wrap', fontSize: 12.5, color: 'var(--text-muted)' }}>
                                            <span>📅 {fmt(b.pickupDate)} → {fmt(b.returnDate)}</span>
                                            {b.totalDays && <span>⏱ {b.totalDays} day{b.totalDays > 1 ? 's' : ''}</span>}
                                            {b.vendorName && <span>🏢 {b.vendorName}</span>}
                                        </div>
                                    </div>

                                    {/* Amount */}
                                    <div style={{ textAlign: 'right', flexShrink: 0 }}>
                                        <div style={{ fontFamily: 'var(--font-display)', fontSize: 18, fontWeight: 800, color: 'var(--primary)' }}>
                                            {currency(b.totalAmount)}
                                        </div>
                                        <div style={{ fontSize: 11, color: 'var(--text-muted)', marginTop: 2 }}>Total</div>
                                        <div style={{ fontSize: 14, color: 'var(--text-muted)', marginTop: 6 }}>
                                            {isExpanded ? '▲' : '▼'}
                                        </div>
                                    </div>
                                </div>

                                {/* Expanded Details */}
                                {isExpanded && (
                                    <div style={{ borderTop: '1px solid var(--border)', padding: '16px 20px', background: 'var(--bg)' }}>
                                        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(160px, 1fr))', gap: 10, marginBottom: 14 }}>
                                            {[
                                                ['📍 Pickup', b.pickupLocation || '—'],
                                                ['📍 Drop-off', b.dropoffLocation || '—'],
                                                ['💰 Daily Rate', b.dailyRate ? currency(b.dailyRate) : '—'],
                                                ['🧑‍✈️ Driver', b.withDriver ? 'Yes' : 'No'],
                                                ['💳 Payment', b.payment_status || '—'],
                                                ['🔖 Method', b.payment_method || '—'],
                                            ].map(([label, value]) => (
                                                <div key={label} style={{ background: 'var(--card-bg)', borderRadius: 10, padding: '10px 12px' }}>
                                                    <div style={{ fontSize: 11, fontWeight: 700, color: 'var(--text-muted)', marginBottom: 3 }}>{label}</div>
                                                    <div style={{ fontSize: 13, fontWeight: 600, color: 'var(--text-primary)' }}>{value}</div>
                                                </div>
                                            ))}
                                        </div>

                                        {b.notes && (
                                            <div style={{ fontSize: 13, color: 'var(--text-secondary)', padding: '10px 12px', background: 'var(--card-bg)', borderRadius: 10, marginBottom: 14 }}>
                                                <strong>Notes:</strong> {b.notes}
                                            </div>
                                        )}

                                        <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
                                            {b.status === 'COMPLETED' && (
                                                <button className="btn-primary" style={{ fontSize: 13 }}
                                                    onClick={() => {
                                                        setReviewForm({ bookingId: b.id, carId: b.car_id || b.carId, rating: 5, comment: '' });
                                                        setShowReview(true);
                                                    }}>
                                                    ⭐ Leave Review
                                                </button>
                                            )}
                                            <button onClick={() => onNavigate?.('track-booking')}
                                                style={{
                                                    padding: '8px 16px', borderRadius: 8, fontSize: 13, fontWeight: 600,
                                                    border: '1px solid var(--border)', background: 'var(--card-bg)',
                                                    cursor: 'pointer', fontFamily: 'var(--font)', color: 'var(--text-secondary)'
                                                }}>
                                                🔍 Track Booking
                                            </button>
                                        </div>
                                    </div>
                                )}
                            </div>
                        );
                    })}
                </div>
            )}

            {/* ── Pagination ── */}
            {!loading && (
                <div style={{ display: 'flex', justifyContent: 'center', gap: 8, marginTop: 24 }}>
                    <button style={{
                        padding: '8px 18px', borderRadius: 9, border: '1px solid var(--border)',
                        background: 'var(--card-bg)', fontWeight: 600, fontSize: 13, fontFamily: 'var(--font)',
                        color: 'var(--text-secondary)', cursor: page === 0 ? 'not-allowed' : 'pointer',
                        opacity: page === 0 ? 0.5 : 1,
                    }} disabled={page === 0} onClick={() => setPage(p => p - 1)}>← Prev</button>
                    <span style={{ padding: '9px 16px', fontSize: 13, fontWeight: 600, color: 'var(--text-muted)' }}>
                        Page {page + 1}
                    </span>
                    <button style={{
                        padding: '8px 18px', borderRadius: 9, border: '1px solid var(--border)',
                        background: 'var(--card-bg)', fontWeight: 600, fontSize: 13, fontFamily: 'var(--font)',
                        color: 'var(--text-secondary)', cursor: bookings.length < 10 ? 'not-allowed' : 'pointer',
                        opacity: bookings.length < 10 ? 0.5 : 1,
                    }} disabled={bookings.length < 10} onClick={() => setPage(p => p + 1)}>Next →</button>
                </div>
            )}

            {/* ── Review Modal ── */}
            {showReview && (
                <div style={{
                    position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.65)',
                    zIndex: 9999, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 16
                }} onClick={e => e.target === e.currentTarget && setShowReview(false)}>
                    <div style={{
                        background: 'var(--card-bg)', borderRadius: 20, width: '100%', maxWidth: 440,
                        border: '1px solid var(--border)', boxShadow: '0 32px 80px rgba(0,0,0,0.4)', padding: 28
                    }}>
                        <div style={{ fontFamily: 'var(--font-display)', fontSize: 18, fontWeight: 800, color: 'var(--text-primary)', marginBottom: 20 }}>
                            ⭐ Leave a Review
                        </div>
                        <form onSubmit={submitReview}>
                            <div style={{ marginBottom: 16 }}>
                                <label style={{ fontSize: 12.5, fontWeight: 700, color: 'var(--text-secondary)', display: 'block', marginBottom: 8 }}>Rating</label>
                                <div style={{ display: 'flex', gap: 4 }}>
                                    {[1, 2, 3, 4, 5].map(n => (
                                        <button key={n} type="button"
                                            onClick={() => setReviewForm(f => ({ ...f, rating: n }))}
                                            style={{ background: 'none', border: 'none', cursor: 'pointer', fontSize: 36, color: reviewForm.rating >= n ? '#f59e0b' : 'var(--border)', padding: 0 }}>
                                            ★
                                        </button>
                                    ))}
                                </div>
                            </div>
                            <div style={{ marginBottom: 20 }}>
                                <label style={{ fontSize: 12.5, fontWeight: 700, color: 'var(--text-secondary)', display: 'block', marginBottom: 8 }}>Your Experience</label>
                                <textarea className="form-input" rows={3} placeholder="Tell us about your experience..."
                                    value={reviewForm.comment}
                                    onChange={e => setReviewForm(f => ({ ...f, comment: e.target.value }))}
                                    style={{ resize: 'vertical', fontFamily: 'var(--font)' }} />
                            </div>
                            <div style={{ display: 'flex', gap: 10 }}>
                                <button type="button" onClick={() => setShowReview(false)}
                                    style={{ flex: 1, padding: '12px', border: '1px solid var(--border)', borderRadius: 10, background: 'none', cursor: 'pointer', fontWeight: 600, fontSize: 14, fontFamily: 'var(--font)', color: 'var(--text-secondary)' }}>
                                    Cancel
                                </button>
                                <button type="submit" className="btn-primary" style={{ flex: 2 }} disabled={reviewSaving}>
                                    {reviewSaving ? '⏳ Submitting...' : '⭐ Submit Review'}
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
}