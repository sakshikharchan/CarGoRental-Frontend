import React, { useEffect, useState } from 'react';
import { Loading, Alert } from '../../components/common/UIComponents';

const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
const currency = (n) => `₹${Number(n || 0).toLocaleString('en-IN')}`;
const authH = () => ({ 'Content-Type': 'application/json', Authorization: `Bearer ${localStorage.getItem('accessToken')}` });

/* ════════════════════════ CHART LIBRARY ═════════════════════════════════ */

function LineAreaChart({ data, color = '#2563EB', height = 220, formatY, label2 }) {
  const [tip, setTip] = useState(null);
  if (!data?.length || data.every(d => d.value === 0)) return <ChartEmpty />;
  const W = 640, PAD = { top: 24, right: 20, bottom: 36, left: 62 };
  const iW = W - PAD.left - PAD.right, iH = height - PAD.top - PAD.bottom;
  const vals = data.map(d => d.value), maxV = Math.max(...vals, 1);
  const xStep = iW / (data.length - 1 || 1);
  const pts = data.map((d, i) => ({ ...d, x: PAD.left + i * xStep, y: PAD.top + iH - (d.value / maxV) * iH }));
  const line = pts.map((p, i) => `${i ? 'L' : 'M'}${p.x.toFixed(1)},${p.y.toFixed(1)}`).join(' ');
  const area = `${line} L${pts.at(-1).x},${PAD.top + iH} L${pts[0].x},${PAD.top + iH} Z`;
  const gid = `g${color.replace(/\W/g, '')}${height}`;
  const yVals = [0, .25, .5, .75, 1].map(t => ({ y: PAD.top + iH * (1 - t), v: maxV * t }));

  return (
    <div style={{ position: 'relative' }}>
      <svg viewBox={`0 0 ${W} ${height}`} style={{ width: '100%', height, overflow: 'visible' }}>
        <defs>
          <linearGradient id={gid} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor={color} stopOpacity=".18" />
            <stop offset="100%" stopColor={color} stopOpacity="0" />
          </linearGradient>
        </defs>
        {yVals.map(({ y, v }, i) => (
          <g key={i}>
            <line x1={PAD.left} y1={y} x2={W - PAD.right} y2={y} stroke="var(--border)" strokeWidth="1" strokeDasharray="4,3" />
            <text x={PAD.left - 6} y={y + 4} textAnchor="end" fontSize="10" fill="var(--text-muted)" fontFamily="var(--font)">
              {formatY ? formatY(v) : v >= 1e5 ? `₹${(v / 1e5).toFixed(1)}L` : v >= 1000 ? `₹${(v / 1000).toFixed(0)}k` : Math.round(v)}
            </text>
          </g>
        ))}
        <path d={area} fill={`url(#${gid})`} />
        <path d={line} fill="none" stroke={color} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
        {pts.map((p, i) => (
          <g key={i} style={{ cursor: 'pointer' }} onMouseEnter={() => setTip(p)} onMouseLeave={() => setTip(null)}>
            <circle cx={p.x} cy={p.y} r="14" fill="transparent" />
            <circle cx={p.x} cy={p.y} r={tip?.label === p.label ? 5 : 3.5} fill={color} stroke="#fff" strokeWidth="2" style={{ transition: 'r .1s' }} />
            <text x={p.x} y={height - 7} textAnchor="middle" fontSize="10" fill="var(--text-muted)" fontFamily="var(--font)">{p.label}</text>
          </g>
        ))}
      </svg>
      {tip && (
        <div style={{
          position: 'absolute', pointerEvents: 'none', zIndex: 20,
          left: `${(tip.x / W) * 100}%`, top: `${((tip.y - 16) / height) * 100}%`,
          transform: 'translate(-50%,-100%)',
          background: 'var(--text-primary)', color: '#fff',
          padding: '7px 13px', borderRadius: 9, fontSize: 12, fontWeight: 700,
          whiteSpace: 'nowrap', boxShadow: '0 6px 20px rgba(0,0,0,.25)',
        }}>
          <div style={{ fontSize: 10, color: 'rgba(255,255,255,.5)', marginBottom: 3 }}>{tip.label}</div>
          {formatY ? formatY(tip.value) : tip.value}
          {label2 && <div style={{ fontSize: 10, color: 'rgba(255,255,255,.5)', marginTop: 2 }}>{label2}</div>}
        </div>
      )}
    </div>
  );
}

function BarChartSVG({ data, color = '#10b981', height = 200, horizontal = false }) {
  const [hov, setHov] = useState(null);
  if (!data?.length) return <ChartEmpty />;

  if (horizontal) {
    const maxV = Math.max(...data.map(d => d.value), 1);
    return (
      <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
        {data.map((d, i) => (
          <div key={i} onMouseEnter={() => setHov(i)} onMouseLeave={() => setHov(null)}
            style={{ display: 'flex', alignItems: 'center', gap: 10, cursor: 'default' }}>
            <div style={{ width: 90, fontSize: 12, fontWeight: 600, color: 'var(--text-secondary)', textAlign: 'right', flexShrink: 0, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
              {d.label}
            </div>
            <div style={{ flex: 1, height: 20, background: 'var(--bg2)', borderRadius: 5, overflow: 'hidden', position: 'relative' }}>
              <div style={{ height: '100%', width: `${(d.value / maxV) * 100}%`, background: hov === i ? color : `${color}cc`, borderRadius: 5, transition: 'width .5s ease, background .15s' }} />
            </div>
            <div style={{ width: 64, fontSize: 12, fontWeight: 800, color: hov === i ? color : 'var(--text-primary)', textAlign: 'right', flexShrink: 0, fontFamily: 'var(--font-display)', transition: 'color .15s' }}>
              {typeof d.value === 'number' && d.value > 1000 ? currency(d.value) : d.value}
            </div>
          </div>
        ))}
      </div>
    );
  }

  const W = 600, PAD = { top: 20, right: 16, bottom: 36, left: 46 };
  const iW = W - PAD.left - PAD.right, iH = height - PAD.top - PAD.bottom;
  const maxV = Math.max(...data.map(d => d.value), 1);
  const slotW = iW / data.length, barW = slotW * .58;
  const yVals = [0, .25, .5, .75, 1].map(t => ({ y: PAD.top + iH * (1 - t), v: Math.round(maxV * t) }));

  return (
    <svg viewBox={`0 0 ${W} ${height}`} style={{ width: '100%', height, overflow: 'visible' }}>
      {yVals.map(({ y, v }, i) => (
        <g key={i}>
          <line x1={PAD.left} y1={y} x2={W - PAD.right} y2={y} stroke="var(--border)" strokeWidth="1" strokeDasharray="4,3" />
          <text x={PAD.left - 4} y={y + 4} textAnchor="end" fontSize="10" fill="var(--text-muted)" fontFamily="var(--font)">{v}</text>
        </g>
      ))}
      {data.map((d, i) => {
        const bH = Math.max((d.value / maxV) * iH, d.value > 0 ? 3 : 0);
        const x = PAD.left + i * slotW + (slotW - barW) / 2;
        const y = PAD.top + iH - bH;
        return (
          <g key={i} onMouseEnter={() => setHov(i)} onMouseLeave={() => setHov(null)} style={{ cursor: 'pointer' }}>
            <rect x={x} y={y} width={barW} height={bH} rx="4"
              fill={hov === i ? color : `${color}99`} style={{ transition: 'fill .15s' }} />
            {hov === i && d.value > 0 && (
              <text x={x + barW / 2} y={y - 5} textAnchor="middle" fontSize="10" fontWeight="700" fill={color} fontFamily="var(--font)">{d.value}</text>
            )}
            <text x={x + barW / 2} y={height - 7} textAnchor="middle" fontSize="10" fill="var(--text-muted)" fontFamily="var(--font)">{d.label}</text>
          </g>
        );
      })}
    </svg>
  );
}

function DonutChart({ data, size = 200 }) {
  const [hov, setHov] = useState(null);
  if (!data?.length) return <ChartEmpty />;
  const total = data.reduce((s, d) => s + d.value, 0) || 1;
  const cx = size / 2, cy = size / 2, R = size * .40, r = size * .24;
  let angle = -Math.PI / 2;
  const slices = data.map((d, i) => {
    const sw = (d.value / total) * Math.PI * 2, mid = angle + sw / 2;
    const x1 = cx + R * Math.cos(angle), y1 = cy + R * Math.sin(angle);
    const x2 = cx + R * Math.cos(angle + sw), y2 = cy + R * Math.sin(angle + sw);
    const xi1 = cx + r * Math.cos(angle), yi1 = cy + r * Math.sin(angle);
    const xi2 = cx + r * Math.cos(angle + sw), yi2 = cy + r * Math.sin(angle + sw);
    const lg = sw > Math.PI ? 1 : 0;
    const path = `M${x1},${y1} A${R},${R},0,${lg},1,${x2},${y2} L${xi2},${yi2} A${r},${r},0,${lg},0,${xi1},${yi1} Z`;
    angle += sw;
    return { ...d, path, mid, pct: Math.round((d.value / total) * 100) };
  });
  const hs = hov !== null ? slices[hov] : null;
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 24, flexWrap: 'wrap' }}>
      <svg width={size} height={size} style={{ flexShrink: 0 }}>
        {slices.map((s, i) => (
          <path key={i} d={s.path} fill={s.color}
            transform={hov === i ? `translate(${(Math.cos(s.mid) * 6).toFixed(1)},${(Math.sin(s.mid) * 6).toFixed(1)})` : ''}
            style={{ cursor: 'pointer', transition: 'transform .18s', filter: hov === i ? `drop-shadow(0 3px 8px ${s.color}55)` : '' }}
            onMouseEnter={() => setHov(i)} onMouseLeave={() => setHov(null)} />
        ))}
        <circle cx={cx} cy={cy} r={r - 2} fill="var(--card-bg)" />
        <text x={cx} y={cy - 8} textAnchor="middle" fontSize="18" fontWeight="800"
          fill={hs ? hs.color : 'var(--text-primary)'} fontFamily="var(--font-display)">
          {hs ? `${hs.pct}%` : total}
        </text>
        <text x={cx} y={cy + 10} textAnchor="middle" fontSize="9" fill="var(--text-muted)" fontFamily="var(--font)">
          {hs ? hs.label : 'TOTAL'}
        </text>
      </svg>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 9, flex: 1, minWidth: 120 }}>
        {slices.map((s, i) => (
          <div key={i} onMouseEnter={() => setHov(i)} onMouseLeave={() => setHov(null)}
            style={{
              display: 'flex', alignItems: 'center', gap: 8, cursor: 'pointer',
              opacity: hov !== null && hov !== i ? .45 : 1, transition: 'opacity .15s'
            }}>
            <div style={{ width: 9, height: 9, borderRadius: '50%', background: s.color, flexShrink: 0 }} />
            <span style={{ fontSize: 12.5, color: 'var(--text-secondary)', fontWeight: 600, flex: 1 }}>{s.label}</span>
            <span style={{ fontSize: 13, fontWeight: 800, color: 'var(--text-primary)', fontFamily: 'var(--font-display)' }}>{s.value}</span>
            <span style={{ fontSize: 11, color: 'var(--text-muted)', minWidth: 32, textAlign: 'right' }}>{s.pct}%</span>
          </div>
        ))}
      </div>
    </div>
  );
}

function ChartEmpty() {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', minHeight: 120, color: 'var(--text-muted)', gap: 8 }}>
      <span style={{ fontSize: 28, opacity: .25 }}>📊</span>
      <span style={{ fontSize: 12 }}>No data yet for this period</span>
    </div>
  );
}

/* ════════════════════════ MAIN PAGE ═════════════════════════════════════ */
export default function ReportsPage() {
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

  if (loading) return <Loading text="Building analytics..." />;

  const months = period === '12m' ? 12 : period === '3m' ? 3 : 6;
  const now = new Date();

  const buildMonthly = arr => Array.from({ length: months }, (_, i) => {
    const d = new Date(now); d.setMonth(d.getMonth() - (months - 1 - i));
    return { label: MONTHS[d.getMonth()], value: Number(arr?.[d.getMonth()] || 0) };
  });

  const revenueData = buildMonthly(report?.monthlyRevenue);
  const bookingsData = buildMonthly(report?.monthlyBookings);

  /* Booking status pie */
  const STATUS_COLORS = { COMPLETED: '#10b981', ACTIVE: '#3b82f6', CONFIRMED: '#6366f1', PENDING: '#f59e0b', CANCELLED: '#ef4444' };
  const statusMap = bookings.reduce((a, b) => ({ ...a, [b.status]: (a[b.status] || 0) + 1 }), {});
  const pieData = Object.entries(statusMap).map(([label, value]) => ({ label, value, color: STATUS_COLORS[label] || '#94a3b8' })).sort((a, b) => b.value - a.value);

  /* Payment method distribution */
  const payMap = bookings.reduce((a, b) => { const m = b.paymentMethod || 'Unknown'; return { ...a, [m]: (a[m] || 0) + 1 }; }, {});
  const PAY_COLORS = { 'CASH': '#10b981', 'ONLINE': '#6366f1', 'UPI': '#f59e0b', 'CARD': '#3b82f6', 'Unknown': '#94a3b8' };
  const payPieData = Object.entries(payMap).map(([label, value]) => ({ label, value, color: PAY_COLORS[label] || '#94a3b8' }));

  /* Revenue vs bookings combined data */
  const combinedData = revenueData.map((d, i) => ({ label: d.label, revenue: d.value, bookings: bookingsData[i]?.value || 0 }));

  /* KPIs */
  const totalRev = overview?.totalRevenue ?? 0;
  const totalBooks = overview?.totalBookings ?? 0;
  const totalCars = overview?.totalCars ?? 0;
  const totalVend = overview?.totalVendors ?? 0;
  const completedB = overview?.completedBookings ?? 0;
  const activeB = overview?.activeBookings ?? 0;
  const availCars = overview?.availableCars ?? 0;
  const pendingApp = overview?.pendingVendors ?? 0;
  const completionRate = totalBooks > 0 ? Math.round((completedB / totalBooks) * 100) : 0;
  const avgVal = bookings.length > 0 ? bookings.reduce((s, b) => s + Number(b.totalAmount || 0), 0) / bookings.length : 0;

  /* MoM delta */
  const curIdx = now.getMonth(), prevIdx = curIdx === 0 ? 11 : curIdx - 1;
  const curRev = Number(report?.monthlyRevenue?.[curIdx] || 0);
  const prvRev = Number(report?.monthlyRevenue?.[prevIdx] || 0);
  const revDelta = prvRev > 0 ? Math.round(((curRev - prvRev) / prvRev) * 100) : null;
  const curBook = Number(report?.monthlyBookings?.[curIdx] || 0);
  const prvBook = Number(report?.monthlyBookings?.[prevIdx] || 0);
  const bookDelta = prvBook > 0 ? Math.round(((curBook - prvBook) / prvBook) * 100) : null;

  return (
    <div className="page-container">

      {/* Header */}
      <div className="page-header">
        <div>
          <h1 className="page-title">Analytics & Reports</h1>
          <p className="page-subtitle">Platform performance — deep insights across all metrics</p>
        </div>
        <div style={{ display: 'flex', gap: 4, background: 'var(--bg2)', borderRadius: 10, padding: 4, border: '1px solid var(--border)' }}>
          {['3m', '6m', '12m'].map(p => (
            <button key={p} onClick={() => setPeriod(p)} style={{
              padding: '6px 16px', fontSize: 12, fontWeight: 700, borderRadius: 7, cursor: 'pointer',
              border: 'none', fontFamily: 'var(--font)', transition: 'all .15s',
              background: period === p ? 'var(--primary)' : 'transparent',
              color: period === p ? '#fff' : 'var(--text-muted)',
              boxShadow: period === p ? '0 2px 8px rgba(37,99,235,.3)' : 'none',
            }}>{p}</button>
          ))}
        </div>
      </div>

      {error && <Alert type="error">{error}</Alert>}

      {/* KPI row */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', gap: 16, marginBottom: 24 }}>
        {[
          { label: 'Total Revenue', value: currency(totalRev), sub: revDelta !== null ? `${revDelta >= 0 ? '↑' : '↓'} ${Math.abs(revDelta)}% MoM` : null, subUp: revDelta >= 0, color: 'var(--primary)', bg: 'var(--primary-light)', icon: '💰' },
          { label: 'Total Bookings', value: totalBooks, sub: bookDelta !== null ? `${bookDelta >= 0 ? '↑' : '↓'} ${Math.abs(bookDelta)}% MoM` : null, subUp: bookDelta >= 0, color: 'var(--success)', bg: 'var(--success-light)', icon: '📋' },
          { label: 'Completion Rate', value: `${completionRate}%`, sub: `${completedB} completed`, subUp: completionRate >= 70, color: completionRate >= 70 ? 'var(--success)' : 'var(--warning)', bg: completionRate >= 70 ? 'var(--success-light)' : 'var(--warning-light)', icon: '✅' },
          { label: 'Avg Booking Value', value: currency(avgVal), sub: `${bookings.length} bookings`, subUp: true, color: 'var(--secondary)', bg: 'var(--secondary-light)', icon: '💎' },
        ].map(c => (
          <div key={c.label} style={{ background: 'var(--card-bg)', border: '1px solid var(--border)', borderRadius: 'var(--radius-lg)', padding: '18px 20px', boxShadow: 'var(--shadow-sm)', position: 'relative', overflow: 'hidden' }}>
            <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: 3, background: c.color, borderRadius: 'var(--radius-lg) var(--radius-lg) 0 0' }} />
            <div style={{ display: 'flex', alignItems: 'flex-start', gap: 12, marginTop: 4 }}>
              <div style={{ width: 42, height: 42, borderRadius: 10, background: c.bg, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 20, flexShrink: 0 }}>{c.icon}</div>
              <div style={{ flex: 1 }}>
                <div style={{ fontSize: 10, color: 'var(--text-muted)', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '.8px', marginBottom: 4 }}>{c.label}</div>
                <div style={{ fontSize: 20, fontWeight: 800, color: 'var(--text-primary)', fontFamily: 'var(--font-display)', lineHeight: 1.1 }}>{c.value}</div>
                {c.sub && <div style={{ fontSize: 11, marginTop: 4, fontWeight: 700, color: c.subUp ? 'var(--success)' : 'var(--danger)' }}>{c.sub}</div>}
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Revenue Line Chart — full width */}
      <div className="chart-container" style={{ marginBottom: 20 }}>
        <div className="chart-header">
          <div>
            <div className="chart-title">Revenue Trend</div>
            <div style={{ fontSize: 11, color: 'var(--text-muted)', marginTop: 2 }}>Monthly gross revenue · last {months} months</div>
          </div>
          <div style={{ display: 'flex', gap: 20, alignItems: 'center' }}>
            <div style={{ textAlign: 'right' }}>
              <div style={{ fontSize: 18, fontWeight: 800, color: 'var(--primary)', fontFamily: 'var(--font-display)' }}>
                {currency(revenueData.reduce((s, d) => s + d.value, 0))}
              </div>
              <div style={{ fontSize: 10, color: 'var(--text-muted)', fontWeight: 600 }}>period total</div>
            </div>
          </div>
        </div>
        <LineAreaChart data={revenueData} color="#2563EB" height={240}
          formatY={v => v >= 1e5 ? `₹${(v / 1e5).toFixed(1)}L` : v >= 1000 ? `₹${(v / 1000).toFixed(0)}k` : `₹${Math.round(v)}`}
        />
      </div>

      {/* Bar + Donut side by side */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16, marginBottom: 20 }}>

        <div className="chart-container">
          <div className="chart-header">
            <div className="chart-title">Booking Volume</div>
            <div style={{ fontSize: 18, fontWeight: 800, color: '#10b981', fontFamily: 'var(--font-display)' }}>
              {bookingsData.reduce((s, d) => s + d.value, 0)}
            </div>
          </div>
          <BarChartSVG data={bookingsData} color="#10b981" height={220} />
        </div>

        <div className="chart-container">
          <div className="chart-header">
            <div className="chart-title">Booking Status Distribution</div>
            <div style={{ fontSize: 11, color: 'var(--text-muted)', fontWeight: 600 }}>{bookings.length} total</div>
          </div>
          <DonutChart data={pieData} size={180} />
        </div>
      </div>

      {/* Payment method donut + Platform summary */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16, marginBottom: 20 }}>

        <div className="chart-container">
          <div className="chart-header">
            <div className="chart-title">Payment Methods</div>
            <div style={{ fontSize: 11, color: 'var(--text-muted)', fontWeight: 600 }}>by booking count</div>
          </div>
          {payPieData.length > 0 ? <DonutChart data={payPieData} size={180} /> : <ChartEmpty />}
        </div>

        <div className="chart-container">
          <div className="chart-header"><div className="chart-title">Platform Metrics</div></div>
          <div style={{ display: 'flex', flexDirection: 'column' }}>
            {[
              { label: 'Total Cars', value: totalCars, color: 'var(--primary)' },
              { label: 'Available Cars', value: availCars, color: 'var(--success)' },
              { label: 'Active Vendors', value: totalVend, color: 'var(--secondary)' },
              { label: 'Pending Approvals', value: pendingApp, color: pendingApp > 0 ? 'var(--danger)' : 'var(--success)' },
              { label: 'Active Bookings Now', value: activeB, color: 'var(--primary)' },
              { label: 'Completion Rate', value: `${completionRate}%`, color: completionRate >= 70 ? 'var(--success)' : 'var(--warning)' },
              { label: 'Avg Booking Value', value: currency(avgVal), color: 'var(--secondary)' },
            ].map(({ label, value, color }, i, arr) => (
              <div key={label} style={{
                display: 'flex', justifyContent: 'space-between', alignItems: 'center',
                padding: '11px 0', borderBottom: i < arr.length - 1 ? '1px solid var(--border)' : 'none'
              }}>
                <span style={{ fontSize: 13, color: 'var(--text-muted)', fontWeight: 500 }}>{label}</span>
                <span style={{ fontSize: 14, fontWeight: 800, color, fontFamily: 'var(--font-display)' }}>{value}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Top Cars + Top Vendors horizontal bars */}
      {(report?.topCars?.length > 0 || report?.topVendors?.length > 0) && (
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>

          {report?.topCars?.length > 0 && (
            <div className="chart-container">
              <div className="chart-header">
                <div className="chart-title">🚘 Top Cars by Revenue</div>
                <div style={{ fontSize: 11, color: 'var(--text-muted)', fontWeight: 600 }}>best performing fleet</div>
              </div>
              <BarChartSVG horizontal
                data={report.topCars.slice(0, 6).map(c => ({
                  label: `${c.brand} ${c.model}`.slice(0, 14),
                  value: Number(c.revenue || 0),
                  sub: `${c.bookingCount} trips`,
                }))}
                color="#f59e0b" height={200}
              />
            </div>
          )}

          {report?.topVendors?.length > 0 && (
            <div className="chart-container">
              <div className="chart-header">
                <div className="chart-title">🏢 Top Vendors by Revenue</div>
                <div style={{ fontSize: 11, color: 'var(--text-muted)', fontWeight: 600 }}>highest earners</div>
              </div>
              <BarChartSVG horizontal
                data={report.topVendors.slice(0, 6).map(v => ({
                  label: (v.company_name || v.companyName || `Vendor#${v.vendorId}`).slice(0, 14),
                  value: Number(v.revenue || 0),
                }))}
                color="#6366f1" height={200}
              />
            </div>
          )}
        </div>
      )}
    </div>
  );
}