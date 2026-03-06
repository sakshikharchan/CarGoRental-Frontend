import React, { useEffect, useState } from 'react';
import { vendorAPI } from '../../services/api';
import { Loading, Alert } from '../../components/common/UIComponents';

const fmtDate = (d) => d ? new Date(d).toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' }) : '—';

const STATUS_STYLES = {
    OPEN: { bg: '#fef3c7', color: '#92400e', border: '#fcd34d', dot: '#f59e0b' },
    PENDING: { bg: '#fef3c7', color: '#92400e', border: '#fcd34d', dot: '#f59e0b' },
    RESOLVED: { bg: '#d1fae5', color: '#065f46', border: '#6ee7b7', dot: '#10b981' },
    CLOSED: { bg: '#f3f4f6', color: '#374151', border: '#d1d5db', dot: '#9ca3af' },
    REJECTED: { bg: '#fee2e2', color: '#991b1b', border: '#fca5a5', dot: '#ef4444' },
};

const StatusBadge = ({ status }) => {
    const s = STATUS_STYLES[status?.toUpperCase()] || STATUS_STYLES.OPEN;
    return (
        <span style={{
            background: s.bg, color: s.color, border: `1px solid ${s.border}`,
            padding: '4px 12px', borderRadius: 20, fontSize: 11, fontWeight: 700,
            textTransform: 'uppercase', letterSpacing: '0.05em', display: 'inline-flex',
            alignItems: 'center', gap: 5,
        }}>
            <span style={{ width: 6, height: 6, borderRadius: '50%', background: s.dot, flexShrink: 0 }} />
            {status || 'OPEN'}
        </span>
    );
};

const REASON_EMOJI = {
    DAMAGE: '🔧',
    PAYMENT: '💳',
    CANCELLATION: '🚫',
    OVERCHARGE: '💸',
    SERVICE: '⭐',
    OTHER: '📝',
};

export default function VendorDisputesPage({ onNavigate }) {
    const [disputes, setDisputes] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');
    const [filter, setFilter] = useState('');
    const [expanded, setExpanded] = useState(null);

    useEffect(() => {
        vendorAPI.getDisputes()
            .then(r => { if (r.success) setDisputes(r.data || []); else setError(r.message || 'Failed to load disputes'); })
            .catch(e => setError(e.message))
            .finally(() => setLoading(false));
    }, []);

    if (loading) return <Loading text="Loading disputes..." />;

    const filtered = filter
        ? disputes.filter(d => (d.status || '').toUpperCase() === filter)
        : disputes;

    const openCount = disputes.filter(d => ['OPEN', 'PENDING'].includes((d.status || '').toUpperCase())).length;
    const resolvedCount = disputes.filter(d => (d.status || '').toUpperCase() === 'RESOLVED').length;
    const closedCount = disputes.filter(d => ['CLOSED', 'REJECTED'].includes((d.status || '').toUpperCase())).length;

    return (
        <div className="page-container">
            {/* Header */}
            <div className="page-header">
                <div>
                    <h1 className="page-title">⚖️ Disputes</h1>
                    <p className="page-subtitle">{disputes.length} disputes on your bookings • Monitor & track resolution</p>
                </div>
            </div>

            {error && <Alert type="error">{error}</Alert>}

            {/* Summary Row */}
            <div style={{ display: 'flex', gap: 12, marginBottom: 24, flexWrap: 'wrap' }}>
                {[
                    { label: 'Open / Pending', count: openCount, color: '#f59e0b', bg: '#fef3c7', border: '#fcd34d', key: 'OPEN' },
                    { label: 'Resolved', count: resolvedCount, color: '#10b981', bg: '#d1fae5', border: '#6ee7b7', key: 'RESOLVED' },
                    { label: 'Closed', count: closedCount, color: '#6b7280', bg: '#f3f4f6', border: '#d1d5db', key: 'CLOSED' },
                    { label: 'All', count: disputes.length, color: '#6366f1', bg: '#ede9fe', border: '#c4b5fd', key: '' },
                ].map(s => (
                    <div key={s.key}
                        onClick={() => setFilter(s.key)}
                        style={{
                            background: 'var(--surface)',
                            border: `1px solid ${filter === s.key ? s.color : 'var(--border)'}`,
                            borderRadius: 10, padding: '10px 18px',
                            display: 'flex', gap: 10, alignItems: 'center',
                            cursor: 'pointer', transition: 'all 0.15s',
                            boxShadow: filter === s.key ? `0 0 0 2px ${s.color}30` : 'none',
                        }}
                    >
                        <div style={{
                            width: 36, height: 36, borderRadius: 8,
                            background: s.bg, border: `1px solid ${s.border}`,
                            display: 'flex', alignItems: 'center', justifyContent: 'center',
                            fontWeight: 800, fontSize: 15, color: s.color,
                        }}>{s.count}</div>
                        <span style={{ fontSize: 12, color: 'var(--text-muted)', fontWeight: 600 }}>{s.label}</span>
                    </div>
                ))}
            </div>

            {/* Disputes List */}
            {filtered.length === 0 ? (
                <div style={{
                    textAlign: 'center', padding: '80px 20px',
                    background: 'var(--surface)', borderRadius: 16, border: '1px solid var(--border)',
                }}>
                    <div style={{ fontSize: 56, marginBottom: 16 }}>🤝</div>
                    <div style={{ fontSize: 18, fontWeight: 700, color: 'var(--text-primary)', marginBottom: 8 }}>
                        {filter ? `No ${filter.toLowerCase()} disputes` : 'No disputes found'}
                    </div>
                    <div style={{ fontSize: 13, color: 'var(--text-muted)' }}>
                        Disputes raised by customers on your bookings will appear here.
                    </div>
                </div>
            ) : (
                <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
                    {filtered.map(d => {
                        const isExpanded = expanded === d.id;
                        const reasonEmoji = REASON_EMOJI[(d.reason || d.dispute_type || 'OTHER').toUpperCase()] || '📝';
                        const statusUp = (d.status || 'OPEN').toUpperCase();

                        return (
                            <div key={d.id} style={{
                                background: 'var(--surface)',
                                border: `1px solid ${isExpanded ? 'var(--primary)' : 'var(--border)'}`,
                                borderRadius: 14, overflow: 'hidden',
                                transition: 'border-color 0.2s',
                                boxShadow: isExpanded ? '0 4px 20px rgba(37,99,235,0.08)' : 'none',
                            }}>
                                {/* Card Header */}
                                <div
                                    onClick={() => setExpanded(isExpanded ? null : d.id)}
                                    style={{
                                        padding: '16px 20px', cursor: 'pointer',
                                        display: 'flex', alignItems: 'center', gap: 16,
                                    }}
                                >
                                    {/* Reason Icon */}
                                    <div style={{
                                        width: 44, height: 44, borderRadius: 11,
                                        background: 'var(--bg2)', border: '1px solid var(--border)',
                                        display: 'flex', alignItems: 'center', justifyContent: 'center',
                                        fontSize: 22, flexShrink: 0,
                                    }}>{reasonEmoji}</div>

                                    {/* Main Info */}
                                    <div style={{ flex: 1, minWidth: 0 }}>
                                        <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 4 }}>
                                            <span style={{ fontWeight: 700, color: 'var(--text-primary)', fontSize: 14 }}>
                                                Booking #{d.booking_number || d.bookingNumber || d.booking_id || '—'}
                                            </span>
                                            <span style={{ fontFamily: 'monospace', fontSize: 11, color: 'var(--text-muted)' }}>
                                                (Dispute #{d.id})
                                            </span>
                                        </div>
                                        <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
                                            <span style={{ fontSize: 12, color: 'var(--text-muted)' }}>
                                                Raised by: <strong style={{ color: 'var(--text-secondary)' }}>{d.raised_by_name || d.raisedByName || 'Customer'}</strong>
                                            </span>
                                            <span style={{ fontSize: 12, color: 'var(--text-muted)' }}>
                                                {fmtDate(d.created_at || d.createdAt)}
                                            </span>
                                            {d.reason && (
                                                <span style={{ fontSize: 12, color: 'var(--text-muted)', textTransform: 'capitalize' }}>
                                                    Reason: <strong style={{ color: 'var(--text-secondary)' }}>{(d.reason || d.dispute_type || '').toLowerCase()}</strong>
                                                </span>
                                            )}
                                        </div>
                                    </div>

                                    {/* Status + Chevron */}
                                    <div style={{ display: 'flex', alignItems: 'center', gap: 12, flexShrink: 0 }}>
                                        <StatusBadge status={d.status} />
                                        <span style={{
                                            fontSize: 12, color: 'var(--text-muted)',
                                            transform: isExpanded ? 'rotate(180deg)' : 'rotate(0deg)',
                                            transition: 'transform 0.2s',
                                        }}>▼</span>
                                    </div>
                                </div>

                                {/* Expanded Details */}
                                {isExpanded && (
                                    <div style={{
                                        padding: '0 20px 20px',
                                        borderTop: '1px solid var(--border)',
                                        paddingTop: 16,
                                    }}>
                                        {/* Description */}
                                        {(d.description || d.reason_description) && (
                                            <div style={{
                                                background: 'var(--bg2)', borderRadius: 10, padding: '12px 16px',
                                                marginBottom: 16, border: '1px solid var(--border)',
                                            }}>
                                                <div style={{ fontSize: 11, fontWeight: 700, color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.8px', marginBottom: 8 }}>
                                                    Customer's Description
                                                </div>
                                                <p style={{ fontSize: 13, color: 'var(--text-primary)', margin: 0, lineHeight: 1.6 }}>
                                                    {d.description || d.reason_description}
                                                </p>
                                            </div>
                                        )}

                                        {/* Resolution */}
                                        {(d.resolution || d.admin_notes || d.adminNotes) && (
                                            <div style={{
                                                background: 'rgba(16,185,129,0.06)', borderRadius: 10, padding: '12px 16px',
                                                marginBottom: 16, border: '1px solid rgba(16,185,129,0.2)',
                                            }}>
                                                <div style={{ fontSize: 11, fontWeight: 700, color: '#065f46', textTransform: 'uppercase', letterSpacing: '0.8px', marginBottom: 8 }}>
                                                    Admin Resolution
                                                </div>
                                                <p style={{ fontSize: 13, color: 'var(--text-primary)', margin: 0, lineHeight: 1.6 }}>
                                                    {d.resolution || d.admin_notes || d.adminNotes}
                                                </p>
                                                {d.resolved_at && (
                                                    <div style={{ fontSize: 11, color: '#10b981', marginTop: 8, fontWeight: 600 }}>
                                                        Resolved on {fmtDate(d.resolved_at || d.resolvedAt)}
                                                    </div>
                                                )}
                                            </div>
                                        )}

                                        {/* Meta Grid */}
                                        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 12 }}>
                                            {[
                                                { label: 'Dispute ID', value: `#${d.id}` },
                                                { label: 'Booking Ref', value: `#${d.booking_number || d.bookingNumber || d.booking_id || '—'}` },
                                                { label: 'Raised By', value: d.raised_by_name || d.raisedByName || 'Customer' },
                                                { label: 'Type', value: (d.reason || d.dispute_type || 'General').toLowerCase(), capitalize: true },
                                                { label: 'Opened', value: fmtDate(d.created_at || d.createdAt) },
                                                { label: 'Last Updated', value: fmtDate(d.updated_at || d.updatedAt) },
                                            ].map(item => (
                                                <div key={item.label} style={{
                                                    background: 'var(--bg2)', borderRadius: 8, padding: '10px 14px',
                                                    border: '1px solid var(--border)',
                                                }}>
                                                    <div style={{ fontSize: 10, color: 'var(--text-muted)', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.7px', marginBottom: 4 }}>
                                                        {item.label}
                                                    </div>
                                                    <div style={{ fontSize: 13, fontWeight: 600, color: 'var(--text-primary)', textTransform: item.capitalize ? 'capitalize' : 'none' }}>
                                                        {item.value || '—'}
                                                    </div>
                                                </div>
                                            ))}
                                        </div>

                                        {/* Status info for pending */}
                                        {['OPEN', 'PENDING'].includes(statusUp) && (
                                            <div style={{
                                                marginTop: 14, padding: '10px 16px',
                                                background: 'rgba(245,158,11,0.07)', borderRadius: 10,
                                                border: '1px solid rgba(245,158,11,0.25)',
                                                fontSize: 12, color: '#92400e',
                                            }}>
                                                ⏳ This dispute is under review by the platform admin. You will be notified once resolved.
                                            </div>
                                        )}
                                    </div>
                                )}
                            </div>
                        );
                    })}
                </div>
            )}
        </div>
    );
}