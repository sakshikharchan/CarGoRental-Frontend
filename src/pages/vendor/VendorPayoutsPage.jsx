import React, { useEffect, useState } from 'react';
import { vendorAPI } from '../../services/api';
import { Loading, Alert } from '../../components/common/UIComponents';

const fmt = (n) => `₹${Number(n || 0).toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
const fmtDate = (d) => d ? new Date(d).toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' }) : '—';

const STATUS_STYLES = {
    PENDING: { bg: '#fef3c7', color: '#92400e', border: '#fcd34d', dot: '#f59e0b' },
    PROCESSED: { bg: '#d1fae5', color: '#065f46', border: '#6ee7b7', dot: '#10b981' },
    PAID: { bg: '#dbeafe', color: '#1e40af', border: '#93c5fd', dot: '#3b82f6' },
    FAILED: { bg: '#fee2e2', color: '#991b1b', border: '#fca5a5', dot: '#ef4444' },
};

const StatusBadge = ({ status }) => {
    const s = STATUS_STYLES[status?.toUpperCase()] || STATUS_STYLES.PENDING;
    return (
        <span style={{
            background: s.bg, color: s.color, border: `1px solid ${s.border}`,
            padding: '4px 12px', borderRadius: 20, fontSize: 11, fontWeight: 700,
            textTransform: 'uppercase', letterSpacing: '0.05em', display: 'inline-flex',
            alignItems: 'center', gap: 5,
        }}>
            <span style={{ width: 6, height: 6, borderRadius: '50%', background: s.dot, flexShrink: 0 }} />
            {status || 'PENDING'}
        </span>
    );
};

export default function VendorPayoutsPage({ onNavigate }) {
    const [payouts, setPayouts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    useEffect(() => {
        vendorAPI.getPayouts()
            .then(r => { if (r.success) setPayouts(r.data || []); else setError(r.message || 'Failed to load payouts'); })
            .catch(e => setError(e.message))
            .finally(() => setLoading(false));
    }, []);

    if (loading) return <Loading text="Loading payouts..." />;

    // Summary calculations
    const totalPaid = payouts.filter(p => p.status?.toUpperCase() === 'PAID' || p.status?.toUpperCase() === 'PROCESSED').reduce((s, p) => s + Number(p.amount || 0), 0);
    const totalPending = payouts.filter(p => p.status?.toUpperCase() === 'PENDING').reduce((s, p) => s + Number(p.amount || 0), 0);
    const totalFailed = payouts.filter(p => p.status?.toUpperCase() === 'FAILED').reduce((s, p) => s + Number(p.amount || 0), 0);

    return (
        <div className="page-container">
            {/* Header */}
            <div className="page-header">
                <div>
                    <h1 className="page-title">💰 Payouts</h1>
                    <p className="page-subtitle">{payouts.length} payout records • Your earnings history from the platform</p>
                </div>
            </div>

            {error && <Alert type="error">{error}</Alert>}

            {/* Summary Cards */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 16, marginBottom: 28 }}>
                {[
                    {
                        label: 'Total Received',
                        value: fmt(totalPaid),
                        sub: `${payouts.filter(p => ['PAID', 'PROCESSED'].includes(p.status?.toUpperCase())).length} payouts`,
                        icon: '✅',
                        color: '#10b981',
                        bg: 'linear-gradient(135deg, #d1fae5, #a7f3d0)',
                        border: '#6ee7b7',
                    },
                    {
                        label: 'Pending',
                        value: fmt(totalPending),
                        sub: `${payouts.filter(p => p.status?.toUpperCase() === 'PENDING').length} awaiting`,
                        icon: '⏳',
                        color: '#f59e0b',
                        bg: 'linear-gradient(135deg, #fef3c7, #fde68a)',
                        border: '#fcd34d',
                    },
                    {
                        label: 'Failed',
                        value: fmt(totalFailed),
                        sub: `${payouts.filter(p => p.status?.toUpperCase() === 'FAILED').length} failed`,
                        icon: '❌',
                        color: '#ef4444',
                        bg: 'linear-gradient(135deg, #fee2e2, #fecaca)',
                        border: '#fca5a5',
                    },
                ].map(card => (
                    <div key={card.label} style={{
                        background: 'var(--surface)',
                        border: `1px solid var(--border)`,
                        borderRadius: 14,
                        padding: '20px 24px',
                        display: 'flex',
                        alignItems: 'center',
                        gap: 16,
                        position: 'relative',
                        overflow: 'hidden',
                    }}>
                        <div style={{
                            width: 48, height: 48, borderRadius: 12,
                            background: card.bg,
                            display: 'flex', alignItems: 'center', justifyContent: 'center',
                            fontSize: 22, flexShrink: 0,
                            border: `1px solid ${card.border}`,
                        }}>{card.icon}</div>
                        <div>
                            <div style={{ fontSize: 11, color: 'var(--text-muted)', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.8px', marginBottom: 4 }}>
                                {card.label}
                            </div>
                            <div style={{ fontSize: 22, fontWeight: 800, color: card.color, lineHeight: 1.1 }}>
                                {card.value}
                            </div>
                            <div style={{ fontSize: 12, color: 'var(--text-muted)', marginTop: 3 }}>{card.sub}</div>
                        </div>
                    </div>
                ))}
            </div>

            {/* Info Banner */}
            <div style={{
                background: 'linear-gradient(135deg, rgba(37,99,235,0.08), rgba(99,102,241,0.06))',
                border: '1px solid rgba(37,99,235,0.2)',
                borderRadius: 12, padding: '14px 20px', marginBottom: 24,
                display: 'flex', alignItems: 'center', gap: 12,
            }}>
                <span style={{ fontSize: 20 }}>ℹ️</span>
                <div style={{ fontSize: 13, color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                    Payouts are generated by the platform admin after deducting the <strong style={{ color: 'var(--primary)' }}>15% platform commission</strong> from your gross earnings.
                    Contact support if a payout is delayed.
                </div>
            </div>

            {/* Payouts Table */}
            {payouts.length === 0 ? (
                <div style={{
                    textAlign: 'center', padding: '80px 20px',
                    background: 'var(--surface)', borderRadius: 16, border: '1px solid var(--border)',
                }}>
                    <div style={{ fontSize: 56, marginBottom: 16 }}>💸</div>
                    <div style={{ fontSize: 18, fontWeight: 700, color: 'var(--text-primary)', marginBottom: 8 }}>No payouts yet</div>
                    <div style={{ fontSize: 13, color: 'var(--text-muted)' }}>
                        Payouts will appear here once the admin processes your earnings.
                    </div>
                </div>
            ) : (
                <div className="table-container">
                    <div className="table-header">
                        <div className="table-title">Payout History</div>
                        <div style={{ fontSize: 12, color: 'var(--text-muted)', fontWeight: 600, background: 'var(--bg2)', padding: '4px 10px', borderRadius: 6 }}>
                            {payouts.length} records
                        </div>
                    </div>
                    <table>
                        <thead>
                            <tr>
                                <th>#</th>
                                <th>Payout ID</th>
                                <th>Amount</th>
                                <th>Period</th>
                                <th>Method</th>
                                <th>Reference</th>
                                <th>Status</th>
                                <th>Created</th>
                                <th>Processed</th>
                            </tr>
                        </thead>
                        <tbody>
                            {payouts.map((p, idx) => (
                                <tr key={p.id}>
                                    <td style={{ color: 'var(--text-muted)', fontWeight: 600 }}>{idx + 1}</td>
                                    <td style={{ fontFamily: 'monospace', fontSize: 12, color: 'var(--primary)', fontWeight: 700 }}>
                                        #{p.id}
                                    </td>
                                    <td style={{ fontWeight: 800, fontSize: 15, color: 'var(--text-primary)' }}>
                                        {fmt(p.amount)}
                                    </td>
                                    <td style={{ fontSize: 12 }}>
                                        {p.period_start || p.periodStart ? (
                                            <div>
                                                <div style={{ fontWeight: 600 }}>{fmtDate(p.period_start || p.periodStart)}</div>
                                                <div style={{ color: 'var(--text-muted)' }}>→ {fmtDate(p.period_end || p.periodEnd)}</div>
                                            </div>
                                        ) : <span style={{ color: 'var(--text-muted)' }}>—</span>}
                                    </td>
                                    <td style={{ fontSize: 12, fontWeight: 600 }}>
                                        {p.payment_method || p.paymentMethod || <span style={{ color: 'var(--text-muted)' }}>Bank Transfer</span>}
                                    </td>
                                    <td style={{ fontFamily: 'monospace', fontSize: 11, color: 'var(--text-muted)' }}>
                                        {p.reference_number || p.referenceNumber || '—'}
                                    </td>
                                    <td><StatusBadge status={p.status} /></td>
                                    <td style={{ fontSize: 12, color: 'var(--text-muted)' }}>{fmtDate(p.created_at || p.createdAt)}</td>
                                    <td style={{ fontSize: 12, color: 'var(--text-muted)' }}>{fmtDate(p.processed_at || p.processedAt)}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            )}
        </div>
    );
}