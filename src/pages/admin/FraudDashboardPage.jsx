import React, { useEffect, useState } from 'react';
import { adminExtAPI } from '../../services/api';
import { Loading, Alert } from '../../components/common/UIComponents';

const fmt = (d) => d ? new Date(d).toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' }) : '—';
const currency = (n) => `₹${Number(n || 0).toLocaleString('en-IN')}`;

const RISK_STYLE = {
    HIGH: { bg: '#fee2e2', color: '#dc2626', border: '#fca5a5', dot: '#ef4444', label: '🔴 High' },
    MEDIUM: { bg: '#fef3c7', color: '#d97706', border: '#fcd34d', dot: '#f59e0b', label: '🟡 Medium' },
    LOW: { bg: '#d1fae5', color: '#059669', border: '#6ee7b7', dot: '#10b981', label: '🟢 Low' },
};

function RiskBadge({ risk }) {
    const s = RISK_STYLE[risk?.toUpperCase()] || RISK_STYLE.MEDIUM;
    return (
        <span style={{
            background: s.bg, color: s.color, border: `1px solid ${s.border}`,
            padding: '3px 10px', borderRadius: 20, fontSize: 11, fontWeight: 700,
            display: 'inline-flex', alignItems: 'center', gap: 5,
        }}>
            <span style={{ width: 6, height: 6, borderRadius: '50%', background: s.dot, flexShrink: 0 }} />
            {s.label}
        </span>
    );
}

export default function FraudDashboardPage() {
    const [suspicious, setSuspicious] = useState([]);
    const [paymentFails, setPaymentFails] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');
    const [activeTab, setActiveTab] = useState('suspicious');

    useEffect(() => {
        setLoading(true); setError('');
        Promise.all([
            adminExtAPI.getSuspiciousUsers(),
            adminExtAPI.getPaymentFailures(),
        ]).then(([sRes, pRes]) => {
            const sList = Array.isArray(sRes?.data) ? sRes.data : Array.isArray(sRes) ? sRes : [];
            const pList = Array.isArray(pRes?.data) ? pRes.data : Array.isArray(pRes) ? pRes : [];
            setSuspicious(sList);
            setPaymentFails(pList);
        }).catch(e => setError(e.message))
            .finally(() => setLoading(false));
    }, []);

    const highRiskCount = suspicious.filter(u => u.riskLevel?.toUpperCase() === 'HIGH').length;
    const totalFailedAmount = paymentFails.reduce((s, p) => s + Number(p.amount || 0), 0);

    return (
        <div className="page-container">

            {/* Page Header */}
            <div className="page-header">
                <div>
                    <h1 className="page-title">🛡️ Fraud Monitor</h1>
                    <p className="page-subtitle">Suspicious activity and payment failure analysis</p>
                </div>
                <button className="btn-secondary" onClick={() => window.location.reload()} style={{ gap: 6 }}>
                    🔄 Refresh
                </button>
            </div>

            {error && <Alert type="error">{error}</Alert>}

            {/* Summary Cards */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', gap: 16, marginBottom: 28 }}>
                {[
                    { icon: '🚨', label: 'High Risk Users', value: highRiskCount, color: '#dc2626', bg: '#fee2e2', border: '#fca5a5' },
                    { icon: '👥', label: 'Flagged Users', value: suspicious.length, color: '#d97706', bg: '#fef3c7', border: '#fcd34d' },
                    { icon: '💳', label: 'Payment Failures', value: paymentFails.length, color: '#7c3aed', bg: '#ede9fe', border: '#c4b5fd' },
                    { icon: '💸', label: 'Failed Amount', value: currency(totalFailedAmount), color: '#dc2626', bg: '#fee2e2', border: '#fca5a5', isText: true },
                ].map(c => (
                    <div key={c.label} style={{ background: 'var(--card-bg)', border: '1px solid var(--border)', borderRadius: 'var(--radius-lg)', padding: '18px 20px', display: 'flex', alignItems: 'center', gap: 12 }}>
                        <div style={{ width: 44, height: 44, borderRadius: 'var(--radius)', background: c.bg, border: `1px solid ${c.border}`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 22, flexShrink: 0 }}>{c.icon}</div>
                        <div>
                            <div style={{ fontSize: 10, color: 'var(--text-muted)', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.8px', marginBottom: 2 }}>{c.label}</div>
                            <div style={{ fontSize: c.isText ? 16 : 22, fontWeight: 800, color: c.color, fontFamily: 'var(--font-display)', lineHeight: 1.1 }}>{c.value}</div>
                        </div>
                    </div>
                ))}
            </div>

            {/* Alert Banner if high risk users found */}
            {highRiskCount > 0 && (
                <div style={{ display: 'flex', alignItems: 'center', gap: 12, background: '#fee2e2', border: '1px solid #fca5a5', borderRadius: 10, padding: '12px 18px', marginBottom: 20 }}>
                    <span style={{ fontSize: 20 }}>🚨</span>
                    <span style={{ fontSize: 13, fontWeight: 600, color: '#991b1b' }}>
                        {highRiskCount} high-risk user{highRiskCount !== 1 ? 's' : ''} detected. Review and consider account suspension.
                    </span>
                </div>
            )}

            {/* Tabs */}
            <div className="cg-tabs">
                <button className={`cg-tab ${activeTab === 'suspicious' ? 'active' : ''}`} onClick={() => setActiveTab('suspicious')}>
                    👥 Suspicious Users
                    {suspicious.length > 0 && (
                        <span style={{ marginLeft: 6, background: activeTab === 'suspicious' ? 'var(--primary)' : 'var(--bg3)', color: activeTab === 'suspicious' ? '#fff' : 'var(--text-muted)', borderRadius: 999, padding: '1px 6px', fontSize: 10, fontWeight: 800 }}>
                            {suspicious.length}
                        </span>
                    )}
                </button>
                <button className={`cg-tab ${activeTab === 'payments' ? 'active' : ''}`} onClick={() => setActiveTab('payments')}>
                    💳 Payment Failures
                    {paymentFails.length > 0 && (
                        <span style={{ marginLeft: 6, background: activeTab === 'payments' ? 'var(--primary)' : 'var(--bg3)', color: activeTab === 'payments' ? '#fff' : 'var(--text-muted)', borderRadius: 999, padding: '1px 6px', fontSize: 10, fontWeight: 800 }}>
                            {paymentFails.length}
                        </span>
                    )}
                </button>
            </div>

            {loading ? <Loading /> : (
                <>
                    {/* Suspicious Users Tab */}
                    {activeTab === 'suspicious' && (
                        <div className="table-container">
                            <div className="table-header">
                                <div className="table-title">Flagged Users</div>
                                <div style={{ fontSize: 12, color: 'var(--text-muted)', fontWeight: 600 }}>{suspicious.length} users</div>
                            </div>
                            {suspicious.length === 0 ? (
                                <div className="empty-state">
                                    <div className="empty-icon">✅</div>
                                    <h3>No suspicious activity</h3>
                                    <p>All users are within normal behaviour patterns</p>
                                </div>
                            ) : (
                                <table>
                                    <thead>
                                        <tr>
                                            <th>User</th><th>Email</th><th>Risk Level</th>
                                            <th>Trust Score</th><th>Failed Bookings</th><th>Reason</th>
                                            <th>Last Activity</th><th>Actions</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {suspicious.map(u => (
                                            <tr key={u.userId || u.id}>
                                                <td>
                                                    <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                                                        <div style={{
                                                            width: 32, height: 32, borderRadius: 8,
                                                            background: 'linear-gradient(135deg, #dc2626, #f87171)',
                                                            display: 'flex', alignItems: 'center', justifyContent: 'center',
                                                            color: '#fff', fontWeight: 800, fontSize: 12, flexShrink: 0,
                                                        }}>
                                                            {(u.fullName || u.name || 'U')[0].toUpperCase()}
                                                        </div>
                                                        <div>
                                                            <div style={{ fontWeight: 700, fontSize: 13 }}>{u.fullName || u.name || '—'}</div>
                                                            <div style={{ fontSize: 11, color: 'var(--text-muted)' }}>ID #{u.userId || u.id}</div>
                                                        </div>
                                                    </div>
                                                </td>
                                                <td style={{ fontSize: 12, color: 'var(--text-muted)' }}>{u.email || '—'}</td>
                                                <td><RiskBadge risk={u.riskLevel} /></td>
                                                <td>
                                                    <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                                                        <div style={{
                                                            height: 6, width: 80, background: 'var(--bg2)', borderRadius: 3, overflow: 'hidden',
                                                        }}>
                                                            <div style={{
                                                                height: '100%',
                                                                width: `${Math.min(u.trustScore || 0, 100)}%`,
                                                                background: u.trustScore > 60 ? '#10b981' : u.trustScore > 30 ? '#f59e0b' : '#ef4444',
                                                                borderRadius: 3,
                                                            }} />
                                                        </div>
                                                        <span style={{ fontSize: 12, fontWeight: 700, color: 'var(--text-muted)' }}>
                                                            {u.trustScore ?? '—'}
                                                        </span>
                                                    </div>
                                                </td>
                                                <td style={{ textAlign: 'center', fontWeight: 800, color: (u.failedBookings || 0) > 2 ? 'var(--danger)' : 'var(--text-primary)' }}>
                                                    {u.failedBookings ?? u.cancelledBookings ?? 0}
                                                </td>
                                                <td style={{ fontSize: 12, maxWidth: 200 }}>
                                                    <div style={{ color: 'var(--text-secondary)', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis', maxWidth: 200 }} title={u.reason || u.flagReason || '—'}>
                                                        {u.reason || u.flagReason || '—'}
                                                    </div>
                                                </td>
                                                <td style={{ fontSize: 12, color: 'var(--text-muted)' }}>
                                                    {fmt(u.lastActivity || u.lastLogin || u.updatedAt)}
                                                </td>
                                                <td>
                                                    <button className="btn-danger" style={{ fontSize: 12, padding: '5px 12px' }}
                                                        onClick={() => {
                                                            if (window.confirm(`Are you sure you want to flag/suspend user "${u.fullName || u.name}"?`)) {
                                                                alert('Use the Users page to toggle account status.');
                                                            }
                                                        }}>
                                                        🚫 Suspend
                                                    </button>
                                                </td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            )}
                        </div>
                    )}

                    {/* Payment Failures Tab */}
                    {activeTab === 'payments' && (
                        <div className="table-container">
                            <div className="table-header">
                                <div className="table-title">Payment Failures</div>
                                <div style={{ display: 'flex', gap: 10, alignItems: 'center' }}>
                                    <div style={{ fontSize: 12, color: 'var(--danger)', fontWeight: 700 }}>
                                        Total: {currency(totalFailedAmount)}
                                    </div>
                                    <div style={{ fontSize: 12, color: 'var(--text-muted)', fontWeight: 600 }}>{paymentFails.length} records</div>
                                </div>
                            </div>
                            {paymentFails.length === 0 ? (
                                <div className="empty-state">
                                    <div className="empty-icon">💳</div>
                                    <h3>No payment failures</h3>
                                    <p>All payments are processing normally</p>
                                </div>
                            ) : (
                                <table>
                                    <thead>
                                        <tr>
                                            <th>Customer</th><th>Booking #</th><th>Amount</th>
                                            <th>Method</th><th>Failure Reason</th><th>Attempts</th><th>Date</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {paymentFails.map((p, idx) => (
                                            <tr key={p.id || idx}>
                                                <td style={{ fontWeight: 600 }}>
                                                    {p.customerName || '—'}
                                                    {p.customerEmail && <div style={{ fontSize: 11, color: 'var(--text-muted)' }}>{p.customerEmail}</div>}
                                                </td>
                                                <td>
                                                    <span style={{ fontFamily: 'var(--font-mono)', fontSize: 12, color: 'var(--primary)', fontWeight: 700 }}>
                                                        {p.bookingNumber || `B#${p.bookingId}` || '—'}
                                                    </span>
                                                </td>
                                                <td style={{ fontWeight: 800, fontSize: 15, color: 'var(--danger)', fontFamily: 'var(--font-display)' }}>
                                                    {currency(p.amount)}
                                                </td>
                                                <td>
                                                    <span style={{ background: 'var(--bg2)', padding: '2px 8px', borderRadius: 5, fontSize: 12, fontWeight: 600 }}>
                                                        {p.paymentMethod || p.method || '—'}
                                                    </span>
                                                </td>
                                                <td style={{ fontSize: 12, color: 'var(--danger)', fontWeight: 600 }}>
                                                    {p.failureReason || p.errorMessage || p.reason || '—'}
                                                </td>
                                                <td style={{ textAlign: 'center' }}>
                                                    <span style={{
                                                        background: (p.attempts || p.retryCount || 1) > 2 ? '#fee2e2' : '#fef3c7',
                                                        color: (p.attempts || p.retryCount || 1) > 2 ? '#dc2626' : '#d97706',
                                                        padding: '2px 10px', borderRadius: 20, fontSize: 12, fontWeight: 800,
                                                    }}>
                                                        {p.attempts || p.retryCount || 1}
                                                    </span>
                                                </td>
                                                <td style={{ fontSize: 12, color: 'var(--text-muted)' }}>{fmt(p.createdAt || p.failedAt)}</td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            )}
                        </div>
                    )}
                </>
            )}
        </div>
    );
}