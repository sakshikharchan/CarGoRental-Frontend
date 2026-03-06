
// import React, { useEffect, useState } from 'react';
// import { Loading, Alert, StatCard } from '../../components/common/UIComponents';

// const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
// const currency = (n) => `₹${Number(n || 0).toLocaleString('en-IN')}`;
// const authH = () => ({ 'Content-Type': 'application/json', Authorization: `Bearer ${localStorage.getItem('accessToken')}` });

// /* ═══════════════════════ CHART COMPONENTS ═══════════════════════════════ */

// function LineAreaChart({ data, color = '#2563EB', height = 200, formatY }) {
//   const [tooltip, setTooltip] = useState(null);
//   if (!data?.length) return <ChartEmpty />;
//   const W = 600, PAD = { top: 20, right: 16, bottom: 32, left: 58 };
//   const iW = W - PAD.left - PAD.right, iH = height - PAD.top - PAD.bottom;
//   const vals = data.map(d => d.value), maxV = Math.max(...vals, 1), minV = 0;
//   const xStep = iW / (data.length - 1 || 1);
//   const pts = data.map((d, i) => ({ ...d, x: PAD.left + i * xStep, y: PAD.top + iH - ((d.value - minV) / (maxV - minV || 1)) * iH }));
//   const line = pts.map((p, i) => `${i ? 'L' : 'M'}${p.x},${p.y}`).join(' ');
//   const area = `${line} L${pts.at(-1).x},${PAD.top + iH} L${pts[0].x},${PAD.top + iH} Z`;
//   const gid = `la${color.replace(/[^a-z0-9]/gi, '')}`;
//   const yTicks = [0, 0.25, 0.5, 0.75, 1].map(t => ({ y: PAD.top + iH * (1 - t), v: maxV * t }));

//   return (
//     <div style={{ position: 'relative' }}>
//       <svg viewBox={`0 0 ${W} ${height}`} style={{ width: '100%', height, overflow: 'visible' }}>
//         <defs>
//           <linearGradient id={gid} x1="0" y1="0" x2="0" y2="1">
//             <stop offset="0%" stopColor={color} stopOpacity=".15" />
//             <stop offset="100%" stopColor={color} stopOpacity="0" />
//           </linearGradient>
//         </defs>
//         {yTicks.map(({ y, v }, i) => (
//           <g key={i}>
//             <line x1={PAD.left} y1={y} x2={W - PAD.right} y2={y} stroke="var(--border)" strokeWidth="1" strokeDasharray="4,3" />
//             <text x={PAD.left - 6} y={y + 4} textAnchor="end" fontSize="10" fill="var(--text-muted)" fontFamily="var(--font)">
//               {formatY ? formatY(v) : v >= 1e5 ? `${(v / 1e5).toFixed(1)}L` : v >= 1000 ? `${(v / 1000).toFixed(0)}k` : Math.round(v)}
//             </text>
//           </g>
//         ))}
//         <path d={area} fill={`url(#${gid})`} />
//         <path d={line} fill="none" stroke={color} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
//         {pts.map((p, i) => (
//           <g key={i} style={{ cursor: 'pointer' }}
//             onMouseEnter={() => setTooltip(p)} onMouseLeave={() => setTooltip(null)}>
//             <circle cx={p.x} cy={p.y} r="12" fill="transparent" />
//             <circle cx={p.x} cy={p.y} r={tooltip?.label === p.label ? 5 : 3.5}
//               fill={color} stroke="#fff" strokeWidth="2"
//               style={{ transition: 'r 0.1s' }} />
//             <text x={p.x} y={height - 6} textAnchor="middle" fontSize="10"
//               fill="var(--text-muted)" fontFamily="var(--font)">{p.label}</text>
//           </g>
//         ))}
//       </svg>
//       {tooltip && (
//         <div style={{
//           position: 'absolute', pointerEvents: 'none', zIndex: 20,
//           left: `${(tooltip.x / W) * 100}%`, top: `${((tooltip.y - 10) / height) * 100}%`,
//           transform: 'translate(-50%,-100%)',
//           background: 'var(--text-primary)', color: '#fff',
//           padding: '6px 12px', borderRadius: 8, fontSize: 12, fontWeight: 700,
//           whiteSpace: 'nowrap', boxShadow: '0 4px 14px rgba(0,0,0,.25)',
//         }}>
//           <div style={{ fontSize: 10, color: 'rgba(255,255,255,.55)', marginBottom: 2 }}>{tooltip.label}</div>
//           {formatY ? formatY(tooltip.value) : tooltip.value}
//         </div>
//       )}
//     </div>
//   );
// }

// function BarChartSVG({ data, color = '#10b981', height = 200 }) {
//   const [hov, setHov] = useState(null);
//   if (!data?.length) return <ChartEmpty />;
//   const W = 600, PAD = { top: 20, right: 16, bottom: 32, left: 46 };
//   const iW = W - PAD.left - PAD.right, iH = height - PAD.top - PAD.bottom;
//   const maxV = Math.max(...data.map(d => d.value), 1);
//   const slotW = iW / data.length, barW = slotW * 0.55;
//   const yTicks = [0, 0.25, 0.5, 0.75, 1].map(t => ({ y: PAD.top + iH * (1 - t), v: Math.round(maxV * t) }));

//   return (
//     <svg viewBox={`0 0 ${W} ${height}`} style={{ width: '100%', height, overflow: 'visible' }}>
//       {yTicks.map(({ y, v }, i) => (
//         <g key={i}>
//           <line x1={PAD.left} y1={y} x2={W - PAD.right} y2={y} stroke="var(--border)" strokeWidth="1" strokeDasharray="4,3" />
//           <text x={PAD.left - 4} y={y + 4} textAnchor="end" fontSize="10" fill="var(--text-muted)" fontFamily="var(--font)">{v}</text>
//         </g>
//       ))}
//       {data.map((d, i) => {
//         const bH = Math.max((d.value / maxV) * iH, d.value > 0 ? 3 : 0);
//         const x = PAD.left + i * slotW + (slotW - barW) / 2, y = PAD.top + iH - bH;
//         return (
//           <g key={i} onMouseEnter={() => setHov(i)} onMouseLeave={() => setHov(null)} style={{ cursor: 'pointer' }}>
//             <rect x={x} y={y} width={barW} height={bH} rx="4"
//               fill={hov === i ? color : `${color}99`} style={{ transition: 'fill .15s' }} />
//             {hov === i && d.value > 0 && (
//               <text x={x + barW / 2} y={y - 5} textAnchor="middle" fontSize="10" fontWeight="700" fill={color} fontFamily="var(--font)">{d.value}</text>
//             )}
//             <text x={x + barW / 2} y={height - 6} textAnchor="middle" fontSize="10" fill="var(--text-muted)" fontFamily="var(--font)">{d.label}</text>
//           </g>
//         );
//       })}
//     </svg>
//   );
// }

// function DonutChart({ data, size = 180 }) {
//   const [hov, setHov] = useState(null);
//   if (!data?.length) return <ChartEmpty />;
//   const total = data.reduce((s, d) => s + d.value, 0) || 1;
//   const cx = size / 2, cy = size / 2, R = size * .40, r = size * .24;
//   let angle = -Math.PI / 2;

//   const slices = data.map((d, i) => {
//     const sweep = (d.value / total) * Math.PI * 2;
//     const mid = angle + sweep / 2;
//     const x1 = cx + R * Math.cos(angle), y1 = cy + R * Math.sin(angle);
//     const x2 = cx + R * Math.cos(angle + sweep), y2 = cy + R * Math.sin(angle + sweep);
//     const xi1 = cx + r * Math.cos(angle), yi1 = cy + r * Math.sin(angle);
//     const xi2 = cx + r * Math.cos(angle + sweep), yi2 = cy + r * Math.sin(angle + sweep);
//     const lg = sweep > Math.PI ? 1 : 0;
//     const path = `M${x1},${y1} A${R},${R},0,${lg},1,${x2},${y2} L${xi2},${yi2} A${r},${r},0,${lg},0,${xi1},${yi1} Z`;
//     angle += sweep;
//     return { ...d, path, mid, pct: Math.round((d.value / total) * 100) };
//   });

//   const hslice = hov !== null ? slices[hov] : null;

//   return (
//     <div style={{ display: 'flex', alignItems: 'center', gap: 20 }}>
//       <svg width={size} height={size} style={{ flexShrink: 0 }}>
//         {slices.map((s, i) => (
//           <path key={i} d={s.path} fill={s.color}
//             transform={hov === i ? `translate(${Math.cos(s.mid) * 5},${Math.sin(s.mid) * 5})` : ''}
//             style={{ cursor: 'pointer', transition: 'transform .18s', filter: hov === i ? `drop-shadow(0 3px 8px ${s.color}55)` : '' }}
//             onMouseEnter={() => setHov(i)} onMouseLeave={() => setHov(null)} />
//         ))}
//         <circle cx={cx} cy={cy} r={r - 2} fill="var(--card-bg)" />
//         <text x={cx} y={cy - 7} textAnchor="middle" fontSize="17" fontWeight="800"
//           fill={hslice ? hslice.color : 'var(--text-primary)'} fontFamily="var(--font-display)">
//           {hslice ? `${hslice.pct}%` : total}
//         </text>
//         <text x={cx} y={cy + 10} textAnchor="middle" fontSize="9" fill="var(--text-muted)" fontFamily="var(--font)">
//           {hslice ? hslice.label : 'TOTAL'}
//         </text>
//       </svg>
//       <div style={{ display: 'flex', flexDirection: 'column', gap: 8, flex: 1 }}>
//         {slices.map((s, i) => (
//           <div key={i}
//             onMouseEnter={() => setHov(i)} onMouseLeave={() => setHov(null)}
//             style={{
//               display: 'flex', alignItems: 'center', gap: 8, cursor: 'pointer',
//               opacity: hov !== null && hov !== i ? .45 : 1, transition: 'opacity .15s'
//             }}>
//             <div style={{ width: 9, height: 9, borderRadius: '50%', background: s.color, flexShrink: 0 }} />
//             <span style={{ fontSize: 12, color: 'var(--text-secondary)', fontWeight: 600, flex: 1 }}>{s.label}</span>
//             <span style={{ fontSize: 12, fontWeight: 800, color: 'var(--text-primary)' }}>{s.value}</span>
//             <span style={{ fontSize: 11, color: 'var(--text-muted)', minWidth: 30, textAlign: 'right' }}>{s.pct}%</span>
//           </div>
//         ))}
//       </div>
//     </div>
//   );
// }

// function ChartEmpty() {
//   return (
//     <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', height: 140, color: 'var(--text-muted)', gap: 8 }}>
//       <span style={{ fontSize: 28, opacity: .25 }}>📊</span>
//       <span style={{ fontSize: 12 }}>No data yet</span>
//     </div>
//   );
// }

// /* ═══════════════════════ MAIN DASHBOARD ═════════════════════════════════ */
// export default function AdminDashboard({ onNavigate }) {
//   const [overview, setOverview] = useState(null);
//   const [report, setReport] = useState(null);
//   const [bookings, setBookings] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState('');
//   const [period, setPeriod] = useState('6m');

//   useEffect(() => {
//     setLoading(true);
//     Promise.all([
//       fetch('http://localhost:8080/api/admin/overview', { headers: authH() }).then(r => r.json()),
//       fetch('http://localhost:8080/api/admin/reports/summary', { headers: authH() }).then(r => r.json()),
//       fetch('http://localhost:8080/api/bookings?page=0&size=500', { headers: authH() }).then(r => r.json()),
//     ]).then(([ov, rp, bk]) => {
//       setOverview(ov?.data?.stats || ov?.data || null);
//       setReport(rp?.data || null);
//       const raw = bk?.data;
//       setBookings(Array.isArray(raw) ? raw : Array.isArray(raw?.content) ? raw.content : []);
//     }).catch(e => setError(e.message)).finally(() => setLoading(false));
//   }, []);

//   if (loading) return <Loading text="Loading dashboard..." />;

//   /* ── Build chart data ───────────────────────────────────────────────── */
//   const months = period === '12m' ? 12 : period === '3m' ? 3 : 6;
//   const now = new Date();

//   const buildMonthly = arr =>
//     Array.from({ length: months }, (_, i) => {
//       const d = new Date(now); d.setMonth(d.getMonth() - (months - 1 - i));
//       return { label: MONTHS[d.getMonth()], value: Number(arr?.[d.getMonth()] || 0) };
//     });

//   const revenueData = buildMonthly(report?.monthlyRevenue);
//   const bookingsData = buildMonthly(report?.monthlyBookings);

//   const STATUS_COLORS = {
//     COMPLETED: '#10b981', ACTIVE: '#3b82f6', CONFIRMED: '#6366f1', PENDING: '#f59e0b', CANCELLED: '#ef4444',
//   };
//   const statusMap = bookings.reduce((a, b) => ({ ...a, [b.status]: (a[b.status] || 0) + 1 }), {});
//   const pieData = Object.entries(statusMap)
//     .map(([label, value]) => ({ label, value, color: STATUS_COLORS[label] || '#94a3b8' }))
//     .sort((a, b) => b.value - a.value);

//   /* ── KPIs ───────────────────────────────────────────────────────────── */
//   const totalRev = overview?.totalRevenue ?? 0;
//   const totalBooks = overview?.totalBookings ?? 0;
//   const totalCars = overview?.totalCars ?? 0;
//   const totalVend = overview?.totalVendors ?? 0;
//   const completedB = overview?.completedBookings ?? 0;
//   const activeB = overview?.activeBookings ?? 0;
//   const availCars = overview?.availableCars ?? 0;
//   const pendingApp = overview?.pendingVendors ?? 0;
//   const totalDrivers = overview?.totalDrivers ?? 0;
//   const completionRate = totalBooks > 0 ? Math.round((completedB / totalBooks) * 100) : 0;
//   const avgBookingValue = bookings.length > 0
//     ? bookings.reduce((s, b) => s + Number(b.totalAmount || 0), 0) / bookings.length : 0;

//   /* Revenue MoM delta */
//   const curIdx = now.getMonth(), prevIdx = curIdx === 0 ? 11 : curIdx - 1;
//   const curRev = Number(report?.monthlyRevenue?.[curIdx] || 0);
//   const prvRev = Number(report?.monthlyRevenue?.[prevIdx] || 0);
//   const revDelta = prvRev > 0 ? Math.round(((curRev - prvRev) / prvRev) * 100) : null;

//   return (
//     <div className="page-container">

//       {/* Header */}
//       <div className="page-header">
//         <div>
//           <h1 className="page-title">Admin Dashboard</h1>
//           <p className="page-subtitle">{new Date().toLocaleDateString('en-IN', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' })}</p>
//         </div>
//         <div style={{ display: 'flex', gap: 4, background: 'var(--bg2)', borderRadius: 10, padding: 4, border: '1px solid var(--border)' }}>
//           {['3m', '6m', '12m'].map(p => (
//             <button key={p} onClick={() => setPeriod(p)} style={{
//               padding: '6px 16px', fontSize: 12, fontWeight: 700, borderRadius: 7, cursor: 'pointer',
//               border: 'none', fontFamily: 'var(--font)', transition: 'all .15s',
//               background: period === p ? 'var(--primary)' : 'transparent',
//               color: period === p ? '#fff' : 'var(--text-muted)',
//               boxShadow: period === p ? '0 2px 8px rgba(37,99,235,.3)' : 'none',
//             }}>{p}</button>
//           ))}
//         </div>
//       </div>

//       {error && <Alert type="error">{error}</Alert>}

//       {/* ── Row 1: Primary KPIs ─────────────────────────────────────────── */}
//       <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', gap: 16, marginBottom: 20 }}>

//         {/* Revenue hero card */}
//         <div style={{
//           background: 'linear-gradient(135deg,#1e3a8a 0%,#2563EB 100%)',
//           borderRadius: 'var(--radius-lg)', padding: '20px 22px',
//           position: 'relative', overflow: 'hidden',
//           boxShadow: '0 8px 24px rgba(37,99,235,.3)',
//         }}>
//           <div style={{ position: 'absolute', top: -24, right: -24, width: 110, height: 110, background: 'rgba(255,255,255,.06)', borderRadius: '50%' }} />
//           <div style={{ fontSize: 10, fontWeight: 700, color: 'rgba(255,255,255,.6)', textTransform: 'uppercase', letterSpacing: '1px', marginBottom: 6 }}>Total Revenue</div>
//           <div style={{ fontSize: 24, fontWeight: 900, color: '#fff', fontFamily: 'var(--font-display)', letterSpacing: '-1px', lineHeight: 1.1 }}>{currency(totalRev)}</div>
//           {revDelta !== null && (
//             <div style={{ marginTop: 8, fontSize: 11, fontWeight: 700, color: revDelta >= 0 ? '#6ee7b7' : '#fca5a5' }}>
//               {revDelta >= 0 ? '↑' : '↓'} {Math.abs(revDelta)}% vs last month
//             </div>
//           )}
//         </div>

//         <StatCard icon="📋" label="Total Bookings" value={totalBooks} accent="green" />
//         <StatCard icon="🚘" label="Fleet Size" value={totalCars} accent="gold" />
//         <StatCard icon="🏢" label="Active Vendors" value={totalVend} accent="purple" />
//       </div>

//       {/* ── Row 2: Secondary KPIs ───────────────────────────────────────── */}
//       <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', gap: 16, marginBottom: 24 }}>
//         {[
//           { icon: '✅', label: 'Completed', value: completedB, sub: `${completionRate}% rate`, color: '#10b981', bg: '#d1fae5' },
//           { icon: '🔵', label: 'Active Now', value: activeB, sub: 'ongoing trips', color: '#3b82f6', bg: '#dbeafe' },
//           { icon: '🚗', label: 'Cars Available', value: availCars, sub: `of ${totalCars} total`, color: '#f59e0b', bg: '#fef3c7' },
//           { icon: '⏳', label: 'Pending Approvals', value: pendingApp, sub: 'vendors waiting', color: pendingApp > 0 ? '#ef4444' : '#10b981', bg: pendingApp > 0 ? '#fee2e2' : '#d1fae5' },
//         ].map(c => (
//           <div key={c.label} style={{ background: 'var(--card-bg)', border: '1px solid var(--border)', borderRadius: 'var(--radius-lg)', padding: '16px 18px', display: 'flex', alignItems: 'center', gap: 12, boxShadow: 'var(--shadow-sm)' }}>
//             <div style={{ width: 42, height: 42, borderRadius: 10, background: c.bg, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 20, flexShrink: 0 }}>{c.icon}</div>
//             <div>
//               <div style={{ fontSize: 22, fontWeight: 800, color: c.color, fontFamily: 'var(--font-display)', lineHeight: 1 }}>{c.value}</div>
//               <div style={{ fontSize: 11, color: 'var(--text-muted)', fontWeight: 600, marginTop: 2 }}>{c.label}</div>
//               <div style={{ fontSize: 10, color: 'var(--text-muted)', marginTop: 1 }}>{c.sub}</div>
//             </div>
//           </div>
//         ))}
//       </div>

//       {/* ── Row 3: Line + Bar Charts ─────────────────────────────────────── */}
//       <div style={{ display: 'grid', gridTemplateColumns: '3fr 2fr', gap: 16, marginBottom: 20 }}>

//         <div className="chart-container">
//           <div className="chart-header">
//             <div>
//               <div className="chart-title">Revenue Trend</div>
//               <div style={{ fontSize: 11, color: 'var(--text-muted)', marginTop: 2 }}>Monthly gross · last {months} months</div>
//             </div>
//             <div style={{ textAlign: 'right' }}>
//               <div style={{ fontSize: 20, fontWeight: 800, color: 'var(--primary)', fontFamily: 'var(--font-display)' }}>
//                 {currency(revenueData.reduce((s, d) => s + d.value, 0))}
//               </div>
//               <div style={{ fontSize: 10, color: 'var(--text-muted)', fontWeight: 600 }}>period total</div>
//             </div>
//           </div>
//           <LineAreaChart data={revenueData} color="#2563EB" height={210}
//             formatY={v => v >= 1e5 ? `₹${(v / 1e5).toFixed(1)}L` : v >= 1000 ? `₹${(v / 1000).toFixed(0)}k` : `₹${Math.round(v)}`}
//           />
//         </div>

//         <div className="chart-container">
//           <div className="chart-header">
//             <div>
//               <div className="chart-title">Booking Volume</div>
//               <div style={{ fontSize: 11, color: 'var(--text-muted)', marginTop: 2 }}>Monthly count</div>
//             </div>
//             <div style={{ fontSize: 20, fontWeight: 800, color: '#10b981', fontFamily: 'var(--font-display)' }}>
//               {bookingsData.reduce((s, d) => s + d.value, 0)}
//             </div>
//           </div>
//           <BarChartSVG data={bookingsData} color="#10b981" height={210} />
//         </div>
//       </div>

//       {/* ── Row 4: Donut + Summary ────────────────────────────────────────── */}
//       <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16, marginBottom: 20 }}>

//         <div className="chart-container">
//           <div className="chart-header">
//             <div className="chart-title">Booking Status Breakdown</div>
//             <div style={{ fontSize: 11, color: 'var(--text-muted)', fontWeight: 600 }}>{bookings.length} total bookings</div>
//           </div>
//           <DonutChart data={pieData} size={172} />
//         </div>

//         <div className="chart-container">
//           <div className="chart-header"><div className="chart-title">Platform Summary</div></div>
//           <div style={{ display: 'flex', flexDirection: 'column' }}>
//             {[
//               { label: 'Average Booking Value', value: currency(avgBookingValue), color: 'var(--primary)' },
//               { label: 'Completion Rate', value: `${completionRate}%`, color: completionRate >= 70 ? 'var(--success)' : 'var(--warning)' },
//               { label: 'Active Bookings', value: activeB, color: 'var(--primary)' },
//               { label: 'Total Drivers', value: totalDrivers, color: 'var(--text-primary)' },
//               { label: 'Available Cars', value: availCars, color: 'var(--success)' },
//               { label: 'Pending Vendor Approvals', value: pendingApp, color: pendingApp > 0 ? 'var(--danger)' : 'var(--success)' },
//             ].map(({ label, value, color }, i, arr) => (
//               <div key={label} style={{
//                 display: 'flex', justifyContent: 'space-between', alignItems: 'center',
//                 padding: '12px 0', borderBottom: i < arr.length - 1 ? '1px solid var(--border)' : 'none'
//               }}>
//                 <span style={{ fontSize: 13, color: 'var(--text-muted)', fontWeight: 500 }}>{label}</span>
//                 <span style={{ fontSize: 14, fontWeight: 800, color, fontFamily: 'var(--font-display)' }}>{value}</span>
//               </div>
//             ))}
//           </div>
//         </div>
//       </div>

//       {/* ── Row 5: Top Cars + Top Vendors horizontal bar ──────────────────── */}
//       {(report?.topCars?.length > 0 || report?.topVendors?.length > 0) && (
//         <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>

//           {report?.topCars?.length > 0 && (
//             <div className="chart-container">
//               <div className="chart-header"><div className="chart-title">🚘 Top Cars by Revenue</div></div>
//               <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
//                 {report.topCars.slice(0, 5).map((c, i) => {
//                   const maxR = Math.max(...report.topCars.map(x => Number(x.revenue || 0)), 1);
//                   const pct = (Number(c.revenue || 0) / maxR) * 100;
//                   const medals = ['🥇', '🥈', '🥉'];
//                   const barColor = i === 0 ? '#f59e0b' : i === 1 ? '#94a3b8' : i === 2 ? '#b45309' : 'var(--primary)';
//                   return (
//                     <div key={i}>
//                       <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 5, alignItems: 'center' }}>
//                         <span style={{ fontSize: 12.5, fontWeight: 700, color: 'var(--text-primary)' }}>
//                           {medals[i] || `#${i + 1}`} {c.brand} {c.model}
//                         </span>
//                         <div style={{ textAlign: 'right' }}>
//                           <div style={{ fontSize: 12, fontWeight: 800, color: 'var(--success)' }}>{currency(c.revenue)}</div>
//                           <div style={{ fontSize: 10, color: 'var(--text-muted)' }}>{c.bookingCount} bookings</div>
//                         </div>
//                       </div>
//                       <div style={{ height: 6, background: 'var(--bg2)', borderRadius: 999, overflow: 'hidden' }}>
//                         <div style={{ height: '100%', width: `${pct}%`, background: barColor, borderRadius: 999, transition: 'width .6s ease' }} />
//                       </div>
//                     </div>
//                   );
//                 })}
//               </div>
//             </div>
//           )}

//           {report?.topVendors?.length > 0 && (
//             <div className="chart-container">
//               <div className="chart-header"><div className="chart-title">🏢 Top Vendors by Revenue</div></div>
//               <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
//                 {(() => {
//                   const COLS = ['#6366f1', '#8b5cf6', '#a78bfa', '#c4b5fd', '#ddd6fe'];
//                   const maxR = Math.max(...report.topVendors.map(x => Number(x.revenue || 0)), 1);
//                   return report.topVendors.slice(0, 5).map((v, i) => {
//                     const pct = (Number(v.revenue || 0) / maxR) * 100;
//                     const name = v.company_name || v.companyName || `Vendor #${v.vendorId}`;
//                     return (
//                       <div key={i}>
//                         <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 5, alignItems: 'center' }}>
//                           <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
//                             <div style={{ width: 8, height: 8, borderRadius: '50%', background: COLS[i], flexShrink: 0 }} />
//                             <span style={{ fontSize: 12.5, fontWeight: 700, color: 'var(--text-primary)' }}>{name}</span>
//                           </div>
//                           <div style={{ textAlign: 'right' }}>
//                             <div style={{ fontSize: 12, fontWeight: 800, color: 'var(--success)' }}>{currency(v.revenue)}</div>
//                             <div style={{ fontSize: 10, color: 'var(--text-muted)' }}>{v.bookings} bookings</div>
//                           </div>
//                         </div>
//                         <div style={{ height: 6, background: 'var(--bg2)', borderRadius: 999, overflow: 'hidden' }}>
//                           <div style={{ height: '100%', width: `${pct}%`, background: COLS[i], borderRadius: 999, transition: 'width .6s ease' }} />
//                         </div>
//                       </div>
//                     );
//                   });
//                 })()}
//               </div>
//             </div>
//           )}
//         </div>
//       )}
//     </div>
//   );
// }

import React, { useEffect, useState } from 'react';
import { Loading, Alert, StatCard } from '../../components/common/UIComponents';

const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
const currency = (n) => `₹${Number(n || 0).toLocaleString('en-IN')}`;
const authH = () => ({ 'Content-Type': 'application/json', Authorization: `Bearer ${localStorage.getItem('accessToken')}` });

/* ═══════════════════════ SVG ICON LIBRARY ═══════════════════════════════ */
const Icon = ({ name, size = 18, color = 'currentColor', strokeWidth = 1.75 }) => {
  const s = { width: size, height: size, display: 'block', flexShrink: 0 };
  const paths = {
    revenue: (
      <svg style={s} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round">
        <line x1="12" y1="1" x2="12" y2="23" />
        <path d="M17 5H9.5a3.5 3.5 0 000 7h5a3.5 3.5 0 010 7H6" />
      </svg>
    ),
    bookings: (
      <svg style={s} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round">
        <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
        <line x1="16" y1="2" x2="16" y2="6" />
        <line x1="8" y1="2" x2="8" y2="6" />
        <line x1="3" y1="10" x2="21" y2="10" />
      </svg>
    ),
    car: (
      <svg style={s} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round">
        <path d="M5 17H3a2 2 0 01-2-2V9a2 2 0 012-2h11l4 4h1a2 2 0 012 2v2a2 2 0 01-2 2h-1" />
        <circle cx="7" cy="17" r="2" />
        <circle cx="17" cy="17" r="2" />
        <path d="M3 9h11" />
      </svg>
    ),
    building: (
      <svg style={s} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round">
        <rect x="4" y="2" width="16" height="20" rx="2" />
        <line x1="9" y1="22" x2="9" y2="12" />
        <line x1="15" y1="22" x2="15" y2="12" />
        <path d="M9 7h1M14 7h1M9 12h1M14 12h1" />
      </svg>
    ),
    check: (
      <svg style={s} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round">
        <path d="M22 11.08V12a10 10 0 11-5.93-9.14" />
        <polyline points="22 4 12 14.01 9 11.01" />
      </svg>
    ),
    activity: (
      <svg style={s} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round">
        <polyline points="22 12 18 12 15 21 9 3 6 12 2 12" />
      </svg>
    ),
    key: (
      <svg style={s} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round">
        <path d="M21 2l-2 2m-7.61 7.61a5.5 5.5 0 11-7.778 7.778 5.5 5.5 0 017.777-7.777zm0 0L15.5 7.5m0 0l3 3L22 7l-3-3m-3.5 3.5L19 4" />
      </svg>
    ),
    clock: (
      <svg style={s} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="12" r="10" />
        <polyline points="12 6 12 12 16 14" />
      </svg>
    ),
    users: (
      <svg style={s} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round">
        <path d="M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2" />
        <circle cx="9" cy="7" r="4" />
        <path d="M23 21v-2a4 4 0 00-3-3.87M16 3.13a4 4 0 010 7.75" />
      </svg>
    ),
    trendUp: (
      <svg style={s} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round">
        <polyline points="23 6 13.5 15.5 8.5 10.5 1 18" />
        <polyline points="17 6 23 6 23 12" />
      </svg>
    ),
    trendDown: (
      <svg style={s} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round">
        <polyline points="23 18 13.5 8.5 8.5 13.5 1 6" />
        <polyline points="17 18 23 18 23 12" />
      </svg>
    ),
    award: (
      <svg style={s} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="8" r="6" />
        <path d="M15.477 12.89L17 22l-5-3-5 3 1.523-9.11" />
      </svg>
    ),
  };
  return paths[name] || null;
};

/* ── Rank badge (replaces medal emojis) ── */
const RankBadge = ({ rank }) => {
  const styles = {
    1: { bg: '#fef3c7', color: '#b45309', border: '#fcd34d' },
    2: { bg: '#f1f5f9', color: '#64748b', border: '#cbd5e1' },
    3: { bg: '#fdf4e7', color: '#92400e', border: '#fdba74' },
  };
  const s = styles[rank] || { bg: 'var(--bg2)', color: 'var(--text-muted)', border: 'var(--border)' };
  return (
    <span style={{
      display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
      width: 22, height: 22, borderRadius: 6,
      background: s.bg, border: `1px solid ${s.border}`,
      fontSize: 11, fontWeight: 800, color: s.color,
      flexShrink: 0,
    }}>
      {rank}
    </span>
  );
};

/* ═══════════════════════ CHART COMPONENTS ═══════════════════════════════ */

function LineAreaChart({ data, color = '#2563EB', height = 200, formatY }) {
  const [tooltip, setTooltip] = useState(null);
  if (!data?.length) return <ChartEmpty />;
  const W = 600, PAD = { top: 20, right: 16, bottom: 32, left: 58 };
  const iW = W - PAD.left - PAD.right, iH = height - PAD.top - PAD.bottom;
  const vals = data.map(d => d.value), maxV = Math.max(...vals, 1), minV = 0;
  const xStep = iW / (data.length - 1 || 1);
  const pts = data.map((d, i) => ({ ...d, x: PAD.left + i * xStep, y: PAD.top + iH - ((d.value - minV) / (maxV - minV || 1)) * iH }));
  const line = pts.map((p, i) => `${i ? 'L' : 'M'}${p.x},${p.y}`).join(' ');
  const area = `${line} L${pts.at(-1).x},${PAD.top + iH} L${pts[0].x},${PAD.top + iH} Z`;
  const gid = `la${color.replace(/[^a-z0-9]/gi, '')}`;
  const yTicks = [0, 0.25, 0.5, 0.75, 1].map(t => ({ y: PAD.top + iH * (1 - t), v: maxV * t }));

  return (
    <div style={{ position: 'relative' }}>
      <svg viewBox={`0 0 ${W} ${height}`} style={{ width: '100%', height, overflow: 'visible' }}>
        <defs>
          <linearGradient id={gid} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor={color} stopOpacity=".15" />
            <stop offset="100%" stopColor={color} stopOpacity="0" />
          </linearGradient>
        </defs>
        {yTicks.map(({ y, v }, i) => (
          <g key={i}>
            <line x1={PAD.left} y1={y} x2={W - PAD.right} y2={y} stroke="var(--border)" strokeWidth="1" strokeDasharray="4,3" />
            <text x={PAD.left - 6} y={y + 4} textAnchor="end" fontSize="10" fill="var(--text-muted)" fontFamily="var(--font)">
              {formatY ? formatY(v) : v >= 1e5 ? `${(v / 1e5).toFixed(1)}L` : v >= 1000 ? `${(v / 1000).toFixed(0)}k` : Math.round(v)}
            </text>
          </g>
        ))}
        <path d={area} fill={`url(#${gid})`} />
        <path d={line} fill="none" stroke={color} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
        {pts.map((p, i) => (
          <g key={i} style={{ cursor: 'pointer' }}
            onMouseEnter={() => setTooltip(p)} onMouseLeave={() => setTooltip(null)}>
            <circle cx={p.x} cy={p.y} r="12" fill="transparent" />
            <circle cx={p.x} cy={p.y} r={tooltip?.label === p.label ? 5 : 3.5}
              fill={color} stroke="#fff" strokeWidth="2"
              style={{ transition: 'r 0.1s' }} />
            <text x={p.x} y={height - 6} textAnchor="middle" fontSize="10"
              fill="var(--text-muted)" fontFamily="var(--font)">{p.label}</text>
          </g>
        ))}
      </svg>
      {tooltip && (
        <div style={{
          position: 'absolute', pointerEvents: 'none', zIndex: 20,
          left: `${(tooltip.x / W) * 100}%`, top: `${((tooltip.y - 10) / height) * 100}%`,
          transform: 'translate(-50%,-100%)',
          background: 'var(--text-primary)', color: '#fff',
          padding: '6px 12px', borderRadius: 8, fontSize: 12, fontWeight: 700,
          whiteSpace: 'nowrap', boxShadow: '0 4px 14px rgba(0,0,0,.25)',
        }}>
          <div style={{ fontSize: 10, color: 'rgba(255,255,255,.55)', marginBottom: 2 }}>{tooltip.label}</div>
          {formatY ? formatY(tooltip.value) : tooltip.value}
        </div>
      )}
    </div>
  );
}

function BarChartSVG({ data, color = '#10b981', height = 200 }) {
  const [hov, setHov] = useState(null);
  if (!data?.length) return <ChartEmpty />;
  const W = 600, PAD = { top: 20, right: 16, bottom: 32, left: 46 };
  const iW = W - PAD.left - PAD.right, iH = height - PAD.top - PAD.bottom;
  const maxV = Math.max(...data.map(d => d.value), 1);
  const slotW = iW / data.length, barW = slotW * 0.55;
  const yTicks = [0, 0.25, 0.5, 0.75, 1].map(t => ({ y: PAD.top + iH * (1 - t), v: Math.round(maxV * t) }));

  return (
    <svg viewBox={`0 0 ${W} ${height}`} style={{ width: '100%', height, overflow: 'visible' }}>
      {yTicks.map(({ y, v }, i) => (
        <g key={i}>
          <line x1={PAD.left} y1={y} x2={W - PAD.right} y2={y} stroke="var(--border)" strokeWidth="1" strokeDasharray="4,3" />
          <text x={PAD.left - 4} y={y + 4} textAnchor="end" fontSize="10" fill="var(--text-muted)" fontFamily="var(--font)">{v}</text>
        </g>
      ))}
      {data.map((d, i) => {
        const bH = Math.max((d.value / maxV) * iH, d.value > 0 ? 3 : 0);
        const x = PAD.left + i * slotW + (slotW - barW) / 2, y = PAD.top + iH - bH;
        return (
          <g key={i} onMouseEnter={() => setHov(i)} onMouseLeave={() => setHov(null)} style={{ cursor: 'pointer' }}>
            <rect x={x} y={y} width={barW} height={bH} rx="4"
              fill={hov === i ? color : `${color}99`} style={{ transition: 'fill .15s' }} />
            {hov === i && d.value > 0 && (
              <text x={x + barW / 2} y={y - 5} textAnchor="middle" fontSize="10" fontWeight="700" fill={color} fontFamily="var(--font)">{d.value}</text>
            )}
            <text x={x + barW / 2} y={height - 6} textAnchor="middle" fontSize="10" fill="var(--text-muted)" fontFamily="var(--font)">{d.label}</text>
          </g>
        );
      })}
    </svg>
  );
}

function DonutChart({ data, size = 180 }) {
  const [hov, setHov] = useState(null);
  if (!data?.length) return <ChartEmpty />;
  const total = data.reduce((s, d) => s + d.value, 0) || 1;
  const cx = size / 2, cy = size / 2, R = size * .40, r = size * .24;
  let angle = -Math.PI / 2;

  const slices = data.map((d) => {
    const sweep = (d.value / total) * Math.PI * 2;
    const mid = angle + sweep / 2;
    const x1 = cx + R * Math.cos(angle), y1 = cy + R * Math.sin(angle);
    const x2 = cx + R * Math.cos(angle + sweep), y2 = cy + R * Math.sin(angle + sweep);
    const xi1 = cx + r * Math.cos(angle), yi1 = cy + r * Math.sin(angle);
    const xi2 = cx + r * Math.cos(angle + sweep), yi2 = cy + r * Math.sin(angle + sweep);
    const lg = sweep > Math.PI ? 1 : 0;
    const path = `M${x1},${y1} A${R},${R},0,${lg},1,${x2},${y2} L${xi2},${yi2} A${r},${r},0,${lg},0,${xi1},${yi1} Z`;
    angle += sweep;
    return { ...d, path, mid, pct: Math.round((d.value / total) * 100) };
  });

  const hslice = hov !== null ? slices[hov] : null;

  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 20 }}>
      <svg width={size} height={size} style={{ flexShrink: 0 }}>
        {slices.map((s, i) => (
          <path key={i} d={s.path} fill={s.color}
            transform={hov === i ? `translate(${Math.cos(s.mid) * 5},${Math.sin(s.mid) * 5})` : ''}
            style={{ cursor: 'pointer', transition: 'transform .18s', filter: hov === i ? `drop-shadow(0 3px 8px ${s.color}55)` : '' }}
            onMouseEnter={() => setHov(i)} onMouseLeave={() => setHov(null)} />
        ))}
        <circle cx={cx} cy={cy} r={r - 2} fill="var(--card-bg)" />
        <text x={cx} y={cy - 7} textAnchor="middle" fontSize="17" fontWeight="800"
          fill={hslice ? hslice.color : 'var(--text-primary)'} fontFamily="var(--font-display)">
          {hslice ? `${hslice.pct}%` : total}
        </text>
        <text x={cx} y={cy + 10} textAnchor="middle" fontSize="9" fill="var(--text-muted)" fontFamily="var(--font)">
          {hslice ? hslice.label : 'TOTAL'}
        </text>
      </svg>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 8, flex: 1 }}>
        {slices.map((s, i) => (
          <div key={i}
            onMouseEnter={() => setHov(i)} onMouseLeave={() => setHov(null)}
            style={{
              display: 'flex', alignItems: 'center', gap: 8, cursor: 'pointer',
              opacity: hov !== null && hov !== i ? .45 : 1, transition: 'opacity .15s'
            }}>
            <div style={{ width: 9, height: 9, borderRadius: '50%', background: s.color, flexShrink: 0 }} />
            <span style={{ fontSize: 12, color: 'var(--text-secondary)', fontWeight: 600, flex: 1 }}>{s.label}</span>
            <span style={{ fontSize: 12, fontWeight: 800, color: 'var(--text-primary)' }}>{s.value}</span>
            <span style={{ fontSize: 11, color: 'var(--text-muted)', minWidth: 30, textAlign: 'right' }}>{s.pct}%</span>
          </div>
        ))}
      </div>
    </div>
  );
}

function ChartEmpty() {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', height: 140, color: 'var(--text-muted)', gap: 8 }}>
      <Icon name="activity" size={28} color="var(--border)" />
      <span style={{ fontSize: 12 }}>No data yet</span>
    </div>
  );
}

/* ═══════════════════════ MAIN DASHBOARD ═════════════════════════════════ */
export default function AdminDashboard({ onNavigate }) {
  const [overview, setOverview] = useState(null);
  const [report, setReport] = useState(null);
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [period, setPeriod] = useState('6m');

  useEffect(() => {
    setLoading(true);
    Promise.all([
      fetch('http://localhost:8080/api/admin/overview', { headers: authH() }).then(r => r.json()),
      fetch('http://localhost:8080/api/admin/reports/summary', { headers: authH() }).then(r => r.json()),
      fetch('http://localhost:8080/api/bookings?page=0&size=500', { headers: authH() }).then(r => r.json()),
    ]).then(([ov, rp, bk]) => {
      setOverview(ov?.data?.stats || ov?.data || null);
      setReport(rp?.data || null);
      const raw = bk?.data;
      setBookings(Array.isArray(raw) ? raw : Array.isArray(raw?.content) ? raw.content : []);
    }).catch(e => setError(e.message)).finally(() => setLoading(false));
  }, []);

  if (loading) return <Loading text="Loading dashboard..." />;

  /* ── Build chart data ─────────────────────────────────────────────────── */
  const months = period === '12m' ? 12 : period === '3m' ? 3 : 6;
  const now = new Date();

  const buildMonthly = arr =>
    Array.from({ length: months }, (_, i) => {
      const d = new Date(now); d.setMonth(d.getMonth() - (months - 1 - i));
      return { label: MONTHS[d.getMonth()], value: Number(arr?.[d.getMonth()] || 0) };
    });

  const revenueData = buildMonthly(report?.monthlyRevenue);
  const bookingsData = buildMonthly(report?.monthlyBookings);

  const STATUS_COLORS = {
    COMPLETED: '#10b981', ACTIVE: '#3b82f6', CONFIRMED: '#6366f1',
    PENDING: '#f59e0b', CANCELLED: '#ef4444',
  };
  const statusMap = bookings.reduce((a, b) => ({ ...a, [b.status]: (a[b.status] || 0) + 1 }), {});
  const pieData = Object.entries(statusMap)
    .map(([label, value]) => ({ label, value, color: STATUS_COLORS[label] || '#94a3b8' }))
    .sort((a, b) => b.value - a.value);

  /* ── KPIs ─────────────────────────────────────────────────────────────── */
  const totalRev = overview?.totalRevenue ?? 0;
  const totalBooks = overview?.totalBookings ?? 0;
  const totalCars = overview?.totalCars ?? 0;
  const totalVend = overview?.totalVendors ?? 0;
  const completedB = overview?.completedBookings ?? 0;
  const activeB = overview?.activeBookings ?? 0;
  const availCars = overview?.availableCars ?? 0;
  const pendingApp = overview?.pendingVendors ?? 0;
  const totalDrivers = overview?.totalDrivers ?? 0;
  const completionRate = totalBooks > 0 ? Math.round((completedB / totalBooks) * 100) : 0;
  const avgBookingValue = bookings.length > 0
    ? bookings.reduce((s, b) => s + Number(b.totalAmount || 0), 0) / bookings.length : 0;

  const curIdx = now.getMonth(), prevIdx = curIdx === 0 ? 11 : curIdx - 1;
  const curRev = Number(report?.monthlyRevenue?.[curIdx] || 0);
  const prvRev = Number(report?.monthlyRevenue?.[prevIdx] || 0);
  const revDelta = prvRev > 0 ? Math.round(((curRev - prvRev) / prvRev) * 100) : null;

  /* ── Icon bg colors for secondary KPI cards ─────────────────────────── */
  const secondaryCards = [
    { iconName: 'check', label: 'Completed', value: completedB, sub: `${completionRate}% rate`, iconColor: '#10b981', iconBg: '#d1fae5', valueColor: '#10b981' },
    { iconName: 'activity', label: 'Active Now', value: activeB, sub: 'ongoing trips', iconColor: '#3b82f6', iconBg: '#dbeafe', valueColor: '#3b82f6' },
    { iconName: 'key', label: 'Cars Available', value: availCars, sub: `of ${totalCars} total`, iconColor: '#f59e0b', iconBg: '#fef3c7', valueColor: '#f59e0b' },
    { iconName: 'clock', label: 'Pending Approvals', value: pendingApp, sub: 'vendors waiting', iconColor: pendingApp > 0 ? '#ef4444' : '#10b981', iconBg: pendingApp > 0 ? '#fee2e2' : '#d1fae5', valueColor: pendingApp > 0 ? '#ef4444' : '#10b981' },
  ];

  return (
    <div className="page-container">

      {/* ── Header ────────────────────────────────────────────────────────── */}
      <div className="page-header">
        <div>
          <h1 className="page-title">Admin Dashboard</h1>
          <p className="page-subtitle">
            {new Date().toLocaleDateString('en-IN', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' })}
          </p>
        </div>
        <div style={{ display: 'flex', gap: 4, background: 'var(--bg2)', borderRadius: 10, padding: 4, border: '1px solid var(--border)' }}>
          {['3m', '6m', '12m'].map(p => (
            <button key={p} onClick={() => setPeriod(p)} style={{
              padding: '6px 16px', fontSize: 12, fontWeight: 700, borderRadius: 7,
              cursor: 'pointer', border: 'none', fontFamily: 'var(--font)', transition: 'all .15s',
              background: period === p ? 'var(--primary)' : 'transparent',
              color: period === p ? '#fff' : 'var(--text-muted)',
              boxShadow: period === p ? '0 2px 8px rgba(37,99,235,.3)' : 'none',
            }}>{p}</button>
          ))}
        </div>
      </div>

      {error && <Alert type="error">{error}</Alert>}

      {/* ── Row 1: Primary KPIs ───────────────────────────────────────────── */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', gap: 16, marginBottom: 20 }}>

        {/* Revenue hero card */}
        <div style={{
          background: 'linear-gradient(135deg,#1e3a8a 0%,#2563EB 100%)',
          borderRadius: 'var(--radius-lg)', padding: '20px 22px',
          position: 'relative', overflow: 'hidden',
          boxShadow: '0 8px 24px rgba(37,99,235,.3)',
        }}>
          <div style={{ position: 'absolute', top: -24, right: -24, width: 110, height: 110, background: 'rgba(255,255,255,.06)', borderRadius: '50%' }} />
          <div style={{ display: 'flex', alignItems: 'center', gap: 7, marginBottom: 8 }}>
            <Icon name="revenue" size={14} color="rgba(255,255,255,0.6)" strokeWidth={2} />
            <span style={{ fontSize: 10, fontWeight: 700, color: 'rgba(255,255,255,.6)', textTransform: 'uppercase', letterSpacing: '1px' }}>Total Revenue</span>
          </div>
          <div style={{ fontSize: 24, fontWeight: 900, color: '#fff', fontFamily: 'var(--font-display)', letterSpacing: '-1px', lineHeight: 1.1 }}>
            {currency(totalRev)}
          </div>
          {revDelta !== null && (
            <div style={{ marginTop: 8, fontSize: 11, fontWeight: 700, color: revDelta >= 0 ? '#6ee7b7' : '#fca5a5', display: 'flex', alignItems: 'center', gap: 4 }}>
              <Icon name={revDelta >= 0 ? 'trendUp' : 'trendDown'} size={13} color={revDelta >= 0 ? '#6ee7b7' : '#fca5a5'} strokeWidth={2.5} />
              {Math.abs(revDelta)}% vs last month
            </div>
          )}
        </div>

        {/* Bookings */}
        <div style={{ background: 'var(--card-bg)', border: '1px solid var(--border)', borderRadius: 'var(--radius-lg)', padding: '20px 22px', boxShadow: 'var(--shadow-sm)' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 7, marginBottom: 8 }}>
            <Icon name="bookings" size={14} color="var(--text-muted)" strokeWidth={2} />
            <span style={{ fontSize: 10, fontWeight: 700, color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '1px' }}>Total Bookings</span>
          </div>
          <div style={{ fontSize: 28, fontWeight: 900, color: 'var(--text-primary)', fontFamily: 'var(--font-display)', letterSpacing: '-1px' }}>{totalBooks}</div>
        </div>

        {/* Fleet */}
        <div style={{ background: 'var(--card-bg)', border: '1px solid var(--border)', borderRadius: 'var(--radius-lg)', padding: '20px 22px', boxShadow: 'var(--shadow-sm)' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 7, marginBottom: 8 }}>
            <Icon name="car" size={14} color="var(--text-muted)" strokeWidth={2} />
            <span style={{ fontSize: 10, fontWeight: 700, color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '1px' }}>Fleet Size</span>
          </div>
          <div style={{ fontSize: 28, fontWeight: 900, color: 'var(--text-primary)', fontFamily: 'var(--font-display)', letterSpacing: '-1px' }}>{totalCars}</div>
        </div>

        {/* Vendors */}
        <div style={{ background: 'var(--card-bg)', border: '1px solid var(--border)', borderRadius: 'var(--radius-lg)', padding: '20px 22px', boxShadow: 'var(--shadow-sm)' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 7, marginBottom: 8 }}>
            <Icon name="building" size={14} color="var(--text-muted)" strokeWidth={2} />
            <span style={{ fontSize: 10, fontWeight: 700, color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '1px' }}>Active Vendors</span>
          </div>
          <div style={{ fontSize: 28, fontWeight: 900, color: 'var(--text-primary)', fontFamily: 'var(--font-display)', letterSpacing: '-1px' }}>{totalVend}</div>
        </div>
      </div>

      {/* ── Row 2: Secondary KPIs ─────────────────────────────────────────── */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', gap: 16, marginBottom: 24 }}>
        {secondaryCards.map(c => (
          <div key={c.label} style={{
            background: 'var(--card-bg)', border: '1px solid var(--border)',
            borderRadius: 'var(--radius-lg)', padding: '16px 18px',
            display: 'flex', alignItems: 'center', gap: 12, boxShadow: 'var(--shadow-sm)'
          }}>
            <div style={{
              width: 42, height: 42, borderRadius: 10,
              background: c.iconBg, display: 'flex', alignItems: 'center',
              justifyContent: 'center', flexShrink: 0,
            }}>
              <Icon name={c.iconName} size={20} color={c.iconColor} strokeWidth={1.75} />
            </div>
            <div>
              <div style={{ fontSize: 22, fontWeight: 800, color: c.valueColor, fontFamily: 'var(--font-display)', lineHeight: 1 }}>{c.value}</div>
              <div style={{ fontSize: 11, color: 'var(--text-muted)', fontWeight: 600, marginTop: 2 }}>{c.label}</div>
              <div style={{ fontSize: 10, color: 'var(--text-muted)', marginTop: 1 }}>{c.sub}</div>
            </div>
          </div>
        ))}
      </div>

      {/* ── Row 3: Line + Bar Charts ──────────────────────────────────────── */}
      <div style={{ display: 'grid', gridTemplateColumns: '3fr 2fr', gap: 16, marginBottom: 20 }}>

        <div className="chart-container">
          <div className="chart-header">
            <div>
              <div className="chart-title">Revenue Trend</div>
              <div style={{ fontSize: 11, color: 'var(--text-muted)', marginTop: 2 }}>Monthly gross · last {months} months</div>
            </div>
            <div style={{ textAlign: 'right' }}>
              <div style={{ fontSize: 20, fontWeight: 800, color: 'var(--primary)', fontFamily: 'var(--font-display)' }}>
                {currency(revenueData.reduce((s, d) => s + d.value, 0))}
              </div>
              <div style={{ fontSize: 10, color: 'var(--text-muted)', fontWeight: 600 }}>period total</div>
            </div>
          </div>
          <LineAreaChart data={revenueData} color="#2563EB" height={210}
            formatY={v => v >= 1e5 ? `₹${(v / 1e5).toFixed(1)}L` : v >= 1000 ? `₹${(v / 1000).toFixed(0)}k` : `₹${Math.round(v)}`}
          />
        </div>

        <div className="chart-container">
          <div className="chart-header">
            <div>
              <div className="chart-title">Booking Volume</div>
              <div style={{ fontSize: 11, color: 'var(--text-muted)', marginTop: 2 }}>Monthly count</div>
            </div>
            <div style={{ fontSize: 20, fontWeight: 800, color: '#10b981', fontFamily: 'var(--font-display)' }}>
              {bookingsData.reduce((s, d) => s + d.value, 0)}
            </div>
          </div>
          <BarChartSVG data={bookingsData} color="#10b981" height={210} />
        </div>
      </div>

      {/* ── Row 4: Donut + Summary ────────────────────────────────────────── */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16, marginBottom: 20 }}>

        <div className="chart-container">
          <div className="chart-header">
            <div className="chart-title">Booking Status Breakdown</div>
            <div style={{ fontSize: 11, color: 'var(--text-muted)', fontWeight: 600 }}>{bookings.length} total bookings</div>
          </div>
          <DonutChart data={pieData} size={172} />
        </div>

        <div className="chart-container">
          <div className="chart-header"><div className="chart-title">Platform Summary</div></div>
          <div style={{ display: 'flex', flexDirection: 'column' }}>
            {[
              { label: 'Average Booking Value', value: currency(avgBookingValue), color: 'var(--primary)' },
              { label: 'Completion Rate', value: `${completionRate}%`, color: completionRate >= 70 ? 'var(--success)' : 'var(--warning)' },
              { label: 'Active Bookings', value: activeB, color: 'var(--primary)' },
              { label: 'Total Drivers', value: totalDrivers, color: 'var(--text-primary)' },
              { label: 'Available Cars', value: availCars, color: 'var(--success)' },
              { label: 'Pending Vendor Approvals', value: pendingApp, color: pendingApp > 0 ? 'var(--danger)' : 'var(--success)' },
            ].map(({ label, value, color }, i, arr) => (
              <div key={label} style={{
                display: 'flex', justifyContent: 'space-between', alignItems: 'center',
                padding: '12px 0', borderBottom: i < arr.length - 1 ? '1px solid var(--border)' : 'none'
              }}>
                <span style={{ fontSize: 13, color: 'var(--text-muted)', fontWeight: 500 }}>{label}</span>
                <span style={{ fontSize: 14, fontWeight: 800, color, fontFamily: 'var(--font-display)' }}>{value}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ── Row 5: Top Cars + Top Vendors ────────────────────────────────── */}
      {(report?.topCars?.length > 0 || report?.topVendors?.length > 0) && (
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>

          {report?.topCars?.length > 0 && (
            <div className="chart-container">
              <div className="chart-header">
                <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                  <Icon name="car" size={16} color="var(--text-muted)" />
                  <div className="chart-title">Top Cars by Revenue</div>
                </div>
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
                {report.topCars.slice(0, 5).map((c, i) => {
                  const maxR = Math.max(...report.topCars.map(x => Number(x.revenue || 0)), 1);
                  const pct = (Number(c.revenue || 0) / maxR) * 100;
                  const barColor = i === 0 ? '#f59e0b' : i === 1 ? '#94a3b8' : i === 2 ? '#b45309' : 'var(--primary)';
                  return (
                    <div key={i}>
                      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 5, alignItems: 'center', gap: 8 }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: 7 }}>
                          <RankBadge rank={i + 1} />
                          <span style={{ fontSize: 12.5, fontWeight: 700, color: 'var(--text-primary)' }}>
                            {c.brand} {c.model}
                          </span>
                        </div>
                        <div style={{ textAlign: 'right', flexShrink: 0 }}>
                          <div style={{ fontSize: 12, fontWeight: 800, color: 'var(--success)' }}>{currency(c.revenue)}</div>
                          <div style={{ fontSize: 10, color: 'var(--text-muted)' }}>{c.bookingCount} bookings</div>
                        </div>
                      </div>
                      <div style={{ height: 6, background: 'var(--bg2)', borderRadius: 999, overflow: 'hidden' }}>
                        <div style={{ height: '100%', width: `${pct}%`, background: barColor, borderRadius: 999, transition: 'width .6s ease' }} />
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {report?.topVendors?.length > 0 && (
            <div className="chart-container">
              <div className="chart-header">
                <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                  <Icon name="building" size={16} color="var(--text-muted)" />
                  <div className="chart-title">Top Vendors by Revenue</div>
                </div>
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
                {(() => {
                  const COLS = ['#6366f1', '#8b5cf6', '#a78bfa', '#c4b5fd', '#ddd6fe'];
                  const maxR = Math.max(...report.topVendors.map(x => Number(x.revenue || 0)), 1);
                  return report.topVendors.slice(0, 5).map((v, i) => {
                    const pct = (Number(v.revenue || 0) / maxR) * 100;
                    const name = v.company_name || v.companyName || `Vendor #${v.vendorId}`;
                    return (
                      <div key={i}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 5, alignItems: 'center', gap: 8 }}>
                          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                            <div style={{ width: 8, height: 8, borderRadius: '50%', background: COLS[i], flexShrink: 0 }} />
                            <span style={{ fontSize: 12.5, fontWeight: 700, color: 'var(--text-primary)' }}>{name}</span>
                          </div>
                          <div style={{ textAlign: 'right', flexShrink: 0 }}>
                            <div style={{ fontSize: 12, fontWeight: 800, color: 'var(--success)' }}>{currency(v.revenue)}</div>
                            <div style={{ fontSize: 10, color: 'var(--text-muted)' }}>{v.bookings} bookings</div>
                          </div>
                        </div>
                        <div style={{ height: 6, background: 'var(--bg2)', borderRadius: 999, overflow: 'hidden' }}>
                          <div style={{ height: '100%', width: `${pct}%`, background: COLS[i], borderRadius: 999, transition: 'width .6s ease' }} />
                        </div>
                      </div>
                    );
                  });
                })()}
              </div>
            </div>
          )}
        </div>
      )}

    </div>
  );
}