import React, { useEffect, useState, useCallback } from 'react';
import { adminExtAPI } from '../../services/api';
import { Loading, Alert, Modal, Pagination } from '../../components/common/UIComponents';

const fmt = (d) => d ? new Date(d).toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' }) : '—';

const STATUS_STYLE = {
    OPEN: { bg: '#fee2e230', color: '#dc2626', border: 'rgba(220,38,38,0.25)', dot: '#ef4444' },
    PENDING: { bg: '#fef3c730', color: '#d97706', border: 'rgba(217,119,6,0.25)', dot: '#f59e0b' },
    RESOLVED: { bg: '#d1fae530', color: '#059669', border: 'rgba(5,150,105,0.25)', dot: '#10b981' },
    CLOSED: { bg: '#f3f4f630', color: '#6b7280', border: 'rgba(107,114,128,0.25)', dot: '#9ca3af' },
    REJECTED: { bg: '#fce7f330', color: '#be185d', border: 'rgba(190,24,93,0.25)', dot: '#ec4899' },
};

function DisputeBadge({ status }) {
    const s = STATUS_STYLE[status?.toUpperCase()] || STATUS_STYLE.OPEN;
    return (
        <span style={{
            background: s.bg, color: s.color, border: `1px solid ${s.border}`,
            padding: '3px 10px', borderRadius: 20, fontSize: 11, fontWeight: 700,
            display: 'inline-flex', alignItems: 'center', gap: 5,
            textTransform: 'uppercase', letterSpacing: '0.04em',
        }}>
            <span style={{ width: 6, height: 6, borderRadius: '50%', background: s.dot, flexShrink: 0 }} />
            {status}
        </span>
    );
}

const RESOLUTION_OPTIONS = [
    { value: 'RESOLVED_FOR_CUSTOMER', label: '✅ Resolved — in favour of customer' },
    { value: 'RESOLVED_FOR_VENDOR', label: '✅ Resolved — in favour of vendor' },
    { value: 'REJECTED', label: '❌ Rejected — dispute not valid' },
    { value: 'CLOSED', label: '🔒 Closed — no action needed' },
];

export default function AdminDisputesPage() {
    const [disputes, setDisputes] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');
    const [success, setSuccess] = useState('');
    const [page, setPage] = useState(0);
    const [statusFilter, setStatus] = useState('');
    const [selected, setSelected] = useState(null);
    const [resolveForm, setResolveForm] = useState({ resolution: '', adminNotes: '', newStatus: '' });
    const [resolving, setResolving] = useState(false);

    const load = useCallback(async () => {
        setLoading(true); setError('');
        try {
            const res = await adminExtAPI.getDisputes(page, 20, statusFilter);
            const list = Array.isArray(res?.data) ? res.data
                : Array.isArray(res?.data?.content) ? res.data.content
                    : Array.isArray(res) ? res : [];
            setDisputes(list);
        } catch (e) { setError(e.message); }
        finally { setLoading(false); }
    }, [page, statusFilter]);

    useEffect(() => { load(); }, [load]);

    const handleResolve = async () => {
        if (!selected || !resolveForm.newStatus) { setError('Please select a resolution outcome.'); return; }
        setResolving(true); setError('');
        try {
            const res = await adminExtAPI.resolveDispute(selected.id, {
                resolution: resolveForm.resolution || null,
                adminNotes: resolveForm.adminNotes || null,
                status: resolveForm.newStatus,
            });
            if (res.success !== false) {
                setSuccess(`Dispute #${selected.id} resolved.`);
                setSelected(null);
                load();
                setTimeout(() => setSuccess(''), 4000);
            } else setError(res.message || 'Failed to resolve');
        } catch (e) { setError(e.message); }
        finally { setResolving(false); }
    };

    const openCount = disputes.filter(d => ['OPEN', 'PENDING'].includes(d.status?.toUpperCase())).length;
    const resolvedCount = disputes.filter(d => d.status?.toUpperCase() === 'RESOLVED').length;

    return (
        <div className="page-container">

            {/* Resolve Modal */}
            {selected && (
                <Modal title={`⚖️ Resolve Dispute #${selected.id}`} onClose={() => { setSelected(null); setError(''); }} size="540px">
                    {error && <Alert type="error">{error}</Alert>}

                    {/* Summary */}
                    <div style={{ background: 'var(--bg2)', borderRadius: 10, padding: '14px 18px', marginBottom: 18, border: '1px solid var(--border)' }}>
                        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
                            {[
                                ['Booking #', selected.bookingNumber || `#${selected.bookingId}` || '—'],
                                ['Raised By', selected.raisedByName || selected.customerName || '—'],
                                ['Reason', selected.reason || selected.disputeType || '—'],
                                ['Opened', fmt(selected.createdAt)],
                            ].map(([l, v]) => (
                                <div key={l}>
                                    <div style={{ fontSize: 10, color: 'var(--text-muted)', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.7px', marginBottom: 3 }}>{l}</div>
                                    <div style={{ fontSize: 13, fontWeight: 600, color: 'var(--text-primary)' }}>{v}</div>
                                </div>
                            ))}
                        </div>
                        {selected.description && (
                            <div style={{ marginTop: 12, padding: '10px 14px', background: 'var(--card-bg)', borderRadius: 8, border: '1px solid var(--border)', fontSize: 13, color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                                <span style={{ fontSize: 10, fontWeight: 700, color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.7px', display: 'block', marginBottom: 4 }}>Customer Description</span>
                                {selected.description}
                            </div>
                        )}
                    </div>

                    <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
                        {/* Resolution outcome */}
                        <div className="form-group" style={{ marginBottom: 0 }}>
                            <label className="form-label">Resolution Outcome <span style={{ color: 'var(--danger)' }}>*</span></label>
                            <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
                                {RESOLUTION_OPTIONS.map(opt => (
                                    <label key={opt.value} style={{
                                        display: 'flex', alignItems: 'center', gap: 10,
                                        padding: '9px 14px', borderRadius: 8, cursor: 'pointer',
                                        border: `1px solid ${resolveForm.newStatus === opt.value ? 'var(--primary)' : 'var(--border)'}`,
                                        background: resolveForm.newStatus === opt.value ? 'var(--primary-light)' : 'var(--card-bg)',
                                        transition: 'all 0.15s',
                                    }}>
                                        <input type="radio" name="resolution" value={opt.value}
                                            checked={resolveForm.newStatus === opt.value}
                                            onChange={() => setResolveForm(f => ({ ...f, newStatus: opt.value }))}
                                            style={{ accentColor: 'var(--primary)' }} />
                                        <span style={{ fontSize: 13, fontWeight: 600, color: 'var(--text-primary)' }}>{opt.label}</span>
                                    </label>
                                ))}
                            </div>
                        </div>

                        <div className="form-group" style={{ marginBottom: 0 }}>
                            <label className="form-label">Resolution Summary</label>
                            <input className="form-input" placeholder="Brief summary of the decision..."
                                value={resolveForm.resolution} onChange={e => setResolveForm(f => ({ ...f, resolution: e.target.value }))} />
                        </div>

                        <div className="form-group" style={{ marginBottom: 0 }}>
                            <label className="form-label">Internal Admin Notes</label>
                            <textarea className="form-textarea" rows={2} placeholder="Notes visible only to admins..."
                                value={resolveForm.adminNotes} onChange={e => setResolveForm(f => ({ ...f, adminNotes: e.target.value }))} />
                        </div>
                    </div>

                    <div style={{ display: 'flex', gap: 10, marginTop: 20 }}>
                        <button className="btn-primary" onClick={handleResolve} disabled={resolving} style={{ flex: 1 }}>
                            {resolving ? 'Resolving...' : '⚖️ Submit Resolution'}
                        </button>
                        <button className="btn-secondary" onClick={() => { setSelected(null); setError(''); }} style={{ flex: 1 }}>Cancel</button>
                    </div>
                </Modal>
            )}

            {/* Page Header */}
            <div className="page-header">
                <div>
                    <h1 className="page-title">⚖️ Disputes</h1>
                    <p className="page-subtitle">
                        <span style={{ color: 'var(--danger)', fontWeight: 700 }}>{openCount} open</span>
                        {' · '}
                        <span style={{ color: 'var(--success)', fontWeight: 700 }}>{resolvedCount} resolved</span>
                        {' · '}
                        {disputes.length} total
                    </p>
                </div>
            </div>

            {success && <Alert type="success">{success}</Alert>}
            {error && !selected && <Alert type="error">{error}</Alert>}

            {/* Status Filter */}
            <div style={{ display: 'flex', gap: 8, marginBottom: 20, flexWrap: 'wrap' }}>
                {['', 'OPEN', 'PENDING', 'RESOLVED', 'CLOSED', 'REJECTED'].map(s => (
                    <button key={s} onClick={() => { setStatus(s); setPage(0); }} style={{
                        padding: '6px 16px', borderRadius: 20, border: '1px solid var(--border)',
                        background: statusFilter === s ? 'var(--primary)' : 'var(--card-bg)',
                        color: statusFilter === s ? '#fff' : 'var(--text-secondary)',
                        fontWeight: 600, fontSize: 13, cursor: 'pointer', fontFamily: 'var(--font)', transition: 'all 0.15s',
                    }}>
                        {s || 'All'}
                        {s === 'OPEN' || s === 'PENDING' ? (
                            <span style={{ marginLeft: 5, background: statusFilter === s ? 'rgba(255,255,255,0.25)' : 'var(--danger-light)', color: statusFilter === s ? '#fff' : 'var(--danger)', borderRadius: 999, padding: '1px 6px', fontSize: 10, fontWeight: 800 }}>
                                {disputes.filter(d => d.status?.toUpperCase() === s).length}
                            </span>
                        ) : null}
                    </button>
                ))}
            </div>

            {loading ? <Loading /> : (
                <div className="table-container">
                    <div className="table-header">
                        <div className="table-title">All Disputes</div>
                        <div style={{ fontSize: 12, color: 'var(--text-muted)', fontWeight: 600 }}>{disputes.length} records</div>
                    </div>
                    {disputes.length === 0 ? (
                        <div className="empty-state"><div className="empty-icon">🤝</div><h3>No disputes found</h3><p>All clear!</p></div>
                    ) : (
                        <table>
                            <thead>
                                <tr>
                                    <th>#ID</th><th>Booking</th><th>Raised By</th><th>Vendor</th>
                                    <th>Reason</th><th>Status</th><th>Opened</th><th>Actions</th>
                                </tr>
                            </thead>
                            <tbody>
                                {disputes.map(d => (
                                    <tr key={d.id}>
                                        <td style={{ fontFamily: 'var(--font-mono)', fontSize: 12, color: 'var(--text-muted)', fontWeight: 700 }}>#{d.id}</td>
                                        <td>
                                            <span style={{ fontFamily: 'var(--font-mono)', fontSize: 12, color: 'var(--primary)', fontWeight: 700 }}>
                                                {d.bookingNumber || `B#${d.bookingId}` || '—'}
                                            </span>
                                        </td>
                                        <td style={{ fontWeight: 600 }}>{d.raisedByName || d.customerName || '—'}</td>
                                        <td style={{ fontSize: 12, color: 'var(--text-muted)' }}>{d.vendorName || `#${d.vendorId}` || '—'}</td>
                                        <td>
                                            <span style={{ background: 'var(--bg2)', padding: '2px 8px', borderRadius: 5, fontSize: 12, fontWeight: 600 }}>
                                                {d.reason || d.disputeType || '—'}
                                            </span>
                                        </td>
                                        <td><DisputeBadge status={d.status} /></td>
                                        <td style={{ fontSize: 12, color: 'var(--text-muted)' }}>{fmt(d.createdAt)}</td>
                                        <td>
                                            <button className="btn-secondary" style={{ fontSize: 12 }}
                                                onClick={() => { setSelected(d); setResolveForm({ resolution: '', adminNotes: '', newStatus: '' }); setError(''); }}>
                                                {['OPEN', 'PENDING'].includes(d.status?.toUpperCase()) ? '⚖️ Resolve' : 'View'}
                                            </button>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    )}
                    <Pagination page={page} onPageChange={setPage} hasMore={disputes.length === 20} />
                </div>
            )}
        </div>
    );
}