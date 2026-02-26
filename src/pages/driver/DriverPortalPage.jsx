// import React, { useEffect, useState } from 'react';
// import { useAuth } from '../../context/AuthContext';
// import { Loading, Alert } from '../../components/common/UIComponents';

// const BASE_URL = 'http://localhost:8080/api';
// const getToken = () => localStorage.getItem('accessToken');
// const authHeaders = () => ({ 'Content-Type': 'application/json', Authorization: `Bearer ${getToken()}` });

// export default function DriverPortalPage() {
//     const { user } = useAuth();
//     const [profile, setProfile] = useState(null);
//     const [currentTrip, setCurrentTrip] = useState(null);
//     const [trips, setTrips] = useState([]);
//     const [stats, setStats] = useState(null);
//     const [loading, setLoading] = useState(true);
//     const [error, setError] = useState('');
//     const [success, setSuccess] = useState('');
//     const [activeTab, setActiveTab] = useState('dashboard');
//     const [togglingAvail, setTogglingAvail] = useState(false);

//     useEffect(() => {
//         Promise.all([
//             fetch(`${BASE_URL}/driver/profile`, { headers: authHeaders() }).then(r => r.json()),
//             fetch(`${BASE_URL}/driver/trips/current`, { headers: authHeaders() }).then(r => r.json()),
//             fetch(`${BASE_URL}/driver/trips?page=0&size=10`, { headers: authHeaders() }).then(r => r.json()),
//             fetch(`${BASE_URL}/driver/stats`, { headers: authHeaders() }).then(r => r.json()),
//         ]).then(([pRes, ctRes, tRes, sRes]) => {
//             if (pRes.success !== false) setProfile(pRes.data);
//             if (ctRes.success !== false) setCurrentTrip(ctRes.data);
//             const list = ctRes.success !== false ? (
//                 Array.isArray(tRes?.data) ? tRes.data
//                     : Array.isArray(tRes?.data?.content) ? tRes.data.content : []
//             ) : [];
//             setTrips(list);
//             if (sRes.success !== false) setStats(sRes.data);
//         }).catch(e => setError(e.message))
//             .finally(() => setLoading(false));
//     }, []);

//     const toggleAvailability = async () => {
//         setTogglingAvail(true);
//         try {
//             const newVal = !profile?.isAvailable;
//             const res = await fetch(`${BASE_URL}/driver/availability?available=${newVal}`, {
//                 method: 'PATCH', headers: authHeaders()
//             }).then(r => r.json());
//             if (res.success !== false) {
//                 setProfile(p => ({ ...p, isAvailable: newVal }));
//                 setSuccess(newVal ? 'You are now available' : 'You are now offline');
//             }
//         } catch (e) { setError(e.message); }
//         finally { setTogglingAvail(false); }
//     };

//     const handleTripAction = async (tripId, action, body = {}) => {
//         try {
//             const res = await fetch(`${BASE_URL}/driver/trips/${tripId}/${action}`, {
//                 method: 'PATCH', headers: authHeaders(), body: JSON.stringify(body)
//             }).then(r => r.json());
//             if (res.success !== false) {
//                 setSuccess(`Trip ${action} successfully`);
//                 // Refresh current trip
//                 const ct = await fetch(`${BASE_URL}/driver/trips/current`, { headers: authHeaders() }).then(r => r.json());
//                 setCurrentTrip(ct.data || null);
//             } else setError(res.message || 'Action failed');
//         } catch (e) { setError(e.message); }
//     };

//     if (loading) return <Loading />;

//     const s = stats?.stats || {};
//     const fmtDate = (d) => d ? new Date(d).toLocaleDateString('en-IN', { day: '2-digit', month: 'short' }) : '—';

//     const statusColors = { ASSIGNED: '#d97706', STARTED: '#2563eb', COMPLETED: '#16a34a', CANCELLED: '#dc2626' };

//     return (
//         <div className="page-container">
//             <div className="page-header">
//                 <div>
//                     <h1 className="page-title">🧑‍✈️ Driver Portal</h1>
//                     <p className="page-subtitle">Welcome, {profile?.full_name || user?.fullName}!</p>
//                 </div>
//                 {/* Availability Toggle */}
//                 <button
//                     onClick={toggleAvailability}
//                     disabled={togglingAvail}
//                     style={{
//                         padding: '10px 20px', borderRadius: 10, border: 'none', fontWeight: 700,
//                         fontSize: 14, cursor: 'pointer', fontFamily: 'var(--font)',
//                         background: profile?.isAvailable ? '#16a34a' : '#6b7280', color: '#fff'
//                     }}>
//                     {profile?.isAvailable ? '🟢 Available' : '⚫ Offline'}
//                 </button>
//             </div>

//             {success && <Alert type="success">{success}</Alert>}
//             {error && <Alert type="error">{error}</Alert>}

//             {/* Tabs */}
//             <div style={{ display: 'flex', gap: 4, marginBottom: 24, background: 'var(--bg2)', borderRadius: 12, padding: 4, width: 'fit-content' }}>
//                 {['dashboard', 'trips', 'stats'].map(tab => (
//                     <button key={tab} onClick={() => setActiveTab(tab)}
//                         style={{
//                             padding: '8px 20px', borderRadius: 10, border: 'none', cursor: 'pointer',
//                             fontWeight: 700, fontSize: 13, fontFamily: 'var(--font)', textTransform: 'capitalize',
//                             background: activeTab === tab ? 'var(--card-bg)' : 'transparent',
//                             color: activeTab === tab ? 'var(--primary)' : 'var(--text-muted)',
//                             boxShadow: activeTab === tab ? 'var(--shadow-sm)' : 'none'
//                         }}>{tab}</button>
//                 ))}
//             </div>

//             {activeTab === 'dashboard' && (
//                 <>
//                     {/* Current Trip */}
//                     {currentTrip ? (
//                         <div style={{ background: 'linear-gradient(135deg, var(--primary), #1d4ed8)', borderRadius: 16, padding: 24, marginBottom: 24, color: '#fff' }}>
//                             <div style={{ fontSize: 12, fontWeight: 700, opacity: 0.7, textTransform: 'uppercase', letterSpacing: 1 }}>Current Trip</div>
//                             <div style={{ fontSize: 18, fontWeight: 800, margin: '8px 0 4px' }}>{currentTrip.carBrand} {currentTrip.carModel}</div>
//                             <div style={{ opacity: 0.8, fontSize: 13, marginBottom: 4 }}>Customer: {currentTrip.customerName} • {currentTrip.customerPhone}</div>
//                             <div style={{ opacity: 0.8, fontSize: 13, marginBottom: 16 }}>
//                                 📍 {currentTrip.pickupLocation} → {currentTrip.dropoffLocation}
//                             </div>
//                             <div style={{ display: 'flex', gap: 10 }}>
//                                 {currentTrip.status === 'ASSIGNED' && (
//                                     <button onClick={() => handleTripAction(currentTrip.id, 'start', { startOdometer: 0 })}
//                                         style={{ background: 'rgba(255,255,255,0.2)', border: '1px solid rgba(255,255,255,0.3)', color: '#fff', padding: '8px 18px', borderRadius: 8, fontWeight: 700, cursor: 'pointer', fontSize: 13, fontFamily: 'var(--font)' }}>
//                                         🚀 Start Trip
//                                     </button>
//                                 )}
//                                 {currentTrip.status === 'STARTED' && (
//                                     <button onClick={() => handleTripAction(currentTrip.id, 'complete', { endOdometer: 0 })}
//                                         style={{ background: 'rgba(22,163,74,0.8)', border: 'none', color: '#fff', padding: '8px 18px', borderRadius: 8, fontWeight: 700, cursor: 'pointer', fontSize: 13, fontFamily: 'var(--font)' }}>
//                                         ✅ Complete Trip
//                                     </button>
//                                 )}
//                             </div>
//                         </div>
//                     ) : (
//                         <div style={{ background: 'var(--card-bg)', border: '1px solid var(--border)', borderRadius: 12, padding: 24, marginBottom: 24, textAlign: 'center' }}>
//                             <div style={{ fontSize: 40, marginBottom: 8 }}>😴</div>
//                             <div style={{ fontWeight: 700, color: 'var(--text-primary)' }}>No active trip</div>
//                             <div style={{ fontSize: 13, color: 'var(--text-muted)', marginTop: 4 }}>You will be notified when a trip is assigned</div>
//                         </div>
//                     )}

//                     {/* Quick Stats */}
//                     <div className="grid-4">
//                         {[
//                             { icon: '🏁', label: 'Completed Trips', value: s.completedTrips || 0 },
//                             { icon: '⭐', label: 'Avg Rating', value: s.avgRating ? Number(s.avgRating).toFixed(1) : '—' },
//                             { icon: '📋', label: 'Total Trips', value: s.totalTrips || 0 },
//                             { icon: '🏢', label: 'Vendor', value: profile?.vendorName || '—' },
//                         ].map(({ icon, label, value }) => (
//                             <div key={label} style={{ background: 'var(--card-bg)', border: '1px solid var(--border)', borderRadius: 12, padding: 20 }}>
//                                 <div style={{ fontSize: 28 }}>{icon}</div>
//                                 <div style={{ fontSize: 24, fontWeight: 800, color: 'var(--text-primary)', fontFamily: 'var(--font-display)' }}>{value}</div>
//                                 <div style={{ fontSize: 13, color: 'var(--text-muted)', fontWeight: 600 }}>{label}</div>
//                             </div>
//                         ))}
//                     </div>
//                 </>
//             )}

//             {activeTab === 'trips' && (
//                 <div className="table-container">
//                     <table>
//                         <thead>
//                             <tr><th>Booking #</th><th>Customer</th><th>Car</th><th>Route</th><th>Dates</th><th>Status</th></tr>
//                         </thead>
//                         <tbody>
//                             {trips.length === 0 ? (
//                                 <tr><td colSpan={6} style={{ textAlign: 'center', padding: 32, color: 'var(--text-muted)' }}>No trips yet</td></tr>
//                             ) : trips.map(t => (
//                                 <tr key={t.id}>
//                                     <td style={{ fontFamily: 'var(--font-mono)', fontSize: 12, color: 'var(--primary)' }}>{t.bookingNumber}</td>
//                                     <td>{t.customerName}</td>
//                                     <td>{t.carBrand} {t.carModel}</td>
//                                     <td style={{ fontSize: 12 }}>{t.pickupLocation} → {t.dropoffLocation}</td>
//                                     <td style={{ fontSize: 12 }}>{fmtDate(t.pickupDate)} → {fmtDate(t.returnDate)}</td>
//                                     <td>
//                                         <span style={{ background: `${statusColors[t.status] || '#6b7280'}18`, color: statusColors[t.status] || '#6b7280', padding: '2px 10px', borderRadius: 20, fontSize: 12, fontWeight: 700 }}>
//                                             {t.status}
//                                         </span>
//                                     </td>
//                                 </tr>
//                             ))}
//                         </tbody>
//                     </table>
//                 </div>
//             )}

//             {activeTab === 'stats' && (
//                 <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 20 }}>
//                     <div className="table-container" style={{ padding: 24 }}>
//                         <h3 style={{ marginBottom: 16, fontFamily: 'var(--font-display)' }}>Performance</h3>
//                         {[
//                             ['Total Trips', s.totalTrips || 0],
//                             ['Completed', s.completedTrips || 0],
//                             ['Cancelled', s.cancelledTrips || 0],
//                             ['Damage Reports', s.damageReports || 0],
//                             ['Avg Customer Rating', s.avgRating ? `${Number(s.avgRating).toFixed(1)} ⭐` : 'No ratings yet'],
//                         ].map(([label, value]) => (
//                             <div key={label} style={{ display: 'flex', justifyContent: 'space-between', padding: '10px 0', borderBottom: '1px solid var(--border)', fontSize: 13 }}>
//                                 <span style={{ color: 'var(--text-muted)', fontWeight: 600 }}>{label}</span>
//                                 <span style={{ fontWeight: 700, color: 'var(--text-primary)' }}>{value}</span>
//                             </div>
//                         ))}
//                     </div>

//                     <div className="table-container" style={{ padding: 24 }}>
//                         <h3 style={{ marginBottom: 16, fontFamily: 'var(--font-display)' }}>Monthly Trips (This Year)</h3>
//                         {(stats?.monthlyTrips || []).length === 0 ? (
//                             <div style={{ textAlign: 'center', padding: 20, color: 'var(--text-muted)' }}>No data yet</div>
//                         ) : (stats?.monthlyTrips || []).map(m => (
//                             <div key={m.month} style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 10 }}>
//                                 <span style={{ width: 32, fontSize: 12, fontWeight: 700, color: 'var(--text-muted)' }}>M{m.month}</span>
//                                 <div style={{ flex: 1, height: 8, background: 'var(--bg2)', borderRadius: 999 }}>
//                                     <div style={{ width: `${Math.min(100, (m.trips / (Math.max(...(stats?.monthlyTrips || [{ trips: 1 }]).map(x => x.trips)))) * 100)}%`, height: '100%', background: 'var(--primary)', borderRadius: 999 }} />
//                                 </div>
//                                 <span style={{ fontSize: 13, fontWeight: 700, color: 'var(--text-primary)', width: 20 }}>{m.trips}</span>
//                             </div>
//                         ))}
//                     </div>
//                 </div>
//             )}
//         </div>
//     );
// }

import React, { useEffect, useState } from 'react';
import { driverAPI } from '../../services/api';
import { useAuth } from '../../context/AuthContext';
import { Loading, Alert } from '../../components/common/UIComponents';

export default function DriverPortalPage({ onNavigate }) {
    const { user } = useAuth();
    const [profile, setProfile] = useState(null);
    const [currentTrip, setCurrentTrip] = useState(null);
    const [trips, setTrips] = useState([]);
    const [stats, setStats] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');
    const [success, setSuccess] = useState('');
    const [activeTab, setActiveTab] = useState('dashboard');
    const [togglingAvail, setTogglingAvail] = useState(false);

    const loadData = () => {
        setLoading(true);
        Promise.all([
            driverAPI.getProfile(),
            driverAPI.getCurrentTrip(),
            driverAPI.getTrips(0, 10),
            driverAPI.getStats(),
        ]).then(([pRes, ctRes, tRes, sRes]) => {
            if (pRes.success !== false) setProfile(pRes.data);
            if (ctRes.success !== false) setCurrentTrip(ctRes.data);
            const list = tRes.success !== false
                ? (Array.isArray(tRes.data) ? tRes.data : (tRes.data?.content || []))
                : [];
            setTrips(list);
            if (sRes.success !== false) setStats(sRes.data);
        }).catch(e => setError(e.message))
            .finally(() => setLoading(false));
    };

    useEffect(() => { loadData(); }, []);

    const toggleAvailability = async () => {
        setTogglingAvail(true);
        try {
            const newVal = !profile?.isAvailable;
            const res = await driverAPI.setAvailability(newVal);
            if (res.success !== false) {
                setProfile(p => ({ ...p, isAvailable: newVal }));
                setSuccess(newVal ? 'You are now available' : 'You are now offline');
            } else {
                setError(res.message || 'Failed to update availability');
            }
        } catch (e) { setError(e.message); }
        finally { setTogglingAvail(false); }
    };

    const handleTripAction = async (tripId, action, body = {}) => {
        try {
            const res = action === 'start'
                ? await driverAPI.startTrip(tripId, body)
                : await driverAPI.completeTrip(tripId, body);
            if (res.success !== false) {
                setSuccess(`Trip ${action === 'start' ? 'started' : 'completed'} successfully`);
                // Refresh current trip
                const ct = await driverAPI.getCurrentTrip();
                setCurrentTrip(ct.data || null);
                loadData();
            } else {
                setError(res.message || 'Action failed');
            }
        } catch (e) { setError(e.message); }
    };

    if (loading) return <Loading />;

    const s = stats?.stats || {};
    const fmtDate = (d) => d ? new Date(d).toLocaleDateString('en-IN', { day: '2-digit', month: 'short' }) : '—';
    const statusColors = { ASSIGNED: '#d97706', STARTED: '#2563eb', COMPLETED: '#16a34a', CANCELLED: '#dc2626' };

    return (
        <div className="page-container">
            <div className="page-header">
                <div>
                    <h1 className="page-title">🧑‍✈️ Driver Portal</h1>
                    <p className="page-subtitle">Welcome, {profile?.full_name || user?.fullName}!</p>
                </div>
                <button
                    onClick={toggleAvailability}
                    disabled={togglingAvail}
                    style={{
                        padding: '10px 20px', borderRadius: 10, border: 'none', fontWeight: 700,
                        fontSize: 14, cursor: 'pointer', fontFamily: 'var(--font)',
                        background: profile?.isAvailable ? '#16a34a' : '#6b7280', color: '#fff'
                    }}>
                    {profile?.isAvailable ? '🟢 Available' : '⚫ Offline'}
                </button>
            </div>

            {success && <Alert type="success">{success}</Alert>}
            {error && <Alert type="error">{error}</Alert>}

            {/* Tabs */}
            <div style={{ display: 'flex', gap: 4, marginBottom: 24, background: 'var(--bg2)', borderRadius: 12, padding: 4, width: 'fit-content' }}>
                {['dashboard', 'trips', 'stats'].map(tab => (
                    <button key={tab} onClick={() => setActiveTab(tab)}
                        style={{
                            padding: '8px 20px', borderRadius: 10, border: 'none', cursor: 'pointer',
                            fontWeight: 700, fontSize: 13, fontFamily: 'var(--font)', textTransform: 'capitalize',
                            background: activeTab === tab ? 'var(--card-bg)' : 'transparent',
                            color: activeTab === tab ? 'var(--primary)' : 'var(--text-muted)',
                            boxShadow: activeTab === tab ? 'var(--shadow-sm)' : 'none'
                        }}>{tab}</button>
                ))}
            </div>

            {activeTab === 'dashboard' && (
                <>
                    {/* Current Trip */}
                    {currentTrip ? (
                        <div style={{ background: 'linear-gradient(135deg, var(--primary), #1d4ed8)', borderRadius: 16, padding: 24, marginBottom: 24, color: '#fff' }}>
                            <div style={{ fontSize: 12, fontWeight: 700, opacity: 0.7, textTransform: 'uppercase', letterSpacing: 1 }}>Current Trip</div>
                            <div style={{ fontSize: 18, fontWeight: 800, margin: '8px 0 4px' }}>{currentTrip.carBrand} {currentTrip.carModel}</div>
                            <div style={{ opacity: 0.8, fontSize: 13, marginBottom: 4 }}>Customer: {currentTrip.customerName} • {currentTrip.customerPhone}</div>
                            <div style={{ opacity: 0.8, fontSize: 13, marginBottom: 16 }}>📍 {currentTrip.pickupLocation} → {currentTrip.dropoffLocation}</div>
                            <div style={{ display: 'flex', gap: 10 }}>
                                {currentTrip.status === 'ASSIGNED' && (
                                    <button onClick={() => handleTripAction(currentTrip.id, 'start', { startOdometer: 0 })}
                                        style={{ background: 'rgba(255,255,255,0.2)', border: '1px solid rgba(255,255,255,0.3)', color: '#fff', padding: '8px 18px', borderRadius: 8, fontWeight: 700, cursor: 'pointer', fontSize: 13, fontFamily: 'var(--font)' }}>
                                        🚀 Start Trip
                                    </button>
                                )}
                                {currentTrip.status === 'STARTED' && (
                                    <button onClick={() => handleTripAction(currentTrip.id, 'complete', { endOdometer: 0 })}
                                        style={{ background: 'rgba(22,163,74,0.8)', border: 'none', color: '#fff', padding: '8px 18px', borderRadius: 8, fontWeight: 700, cursor: 'pointer', fontSize: 13, fontFamily: 'var(--font)' }}>
                                        ✅ Complete Trip
                                    </button>
                                )}
                            </div>
                        </div>
                    ) : (
                        <div style={{ background: 'var(--card-bg)', border: '1px solid var(--border)', borderRadius: 12, padding: 24, marginBottom: 24, textAlign: 'center' }}>
                            <div style={{ fontSize: 40, marginBottom: 8 }}>😴</div>
                            <div style={{ fontWeight: 700, color: 'var(--text-primary)' }}>No active trip</div>
                            <div style={{ fontSize: 13, color: 'var(--text-muted)', marginTop: 4 }}>You will be notified when a trip is assigned</div>
                        </div>
                    )}

                    {/* Quick Stats */}
                    <div className="grid-4">
                        {[
                            { icon: '🏁', label: 'Completed Trips', value: s.completedTrips || 0 },
                            { icon: '⭐', label: 'Avg Rating', value: s.avgRating ? Number(s.avgRating).toFixed(1) : '—' },
                            { icon: '📋', label: 'Total Trips', value: s.totalTrips || 0 },
                            { icon: '🏢', label: 'Vendor', value: profile?.vendorName || '—' },
                        ].map(({ icon, label, value }) => (
                            <div key={label} style={{ background: 'var(--card-bg)', border: '1px solid var(--border)', borderRadius: 12, padding: 20 }}>
                                <div style={{ fontSize: 28 }}>{icon}</div>
                                <div style={{ fontSize: 24, fontWeight: 800, color: 'var(--text-primary)', fontFamily: 'var(--font-display)' }}>{value}</div>
                                <div style={{ fontSize: 13, color: 'var(--text-muted)', fontWeight: 600 }}>{label}</div>
                            </div>
                        ))}
                    </div>
                </>
            )}

            {activeTab === 'trips' && (
                <div className="table-container">
                    <table>
                        <thead>
                            <tr><th>Booking #</th><th>Customer</th><th>Car</th><th>Route</th><th>Dates</th><th>Status</th></tr>
                        </thead>
                        <tbody>
                            {trips.length === 0 ? (
                                <tr><td colSpan={6} style={{ textAlign: 'center', padding: 32, color: 'var(--text-muted)' }}>No trips yet</td></tr>
                            ) : trips.map(t => (
                                <tr key={t.id}>
                                    <td style={{ fontFamily: 'var(--font-mono)', fontSize: 12, color: 'var(--primary)' }}>{t.bookingNumber}</td>
                                    <td>{t.customerName}</td>
                                    <td>{t.carBrand} {t.carModel}</td>
                                    <td style={{ fontSize: 12 }}>{t.pickupLocation} → {t.dropoffLocation}</td>
                                    <td style={{ fontSize: 12 }}>{fmtDate(t.pickupDate)} → {fmtDate(t.returnDate)}</td>
                                    <td>
                                        <span style={{ background: `${statusColors[t.status] || '#6b7280'}18`, color: statusColors[t.status] || '#6b7280', padding: '2px 10px', borderRadius: 20, fontSize: 12, fontWeight: 700 }}>
                                            {t.status}
                                        </span>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            )}

            {activeTab === 'stats' && (
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 20 }}>
                    <div className="table-container" style={{ padding: 24 }}>
                        <h3 style={{ marginBottom: 16, fontFamily: 'var(--font-display)' }}>Performance</h3>
                        {[
                            ['Total Trips', s.totalTrips || 0],
                            ['Completed', s.completedTrips || 0],
                            ['Cancelled', s.cancelledTrips || 0],
                            ['Damage Reports', s.damageReports || 0],
                            ['Avg Customer Rating', s.avgRating ? `${Number(s.avgRating).toFixed(1)} ⭐` : 'No ratings yet'],
                        ].map(([label, value]) => (
                            <div key={label} style={{ display: 'flex', justifyContent: 'space-between', padding: '10px 0', borderBottom: '1px solid var(--border)', fontSize: 13 }}>
                                <span style={{ color: 'var(--text-muted)', fontWeight: 600 }}>{label}</span>
                                <span style={{ fontWeight: 700, color: 'var(--text-primary)' }}>{value}</span>
                            </div>
                        ))}
                    </div>

                    <div className="table-container" style={{ padding: 24 }}>
                        <h3 style={{ marginBottom: 16, fontFamily: 'var(--font-display)' }}>Monthly Trips (This Year)</h3>
                        {(stats?.monthlyTrips || []).length === 0 ? (
                            <div style={{ textAlign: 'center', padding: 20, color: 'var(--text-muted)' }}>No data yet</div>
                        ) : (stats?.monthlyTrips || []).map(m => {
                            const maxTrips = Math.max(...(stats?.monthlyTrips || [{ trips: 1 }]).map(x => x.trips), 1);
                            return (
                                <div key={m.month} style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 10 }}>
                                    <span style={{ width: 32, fontSize: 12, fontWeight: 700, color: 'var(--text-muted)' }}>M{m.month}</span>
                                    <div style={{ flex: 1, height: 8, background: 'var(--bg2)', borderRadius: 999 }}>
                                        <div style={{ width: `${Math.min(100, (m.trips / maxTrips) * 100)}%`, height: '100%', background: 'var(--primary)', borderRadius: 999 }} />
                                    </div>
                                    <span style={{ fontSize: 13, fontWeight: 700, color: 'var(--text-primary)', width: 20 }}>{m.trips}</span>
                                </div>
                            );
                        })}
                    </div>
                </div>
            )}
        </div>
    );
}