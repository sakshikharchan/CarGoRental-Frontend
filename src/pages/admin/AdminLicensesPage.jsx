import React, { useEffect, useState, useCallback } from 'react';
import { adminExtAPI } from '../../services/api';
import { Loading, Alert, Modal, Pagination } from '../../components/common/UIComponents';

// ─── Backend returns snake_case from JdbcTemplate queryForList ───────────────
// full_name, email, phone, license_number, license_type, issuing_state,
// issue_date, expiry_date, document_url, status, created_at, rejection_reason
const g = (obj, ...keys) => {
    for (const k of keys) if (obj?.[k] !== undefined && obj?.[k] !== null) return obj[k];
    return null;
};

const fmt = (d) => {
    if (!d) return '—';
    if (Array.isArray(d)) { const [y, m, day] = d; return new Date(y, m - 1, day).toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' }); }
    return new Date(d).toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' });
};

const STATUS_STYLE = {
    PENDING: { bg: '#fef3c730', color: '#d97706', border: 'rgba(217,119,6,0.25)', dot: '#f59e0b' },
    VERIFIED: { bg: '#d1fae530', color: '#059669', border: 'rgba(5,150,105,0.25)', dot: '#10b981' },
    REJECTED: { bg: '#fee2e230', color: '#dc2626', border: 'rgba(220,38,38,0.25)', dot: '#ef4444' },
    EXPIRED: { bg: '#f3f4f630', color: '#6b7280', border: 'rgba(107,114,128,0.25)', dot: '#9ca3af' },
};

function LicenseBadge({ status }) {
    const s = STATUS_STYLE[status?.toUpperCase()] || STATUS_STYLE.PENDING;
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

export default function AdminLicensesPage() {
    const [licenses, setLicenses] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');
    const [success, setSuccess] = useState('');
    const [page, setPage] = useState(0);
    const [statusFilter, setStatus] = useState('PENDING');
    const [selected, setSelected] = useState(null);
    const [verifyForm, setVerifyForm] = useState({ approved: true, rejectionReason: '' });
    const [verifying, setVerifying] = useState(false);

    const load = useCallback(async () => {
        setLoading(true); setError('');
        try {
            const res = await adminExtAPI.getLicenses(statusFilter, page, 20);
            // Backend wraps in ApiResponse: { success, data: [...] }
            // Each row is raw JdbcTemplate Map → snake_case keys
            const list = Array.isArray(res?.data) ? res.data
                : Array.isArray(res?.data?.content) ? res.data.content
                    : Array.isArray(res) ? res : [];
            setLicenses(list);
        } catch (e) { setError(e.message); }
        finally { setLoading(false); }
    }, [page, statusFilter]);

    useEffect(() => { load(); }, [load]);

    const handleVerify = async () => {
        if (!selected) return;
        if (!verifyForm.approved && !verifyForm.rejectionReason.trim()) {
            setError('Rejection reason is required when rejecting a license.');
            return;
        }
        setVerifying(true); setError('');
        try {
            // ✅ Backend expects: { status: "VERIFIED"|"REJECTED", reason: "..." }
            // NOT { approved: bool, rejectionReason: "..." }
            const res = await adminExtAPI.verifyLicense(selected.id, {
                status: verifyForm.approved ? 'VERIFIED' : 'REJECTED',
                reason: verifyForm.approved ? null : verifyForm.rejectionReason,
            });
            if (res.success !== false) {
                const customerName = g(selected, 'customerName', 'full_name', 'name') || 'customer';
                setSuccess(`License ${verifyForm.approved ? 'verified ✅' : 'rejected ❌'} for ${customerName}.`);
                setSelected(null);
                load();
                setTimeout(() => setSuccess(''), 4000);
            } else setError(res.message || 'Failed to verify');
        } catch (e) { setError(e.message); }
        finally { setVerifying(false); }
    };

    // Count from current loaded page — works for filtered views
    const pendingCount = licenses.filter(l => (l.status || l.STATUS)?.toUpperCase() === 'PENDING').length;
    const verifiedCount = licenses.filter(l => (l.status || l.STATUS)?.toUpperCase() === 'VERIFIED').length;

    return (
        <div className="page-container">

            {/* ── Verify Modal ─────────────────────────────────────────────────── */}
            {selected && (() => {
                // ✅ Read both camelCase and snake_case so it works regardless of backend format
                const customerName = g(selected, 'customerName', 'full_name', 'name') || '—';
                const licenseNumber = g(selected, 'licenseNumber', 'license_number') || '—';
                const licenseType = g(selected, 'licenseType', 'license_type') || '—';
                const issuingState = g(selected, 'issuingState', 'issuing_state') || '—';
                const issueDate = g(selected, 'issueDate', 'issue_date') || null;
                const expiryDate = g(selected, 'expiryDate', 'expiry_date') || null;
                const documentUrl = g(selected, 'documentUrl', 'document_url') || null;
                const rejReason = g(selected, 'rejectionReason', 'rejection_reason') || null;

                return (
                    <Modal
                        title={`🪪 Review License — ${customerName}`}
                        onClose={() => { setSelected(null); setError(''); }}
                        size="560px"
                    >
                        {error && <Alert type="error">{error}</Alert>}

                        {/* License Details Grid */}
                        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10, background: 'var(--bg2)', borderRadius: 10, padding: '14px 18px', marginBottom: 18, border: '1px solid var(--border)' }}>
                            {[
                                ['Customer', customerName],
                                ['License No.', licenseNumber],
                                ['License Type', licenseType],
                                ['Issuing State', issuingState],
                                ['Issue Date', fmt(issueDate)],
                                ['Expiry Date', fmt(expiryDate)],
                            ].map(([l, v]) => (
                                <div key={l}>
                                    <div style={{ fontSize: 10, color: 'var(--text-muted)', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.7px', marginBottom: 3 }}>{l}</div>
                                    <div style={{ fontSize: 13, fontWeight: 600, color: 'var(--text-primary)', fontFamily: l === 'License No.' ? 'var(--font-mono)' : 'inherit' }}>{v}</div>
                                </div>
                            ))}
                        </div>

                        {/* Existing rejection reason (if already rejected) */}
                        {rejReason && (
                            <div style={{ marginBottom: 14, padding: '10px 14px', background: '#fee2e2', borderRadius: 8, border: '1px solid #fca5a5', fontSize: 13, color: '#991b1b', fontWeight: 600 }}>
                                ❌ Previous rejection: {rejReason}
                            </div>
                        )}

                        {/* Document link */}
                        {documentUrl && (
                            <div style={{ marginBottom: 18 }}>
                                <a href={documentUrl} target="_blank" rel="noopener noreferrer"
                                    style={{ display: 'inline-flex', alignItems: 'center', gap: 6, padding: '8px 14px', borderRadius: 8, background: 'var(--primary-light)', color: 'var(--primary)', fontWeight: 700, fontSize: 13, textDecoration: 'none', border: '1px solid rgba(37,99,235,0.2)' }}>
                                    📄 View License Document ↗
                                </a>
                            </div>
                        )}

                        {/* Decision toggle */}
                        <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
                            <div style={{ display: 'flex', gap: 10 }}>
                                {[
                                    { value: true, label: '✅ Approve', activeStyle: { background: '#d1fae5', color: '#059669', border: '2px solid #10b981' } },
                                    { value: false, label: '❌ Reject', activeStyle: { background: '#fee2e2', color: '#dc2626', border: '2px solid #ef4444' } },
                                ].map(opt => (
                                    <button key={String(opt.value)}
                                        onClick={() => setVerifyForm(f => ({ ...f, approved: opt.value }))}
                                        style={{
                                            flex: 1, padding: '10px 0', borderRadius: 8, cursor: 'pointer',
                                            fontWeight: 700, fontSize: 14, fontFamily: 'var(--font)', transition: 'all 0.15s',
                                            ...(verifyForm.approved === opt.value
                                                ? opt.activeStyle
                                                : { background: 'var(--card-bg)', color: 'var(--text-muted)', border: '1px solid var(--border)' }),
                                        }}>
                                        {opt.label}
                                    </button>
                                ))}
                            </div>

                            {!verifyForm.approved && (
                                <div className="form-group" style={{ marginBottom: 0 }}>
                                    <label className="form-label">Rejection Reason <span style={{ color: 'var(--danger)' }}>*</span></label>
                                    <textarea className="form-textarea" rows={3}
                                        placeholder="Explain why the license is being rejected (this will be shown to the customer)..."
                                        value={verifyForm.rejectionReason}
                                        onChange={e => setVerifyForm(f => ({ ...f, rejectionReason: e.target.value }))} />
                                </div>
                            )}
                        </div>

                        <div style={{ display: 'flex', gap: 10, marginTop: 20 }}>
                            <button
                                className={verifyForm.approved ? 'btn-primary' : 'btn-danger'}
                                onClick={handleVerify} disabled={verifying} style={{ flex: 1 }}>
                                {verifying ? 'Submitting...' : verifyForm.approved ? '✅ Approve License' : '❌ Reject License'}
                            </button>
                            <button className="btn-secondary" onClick={() => { setSelected(null); setError(''); }} style={{ flex: 1 }}>
                                Cancel
                            </button>
                        </div>
                    </Modal>
                );
            })()}

            {/* ── Page Header ──────────────────────────────────────────────────── */}
            <div className="page-header">
                <div>
                    <h1 className="page-title">🪪 Driver Licenses</h1>
                    <p className="page-subtitle">
                        <span style={{ color: 'var(--warning)', fontWeight: 700 }}>{pendingCount} pending review</span>
                        {' · '}
                        <span style={{ color: 'var(--success)', fontWeight: 700 }}>{verifiedCount} verified</span>
                    </p>
                </div>
            </div>

            {success && <Alert type="success">{success}</Alert>}
            {error && !selected && <Alert type="error">{error}</Alert>}

            {/* Pending alert banner */}
            {pendingCount > 0 && statusFilter === 'PENDING' && (
                <div style={{ display: 'flex', alignItems: 'center', gap: 12, background: '#fef3c7', border: '1px solid #fcd34d', borderRadius: 10, padding: '12px 18px', marginBottom: 20 }}>
                    <span style={{ fontSize: 20 }}>⚠️</span>
                    <span style={{ fontSize: 13, fontWeight: 600, color: '#92400e' }}>
                        {pendingCount} license{pendingCount !== 1 ? 's' : ''} awaiting review — customers cannot book until verified.
                    </span>
                </div>
            )}

            {/* Status Filter */}
            <div style={{ display: 'flex', gap: 8, marginBottom: 20, flexWrap: 'wrap' }}>
                {['', 'PENDING', 'VERIFIED', 'REJECTED', 'EXPIRED'].map(s => (
                    <button key={s} onClick={() => { setStatus(s); setPage(0); }} style={{
                        padding: '6px 16px', borderRadius: 20, border: '1px solid var(--border)',
                        background: statusFilter === s ? 'var(--primary)' : 'var(--card-bg)',
                        color: statusFilter === s ? '#fff' : 'var(--text-secondary)',
                        fontWeight: 600, fontSize: 13, cursor: 'pointer', fontFamily: 'var(--font)', transition: 'all 0.15s',
                    }}>
                        {s || 'All'}
                        {s === 'PENDING' && pendingCount > 0 && (
                            <span style={{
                                marginLeft: 5,
                                background: statusFilter === 'PENDING' ? 'rgba(255,255,255,0.25)' : '#fef3c7',
                                color: statusFilter === 'PENDING' ? '#fff' : '#d97706',
                                borderRadius: 999, padding: '1px 6px', fontSize: 10, fontWeight: 800,
                            }}>
                                {pendingCount}
                            </span>
                        )}
                    </button>
                ))}
            </div>

            {/* ── Table ──────────────────────────────────────────────────────────── */}
            {loading ? <Loading /> : (
                <div className="table-container">
                    <div className="table-header">
                        <div className="table-title">License Submissions</div>
                        <div style={{ fontSize: 12, color: 'var(--text-muted)', fontWeight: 600 }}>{licenses.length} records</div>
                    </div>

                    {licenses.length === 0 ? (
                        <div className="empty-state">
                            <div className="empty-icon">🪪</div>
                            <h3>No licenses found</h3>
                            <p>No submissions match the selected filter</p>
                        </div>
                    ) : (
                        <table>
                            <thead>
                                <tr>
                                    <th>Customer</th>
                                    <th>License No.</th>
                                    <th>Type</th>
                                    <th>Issuing State</th>
                                    <th>Expiry</th>
                                    <th>Status</th>
                                    <th>Submitted</th>
                                    <th>Actions</th>
                                </tr>
                            </thead>
                            <tbody>
                                {licenses.map(l => {
                                    // ✅ Read both formats — JdbcTemplate returns snake_case
                                    const customerName = g(l, 'customerName', 'full_name', 'name') || '—';
                                    const customerEmail = g(l, 'customerEmail', 'email') || null;
                                    const licenseNumber = g(l, 'licenseNumber', 'license_number') || '—';
                                    const licenseType = g(l, 'licenseType', 'license_type') || '—';
                                    const issuingState = g(l, 'issuingState', 'issuing_state') || '—';
                                    const expiryDate = g(l, 'expiryDate', 'expiry_date') || null;
                                    const submittedAt = g(l, 'submittedAt', 'created_at') || null;
                                    const status = g(l, 'status', 'STATUS') || 'PENDING';
                                    const isExpired = expiryDate && new Date(expiryDate) < new Date();

                                    return (
                                        <tr key={l.id}>
                                            <td style={{ fontWeight: 600 }}>
                                                {customerName}
                                                {customerEmail && (
                                                    <div style={{ fontSize: 11, color: 'var(--text-muted)', marginTop: 1 }}>{customerEmail}</div>
                                                )}
                                            </td>
                                            <td style={{ fontFamily: 'var(--font-mono)', fontSize: 12, fontWeight: 700 }}>
                                                {licenseNumber}
                                            </td>
                                            <td>
                                                <span style={{ background: 'var(--bg2)', padding: '2px 8px', borderRadius: 5, fontSize: 12, fontWeight: 600 }}>
                                                    {licenseType}
                                                </span>
                                            </td>
                                            <td style={{ fontSize: 12 }}>{issuingState}</td>
                                            <td style={{
                                                fontSize: 12,
                                                color: isExpired ? 'var(--danger)' : 'var(--text-muted)',
                                                fontWeight: isExpired ? 700 : 400,
                                            }}>
                                                {fmt(expiryDate)} {isExpired && '⚠️'}
                                            </td>
                                            <td>
                                                <LicenseBadge status={status} />
                                            </td>
                                            <td style={{ fontSize: 12, color: 'var(--text-muted)' }}>
                                                {fmt(submittedAt)}
                                            </td>
                                            <td>
                                                <button
                                                    className={status?.toUpperCase() === 'PENDING' ? 'btn-primary' : 'btn-secondary'}
                                                    style={{ fontSize: 12 }}
                                                    onClick={() => {
                                                        setSelected(l);
                                                        setVerifyForm({ approved: true, rejectionReason: '' });
                                                        setError('');
                                                    }}>
                                                    {status?.toUpperCase() === 'PENDING' ? '🔍 Review' : 'View'}
                                                </button>
                                            </td>
                                        </tr>
                                    );
                                })}
                            </tbody>
                        </table>
                    )}
                    <Pagination page={page} onPageChange={setPage} hasMore={licenses.length === 20} />
                </div>
            )}
        </div>
    );
}