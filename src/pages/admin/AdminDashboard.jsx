// // 
// import React, { useEffect, useState } from 'react';
// import { Loading, Alert, StatCard, BarChart } from '../../components/common/UIComponents';
// import DashboardNavbar from '../../components/layout/DashboardNavbar';

// const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

// const authFetch = (url) =>
//   fetch(url, {
//     headers: {
//       'Content-Type': 'application/json',
//       Authorization: `Bearer ${localStorage.getItem('accessToken')}`,
//     },
//   }).then(r => r.json());

// export default function ReportsPage({ onNavigate }) {
//   const [overview, setOverview] = useState(null);   // /api/admin/overview → data (flat stats)
//   const [report, setReport] = useState(null);   // /api/admin/reports/summary → data
//   const [bookings, setBookings] = useState([]);     // /api/bookings for status distribution
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState('');
//   const [period, setPeriod] = useState('6m');

//   useEffect(() => {
//     Promise.all([
//       authFetch('http://localhost:8080/api/admin/overview'),
//       authFetch('http://localhost:8080/api/admin/reports/summary'),
//       authFetch('http://localhost:8080/api/bookings?page=0&size=200'),
//     ]).then(([overRes, repRes, bookRes]) => {
//       // overview returns { data: { stats: {...}, monthlyRevenue: [...] } }
//       // OR { data: { totalUsers, totalRevenue, ... } } flat
//       if (overRes?.data?.stats) setOverview(overRes.data.stats);
//       else if (overRes?.data) setOverview(overRes.data);

//       if (repRes?.data) setReport(repRes.data);
//       if (bookRes?.data) setBookings(bookRes.data || []);
//     }).catch(e => setError(e.message))
//       .finally(() => setLoading(false));
//   }, []);

//   if (loading) return <Loading text="Building reports..." />;

//   const months = period === '12m' ? 12 : period === '3m' ? 3 : 6;
//   const now = new Date();

//   // ✅ Use backend's monthlyRevenue array [0..11] from /api/admin/reports/summary
//   const buildRevenueChart = () => {
//     return Array.from({ length: months }, (_, i) => {
//       const d = new Date(now);
//       d.setMonth(d.getMonth() - (months - 1 - i));
//       const monthIdx = d.getMonth(); // 0-based
//       const value = report?.monthlyRevenue
//         ? Number(report.monthlyRevenue[monthIdx] || 0)
//         : 0;
//       return { label: MONTHS[monthIdx], value };
//     });
//   };

//   // ✅ Use backend's monthlyBookings array [0..11]
//   const buildBookingsChart = () => {
//     return Array.from({ length: months }, (_, i) => {
//       const d = new Date(now);
//       d.setMonth(d.getMonth() - (months - 1 - i));
//       const monthIdx = d.getMonth();
//       const value = report?.monthlyBookings
//         ? Number(report.monthlyBookings[monthIdx] || 0)
//         : 0;
//       return { label: MONTHS[monthIdx], value };
//     });
//   };

//   const monthlyRevenue = buildRevenueChart();
//   const monthlyBookings = buildBookingsChart();

//   // Status distribution from bookings list
//   const statusDist = bookings.reduce((acc, b) => {
//     acc[b.status] = (acc[b.status] || 0) + 1;
//     return acc;
//   }, {});

//   const currency = (n) => `₹${Number(n || 0).toLocaleString('en-IN')}`;

//   // ✅ totalRevenue comes from overview.totalRevenue (real payment sum from backend)
//   const totalRev = overview?.totalRevenue ?? 0;
//   const totalBooks = overview?.totalBookings ?? 0;
//   const totalCars = overview?.totalCars ?? 0;
//   const totalVend = overview?.totalVendors ?? 0;
//   const completedB = overview?.completedBookings ?? 0;
//   const activeB = overview?.activeBookings ?? 0;
//   const availCars = overview?.availableCars ?? 0;
//   const pendingApp = overview?.pendingVendors ?? 0;

//   const avgBookingValue = bookings.length > 0
//     ? bookings.reduce((s, b) => s + Number(b.totalAmount || 0), 0) / bookings.length
//     : 0;
//   const completionRate = totalBooks > 0
//     ? Math.round((completedB / totalBooks) * 100)
//     : 0;

//   return (
//     <>
//       <DashboardNavbar currentPage="dashboard" onNavigate={onNavigate || (() => { })} />
//       <div className="page-container">
//         <div className="page-header">
//           <div>
//             <h1 className="page-title">Analytics & Reports</h1>
//             <p className="page-subtitle">Platform performance insights</p>
//           </div>
//           <div style={{ display: 'flex', gap: 6 }}>
//             {['3m', '6m', '12m'].map(p => (
//               <button key={p} onClick={() => setPeriod(p)}
//                 style={{ padding: '6px 14px', fontSize: 12.5, fontWeight: 700, borderRadius: 8, cursor: 'pointer', border: '1px solid var(--border2)', background: period === p ? 'var(--primary)' : 'var(--card-bg)', color: period === p ? '#fff' : 'var(--text-muted)', fontFamily: 'var(--font)', transition: 'all 0.2s' }}>
//                 {p}
//               </button>
//             ))}
//           </div>
//         </div>

//         {error && <Alert type="error">{error}</Alert>}

//         {/* KPI Cards — ✅ all from overview endpoint */}
//         <div className="grid-4" style={{ marginBottom: 24 }}>
//           <StatCard icon="💰" label="Total Revenue" value={currency(totalRev)} accent="blue" />
//           <StatCard icon="📋" label="Total Bookings" value={totalBooks} accent="green" />
//           <StatCard icon="🚘" label="Fleet Size" value={totalCars} accent="gold" />
//           <StatCard icon="🏢" label="Active Vendors" value={totalVend} accent="purple" />
//         </div>

//         {/* Charts — ✅ from /api/admin/reports/summary monthlyRevenue[]/monthlyBookings[] */}
//         <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16, marginBottom: 20 }}>
//           <div className="chart-container">
//             <div className="chart-header">
//               <div className="chart-title">Revenue Trend</div>
//               <div style={{ fontSize: 11, color: 'var(--text-muted)', fontWeight: 600 }}>Last {months} months</div>
//             </div>
//             <BarChart data={monthlyRevenue} height={180} color="var(--primary)" />
//           </div>
//           <div className="chart-container">
//             <div className="chart-header">
//               <div className="chart-title">Booking Volume</div>
//               <div style={{ fontSize: 11, color: 'var(--text-muted)', fontWeight: 600 }}>Last {months} months</div>
//             </div>
//             <BarChart data={monthlyBookings} height={180} color="var(--success)" />
//           </div>
//         </div>

//         {/* Bottom panels */}
//         <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16, marginBottom: 20 }}>
//           {/* Booking Status Distribution */}
//           <div className="chart-container">
//             <div className="chart-header"><div className="chart-title">Booking Status Distribution</div></div>
//             {Object.keys(statusDist).length === 0 ? (
//               <div style={{ textAlign: 'center', padding: 32, color: 'var(--text-muted)', fontSize: 13 }}>No bookings data</div>
//             ) : (
//               <div style={{ display: 'flex', flexDirection: 'column', gap: 10, padding: '8px 0' }}>
//                 {Object.entries(statusDist).map(([status, count]) => {
//                   const pct = bookings.length > 0 ? Math.round((count / bookings.length) * 100) : 0;
//                   const colors = { COMPLETED: 'var(--success)', ACTIVE: 'var(--primary)', PENDING: 'var(--warning)', CANCELLED: 'var(--danger)', CONFIRMED: 'var(--info)' };
//                   const c = colors[status] || 'var(--text-muted)';
//                   return (
//                     <div key={status}>
//                       <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 5 }}>
//                         <span style={{ fontSize: 12.5, fontWeight: 600, color: 'var(--text-secondary)' }}>{status}</span>
//                         <span style={{ fontSize: 12.5, fontWeight: 700 }}>{count} <span style={{ color: 'var(--text-muted)', fontSize: 11 }}>({pct}%)</span></span>
//                       </div>
//                       <div style={{ height: 7, background: 'var(--bg2)', borderRadius: 999 }}>
//                         <div style={{ height: '100%', width: `${pct}%`, background: c, borderRadius: 999, transition: 'width 0.5s ease' }} />
//                       </div>
//                     </div>
//                   );
//                 })}
//               </div>
//             )}
//           </div>

//           {/* Platform Summary */}
//           <div className="chart-container">
//             <div className="chart-header"><div className="chart-title">Platform Summary</div></div>
//             <div style={{ display: 'flex', flexDirection: 'column', gap: 14, padding: '4px 0' }}>
//               {[
//                 { label: 'Average booking value', value: currency(avgBookingValue) },
//                 { label: 'Completion rate', value: `${completionRate}%` },
//                 { label: 'Active bookings', value: activeB },
//                 { label: 'Pending vendor approvals', value: pendingApp },
//                 { label: 'Available cars', value: availCars },
//               ].map(({ label, value }) => (
//                 <div key={label} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', paddingBottom: 10, borderBottom: '1px solid var(--border)' }}>
//                   <span style={{ fontSize: 13, color: 'var(--text-muted)' }}>{label}</span>
//                   <span style={{ fontSize: 14, fontWeight: 800, color: 'var(--text-primary)', fontFamily: 'var(--font-display)' }}>{value}</span>
//                 </div>
//               ))}
//             </div>
//           </div>
//         </div>

//         {/* Top Cars & Vendors from report summary */}
//         {report?.topCars?.length > 0 && (
//           <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
//             <div className="chart-container">
//               <div className="chart-header"><div className="chart-title">Top Cars by Bookings</div></div>
//               <table style={{ width: '100%', fontSize: 13, borderCollapse: 'collapse' }}>
//                 <thead>
//                   <tr style={{ borderBottom: '1px solid var(--border)' }}>
//                     <th style={{ padding: '6px 8px', textAlign: 'left', color: 'var(--text-muted)', fontWeight: 700, fontSize: 11 }}>CAR</th>
//                     <th style={{ padding: '6px 8px', textAlign: 'center', color: 'var(--text-muted)', fontWeight: 700, fontSize: 11 }}>BOOKINGS</th>
//                     <th style={{ padding: '6px 8px', textAlign: 'right', color: 'var(--text-muted)', fontWeight: 700, fontSize: 11 }}>REVENUE</th>
//                   </tr>
//                 </thead>
//                 <tbody>
//                   {report.topCars.map((c, i) => (
//                     <tr key={i} style={{ borderBottom: '1px solid var(--border)' }}>
//                       <td style={{ padding: '8px 8px', fontWeight: 600 }}>{c.brand} {c.model}</td>
//                       <td style={{ padding: '8px 8px', textAlign: 'center' }}>{c.bookingCount}</td>
//                       <td style={{ padding: '8px 8px', textAlign: 'right', fontWeight: 700, color: 'var(--success)' }}>{currency(c.revenue)}</td>
//                     </tr>
//                   ))}
//                 </tbody>
//               </table>
//             </div>

//             {report?.topVendors?.length > 0 && (
//               <div className="chart-container">
//                 <div className="chart-header"><div className="chart-title">Top Vendors by Revenue</div></div>
//                 <table style={{ width: '100%', fontSize: 13, borderCollapse: 'collapse' }}>
//                   <thead>
//                     <tr style={{ borderBottom: '1px solid var(--border)' }}>
//                       <th style={{ padding: '6px 8px', textAlign: 'left', color: 'var(--text-muted)', fontWeight: 700, fontSize: 11 }}>COMPANY</th>
//                       <th style={{ padding: '6px 8px', textAlign: 'center', color: 'var(--text-muted)', fontWeight: 700, fontSize: 11 }}>BOOKINGS</th>
//                       <th style={{ padding: '6px 8px', textAlign: 'right', color: 'var(--text-muted)', fontWeight: 700, fontSize: 11 }}>REVENUE</th>
//                     </tr>
//                   </thead>
//                   <tbody>
//                     {report.topVendors.map((v, i) => (
//                       <tr key={i} style={{ borderBottom: '1px solid var(--border)' }}>
//                         <td style={{ padding: '8px 8px', fontWeight: 600 }}>{v.company_name || v.companyName}</td>
//                         <td style={{ padding: '8px 8px', textAlign: 'center' }}>{v.bookings}</td>
//                         <td style={{ padding: '8px 8px', textAlign: 'right', fontWeight: 700, color: 'var(--success)' }}>{currency(v.revenue)}</td>
//                       </tr>
//                     ))}
//                   </tbody>
//                 </table>
//               </div>
//             )}
//           </div>
//         )}
//       </div>
//     </>
//   );
// }

import React, { useEffect, useState } from 'react';
import { Loading, Alert, StatCard, BarChart } from '../../components/common/UIComponents';

const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

const authFetch = (url) =>
  fetch(url, {
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${localStorage.getItem('accessToken')}`,
    },
  }).then(r => r.json());

export default function ReportsPage({ onNavigate }) {
  const [overview, setOverview] = useState(null);   // /api/admin/overview → data (flat stats)
  const [report, setReport] = useState(null);   // /api/admin/reports/summary → data
  const [bookings, setBookings] = useState([]);     // /api/bookings for status distribution
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [period, setPeriod] = useState('6m');

  useEffect(() => {
    Promise.all([
      authFetch('http://localhost:8080/api/admin/overview'),
      authFetch('http://localhost:8080/api/admin/reports/summary'),
      authFetch('http://localhost:8080/api/bookings?page=0&size=200'),
    ]).then(([overRes, repRes, bookRes]) => {
      // overview returns { data: { stats: {...}, monthlyRevenue: [...] } }
      // OR { data: { totalUsers, totalRevenue, ... } } flat
      if (overRes?.data?.stats) setOverview(overRes.data.stats);
      else if (overRes?.data) setOverview(overRes.data);

      if (repRes?.data) setReport(repRes.data);
      if (bookRes?.data) setBookings(bookRes.data || []);
    }).catch(e => setError(e.message))
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <Loading text="Building reports..." />;

  const months = period === '12m' ? 12 : period === '3m' ? 3 : 6;
  const now = new Date();

  // ✅ Use backend's monthlyRevenue array [0..11] from /api/admin/reports/summary
  const buildRevenueChart = () => {
    return Array.from({ length: months }, (_, i) => {
      const d = new Date(now);
      d.setMonth(d.getMonth() - (months - 1 - i));
      const monthIdx = d.getMonth(); // 0-based
      const value = report?.monthlyRevenue
        ? Number(report.monthlyRevenue[monthIdx] || 0)
        : 0;
      return { label: MONTHS[monthIdx], value };
    });
  };

  // ✅ Use backend's monthlyBookings array [0..11]
  const buildBookingsChart = () => {
    return Array.from({ length: months }, (_, i) => {
      const d = new Date(now);
      d.setMonth(d.getMonth() - (months - 1 - i));
      const monthIdx = d.getMonth();
      const value = report?.monthlyBookings
        ? Number(report.monthlyBookings[monthIdx] || 0)
        : 0;
      return { label: MONTHS[monthIdx], value };
    });
  };

  const monthlyRevenue = buildRevenueChart();
  const monthlyBookings = buildBookingsChart();

  // Status distribution from bookings list
  const statusDist = bookings.reduce((acc, b) => {
    acc[b.status] = (acc[b.status] || 0) + 1;
    return acc;
  }, {});

  const currency = (n) => `₹${Number(n || 0).toLocaleString('en-IN')}`;

  // ✅ totalRevenue comes from overview.totalRevenue (real payment sum from backend)
  const totalRev = overview?.totalRevenue ?? 0;
  const totalBooks = overview?.totalBookings ?? 0;
  const totalCars = overview?.totalCars ?? 0;
  const totalVend = overview?.totalVendors ?? 0;
  const completedB = overview?.completedBookings ?? 0;
  const activeB = overview?.activeBookings ?? 0;
  const availCars = overview?.availableCars ?? 0;
  const pendingApp = overview?.pendingVendors ?? 0;

  const avgBookingValue = bookings.length > 0
    ? bookings.reduce((s, b) => s + Number(b.totalAmount || 0), 0) / bookings.length
    : 0;
  const completionRate = totalBooks > 0
    ? Math.round((completedB / totalBooks) * 100)
    : 0;

  return (
    <div className="page-container">
      <div className="page-header">
        <div>
          <h1 className="page-title">Analytics & Reports</h1>
          <p className="page-subtitle">Platform performance insights</p>
        </div>
        <div style={{ display: 'flex', gap: 6 }}>
          {['3m', '6m', '12m'].map(p => (
            <button key={p} onClick={() => setPeriod(p)}
              style={{ padding: '6px 14px', fontSize: 12.5, fontWeight: 700, borderRadius: 8, cursor: 'pointer', border: '1px solid var(--border2)', background: period === p ? 'var(--primary)' : 'var(--card-bg)', color: period === p ? '#fff' : 'var(--text-muted)', fontFamily: 'var(--font)', transition: 'all 0.2s' }}>
              {p}
            </button>
          ))}
        </div>
      </div>

      {error && <Alert type="error">{error}</Alert>}

      {/* KPI Cards — ✅ all from overview endpoint */}
      <div className="grid-4" style={{ marginBottom: 24 }}>
        <StatCard icon="💰" label="Total Revenue" value={currency(totalRev)} accent="blue" />
        <StatCard icon="📋" label="Total Bookings" value={totalBooks} accent="green" />
        <StatCard icon="🚘" label="Fleet Size" value={totalCars} accent="gold" />
        <StatCard icon="🏢" label="Active Vendors" value={totalVend} accent="purple" />
      </div>

      {/* Charts — ✅ from /api/admin/reports/summary monthlyRevenue[]/monthlyBookings[] */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16, marginBottom: 20 }}>
        <div className="chart-container">
          <div className="chart-header">
            <div className="chart-title">Revenue Trend</div>
            <div style={{ fontSize: 11, color: 'var(--text-muted)', fontWeight: 600 }}>Last {months} months</div>
          </div>
          <BarChart data={monthlyRevenue} height={180} color="var(--primary)" />
        </div>
        <div className="chart-container">
          <div className="chart-header">
            <div className="chart-title">Booking Volume</div>
            <div style={{ fontSize: 11, color: 'var(--text-muted)', fontWeight: 600 }}>Last {months} months</div>
          </div>
          <BarChart data={monthlyBookings} height={180} color="var(--success)" />
        </div>
      </div>

      {/* Bottom panels */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16, marginBottom: 20 }}>
        {/* Booking Status Distribution */}
        <div className="chart-container">
          <div className="chart-header"><div className="chart-title">Booking Status Distribution</div></div>
          {Object.keys(statusDist).length === 0 ? (
            <div style={{ textAlign: 'center', padding: 32, color: 'var(--text-muted)', fontSize: 13 }}>No bookings data</div>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10, padding: '8px 0' }}>
              {Object.entries(statusDist).map(([status, count]) => {
                const pct = bookings.length > 0 ? Math.round((count / bookings.length) * 100) : 0;
                const colors = { COMPLETED: 'var(--success)', ACTIVE: 'var(--primary)', PENDING: 'var(--warning)', CANCELLED: 'var(--danger)', CONFIRMED: 'var(--info)' };
                const c = colors[status] || 'var(--text-muted)';
                return (
                  <div key={status}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 5 }}>
                      <span style={{ fontSize: 12.5, fontWeight: 600, color: 'var(--text-secondary)' }}>{status}</span>
                      <span style={{ fontSize: 12.5, fontWeight: 700 }}>{count} <span style={{ color: 'var(--text-muted)', fontSize: 11 }}>({pct}%)</span></span>
                    </div>
                    <div style={{ height: 7, background: 'var(--bg2)', borderRadius: 999 }}>
                      <div style={{ height: '100%', width: `${pct}%`, background: c, borderRadius: 999, transition: 'width 0.5s ease' }} />
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>

        {/* Platform Summary */}
        <div className="chart-container">
          <div className="chart-header"><div className="chart-title">Platform Summary</div></div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 14, padding: '4px 0' }}>
            {[
              { label: 'Average booking value', value: currency(avgBookingValue) },
              { label: 'Completion rate', value: `${completionRate}%` },
              { label: 'Active bookings', value: activeB },
              { label: 'Pending vendor approvals', value: pendingApp },
              { label: 'Available cars', value: availCars },
            ].map(({ label, value }) => (
              <div key={label} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', paddingBottom: 10, borderBottom: '1px solid var(--border)' }}>
                <span style={{ fontSize: 13, color: 'var(--text-muted)' }}>{label}</span>
                <span style={{ fontSize: 14, fontWeight: 800, color: 'var(--text-primary)', fontFamily: 'var(--font-display)' }}>{value}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Top Cars & Vendors from report summary */}
      {report?.topCars?.length > 0 && (
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
          <div className="chart-container">
            <div className="chart-header"><div className="chart-title">Top Cars by Bookings</div></div>
            <table style={{ width: '100%', fontSize: 13, borderCollapse: 'collapse' }}>
              <thead>
                <tr style={{ borderBottom: '1px solid var(--border)' }}>
                  <th style={{ padding: '6px 8px', textAlign: 'left', color: 'var(--text-muted)', fontWeight: 700, fontSize: 11 }}>CAR</th>
                  <th style={{ padding: '6px 8px', textAlign: 'center', color: 'var(--text-muted)', fontWeight: 700, fontSize: 11 }}>BOOKINGS</th>
                  <th style={{ padding: '6px 8px', textAlign: 'right', color: 'var(--text-muted)', fontWeight: 700, fontSize: 11 }}>REVENUE</th>
                </tr>
              </thead>
              <tbody>
                {report.topCars.map((c, i) => (
                  <tr key={i} style={{ borderBottom: '1px solid var(--border)' }}>
                    <td style={{ padding: '8px 8px', fontWeight: 600 }}>{c.brand} {c.model}</td>
                    <td style={{ padding: '8px 8px', textAlign: 'center' }}>{c.bookingCount}</td>
                    <td style={{ padding: '8px 8px', textAlign: 'right', fontWeight: 700, color: 'var(--success)' }}>{currency(c.revenue)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {report?.topVendors?.length > 0 && (
            <div className="chart-container">
              <div className="chart-header"><div className="chart-title">Top Vendors by Revenue</div></div>
              <table style={{ width: '100%', fontSize: 13, borderCollapse: 'collapse' }}>
                <thead>
                  <tr style={{ borderBottom: '1px solid var(--border)' }}>
                    <th style={{ padding: '6px 8px', textAlign: 'left', color: 'var(--text-muted)', fontWeight: 700, fontSize: 11 }}>COMPANY</th>
                    <th style={{ padding: '6px 8px', textAlign: 'center', color: 'var(--text-muted)', fontWeight: 700, fontSize: 11 }}>BOOKINGS</th>
                    <th style={{ padding: '6px 8px', textAlign: 'right', color: 'var(--text-muted)', fontWeight: 700, fontSize: 11 }}>REVENUE</th>
                  </tr>
                </thead>
                <tbody>
                  {report.topVendors.map((v, i) => (
                    <tr key={i} style={{ borderBottom: '1px solid var(--border)' }}>
                      <td style={{ padding: '8px 8px', fontWeight: 600 }}>{v.company_name || v.companyName}</td>
                      <td style={{ padding: '8px 8px', textAlign: 'center' }}>{v.bookings}</td>
                      <td style={{ padding: '8px 8px', textAlign: 'right', fontWeight: 700, color: 'var(--success)' }}>{currency(v.revenue)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      )}
    </div>
  );
}