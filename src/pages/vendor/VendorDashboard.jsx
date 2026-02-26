// import React, { useEffect, useState, useCallback } from 'react';
// import { vendorAPI } from '../../services/api';
// import { useAuth } from '../../context/AuthContext';
// import { Loading, Alert, StatCard, BarChart } from '../../components/common/UIComponents';

// const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

// const fmt = (n) => `₹${Number(n || 0).toLocaleString('en-IN')}`;
// const fmtDate = (d) => d ? new Date(d).toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: '2-digit' }) : '—';

// const STATUS_COLORS = {
//   PENDING: { bg: '#fef3c7', color: '#92400e', border: '#fcd34d' },
//   CONFIRMED: { bg: '#dbeafe', color: '#1e40af', border: '#93c5fd' },
//   ACTIVE: { bg: '#d1fae5', color: '#065f46', border: '#6ee7b7' },
//   COMPLETED: { bg: '#f0fdf4', color: '#166534', border: '#86efac' },
//   CANCELLED: { bg: '#fee2e2', color: '#991b1b', border: '#fca5a5' },
// };

// const Badge = ({ status }) => {
//   const s = STATUS_COLORS[status] || { bg: '#f3f4f6', color: '#374151', border: '#d1d5db' };
//   return (
//     <span style={{
//       background: s.bg, color: s.color, border: `1px solid ${s.border}`,
//       padding: '3px 10px', borderRadius: 20, fontSize: 11, fontWeight: 700,
//       textTransform: 'uppercase', letterSpacing: '0.05em',
//     }}>{status}</span>
//   );
// };

// /* ═══════════════════════════════════════════════════════════════
//    TAB NAV
// ═══════════════════════════════════════════════════════════════ */
// const TABS = [
//   { id: 'dashboard', label: '📊 Dashboard' },
//   { id: 'my-cars', label: '🚗 My Cars' },
//   { id: 'drivers', label: '🧑‍✈️ Drivers' },
//   { id: 'bookings', label: '📋 Bookings' },
// ];

// /* ═══════════════════════════════════════════════════════════════
//    MAIN VENDOR DASHBOARD — TABBED LAYOUT
// ═══════════════════════════════════════════════════════════════ */
// export default function VendorDashboard({ onNavigate }) {
//   const { user } = useAuth();
//   const [activeTab, setActiveTab] = useState('dashboard');

//   return (
//     <div style={{ background: 'var(--bg1)', minHeight: '100vh' }}>
//       {/* Top bar with tabs */}
//       <div style={{
//         background: 'var(--surface)',
//         borderBottom: '1px solid var(--border)',
//         padding: '0 24px',
//         display: 'flex',
//         alignItems: 'center',
//         gap: 4,
//       }}>
//         {TABS.map(t => (
//           <button
//             key={t.id}
//             onClick={() => setActiveTab(t.id)}
//             style={{
//               padding: '14px 20px',
//               border: 'none',
//               background: 'transparent',
//               color: activeTab === t.id ? 'var(--primary)' : 'var(--text-muted)',
//               fontWeight: activeTab === t.id ? 700 : 500,
//               fontSize: 13,
//               cursor: 'pointer',
//               borderBottom: activeTab === t.id ? '2px solid var(--primary)' : '2px solid transparent',
//               transition: 'all 0.2s',
//               whiteSpace: 'nowrap',
//             }}
//           >{t.label}</button>
//         ))}
//       </div>

//       {/* Tab Content */}
//       <div>
//         {activeTab === 'dashboard' && <DashboardTab user={user} setTab={setActiveTab} />}
//         {activeTab === 'my-cars' && <MyCarsTab user={user} />}
//         {activeTab === 'drivers' && <DriversTab user={user} />}
//         {activeTab === 'bookings' && <BookingsTab user={user} />}
//       </div>
//     </div>
//   );
// }

// /* ═══════════════════════════════════════════════════════════════
//    TAB 1 — DASHBOARD OVERVIEW
// ═══════════════════════════════════════════════════════════════ */
// function DashboardTab({ user, setTab }) {
//   const [stats, setStats] = useState(null);
//   const [recentBookings, setRecentBookings] = useState([]);
//   const [topCars, setTopCars] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState('');

//   useEffect(() => {
//     Promise.all([
//       vendorAPI.getProfile(),
//       vendorAPI.getFleet(0, 100),
//       vendorAPI.getBookings(0, 100),
//       vendorAPI.getDrivers(),
//       vendorAPI.getRevenue(),
//     ]).then(([profileRes, fleetRes, bookingsRes, driversRes, revenueRes]) => {
//       const profile = profileRes.success ? (profileRes.data || {}) : {};
//       const cars = fleetRes.success ? (fleetRes.data || []) : [];
//       const bookings = bookingsRes.success ? (bookingsRes.data || []) : [];
//       const drivers = driversRes.success ? (driversRes.data || []) : [];
//       const revenue = revenueRes.success ? (revenueRes.data || {}) : {};

//       const completed = bookings.filter(b => b.status === 'COMPLETED');
//       const now = new Date();
//       const monthlyRevenue = Array.from({ length: 6 }, (_, i) => {
//         const m = new Date(now);
//         m.setMonth(m.getMonth() - (5 - i));
//         return {
//           label: MONTHS[m.getMonth()],
//           value: completed
//             .filter(b => {
//               const d = new Date(b.completedAt || b.updatedAt || b.createdAt);
//               return d.getMonth() === m.getMonth() && d.getFullYear() === m.getFullYear();
//             })
//             .reduce((s, b) => s + Number(b.totalAmount || 0), 0),
//         };
//       });

//       const grossRevenue = Number(revenue.commission?.grossRevenue || profile.totalRevenue || 0);
//       const commissionEst = Number(revenue.commission?.commission || grossRevenue * 0.15);
//       const netEarnings = Number(revenue.commission?.netRevenue || grossRevenue * 0.85);

//       setStats({
//         totalCars: cars.length || Number(profile.totalCars || 0),
//         availableCars: cars.filter(c => c.isAvailable || c.available).length || Number(profile.availableCars || 0),
//         totalBookings: bookings.length || Number(profile.totalBookings || 0),
//         activeBookings: bookings.filter(b => b.status === 'ACTIVE').length,
//         pendingBookings: bookings.filter(b => b.status === 'PENDING').length,
//         completedBookings: completed.length,
//         cancelledBookings: bookings.filter(b => b.status === 'CANCELLED').length,
//         totalDrivers: drivers.length,
//         availableDrivers: drivers.filter(d => d.isAvailable || d.available).length,
//         grossRevenue, commissionEst, netEarnings, monthlyRevenue,
//       });
//       setRecentBookings(bookings.slice(0, 5));
//       setTopCars((revenue.topCars || []).slice(0, 5));
//     }).catch(e => setError(e.message)).finally(() => setLoading(false));
//   }, [user]);

//   if (loading) return <Loading text="Loading dashboard..." />;
//   if (error) return <div className="page-container"><Alert type="error">{error}</Alert></div>;

//   const completionRate = stats?.totalBookings > 0
//     ? Math.round((stats.completedBookings / stats.totalBookings) * 100) : 0;

//   return (
//     <div className="page-container">
//       <div className="page-header">
//         <div>
//           <h1 className="page-title">Vendor Dashboard</h1>
//           <p className="page-subtitle">Welcome back, {user?.fullName?.split(' ')[0]}! Here's your performance overview.</p>
//         </div>
//         <button className="btn-primary" onClick={() => setTab('my-cars')}>+ Add Car</button>
//       </div>

//       {/* Revenue Banner */}
//       <div className="revenue-banner">
//         <div>
//           <div className="revenue-label">Gross Revenue</div>
//           <div className="revenue-value">{fmt(stats?.grossRevenue)}</div>
//           <div className="revenue-meta">From {stats?.completedBookings || 0} completed bookings</div>
//         </div>
//         <div style={{ display: 'flex', gap: 28, position: 'relative', zIndex: 1 }}>
//           <div style={{ textAlign: 'right' }}>
//             <div style={{ fontSize: 10, color: 'rgba(255,255,255,0.5)', letterSpacing: '1px', textTransform: 'uppercase', marginBottom: 4, fontWeight: 700 }}>Platform Fee (15%)</div>
//             <div style={{ fontSize: 22, fontWeight: 800, color: '#fca5a5' }}>{fmt(stats?.commissionEst)}</div>
//           </div>
//           <div style={{ textAlign: 'right' }}>
//             <div style={{ fontSize: 10, color: 'rgba(255,255,255,0.5)', letterSpacing: '1px', textTransform: 'uppercase', marginBottom: 4, fontWeight: 700 }}>Net Earnings</div>
//             <div style={{ fontSize: 22, fontWeight: 800, color: '#86efac' }}>{fmt(stats?.netEarnings)}</div>
//           </div>
//         </div>
//       </div>

//       {/* Quick Action Cards */}
//       <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', gap: 12, marginBottom: 24 }}>
//         {[
//           { icon: '⏳', label: 'Pending Approval', value: stats?.pendingBookings, color: '#f59e0b', action: () => setTab('bookings') },
//           { icon: '🟢', label: 'Active Trips', value: stats?.activeBookings, color: '#10b981', action: () => setTab('bookings') },
//           { icon: '🚗', label: 'Cars Available', value: stats?.availableCars, color: '#6366f1', action: () => setTab('my-cars') },
//           { icon: '🧑‍✈️', label: 'Drivers Free', value: stats?.availableDrivers, color: '#8b5cf6', action: () => setTab('drivers') },
//         ].map(q => (
//           <div key={q.label} onClick={q.action} style={{
//             background: 'var(--surface)', borderRadius: 12, padding: '16px 20px',
//             border: '1px solid var(--border)', cursor: 'pointer',
//             transition: 'all 0.2s', display: 'flex', alignItems: 'center', gap: 14,
//           }}
//             onMouseEnter={e => e.currentTarget.style.borderColor = q.color}
//             onMouseLeave={e => e.currentTarget.style.borderColor = 'var(--border)'}
//           >
//             <div style={{ fontSize: 28 }}>{q.icon}</div>
//             <div>
//               <div style={{ fontSize: 24, fontWeight: 800, color: q.color }}>{q.value ?? '—'}</div>
//               <div style={{ fontSize: 11, color: 'var(--text-muted)', fontWeight: 600, marginTop: 2 }}>{q.label}</div>
//             </div>
//           </div>
//         ))}
//       </div>

//       {/* Fleet & Booking Stats */}
//       <div className="section-heading">Fleet Overview</div>
//       <div className="grid-4" style={{ marginBottom: 20 }}>
//         <StatCard icon="🚘" label="Total Cars" value={stats?.totalCars} accent="blue" />
//         <StatCard icon="✅" label="Available Cars" value={stats?.availableCars} accent="green" />
//         <StatCard icon="🧑‍✈️" label="Total Drivers" value={stats?.totalDrivers} accent="purple" />
//         <StatCard icon="✅" label="Available Drivers" value={stats?.availableDrivers} accent="green" />
//       </div>

//       <div className="section-heading">Booking Stats</div>
//       <div className="grid-4" style={{ marginBottom: 24 }}>
//         <StatCard icon="📋" label="Total Bookings" value={stats?.totalBookings} accent="blue" />
//         <StatCard icon="⏳" label="Pending" value={stats?.pendingBookings} accent="gold" />
//         <StatCard icon="🔴" label="Active Now" value={stats?.activeBookings} accent="red" />
//         <StatCard icon="🏁" label="Completed" value={stats?.completedBookings} accent="green" />
//       </div>

//       {/* Charts Row */}
//       <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16, marginBottom: 24 }}>
//         <div className="chart-container">
//           <div className="chart-header">
//             <div className="chart-title">Monthly Revenue</div>
//             <div style={{ fontSize: 11, color: 'var(--text-muted)', fontWeight: 600, background: 'var(--bg2)', padding: '3px 8px', borderRadius: 6 }}>Last 6 months</div>
//           </div>
//           <BarChart data={stats?.monthlyRevenue || []} height={160} color="var(--success)" />
//         </div>

//         <div className="chart-container">
//           <div className="chart-header"><div className="chart-title">Fleet Utilization</div></div>
//           <div style={{ display: 'flex', flexDirection: 'column', gap: 16, padding: '8px 0' }}>
//             {[
//               { label: 'Cars in use', used: (stats?.totalCars || 0) - (stats?.availableCars || 0), total: stats?.totalCars || 1, color: 'var(--primary)' },
//               { label: 'Drivers on duty', used: (stats?.totalDrivers || 0) - (stats?.availableDrivers || 0), total: stats?.totalDrivers || 1, color: 'var(--secondary)' },
//             ].map(({ label, used, total, color }) => {
//               const pct = total > 0 ? Math.round((used / total) * 100) : 0;
//               return (
//                 <div key={label}>
//                   <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 8 }}>
//                     <span style={{ fontSize: 13, fontWeight: 600, color: 'var(--text-secondary)' }}>{label}</span>
//                     <span style={{ fontSize: 13, fontWeight: 800, color: 'var(--text-primary)' }}>{used}/{total} <span style={{ color, fontSize: 11 }}>({pct}%)</span></span>
//                   </div>
//                   <div style={{ height: 8, background: 'var(--bg2)', borderRadius: 999, overflow: 'hidden' }}>
//                     <div style={{ height: '100%', width: `${pct}%`, background: color, borderRadius: 999, transition: 'width 0.6s ease' }} />
//                   </div>
//                 </div>
//               );
//             })}
//             <div style={{ borderTop: '1px solid var(--border)', paddingTop: 12 }}>
//               <div style={{ display: 'flex', justifyContent: 'space-between' }}>
//                 <span style={{ fontSize: 13, color: 'var(--text-muted)' }}>Booking completion rate</span>
//                 <span style={{ fontSize: 13, fontWeight: 700, color: 'var(--success)' }}>{completionRate}%</span>
//               </div>
//               <div style={{ height: 6, background: 'var(--bg2)', borderRadius: 999, marginTop: 8, overflow: 'hidden' }}>
//                 <div style={{ height: '100%', width: `${completionRate}%`, background: 'var(--success)', borderRadius: 999 }} />
//               </div>
//             </div>
//           </div>
//         </div>
//       </div>

//       {/* Top Cars by Revenue */}
//       {topCars.length > 0 && (
//         <div className="table-container" style={{ marginBottom: 20 }}>
//           <div className="table-header">
//             <div className="table-title">🏆 Top Cars by Revenue</div>
//           </div>
//           <table>
//             <thead><tr><th>#</th><th>Car</th><th>Reg No</th><th>Bookings</th><th>Revenue</th></tr></thead>
//             <tbody>
//               {topCars.map((c, i) => (
//                 <tr key={i}>
//                   <td style={{ fontWeight: 700, color: i === 0 ? '#f59e0b' : 'var(--text-muted)' }}>#{i + 1}</td>
//                   <td style={{ fontWeight: 600 }}>{c.brand} {c.model}</td>
//                   <td style={{ fontFamily: 'monospace', fontSize: 12 }}>{c.registration_no || c.registrationNo || '—'}</td>
//                   <td>{c.bookings}</td>
//                   <td style={{ fontWeight: 700, color: 'var(--success)' }}>{fmt(c.revenue)}</td>
//                 </tr>
//               ))}
//             </tbody>
//           </table>
//         </div>
//       )}

//       {/* Recent Bookings */}
//       {recentBookings.length > 0 && (
//         <div className="table-container">
//           <div className="table-header">
//             <div className="table-title">Recent Bookings</div>
//             <button className="btn-secondary" style={{ fontSize: 12 }} onClick={() => setTab('bookings')}>View All →</button>
//           </div>
//           <table>
//             <thead><tr><th>Booking #</th><th>Customer</th><th>Car</th><th>Dates</th><th>Amount</th><th>Status</th></tr></thead>
//             <tbody>
//               {recentBookings.map(b => (
//                 <tr key={b.id}>
//                   <td style={{ fontFamily: 'monospace', fontSize: 12, color: 'var(--primary)', fontWeight: 600 }}>{b.bookingNumber || `#${b.id}`}</td>
//                   <td style={{ fontWeight: 600 }}>{b.customerName || '—'}</td>
//                   <td>{b.carBrand ? `${b.carBrand} ${b.carModel}` : '—'}</td>
//                   <td style={{ fontSize: 12 }}>{fmtDate(b.pickupDate)} → {fmtDate(b.returnDate)}</td>
//                   <td style={{ fontWeight: 700 }}>{fmt(b.totalAmount)}</td>
//                   <td><Badge status={b.status} /></td>
//                 </tr>
//               ))}
//             </tbody>
//           </table>
//         </div>
//       )}
//     </div>
//   );
// }

// /* ═══════════════════════════════════════════════════════════════
//    TAB 2 — MY CARS (Fleet Management)
// ═══════════════════════════════════════════════════════════════ */
// function MyCarsTab({ user }) {
//   const [cars, setCars] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState('');
//   const [search, setSearch] = useState('');
//   const [filterAvail, setFilterAvail] = useState('all');

//   const load = useCallback(() => {
//     setLoading(true);
//     vendorAPI.getFleet(0, 100)
//       .then(r => { if (r.success) setCars(r.data || []); else setError(r.message); })
//       .catch(e => setError(e.message))
//       .finally(() => setLoading(false));
//   }, []);

//   useEffect(() => { load(); }, [load]);

//   const filtered = cars.filter(c => {
//     const matchSearch = !search || `${c.brand} ${c.model} ${c.registrationNo || c.registration_no}`.toLowerCase().includes(search.toLowerCase());
//     const matchAvail = filterAvail === 'all'
//       || (filterAvail === 'available' && (c.isAvailable || c.available))
//       || (filterAvail === 'taken' && !(c.isAvailable || c.available));
//     return matchSearch && matchAvail;
//   });

//   if (loading) return <Loading text="Loading fleet..." />;

//   return (
//     <div className="page-container">
//       <div className="page-header">
//         <div>
//           <h1 className="page-title">My Cars</h1>
//           <p className="page-subtitle">{cars.length} vehicles in your fleet</p>
//         </div>
//       </div>

//       {error && <Alert type="error">{error}</Alert>}

//       {/* Filters */}
//       <div style={{ display: 'flex', gap: 12, marginBottom: 20, flexWrap: 'wrap' }}>
//         <input
//           placeholder="🔍 Search by brand, model, reg no..."
//           value={search}
//           onChange={e => setSearch(e.target.value)}
//           style={{
//             flex: 1, minWidth: 220, padding: '9px 14px', borderRadius: 8,
//             border: '1px solid var(--border)', background: 'var(--surface)',
//             color: 'var(--text-primary)', fontSize: 13,
//           }}
//         />
//         {['all', 'available', 'taken'].map(v => (
//           <button key={v} onClick={() => setFilterAvail(v)}
//             className={filterAvail === v ? 'btn-primary' : 'btn-secondary'}
//             style={{ fontSize: 12, textTransform: 'capitalize' }}>
//             {v === 'all' ? 'All Cars' : v === 'available' ? '✅ Available' : '🔴 In Use'}
//           </button>
//         ))}
//       </div>

//       {/* Summary Pills */}
//       <div style={{ display: 'flex', gap: 12, marginBottom: 20 }}>
//         {[
//           { label: 'Total', val: cars.length, color: '#6366f1' },
//           { label: 'Available', val: cars.filter(c => c.isAvailable || c.available).length, color: '#10b981' },
//           { label: 'In Use', val: cars.filter(c => !(c.isAvailable || c.available)).length, color: '#ef4444' },
//         ].map(p => (
//           <div key={p.label} style={{
//             background: 'var(--surface)', border: '1px solid var(--border)',
//             borderRadius: 8, padding: '8px 16px', display: 'flex', gap: 8, alignItems: 'center',
//           }}>
//             <span style={{ fontSize: 18, fontWeight: 800, color: p.color }}>{p.val}</span>
//             <span style={{ fontSize: 12, color: 'var(--text-muted)', fontWeight: 600 }}>{p.label}</span>
//           </div>
//         ))}
//       </div>

//       {/* Cars Grid */}
//       {filtered.length === 0 ? (
//         <div style={{ textAlign: 'center', padding: 60, color: 'var(--text-muted)' }}>
//           <div style={{ fontSize: 48, marginBottom: 12 }}>🚗</div>
//           <div style={{ fontWeight: 600 }}>No cars found</div>
//         </div>
//       ) : (
//         <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: 16 }}>
//           {filtered.map(car => (
//             <CarCard key={car.id} car={car} onRefresh={load} />
//           ))}
//         </div>
//       )}
//     </div>
//   );
// }

// function CarCard({ car, onRefresh }) {
//   const avail = car.isAvailable || car.available;
//   return (
//     <div style={{
//       background: 'var(--surface)', borderRadius: 12, overflow: 'hidden',
//       border: `1px solid ${avail ? 'var(--border)' : '#fca5a530'}`,
//       transition: 'box-shadow 0.2s',
//     }}
//       onMouseEnter={e => e.currentTarget.style.boxShadow = '0 4px 20px rgba(0,0,0,0.1)'}
//       onMouseLeave={e => e.currentTarget.style.boxShadow = 'none'}
//     >
//       {/* Car image or placeholder */}
//       <div style={{
//         height: 160, background: 'var(--bg2)',
//         display: 'flex', alignItems: 'center', justifyContent: 'center',
//         position: 'relative', overflow: 'hidden',
//       }}>
//         {car.imageUrl ? (
//           <img src={car.imageUrl} alt={`${car.brand} ${car.model}`}
//             style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
//         ) : (
//           <span style={{ fontSize: 64, opacity: 0.3 }}>🚗</span>
//         )}
//         <div style={{
//           position: 'absolute', top: 10, right: 10,
//           background: avail ? '#10b981' : '#ef4444',
//           color: '#fff', fontSize: 10, fontWeight: 700,
//           padding: '3px 10px', borderRadius: 20, letterSpacing: '0.05em',
//         }}>
//           {avail ? '● AVAILABLE' : '○ IN USE'}
//         </div>
//         {(car.openDamages > 0) && (
//           <div style={{
//             position: 'absolute', top: 10, left: 10,
//             background: '#f59e0b', color: '#fff',
//             fontSize: 10, fontWeight: 700, padding: '3px 10px', borderRadius: 20,
//           }}>⚠ {car.openDamages} damage</div>
//         )}
//       </div>

//       <div style={{ padding: 16 }}>
//         <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'start', marginBottom: 8 }}>
//           <div>
//             <div style={{ fontWeight: 800, fontSize: 16, color: 'var(--text-primary)' }}>{car.brand} {car.model}</div>
//             <div style={{ fontSize: 12, color: 'var(--text-muted)', marginTop: 2 }}>{car.year} • {car.registrationNo || car.registration_no}</div>
//           </div>
//           <div style={{ textAlign: 'right' }}>
//             <div style={{ fontWeight: 800, color: 'var(--primary)', fontSize: 15 }}>₹{Number(car.dailyRate || 0).toLocaleString('en-IN')}</div>
//             <div style={{ fontSize: 10, color: 'var(--text-muted)' }}>per day</div>
//           </div>
//         </div>

//         {/* Specs */}
//         <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginBottom: 12 }}>
//           {[
//             car.fuelType,
//             car.transmission,
//             car.seats && `${car.seats} seats`,
//             car.color,
//             car.categoryName,
//           ].filter(Boolean).map(s => (
//             <span key={s} style={{
//               background: 'var(--bg2)', color: 'var(--text-secondary)',
//               fontSize: 11, fontWeight: 600, padding: '3px 8px', borderRadius: 6,
//             }}>{s}</span>
//           ))}
//         </div>

//         {/* Stats row */}
//         <div style={{
//           display: 'flex', gap: 16, padding: '10px 0',
//           borderTop: '1px solid var(--border)', fontSize: 12,
//         }}>
//           <div style={{ textAlign: 'center' }}>
//             <div style={{ fontWeight: 700, color: 'var(--text-primary)' }}>{car.totalTrips || 0}</div>
//             <div style={{ color: 'var(--text-muted)' }}>Trips</div>
//           </div>
//           <div style={{ textAlign: 'center' }}>
//             <div style={{ fontWeight: 700, color: '#f59e0b' }}>
//               {car.avgRating ? Number(car.avgRating).toFixed(1) : '—'} ⭐
//             </div>
//             <div style={{ color: 'var(--text-muted)' }}>Rating</div>
//           </div>
//           <div style={{ textAlign: 'center' }}>
//             <div style={{ fontWeight: 700, color: car.openDamages > 0 ? '#ef4444' : 'var(--success)' }}>
//               {car.openDamages > 0 ? `⚠ ${car.openDamages}` : '✓ Clear'}
//             </div>
//             <div style={{ color: 'var(--text-muted)' }}>Damage</div>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// }

// /* ═══════════════════════════════════════════════════════════════
//    TAB 3 — DRIVERS
// ═══════════════════════════════════════════════════════════════ */
// function DriversTab({ user }) {
//   const [drivers, setDrivers] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState('');
//   const [search, setSearch] = useState('');

//   useEffect(() => {
//     vendorAPI.getDrivers()
//       .then(r => { if (r.success) setDrivers(r.data || []); else setError(r.message); })
//       .catch(e => setError(e.message))
//       .finally(() => setLoading(false));
//   }, []);

//   const filtered = drivers.filter(d =>
//     !search || `${d.full_name || d.fullName} ${d.licenseNumber} ${d.phone}`.toLowerCase().includes(search.toLowerCase())
//   );

//   if (loading) return <Loading text="Loading drivers..." />;

//   return (
//     <div className="page-container">
//       <div className="page-header">
//         <div>
//           <h1 className="page-title">Drivers</h1>
//           <p className="page-subtitle">{drivers.length} drivers registered under your fleet</p>
//         </div>
//       </div>

//       {error && <Alert type="error">{error}</Alert>}

//       {/* Summary */}
//       <div style={{ display: 'flex', gap: 12, marginBottom: 20 }}>
//         {[
//           { label: 'Total', val: drivers.length, color: '#6366f1' },
//           { label: 'Available', val: drivers.filter(d => d.isAvailable || d.available).length, color: '#10b981' },
//           { label: 'On Duty', val: drivers.filter(d => !(d.isAvailable || d.available)).length, color: '#f59e0b' },
//         ].map(p => (
//           <div key={p.label} style={{
//             background: 'var(--surface)', border: '1px solid var(--border)',
//             borderRadius: 8, padding: '8px 16px', display: 'flex', gap: 8, alignItems: 'center',
//           }}>
//             <span style={{ fontSize: 18, fontWeight: 800, color: p.color }}>{p.val}</span>
//             <span style={{ fontSize: 12, color: 'var(--text-muted)', fontWeight: 600 }}>{p.label}</span>
//           </div>
//         ))}
//       </div>

//       <input
//         placeholder="🔍 Search by name, license, phone..."
//         value={search}
//         onChange={e => setSearch(e.target.value)}
//         style={{
//           width: '100%', maxWidth: 400, padding: '9px 14px', borderRadius: 8, marginBottom: 20,
//           border: '1px solid var(--border)', background: 'var(--surface)',
//           color: 'var(--text-primary)', fontSize: 13, boxSizing: 'border-box',
//         }}
//       />

//       {filtered.length === 0 ? (
//         <div style={{ textAlign: 'center', padding: 60, color: 'var(--text-muted)' }}>
//           <div style={{ fontSize: 48, marginBottom: 12 }}>🧑‍✈️</div>
//           <div style={{ fontWeight: 600 }}>No drivers found</div>
//         </div>
//       ) : (
//         <div className="table-container">
//           <table>
//             <thead>
//               <tr>
//                 <th>Driver</th><th>License No</th><th>Experience</th>
//                 <th>Rating</th><th>Total Trips</th><th>Status</th>
//               </tr>
//             </thead>
//             <tbody>
//               {filtered.map(d => {
//                 const avail = d.isAvailable || d.available;
//                 return (
//                   <tr key={d.id}>
//                     <td>
//                       <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
//                         <div style={{
//                           width: 36, height: 36, borderRadius: '50%',
//                           background: 'var(--primary)', display: 'flex',
//                           alignItems: 'center', justifyContent: 'center',
//                           color: '#fff', fontWeight: 700, fontSize: 14, flexShrink: 0,
//                         }}>
//                           {(d.full_name || d.fullName || 'D')[0].toUpperCase()}
//                         </div>
//                         <div>
//                           <div style={{ fontWeight: 700, color: 'var(--text-primary)' }}>{d.full_name || d.fullName || '—'}</div>
//                           <div style={{ fontSize: 11, color: 'var(--text-muted)' }}>{d.email || d.phone || ''}</div>
//                         </div>
//                       </div>
//                     </td>
//                     <td style={{ fontFamily: 'monospace', fontSize: 12 }}>{d.licenseNumber || d.license_number || '—'}</td>
//                     <td>{d.experienceYears || d.experience_years || 0} yrs</td>
//                     <td style={{ color: '#f59e0b', fontWeight: 700 }}>
//                       {d.rating ? `${Number(d.rating).toFixed(1)} ⭐` : '—'}
//                     </td>
//                     <td style={{ fontWeight: 700 }}>{d.totalTrips || d.total_trips || 0}</td>
//                     <td>
//                       <span style={{
//                         background: avail ? '#d1fae5' : '#fef3c7',
//                         color: avail ? '#065f46' : '#92400e',
//                         border: `1px solid ${avail ? '#6ee7b7' : '#fcd34d'}`,
//                         padding: '3px 10px', borderRadius: 20, fontSize: 11, fontWeight: 700,
//                       }}>
//                         {avail ? '● Available' : '○ On Duty'}
//                       </span>
//                     </td>
//                   </tr>
//                 );
//               })}
//             </tbody>
//           </table>
//         </div>
//       )}
//     </div>
//   );
// }

// /* ═══════════════════════════════════════════════════════════════
//    TAB 4 — BOOKINGS (with Approve/Reject + Assign Driver)
// ═══════════════════════════════════════════════════════════════ */
// function BookingsTab({ user }) {
//   const [bookings, setBookings] = useState([]);
//   const [drivers, setDrivers] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState('');
//   const [statusFilter, setStatusFilter] = useState('');
//   const [search, setSearch] = useState('');
//   const [assignModal, setAssignModal] = useState(null); // { bookingId, currentDriverId }
//   const [selectedDriver, setSelectedDriver] = useState('');
//   const [actionLoading, setActionLoading] = useState(false);
//   const [successMsg, setSuccessMsg] = useState('');

//   const load = useCallback(() => {
//     setLoading(true);
//     Promise.all([
//       vendorAPI.getBookings(0, 200, statusFilter),
//       vendorAPI.getDrivers(),
//     ]).then(([bRes, dRes]) => {
//       if (bRes.success) setBookings(bRes.data || []);
//       if (dRes.success) setDrivers(dRes.data || []);
//     }).catch(e => setError(e.message)).finally(() => setLoading(false));
//   }, [statusFilter]);

//   useEffect(() => { load(); }, [load]);

//   const handleApprove = async (id, approved) => {
//     setActionLoading(true);
//     try {
//       const r = await vendorAPI.approveBooking(id, approved);
//       if (r.success) { setSuccessMsg(approved ? 'Booking approved!' : 'Booking rejected.'); load(); }
//       else setError(r.message);
//     } catch (e) { setError(e.message); }
//     finally { setActionLoading(false); setTimeout(() => setSuccessMsg(''), 3000); }
//   };

//   const handleAssignDriver = async () => {
//     if (!selectedDriver || !assignModal) return;
//     setActionLoading(true);
//     try {
//       const r = await vendorAPI.assignDriver(assignModal.bookingId, Number(selectedDriver));
//       if (r.success) { setSuccessMsg('Driver assigned!'); setAssignModal(null); setSelectedDriver(''); load(); }
//       else setError(r.message);
//     } catch (e) { setError(e.message); }
//     finally { setActionLoading(false); setTimeout(() => setSuccessMsg(''), 3000); }
//   };

//   const filtered = bookings.filter(b =>
//     !search || `${b.bookingNumber} ${b.customerName} ${b.carBrand} ${b.carModel}`.toLowerCase().includes(search.toLowerCase())
//   );

//   const STATUSES = ['', 'PENDING', 'CONFIRMED', 'ACTIVE', 'COMPLETED', 'CANCELLED'];

//   if (loading) return <Loading text="Loading bookings..." />;

//   return (
//     <div className="page-container">
//       <div className="page-header">
//         <div>
//           <h1 className="page-title">Bookings</h1>
//           <p className="page-subtitle">{bookings.length} total bookings</p>
//         </div>
//       </div>

//       {error && <Alert type="error">{error}</Alert>}
//       {successMsg && <Alert type="success">{successMsg}</Alert>}

//       {/* Assign Driver Modal */}
//       {assignModal && (
//         <div style={{
//           position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.5)',
//           display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 1000,
//         }}>
//           <div style={{
//             background: 'var(--surface)', borderRadius: 16, padding: 32,
//             width: 400, border: '1px solid var(--border)',
//           }}>
//             <h3 style={{ margin: '0 0 8px', color: 'var(--text-primary)' }}>Assign Driver</h3>
//             <p style={{ color: 'var(--text-muted)', fontSize: 13, margin: '0 0 20px' }}>
//               Booking #{assignModal.bookingNumber}
//             </p>
//             <select
//               value={selectedDriver}
//               onChange={e => setSelectedDriver(e.target.value)}
//               style={{
//                 width: '100%', padding: '10px 14px', borderRadius: 8, marginBottom: 16,
//                 border: '1px solid var(--border)', background: 'var(--bg2)',
//                 color: 'var(--text-primary)', fontSize: 14,
//               }}
//             >
//               <option value="">— Select a driver —</option>
//               {drivers.filter(d => d.isAvailable || d.available).map(d => (
//                 <option key={d.id} value={d.id}>
//                   {d.full_name || d.fullName} — {d.licenseNumber || d.license_number}
//                 </option>
//               ))}
//             </select>
//             <div style={{ display: 'flex', gap: 10 }}>
//               <button className="btn-primary" onClick={handleAssignDriver} disabled={!selectedDriver || actionLoading} style={{ flex: 1 }}>
//                 {actionLoading ? 'Assigning...' : 'Assign Driver'}
//               </button>
//               <button className="btn-secondary" onClick={() => { setAssignModal(null); setSelectedDriver(''); }} style={{ flex: 1 }}>
//                 Cancel
//               </button>
//             </div>
//           </div>
//         </div>
//       )}

//       {/* Filters */}
//       <div style={{ display: 'flex', gap: 10, marginBottom: 20, flexWrap: 'wrap' }}>
//         <input
//           placeholder="🔍 Search booking, customer, car..."
//           value={search} onChange={e => setSearch(e.target.value)}
//           style={{
//             flex: 1, minWidth: 220, padding: '9px 14px', borderRadius: 8,
//             border: '1px solid var(--border)', background: 'var(--surface)',
//             color: 'var(--text-primary)', fontSize: 13,
//           }}
//         />
//         <select value={statusFilter} onChange={e => setStatusFilter(e.target.value)}
//           style={{
//             padding: '9px 14px', borderRadius: 8, border: '1px solid var(--border)',
//             background: 'var(--surface)', color: 'var(--text-primary)', fontSize: 13,
//           }}
//         >
//           {STATUSES.map(s => <option key={s} value={s}>{s || 'All Statuses'}</option>)}
//         </select>
//       </div>

//       {/* Status Summary */}
//       <div style={{ display: 'flex', gap: 10, marginBottom: 20, flexWrap: 'wrap' }}>
//         {[
//           { label: 'Pending', count: bookings.filter(b => b.status === 'PENDING').length, color: '#f59e0b' },
//           { label: 'Active', count: bookings.filter(b => b.status === 'ACTIVE').length, color: '#10b981' },
//           { label: 'Confirmed', count: bookings.filter(b => b.status === 'CONFIRMED').length, color: '#6366f1' },
//           { label: 'Completed', count: bookings.filter(b => b.status === 'COMPLETED').length, color: '#059669' },
//           { label: 'Cancelled', count: bookings.filter(b => b.status === 'CANCELLED').length, color: '#ef4444' },
//         ].map(s => (
//           <div key={s.label} style={{
//             background: 'var(--surface)', border: '1px solid var(--border)',
//             borderRadius: 8, padding: '8px 14px', display: 'flex', gap: 8, alignItems: 'center',
//             cursor: 'pointer',
//           }} onClick={() => setStatusFilter(s.label.toUpperCase())}>
//             <span style={{ fontSize: 16, fontWeight: 800, color: s.color }}>{s.count}</span>
//             <span style={{ fontSize: 11, color: 'var(--text-muted)', fontWeight: 600 }}>{s.label}</span>
//           </div>
//         ))}
//       </div>

//       {/* Bookings Table */}
//       {filtered.length === 0 ? (
//         <div style={{ textAlign: 'center', padding: 60, color: 'var(--text-muted)' }}>
//           <div style={{ fontSize: 48, marginBottom: 12 }}>📋</div>
//           <div style={{ fontWeight: 600 }}>No bookings found</div>
//         </div>
//       ) : (
//         <div className="table-container">
//           <table>
//             <thead>
//               <tr>
//                 <th>Booking #</th><th>Customer</th><th>Car</th>
//                 <th>Dates</th><th>Driver</th><th>Amount</th>
//                 <th>Status</th><th>Actions</th>
//               </tr>
//             </thead>
//             <tbody>
//               {filtered.map(b => (
//                 <tr key={b.id}>
//                   <td style={{ fontFamily: 'monospace', fontSize: 12, color: 'var(--primary)', fontWeight: 600 }}>
//                     {b.bookingNumber || `#${b.id}`}
//                   </td>
//                   <td>
//                     <div style={{ fontWeight: 600, color: 'var(--text-primary)' }}>{b.customerName || '—'}</div>
//                     <div style={{ fontSize: 11, color: 'var(--text-muted)' }}>{b.customerPhone || ''}</div>
//                   </td>
//                   <td>
//                     <div style={{ fontWeight: 600 }}>{b.carBrand ? `${b.carBrand} ${b.carModel}` : '—'}</div>
//                     <div style={{ fontSize: 11, color: 'var(--text-muted)', fontFamily: 'monospace' }}>{b.registration_no || b.registrationNo || ''}</div>
//                   </td>
//                   <td style={{ fontSize: 12 }}>
//                     <div>{fmtDate(b.pickupDate || b.pickup_date)}</div>
//                     <div style={{ color: 'var(--text-muted)' }}>→ {fmtDate(b.returnDate || b.return_date)}</div>
//                     <div style={{ fontSize: 11, color: 'var(--text-muted)' }}>{b.totalDays || b.total_days || '?'} days</div>
//                   </td>
//                   <td>
//                     {b.driverName ? (
//                       <div>
//                         <div style={{ fontWeight: 600, fontSize: 13 }}>🧑‍✈️ {b.driverName}</div>
//                         <div style={{ fontSize: 11, color: 'var(--text-muted)', fontFamily: 'monospace' }}>{b.driverLicense || ''}</div>
//                       </div>
//                     ) : (
//                       <span style={{ color: 'var(--text-muted)', fontSize: 12 }}>Not assigned</span>
//                     )}
//                   </td>
//                   <td style={{ fontWeight: 700, color: 'var(--text-primary)' }}>{fmt(b.totalAmount || b.total_amount)}</td>
//                   <td><Badge status={b.status} /></td>
//                   <td>
//                     <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
//                       {/* Approve/Reject for PENDING */}
//                       {b.status === 'PENDING' && (
//                         <>
//                           <button onClick={() => handleApprove(b.id, true)} disabled={actionLoading}
//                             style={{
//                               padding: '4px 10px', borderRadius: 6, border: 'none',
//                               background: '#d1fae5', color: '#065f46', fontWeight: 700,
//                               fontSize: 11, cursor: 'pointer',
//                             }}>✓ Approve</button>
//                           <button onClick={() => handleApprove(b.id, false)} disabled={actionLoading}
//                             style={{
//                               padding: '4px 10px', borderRadius: 6, border: 'none',
//                               background: '#fee2e2', color: '#991b1b', fontWeight: 700,
//                               fontSize: 11, cursor: 'pointer',
//                             }}>✕ Reject</button>
//                         </>
//                       )}
//                       {/* Assign Driver for CONFIRMED/ACTIVE */}
//                       {(b.status === 'CONFIRMED' || b.status === 'ACTIVE') && (
//                         <button
//                           onClick={() => setAssignModal({ bookingId: b.id, bookingNumber: b.bookingNumber || b.id })}
//                           style={{
//                             padding: '4px 10px', borderRadius: 6, border: 'none',
//                             background: '#ede9fe', color: '#5b21b6', fontWeight: 700,
//                             fontSize: 11, cursor: 'pointer',
//                           }}>🧑‍✈️ Driver</button>
//                       )}
//                     </div>
//                   </td>
//                 </tr>
//               ))}
//             </tbody>
//           </table>
//         </div>
//       )}
//     </div>
//   );
// }

import React, { useEffect, useState, useCallback } from 'react';
import { vendorAPI } from '../../services/api';
import { useAuth } from '../../context/AuthContext';
import { Loading, Alert, StatCard, BarChart } from '../../components/common/UIComponents';

const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

const fmt = (n) => `₹${Number(n || 0).toLocaleString('en-IN')}`;
const fmtDate = (d) => d ? new Date(d).toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: '2-digit' }) : '—';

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
      textTransform: 'uppercase', letterSpacing: '0.05em',
    }}>{status}</span>
  );
};

/* ═══════════════════════════════════════════════════════════════
   MAIN VENDOR DASHBOARD ROUTER
   — No internal tab bar. Navigation is handled by Topbar + Sidebar.
   — onNavigate('vendor-cars') / ('vendor-drivers') / ('vendor-bookings')
═══════════════════════════════════════════════════════════════ */
export default function VendorDashboard({ onNavigate }) {
  const { user } = useAuth();
  return <DashboardTab user={user} onNavigate={onNavigate} />;
}

export function VendorCarsPage({ onNavigate }) {
  const { user } = useAuth();
  return <MyCarsTab user={user} onNavigate={onNavigate} />;
}

export function VendorDriversPage({ onNavigate }) {
  const { user } = useAuth();
  return <DriversTab user={user} onNavigate={onNavigate} />;
}

export function VendorBookingsPage({ onNavigate }) {
  const { user } = useAuth();
  return <BookingsTab user={user} onNavigate={onNavigate} />;
}

/* ═══════════════════════════════════════════════════════════════
   TAB 1 — DASHBOARD OVERVIEW
═══════════════════════════════════════════════════════════════ */
function DashboardTab({ user, onNavigate }) {
  const [stats, setStats] = useState(null);
  const [recentBookings, setRecentBookings] = useState([]);
  const [topCars, setTopCars] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    Promise.all([
      vendorAPI.getProfile(),
      vendorAPI.getFleet(0, 100),
      vendorAPI.getBookings(0, 100),
      vendorAPI.getDrivers(),
      vendorAPI.getRevenue(),
    ]).then(([profileRes, fleetRes, bookingsRes, driversRes, revenueRes]) => {
      const profile = profileRes.success ? (profileRes.data || {}) : {};
      const cars = fleetRes.success ? (fleetRes.data || []) : [];
      const bookings = bookingsRes.success ? (bookingsRes.data || []) : [];
      const drivers = driversRes.success ? (driversRes.data || []) : [];
      const revenue = revenueRes.success ? (revenueRes.data || {}) : {};

      const completed = bookings.filter(b => b.status === 'COMPLETED');
      const now = new Date();
      const monthlyRevenue = Array.from({ length: 6 }, (_, i) => {
        const m = new Date(now);
        m.setMonth(m.getMonth() - (5 - i));
        return {
          label: MONTHS[m.getMonth()],
          value: completed
            .filter(b => {
              const d = new Date(b.completedAt || b.completed_at || b.updatedAt || b.updated_at || b.createdAt || b.created_at);
              return d.getMonth() === m.getMonth() && d.getFullYear() === m.getFullYear();
            })
            .reduce((s, b) => s + Number(b.totalAmount || b.total_amount || 0), 0),
        };
      });

      const grossRevenue = Number(revenue.commission?.grossRevenue || profile.totalRevenue || 0);
      const commissionEst = Number(revenue.commission?.commission || grossRevenue * 0.15);
      const netEarnings = Number(revenue.commission?.netRevenue || grossRevenue * 0.85);

      setStats({
        totalCars: cars.length || Number(profile.totalCars || 0),
        availableCars: cars.filter(c => c.isAvailable || c.available).length || Number(profile.availableCars || 0),
        totalBookings: bookings.length || Number(profile.totalBookings || 0),
        activeBookings: bookings.filter(b => b.status === 'ACTIVE').length,
        pendingBookings: bookings.filter(b => b.status === 'PENDING').length,
        completedBookings: completed.length,
        cancelledBookings: bookings.filter(b => b.status === 'CANCELLED').length,
        totalDrivers: drivers.length,
        availableDrivers: drivers.filter(d => d.isAvailable || d.available).length,
        grossRevenue, commissionEst, netEarnings, monthlyRevenue,
      });
      setRecentBookings(bookings.slice(0, 5));
      setTopCars((revenue.topCars || []).slice(0, 5));
    }).catch(e => setError(e.message)).finally(() => setLoading(false));
  }, [user]);

  if (loading) return <Loading text="Loading dashboard..." />;
  if (error) return <div className="page-container"><Alert type="error">{error}</Alert></div>;

  const completionRate = stats?.totalBookings > 0
    ? Math.round((stats.completedBookings / stats.totalBookings) * 100) : 0;

  return (
    <div className="page-container">
      <div className="page-header">
        <div>
          <h1 className="page-title">Vendor Dashboard</h1>
          <p className="page-subtitle">Welcome back, {user?.fullName?.split(' ')[0]}! Here's your performance overview.</p>
        </div>
        <button className="btn-primary" onClick={() => onNavigate('vendor-cars')}>+ Add Car</button>
      </div>

      {/* Revenue Banner */}
      <div className="revenue-banner">
        <div>
          <div className="revenue-label">Gross Revenue</div>
          <div className="revenue-value">{fmt(stats?.grossRevenue)}</div>
          <div className="revenue-meta">From {stats?.completedBookings || 0} completed bookings</div>
        </div>
        <div style={{ display: 'flex', gap: 28, position: 'relative', zIndex: 1 }}>
          <div style={{ textAlign: 'right' }}>
            <div style={{ fontSize: 10, color: 'rgba(255,255,255,0.5)', letterSpacing: '1px', textTransform: 'uppercase', marginBottom: 4, fontWeight: 700 }}>Platform Fee (15%)</div>
            <div style={{ fontSize: 22, fontWeight: 800, color: '#fca5a5' }}>{fmt(stats?.commissionEst)}</div>
          </div>
          <div style={{ textAlign: 'right' }}>
            <div style={{ fontSize: 10, color: 'rgba(255,255,255,0.5)', letterSpacing: '1px', textTransform: 'uppercase', marginBottom: 4, fontWeight: 700 }}>Net Earnings</div>
            <div style={{ fontSize: 22, fontWeight: 800, color: '#86efac' }}>{fmt(stats?.netEarnings)}</div>
          </div>
        </div>
      </div>

      {/* Quick Action Cards */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', gap: 12, marginBottom: 24 }}>
        {[
          { icon: '⏳', label: 'Pending Approval', value: stats?.pendingBookings, color: '#f59e0b', page: 'vendor-bookings' },
          { icon: '🟢', label: 'Active Trips', value: stats?.activeBookings, color: '#10b981', page: 'vendor-bookings' },
          { icon: '🚗', label: 'Cars Available', value: stats?.availableCars, color: '#6366f1', page: 'vendor-cars' },
          { icon: '🧑‍✈️', label: 'Drivers Free', value: stats?.availableDrivers, color: '#8b5cf6', page: 'vendor-drivers' },
        ].map(q => (
          <div key={q.label} onClick={() => onNavigate(q.page)} style={{
            background: 'var(--surface)', borderRadius: 12, padding: '16px 20px',
            border: '1px solid var(--border)', cursor: 'pointer',
            transition: 'all 0.2s', display: 'flex', alignItems: 'center', gap: 14,
          }}
            onMouseEnter={e => e.currentTarget.style.borderColor = q.color}
            onMouseLeave={e => e.currentTarget.style.borderColor = 'var(--border)'}
          >
            <div style={{ fontSize: 28 }}>{q.icon}</div>
            <div>
              <div style={{ fontSize: 24, fontWeight: 800, color: q.color }}>{q.value ?? '—'}</div>
              <div style={{ fontSize: 11, color: 'var(--text-muted)', fontWeight: 600, marginTop: 2 }}>{q.label}</div>
            </div>
          </div>
        ))}
      </div>

      {/* Fleet & Booking Stats */}
      <div className="section-heading">Fleet Overview</div>
      <div className="grid-4" style={{ marginBottom: 20 }}>
        <StatCard icon="🚘" label="Total Cars" value={stats?.totalCars} accent="blue" />
        <StatCard icon="✅" label="Available Cars" value={stats?.availableCars} accent="green" />
        <StatCard icon="🧑‍✈️" label="Total Drivers" value={stats?.totalDrivers} accent="purple" />
        <StatCard icon="✅" label="Available Drivers" value={stats?.availableDrivers} accent="green" />
      </div>

      <div className="section-heading">Booking Stats</div>
      <div className="grid-4" style={{ marginBottom: 24 }}>
        <StatCard icon="📋" label="Total Bookings" value={stats?.totalBookings} accent="blue" />
        <StatCard icon="⏳" label="Pending" value={stats?.pendingBookings} accent="gold" />
        <StatCard icon="🔴" label="Active Now" value={stats?.activeBookings} accent="red" />
        <StatCard icon="🏁" label="Completed" value={stats?.completedBookings} accent="green" />
      </div>

      {/* Charts Row */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16, marginBottom: 24 }}>
        <div className="chart-container">
          <div className="chart-header">
            <div className="chart-title">Monthly Revenue</div>
            <div style={{ fontSize: 11, color: 'var(--text-muted)', fontWeight: 600, background: 'var(--bg2)', padding: '3px 8px', borderRadius: 6 }}>Last 6 months</div>
          </div>
          <BarChart data={stats?.monthlyRevenue || []} height={160} color="var(--success)" />
        </div>

        <div className="chart-container">
          <div className="chart-header"><div className="chart-title">Fleet Utilization</div></div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 16, padding: '8px 0' }}>
            {[
              { label: 'Cars in use', used: (stats?.totalCars || 0) - (stats?.availableCars || 0), total: stats?.totalCars || 1, color: 'var(--primary)' },
              { label: 'Drivers on duty', used: (stats?.totalDrivers || 0) - (stats?.availableDrivers || 0), total: stats?.totalDrivers || 1, color: 'var(--secondary)' },
            ].map(({ label, used, total, color }) => {
              const pct = total > 0 ? Math.round((used / total) * 100) : 0;
              return (
                <div key={label}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 8 }}>
                    <span style={{ fontSize: 13, fontWeight: 600, color: 'var(--text-secondary)' }}>{label}</span>
                    <span style={{ fontSize: 13, fontWeight: 800, color: 'var(--text-primary)' }}>{used}/{total} <span style={{ color, fontSize: 11 }}>({pct}%)</span></span>
                  </div>
                  <div style={{ height: 8, background: 'var(--bg2)', borderRadius: 999, overflow: 'hidden' }}>
                    <div style={{ height: '100%', width: `${pct}%`, background: color, borderRadius: 999, transition: 'width 0.6s ease' }} />
                  </div>
                </div>
              );
            })}
            <div style={{ borderTop: '1px solid var(--border)', paddingTop: 12 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <span style={{ fontSize: 13, color: 'var(--text-muted)' }}>Booking completion rate</span>
                <span style={{ fontSize: 13, fontWeight: 700, color: 'var(--success)' }}>{completionRate}%</span>
              </div>
              <div style={{ height: 6, background: 'var(--bg2)', borderRadius: 999, marginTop: 8, overflow: 'hidden' }}>
                <div style={{ height: '100%', width: `${completionRate}%`, background: 'var(--success)', borderRadius: 999 }} />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Top Cars by Revenue */}
      {topCars.length > 0 && (
        <div className="table-container" style={{ marginBottom: 20 }}>
          <div className="table-header">
            <div className="table-title">🏆 Top Cars by Revenue</div>
          </div>
          <table>
            <thead><tr><th>#</th><th>Car</th><th>Reg No</th><th>Bookings</th><th>Revenue</th></tr></thead>
            <tbody>
              {topCars.map((c, i) => (
                <tr key={i}>
                  <td style={{ fontWeight: 700, color: i === 0 ? '#f59e0b' : 'var(--text-muted)' }}>#{i + 1}</td>
                  <td style={{ fontWeight: 600 }}>{c.brand} {c.model}</td>
                  <td style={{ fontFamily: 'monospace', fontSize: 12 }}>{c.registration_no || c.registrationNo || '—'}</td>
                  <td>{c.bookings}</td>
                  <td style={{ fontWeight: 700, color: 'var(--success)' }}>{fmt(c.revenue)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* Recent Bookings */}
      {recentBookings.length > 0 && (
        <div className="table-container">
          <div className="table-header">
            <div className="table-title">Recent Bookings</div>
            <button className="btn-secondary" style={{ fontSize: 12 }} onClick={() => onNavigate('vendor-bookings')}>View All →</button>
          </div>
          <table>
            <thead><tr><th>Booking #</th><th>Customer</th><th>Car</th><th>Dates</th><th>Amount</th><th>Status</th></tr></thead>
            <tbody>
              {recentBookings.map(b => (
                <tr key={b.id}>
                  <td style={{ fontFamily: 'monospace', fontSize: 12, color: 'var(--primary)', fontWeight: 600 }}>
                    {b.bookingNumber || b.booking_number || `#${b.id}`}
                  </td>
                  <td style={{ fontWeight: 600 }}>{b.customerName || b.customer_name || '—'}</td>
                  <td>{(b.carBrand || b.car_brand) ? `${b.carBrand || b.car_brand} ${b.carModel || b.car_model}` : '—'}</td>
                  <td style={{ fontSize: 12 }}>
                    {fmtDate(b.pickupDate || b.pickup_date)} → {fmtDate(b.returnDate || b.return_date)}
                  </td>
                  <td style={{ fontWeight: 700 }}>{fmt(b.totalAmount || b.total_amount)}</td>
                  <td><Badge status={b.status} /></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}

/* ═══════════════════════════════════════════════════════════════
   TAB 2 — MY CARS
═══════════════════════════════════════════════════════════════ */
function MyCarsTab({ user, onNavigate }) {
  const [cars, setCars] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [search, setSearch] = useState('');
  const [filterAvail, setFilterAvail] = useState('all');

  const load = useCallback(() => {
    setLoading(true);
    vendorAPI.getFleet(0, 100)
      .then(r => { if (r.success) setCars(r.data || []); else setError(r.message); })
      .catch(e => setError(e.message))
      .finally(() => setLoading(false));
  }, []);

  useEffect(() => { load(); }, [load]);

  const filtered = cars.filter(c => {
    const matchSearch = !search || `${c.brand} ${c.model} ${c.registrationNo || c.registration_no}`.toLowerCase().includes(search.toLowerCase());
    const matchAvail = filterAvail === 'all'
      || (filterAvail === 'available' && (c.isAvailable || c.available))
      || (filterAvail === 'taken' && !(c.isAvailable || c.available));
    return matchSearch && matchAvail;
  });

  if (loading) return <Loading text="Loading fleet..." />;

  return (
    <div className="page-container">
      <div className="page-header">
        <div>
          <h1 className="page-title">My Cars</h1>
          <p className="page-subtitle">{cars.length} vehicles in your fleet</p>
        </div>
      </div>

      {error && <Alert type="error">{error}</Alert>}

      {/* Filters */}
      <div style={{ display: 'flex', gap: 12, marginBottom: 20, flexWrap: 'wrap' }}>
        <input
          placeholder="🔍 Search by brand, model, reg no..."
          value={search} onChange={e => setSearch(e.target.value)}
          style={{
            flex: 1, minWidth: 220, padding: '9px 14px', borderRadius: 8,
            border: '1px solid var(--border)', background: 'var(--surface)',
            color: 'var(--text-primary)', fontSize: 13,
          }}
        />
        {['all', 'available', 'taken'].map(v => (
          <button key={v} onClick={() => setFilterAvail(v)}
            className={filterAvail === v ? 'btn-primary' : 'btn-secondary'}
            style={{ fontSize: 12, textTransform: 'capitalize' }}>
            {v === 'all' ? 'All Cars' : v === 'available' ? '✅ Available' : '🔴 In Use'}
          </button>
        ))}
      </div>

      {/* Summary Pills */}
      <div style={{ display: 'flex', gap: 12, marginBottom: 20 }}>
        {[
          { label: 'Total', val: cars.length, color: '#6366f1' },
          { label: 'Available', val: cars.filter(c => (c.isAvailable || c.available)).length, color: '#10b981' },
          { label: 'In Use', val: cars.filter(c => !(c.isAvailable || c.available)).length, color: '#ef4444' },
        ].map(p => (
          <div key={p.label} style={{
            background: 'var(--surface)', border: '1px solid var(--border)',
            borderRadius: 8, padding: '8px 16px', display: 'flex', gap: 8, alignItems: 'center',
          }}>
            <span style={{ fontSize: 18, fontWeight: 800, color: p.color }}>{p.val}</span>
            <span style={{ fontSize: 12, color: 'var(--text-muted)', fontWeight: 600 }}>{p.label}</span>
          </div>
        ))}
      </div>

      {filtered.length === 0 ? (
        <div style={{ textAlign: 'center', padding: 60, color: 'var(--text-muted)' }}>
          <div style={{ fontSize: 48, marginBottom: 12 }}>🚗</div>
          <div style={{ fontWeight: 600 }}>No cars found</div>
        </div>
      ) : (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: 16 }}>
          {filtered.map(car => <CarCard key={car.id} car={car} onRefresh={load} />)}
        </div>
      )}
    </div>
  );
}

function CarCard({ car, onRefresh }) {
  const avail = car.isAvailable || car.available;
  return (
    <div style={{
      background: 'var(--surface)', borderRadius: 12, overflow: 'hidden',
      border: `1px solid ${avail ? 'var(--border)' : '#fca5a530'}`,
      transition: 'box-shadow 0.2s',
    }}
      onMouseEnter={e => e.currentTarget.style.boxShadow = '0 4px 20px rgba(0,0,0,0.1)'}
      onMouseLeave={e => e.currentTarget.style.boxShadow = 'none'}
    >
      <div style={{
        height: 160, background: 'var(--bg2)',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        position: 'relative', overflow: 'hidden',
      }}>
        {car.imageUrl ? (
          <img src={car.imageUrl} alt={`${car.brand} ${car.model}`}
            style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
        ) : (
          <span style={{ fontSize: 64, opacity: 0.3 }}>🚗</span>
        )}
        <div style={{
          position: 'absolute', top: 10, right: 10,
          background: avail ? '#10b981' : '#ef4444',
          color: '#fff', fontSize: 10, fontWeight: 700,
          padding: '3px 10px', borderRadius: 20, letterSpacing: '0.05em',
        }}>
          {avail ? '● AVAILABLE' : '○ IN USE'}
        </div>
        {car.openDamages > 0 && (
          <div style={{
            position: 'absolute', top: 10, left: 10,
            background: '#f59e0b', color: '#fff',
            fontSize: 10, fontWeight: 700, padding: '3px 10px', borderRadius: 20,
          }}>⚠ {car.openDamages} damage</div>
        )}
      </div>
      <div style={{ padding: 16 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'start', marginBottom: 8 }}>
          <div>
            <div style={{ fontWeight: 800, fontSize: 16, color: 'var(--text-primary)' }}>{car.brand} {car.model}</div>
            <div style={{ fontSize: 12, color: 'var(--text-muted)', marginTop: 2 }}>{car.year} • {car.registrationNo || car.registration_no}</div>
          </div>
          <div style={{ textAlign: 'right' }}>
            <div style={{ fontWeight: 800, color: 'var(--primary)', fontSize: 15 }}>₹{Number(car.dailyRate || 0).toLocaleString('en-IN')}</div>
            <div style={{ fontSize: 10, color: 'var(--text-muted)' }}>per day</div>
          </div>
        </div>
        <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginBottom: 12 }}>
          {[car.fuelType, car.transmission, car.seats && `${car.seats} seats`, car.color, car.categoryName]
            .filter(Boolean).map(s => (
              <span key={s} style={{
                background: 'var(--bg2)', color: 'var(--text-secondary)',
                fontSize: 11, fontWeight: 600, padding: '3px 8px', borderRadius: 6,
              }}>{s}</span>
            ))}
        </div>
        <div style={{ display: 'flex', gap: 16, padding: '10px 0', borderTop: '1px solid var(--border)', fontSize: 12 }}>
          <div style={{ textAlign: 'center' }}>
            <div style={{ fontWeight: 700, color: 'var(--text-primary)' }}>{car.totalTrips || 0}</div>
            <div style={{ color: 'var(--text-muted)' }}>Trips</div>
          </div>
          <div style={{ textAlign: 'center' }}>
            <div style={{ fontWeight: 700, color: '#f59e0b' }}>{car.avgRating ? Number(car.avgRating).toFixed(1) : '—'} ⭐</div>
            <div style={{ color: 'var(--text-muted)' }}>Rating</div>
          </div>
          <div style={{ textAlign: 'center' }}>
            <div style={{ fontWeight: 700, color: car.openDamages > 0 ? '#ef4444' : 'var(--success)' }}>
              {car.openDamages > 0 ? `⚠ ${car.openDamages}` : '✓ Clear'}
            </div>
            <div style={{ color: 'var(--text-muted)' }}>Damage</div>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ═══════════════════════════════════════════════════════════════
   TAB 3 — DRIVERS
═══════════════════════════════════════════════════════════════ */
function DriversTab({ user, onNavigate }) {
  const [drivers, setDrivers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [search, setSearch] = useState('');

  useEffect(() => {
    vendorAPI.getDrivers()
      .then(r => { if (r.success) setDrivers(r.data || []); else setError(r.message); })
      .catch(e => setError(e.message))
      .finally(() => setLoading(false));
  }, []);

  const filtered = drivers.filter(d =>
    !search || `${d.full_name || d.fullName} ${d.licenseNumber || d.license_number} ${d.phone}`.toLowerCase().includes(search.toLowerCase())
  );

  if (loading) return <Loading text="Loading drivers..." />;

  return (
    <div className="page-container">
      <div className="page-header">
        <div>
          <h1 className="page-title">Drivers</h1>
          <p className="page-subtitle">{drivers.length} drivers registered under your fleet</p>
        </div>
      </div>

      {error && <Alert type="error">{error}</Alert>}

      {/* Summary Pills */}
      <div style={{ display: 'flex', gap: 12, marginBottom: 20 }}>
        {[
          { label: 'Total', val: drivers.length, color: '#6366f1' },
          { label: 'Available', val: drivers.filter(d => (d.isAvailable || d.available)).length, color: '#10b981' },
          { label: 'On Duty', val: drivers.filter(d => !(d.isAvailable || d.available)).length, color: '#f59e0b' },
        ].map(p => (
          <div key={p.label} style={{
            background: 'var(--surface)', border: '1px solid var(--border)',
            borderRadius: 8, padding: '8px 16px', display: 'flex', gap: 8, alignItems: 'center',
          }}>
            <span style={{ fontSize: 18, fontWeight: 800, color: p.color }}>{p.val}</span>
            <span style={{ fontSize: 12, color: 'var(--text-muted)', fontWeight: 600 }}>{p.label}</span>
          </div>
        ))}
      </div>

      <input
        placeholder="🔍 Search by name, license, phone..."
        value={search} onChange={e => setSearch(e.target.value)}
        style={{
          width: '100%', maxWidth: 400, padding: '9px 14px', borderRadius: 8, marginBottom: 20,
          border: '1px solid var(--border)', background: 'var(--surface)',
          color: 'var(--text-primary)', fontSize: 13, boxSizing: 'border-box',
        }}
      />

      {filtered.length === 0 ? (
        <div style={{ textAlign: 'center', padding: 60, color: 'var(--text-muted)' }}>
          <div style={{ fontSize: 48, marginBottom: 12 }}>🧑‍✈️</div>
          <div style={{ fontWeight: 600 }}>No drivers found</div>
        </div>
      ) : (
        <div className="table-container">
          <table>
            <thead>
              <tr><th>Driver</th><th>License No</th><th>Experience</th><th>Rating</th><th>Total Trips</th><th>Status</th></tr>
            </thead>
            <tbody>
              {filtered.map(d => {
                const avail = d.isAvailable || d.available;
                return (
                  <tr key={d.id}>
                    <td>
                      <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                        <div style={{
                          width: 36, height: 36, borderRadius: '50%',
                          background: 'var(--primary)', display: 'flex',
                          alignItems: 'center', justifyContent: 'center',
                          color: '#fff', fontWeight: 700, fontSize: 14, flexShrink: 0,
                        }}>
                          {(d.full_name || d.fullName || 'D')[0].toUpperCase()}
                        </div>
                        <div>
                          <div style={{ fontWeight: 700, color: 'var(--text-primary)' }}>{d.full_name || d.fullName || '—'}</div>
                          <div style={{ fontSize: 11, color: 'var(--text-muted)' }}>{d.email || d.phone || ''}</div>
                        </div>
                      </div>
                    </td>
                    <td style={{ fontFamily: 'monospace', fontSize: 12 }}>{d.licenseNumber || d.license_number || '—'}</td>
                    <td>{d.experienceYears || d.experience_years || 0} yrs</td>
                    <td style={{ color: '#f59e0b', fontWeight: 700 }}>{d.rating ? `${Number(d.rating).toFixed(1)} ⭐` : '—'}</td>
                    <td style={{ fontWeight: 700 }}>{d.totalTrips || d.total_trips || 0}</td>
                    <td>
                      <span style={{
                        background: avail ? '#d1fae5' : '#fef3c7',
                        color: avail ? '#065f46' : '#92400e',
                        border: `1px solid ${avail ? '#6ee7b7' : '#fcd34d'}`,
                        padding: '3px 10px', borderRadius: 20, fontSize: 11, fontWeight: 700,
                      }}>
                        {avail ? '● Available' : '○ On Duty'}
                      </span>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}

/* ═══════════════════════════════════════════════════════════════
   TAB 4 — BOOKINGS
═══════════════════════════════════════════════════════════════ */
function BookingsTab({ user, onNavigate }) {
  const [bookings, setBookings] = useState([]);
  const [drivers, setDrivers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [statusFilter, setStatusFilter] = useState('');
  const [search, setSearch] = useState('');
  const [assignModal, setAssignModal] = useState(null);
  const [selectedDriver, setSelectedDriver] = useState('');
  const [actionLoading, setActionLoading] = useState(false);
  const [successMsg, setSuccessMsg] = useState('');

  const load = useCallback(() => {
    setLoading(true);
    Promise.all([
      vendorAPI.getBookings(0, 200, statusFilter),
      vendorAPI.getDrivers(),
    ]).then(([bRes, dRes]) => {
      if (bRes.success) setBookings(bRes.data || []);
      if (dRes.success) setDrivers(dRes.data || []);
    }).catch(e => setError(e.message)).finally(() => setLoading(false));
  }, [statusFilter]);

  useEffect(() => { load(); }, [load]);

  const handleApprove = async (id, approved) => {
    setActionLoading(true);
    try {
      const r = await vendorAPI.approveBooking(id, approved);
      if (r.success) { setSuccessMsg(approved ? 'Booking approved!' : 'Booking rejected.'); load(); }
      else setError(r.message);
    } catch (e) { setError(e.message); }
    finally { setActionLoading(false); setTimeout(() => setSuccessMsg(''), 3000); }
  };

  const handleAssignDriver = async () => {
    if (!selectedDriver || !assignModal) return;
    setActionLoading(true);
    try {
      const r = await vendorAPI.assignDriver(assignModal.bookingId, Number(selectedDriver));
      if (r.success) { setSuccessMsg('Driver assigned!'); setAssignModal(null); setSelectedDriver(''); load(); }
      else setError(r.message);
    } catch (e) { setError(e.message); }
    finally { setActionLoading(false); setTimeout(() => setSuccessMsg(''), 3000); }
  };

  const filtered = bookings.filter(b =>
    !search || `${b.bookingNumber || ''} ${b.booking_number || ''} ${b.customerName || ''} ${b.customer_name || ''} ${b.carBrand || ''} ${b.car_brand || ''}`.toLowerCase().includes(search.toLowerCase())
  );

  const STATUSES = ['', 'PENDING', 'CONFIRMED', 'ACTIVE', 'COMPLETED', 'CANCELLED'];

  if (loading) return <Loading text="Loading bookings..." />;

  return (
    <div className="page-container">
      <div className="page-header">
        <div>
          <h1 className="page-title">Bookings</h1>
          <p className="page-subtitle">{bookings.length} total bookings</p>
        </div>
      </div>

      {error && <Alert type="error">{error}</Alert>}
      {successMsg && <Alert type="success">{successMsg}</Alert>}

      {/* Assign Driver Modal */}
      {assignModal && (
        <div style={{
          position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.5)',
          display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 1000,
        }}>
          <div style={{
            background: 'var(--surface)', borderRadius: 16, padding: 32,
            width: 400, border: '1px solid var(--border)',
          }}>
            <h3 style={{ margin: '0 0 8px', color: 'var(--text-primary)' }}>Assign Driver</h3>
            <p style={{ color: 'var(--text-muted)', fontSize: 13, margin: '0 0 20px' }}>
              Booking #{assignModal.bookingNumber}
            </p>
            <select value={selectedDriver} onChange={e => setSelectedDriver(e.target.value)}
              style={{
                width: '100%', padding: '10px 14px', borderRadius: 8, marginBottom: 16,
                border: '1px solid var(--border)', background: 'var(--bg2)',
                color: 'var(--text-primary)', fontSize: 14,
              }}
            >
              <option value="">— Select a driver —</option>
              {drivers.filter(d => d.isAvailable || d.available).map(d => (
                <option key={d.id} value={d.id}>
                  {d.full_name || d.fullName} — {d.licenseNumber || d.license_number}
                </option>
              ))}
            </select>
            <div style={{ display: 'flex', gap: 10 }}>
              <button className="btn-primary" onClick={handleAssignDriver} disabled={!selectedDriver || actionLoading} style={{ flex: 1 }}>
                {actionLoading ? 'Assigning...' : 'Assign Driver'}
              </button>
              <button className="btn-secondary" onClick={() => { setAssignModal(null); setSelectedDriver(''); }} style={{ flex: 1 }}>
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Filters */}
      <div style={{ display: 'flex', gap: 10, marginBottom: 20, flexWrap: 'wrap' }}>
        <input
          placeholder="🔍 Search booking, customer, car..."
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
          }}
        >
          {STATUSES.map(s => <option key={s} value={s}>{s || 'All Statuses'}</option>)}
        </select>
      </div>

      {/* Status Summary Pills */}
      <div style={{ display: 'flex', gap: 10, marginBottom: 20, flexWrap: 'wrap' }}>
        {[
          { label: 'Pending', count: bookings.filter(b => b.status === 'PENDING').length, color: '#f59e0b' },
          { label: 'Active', count: bookings.filter(b => b.status === 'ACTIVE').length, color: '#10b981' },
          { label: 'Confirmed', count: bookings.filter(b => b.status === 'CONFIRMED').length, color: '#6366f1' },
          { label: 'Completed', count: bookings.filter(b => b.status === 'COMPLETED').length, color: '#059669' },
          { label: 'Cancelled', count: bookings.filter(b => b.status === 'CANCELLED').length, color: '#ef4444' },
        ].map(s => (
          <div key={s.label}
            onClick={() => setStatusFilter(s.label.toUpperCase())}
            style={{
              background: 'var(--surface)', border: `1px solid ${statusFilter === s.label.toUpperCase() ? s.color : 'var(--border)'}`,
              borderRadius: 8, padding: '8px 14px', display: 'flex', gap: 8, alignItems: 'center', cursor: 'pointer',
            }}>
            <span style={{ fontSize: 16, fontWeight: 800, color: s.color }}>{s.count}</span>
            <span style={{ fontSize: 11, color: 'var(--text-muted)', fontWeight: 600 }}>{s.label}</span>
          </div>
        ))}
        {statusFilter && (
          <button onClick={() => setStatusFilter('')} className="btn-secondary" style={{ fontSize: 11 }}>✕ Clear</button>
        )}
      </div>

      {filtered.length === 0 ? (
        <div style={{ textAlign: 'center', padding: 60, color: 'var(--text-muted)' }}>
          <div style={{ fontSize: 48, marginBottom: 12 }}>📋</div>
          <div style={{ fontWeight: 600 }}>No bookings found</div>
        </div>
      ) : (
        <div className="table-container">
          <table>
            <thead>
              <tr><th>Booking #</th><th>Customer</th><th>Car</th><th>Dates</th><th>Driver</th><th>Amount</th><th>Status</th><th>Actions</th></tr>
            </thead>
            <tbody>
              {filtered.map(b => (
                <tr key={b.id}>
                  <td style={{ fontFamily: 'monospace', fontSize: 12, color: 'var(--primary)', fontWeight: 600 }}>
                    {b.bookingNumber || b.booking_number || `#${b.id}`}
                  </td>
                  <td>
                    <div style={{ fontWeight: 600, color: 'var(--text-primary)' }}>{b.customerName || b.customer_name || '—'}</div>
                    <div style={{ fontSize: 11, color: 'var(--text-muted)' }}>{b.customerPhone || b.customer_phone || ''}</div>
                  </td>
                  <td>
                    <div style={{ fontWeight: 600 }}>{(b.carBrand || b.car_brand) ? `${b.carBrand || b.car_brand} ${b.carModel || b.car_model}` : '—'}</div>
                    <div style={{ fontSize: 11, color: 'var(--text-muted)', fontFamily: 'monospace' }}>{b.registration_no || b.registrationNo || ''}</div>
                  </td>
                  <td style={{ fontSize: 12 }}>
                    <div>{fmtDate(b.pickupDate || b.pickup_date)}</div>
                    <div style={{ color: 'var(--text-muted)' }}>→ {fmtDate(b.returnDate || b.return_date)}</div>
                    <div style={{ fontSize: 11, color: 'var(--text-muted)' }}>{b.totalDays || b.total_days || '?'} days</div>
                  </td>
                  <td>
                    {(b.driverName || b.driver_name) ? (
                      <div>
                        <div style={{ fontWeight: 600, fontSize: 13 }}>🧑‍✈️ {b.driverName || b.driver_name}</div>
                        <div style={{ fontSize: 11, color: 'var(--text-muted)', fontFamily: 'monospace' }}>{b.driverLicense || b.driver_license || ''}</div>
                      </div>
                    ) : (
                      <span style={{ color: 'var(--text-muted)', fontSize: 12 }}>Not assigned</span>
                    )}
                  </td>
                  <td style={{ fontWeight: 700, color: 'var(--text-primary)' }}>{fmt(b.totalAmount || b.total_amount)}</td>
                  <td><Badge status={b.status} /></td>
                  <td>
                    <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
                      {b.status === 'PENDING' && (
                        <>
                          <button onClick={() => handleApprove(b.id, true)} disabled={actionLoading}
                            style={{ padding: '4px 10px', borderRadius: 6, border: 'none', background: '#d1fae5', color: '#065f46', fontWeight: 700, fontSize: 11, cursor: 'pointer' }}>
                            ✓ Approve
                          </button>
                          <button onClick={() => handleApprove(b.id, false)} disabled={actionLoading}
                            style={{ padding: '4px 10px', borderRadius: 6, border: 'none', background: '#fee2e2', color: '#991b1b', fontWeight: 700, fontSize: 11, cursor: 'pointer' }}>
                            ✕ Reject
                          </button>
                        </>
                      )}
                      {(b.status === 'CONFIRMED' || b.status === 'ACTIVE') && (
                        <button onClick={() => setAssignModal({ bookingId: b.id, bookingNumber: b.bookingNumber || b.booking_number || b.id })}
                          style={{ padding: '4px 10px', borderRadius: 6, border: 'none', background: '#ede9fe', color: '#5b21b6', fontWeight: 700, fontSize: 11, cursor: 'pointer' }}>
                          🧑‍✈️ Driver
                        </button>
                      )}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}