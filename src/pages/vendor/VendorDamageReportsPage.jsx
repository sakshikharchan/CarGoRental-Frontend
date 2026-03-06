import React, { useEffect, useState, useCallback } from 'react';
import { vendorAPI } from '../../services/api';
import { Loading, Alert } from '../../components/common/UIComponents';

const fmtDate = (d) => d ? new Date(d).toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' }) : '—';
const fmtCurrency = (n) => n != null ? `₹${Number(n).toLocaleString('en-IN', { minimumFractionDigits: 2 })}` : '—';

const SEVERITY_STYLES = {
    LOW: { bg: '#d1fae5', color: '#065f46', border: '#6ee7b7', dot: '#10b981', label: '🟢 Low' },
    MEDIUM: { bg: '#fef3c7', color: '#92400e', border: '#fcd34d', dot: '#f59e0b', label: '🟡 Medium' },
    HIGH: { bg: '#fee2e2', color: '#991b1b', border: '#fca5a5', dot: '#ef4444', label: '🔴 High' },
    CRITICAL: { bg: '#fce7f3', color: '#831843', border: '#f9a8d4', dot: '#ec4899', label: '🚨 Critical' },
};

const STATUS_STYLES = {
    OPEN: { bg: '#fee2e2', color: '#991b1b', border: '#fca5a5', dot: '#ef4444' },
    PENDING: { bg: '#fef3c7', color: '#92400e', border: '#fcd34d', dot: '#f59e0b' },
    RESOLVED: { bg: '#d1fae5', color: '#065f46', border: '#6ee7b7', dot: '#10b981' },
    CLOSED: { bg: '#f3f4f6', color: '#374151', border: '#d1d5db', dot: '#9ca3af' },
};

const SeverityBadge = ({ severity }) => {
    const s = SEVERITY_STYLES[(severity || 'LOW').toUpperCase()] || SEVERITY_STYLES.LOW;
    return (
        <span style={{
            background: s.bg, color: s.color, border: `1px solid ${s.border}`,
            padding: '4px 12px', borderRadius: 20, fontSize: 11, fontWeight: 700,
            letterSpacing: '0.05em', display: 'inline-flex', alignItems: 'center', gap: 5,
        }}>
            <span style={{ width: 6, height: 6, borderRadius: '50%', background: s.dot, flexShrink: 0 }} />
            {s.label}
        </span>
    );
};

const StatusBadge = ({ status }) => {
    const s = STATUS_STYLES[(status || 'OPEN').toUpperCase()] || STATUS_STYLES.OPEN;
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

const EMPTY_FORM = {
    carId: '', bookingId: '', description: '', severity: 'LOW', estimatedCost: '',
};

export default function VendorDamageReportsPage({ onNavigate }) {
    const [reports, setReports] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');
    const [success, setSuccess] = useState('');
    const [filter, setFilter] = useState('');
    const [showModal, setShowModal] = useState(false);
    const [form, setForm] = useState(EMPTY_FORM);
    const [saving, setSaving] = useState(false);

    const load = useCallback(() => {
        setLoading(true);
        vendorAPI.getDamageReports()
            .then(r => { if (r.success) setReports(r.data || []); else setError(r.message || 'Failed to load damage reports'); })
            .catch(e => setError(e.message))
            .finally(() => setLoading(false));
    }, []);

    useEffect(() => { load(); }, [load]);

    const handleSubmit = async () => {
        if (!form.carId || !form.description || !form.severity) {
            setError('Please fill in Car ID, Description, and Severity.');
            return;
        }
        setSaving(true);
        setError('');
        try {
            const payload = {
                carId: Number(form.carId),
                bookingId: form.bookingId ? Number(form.bookingId) : null,
                description: form.description,
                severity: form.severity,
                estimatedCost: form.estimatedCost ? Number(form.estimatedCost) : null,
            };
            const r = await vendorAPI.reportDamage(payload);
            if (r.success) {
                setSuccess('Damage report submitted successfully!');
                setShowModal(false);
                setForm(EMPTY_FORM);
                load();
                setTimeout(() => setSuccess(''), 4000);
            } else {
                setError(r.message || 'Failed to submit report');
            }
        } catch (e) {
            setError(e.message);
        } finally {
            setSaving(false);
        }
    };

    if (loading) return <Loading text="Loading damage reports..." />;

    const filtered = filter
        ? reports.filter(r => (r.status || '').toUpperCase() === filter || (r.severity || '').toUpperCase() === filter)
        : reports;

    const openCount = reports.filter(r => (r.status || '').toUpperCase() !== 'CLOSED' && (r.status || '').toUpperCase() !== 'RESOLVED').length;
    const totalCost = reports.reduce((s, r) => s + Number(r.estimated_cost || r.estimatedCost || 0), 0);
    const highCount = reports.filter(r => ['HIGH', 'CRITICAL'].includes((r.severity || '').toUpperCase())).length;

    return (
        <div className="page-container">
            {/* Report Damage Modal */}
            {showModal && (
                <div style={{
                    position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.6)',
                    display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 1000,
                    backdropFilter: 'blur(4px)',
                }}>
                    <div style={{
                        background: 'var(--surface)', borderRadius: 20, padding: 32,
                        width: 480, border: '1px solid var(--border)',
                        boxShadow: '0 20px 60px rgba(0,0,0,0.4)',
                    }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20 }}>
                            <div>
                                <h3 style={{ margin: 0, color: 'var(--text-primary)', fontSize: 18, fontWeight: 800 }}>🔧 Report Damage</h3>
                                <p style={{ margin: '4px 0 0', color: 'var(--text-muted)', fontSize: 12 }}>Submit a new damage report for a car in your fleet</p>
                            </div>
                            <button onClick={() => { setShowModal(false); setForm(EMPTY_FORM); setError(''); }}
                                style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--text-muted)', fontSize: 20, padding: 4 }}>✕</button>
                        </div>

                        {error && <Alert type="error">{error}</Alert>}

                        <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
                            {/* Car ID */}
                            <div>
                                <label style={{ fontSize: 12, fontWeight: 700, color: 'var(--text-muted)', display: 'block', marginBottom: 6, textTransform: 'uppercase', letterSpacing: '0.6px' }}>
                                    Car ID <span style={{ color: '#ef4444' }}>*</span>
                                </label>
                                <input
                                    type="number"
                                    placeholder="Enter car ID (from My Cars page)"
                                    value={form.carId}
                                    onChange={e => setForm(f => ({ ...f, carId: e.target.value }))}
                                    style={inputStyle}
                                />
                            </div>

                            {/* Booking ID (optional) */}
                            <div>
                                <label style={{ fontSize: 12, fontWeight: 700, color: 'var(--text-muted)', display: 'block', marginBottom: 6, textTransform: 'uppercase', letterSpacing: '0.6px' }}>
                                    Booking ID <span style={{ color: 'var(--text-muted)', fontWeight: 400 }}>(optional)</span>
                                </label>
                                <input
                                    type="number"
                                    placeholder="Link to a booking if applicable"
                                    value={form.bookingId}
                                    onChange={e => setForm(f => ({ ...f, bookingId: e.target.value }))}
                                    style={inputStyle}
                                />
                            </div>

                            {/* Severity */}
                            <div>
                                <label style={{ fontSize: 12, fontWeight: 700, color: 'var(--text-muted)', display: 'block', marginBottom: 6, textTransform: 'uppercase', letterSpacing: '0.6px' }}>
                                    Severity <span style={{ color: '#ef4444' }}>*</span>
                                </label>
                                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', gap: 8 }}>
                                    {['LOW', 'MEDIUM', 'HIGH', 'CRITICAL'].map(sev => {
                                        const s = SEVERITY_STYLES[sev];
                                        const isSelected = form.severity === sev;
                                        return (
                                            <button key={sev} onClick={() => setForm(f => ({ ...f, severity: sev }))}
                                                style={{
                                                    padding: '8px 0', borderRadius: 8, cursor: 'pointer', fontWeight: 700,
                                                    fontSize: 11, border: `2px solid ${isSelected ? s.dot : 'var(--border)'}`,
                                                    background: isSelected ? s.bg : 'var(--bg2)', color: isSelected ? s.color : 'var(--text-muted)',
                                                    transition: 'all 0.15s',
                                                }}>
                                                {s.label}
                                            </button>
                                        );
                                    })}
                                </div>
                            </div>

                            {/* Estimated Cost */}
                            <div>
                                <label style={{ fontSize: 12, fontWeight: 700, color: 'var(--text-muted)', display: 'block', marginBottom: 6, textTransform: 'uppercase', letterSpacing: '0.6px' }}>
                                    Estimated Repair Cost (₹) <span style={{ color: 'var(--text-muted)', fontWeight: 400 }}>(optional)</span>
                                </label>
                                <input
                                    type="number"
                                    placeholder="e.g. 5000"
                                    value={form.estimatedCost}
                                    onChange={e => setForm(f => ({ ...f, estimatedCost: e.target.value }))}
                                    style={inputStyle}
                                />
                            </div>

                            {/* Description */}
                            <div>
                                <label style={{ fontSize: 12, fontWeight: 700, color: 'var(--text-muted)', display: 'block', marginBottom: 6, textTransform: 'uppercase', letterSpacing: '0.6px' }}>
                                    Description <span style={{ color: '#ef4444' }}>*</span>
                                </label>
                                <textarea
                                    placeholder="Describe the damage in detail..."
                                    value={form.description}
                                    onChange={e => setForm(f => ({ ...f, description: e.target.value }))}
                                    rows={4}
                                    style={{ ...inputStyle, resize: 'vertical', minHeight: 90, fontFamily: 'inherit' }}
                                />
                            </div>
                        </div>

                        <div style={{ display: 'flex', gap: 10, marginTop: 20 }}>
                            <button className="btn-primary" onClick={handleSubmit} disabled={saving} style={{ flex: 1 }}>
                                {saving ? 'Submitting...' : '🔧 Submit Report'}
                            </button>
                            <button className="btn-secondary" onClick={() => { setShowModal(false); setForm(EMPTY_FORM); setError(''); }} style={{ flex: 1 }}>
                                Cancel
                            </button>
                        </div>
                    </div>
                </div>
            )}

            {/* Page Header */}
            <div className="page-header">
                <div>
                    <h1 className="page-title">🔧 Damage Reports</h1>
                    <p className="page-subtitle">{reports.length} reports • Track and manage damage on your fleet</p>
                </div>
                <button className="btn-primary" onClick={() => setShowModal(true)}>
                    + Report Damage
                </button>
            </div>

            {error && !showModal && <Alert type="error">{error}</Alert>}
            {success && <Alert type="success">{success}</Alert>}

            {/* Summary Cards */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 16, marginBottom: 24 }}>
                {[
                    { icon: '🔓', label: 'Open Reports', value: openCount, color: '#ef4444', bg: '#fee2e2', border: '#fca5a5' },
                    { icon: '🚨', label: 'High / Critical', value: highCount, color: '#f59e0b', bg: '#fef3c7', border: '#fcd34d' },
                    { icon: '💸', label: 'Total Est. Cost', value: fmtCurrency(totalCost), color: '#6366f1', bg: '#ede9fe', border: '#c4b5fd', isText: true },
                ].map(card => (
                    <div key={card.label} style={{
                        background: 'var(--surface)', border: `1px solid var(--border)`,
                        borderRadius: 14, padding: '18px 22px',
                        display: 'flex', alignItems: 'center', gap: 14,
                    }}>
                        <div style={{
                            width: 46, height: 46, borderRadius: 11,
                            background: card.bg, border: `1px solid ${card.border}`,
                            display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 22, flexShrink: 0,
                        }}>{card.icon}</div>
                        <div>
                            <div style={{ fontSize: 11, color: 'var(--text-muted)', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.8px', marginBottom: 4 }}>
                                {card.label}
                            </div>
                            <div style={{ fontSize: card.isText ? 18 : 24, fontWeight: 800, color: card.color, lineHeight: 1.1 }}>
                                {card.value}
                            </div>
                        </div>
                    </div>
                ))}
            </div>

            {/* Filter Pills */}
            <div style={{ display: 'flex', gap: 8, marginBottom: 20, flexWrap: 'wrap' }}>
                {[
                    { label: 'All', key: '' },
                    { label: '🔓 Open', key: 'OPEN' },
                    { label: '🟡 Pending', key: 'PENDING' },
                    { label: '✅ Resolved', key: 'RESOLVED' },
                    { label: '🔒 Closed', key: 'CLOSED' },
                    { label: '🔴 High', key: 'HIGH' },
                    { label: '🚨 Critical', key: 'CRITICAL' },
                ].map(f => (
                    <button key={f.key} onClick={() => setFilter(f.key)}
                        style={{
                            padding: '6px 14px', borderRadius: 20, fontSize: 12, cursor: 'pointer', fontWeight: 600,
                            border: `1px solid ${filter === f.key ? 'var(--primary)' : 'var(--border)'}`,
                            background: filter === f.key ? 'rgba(37,99,235,0.1)' : 'var(--surface)',
                            color: filter === f.key ? 'var(--primary)' : 'var(--text-muted)',
                            transition: 'all 0.15s',
                        }}>{f.label}</button>
                ))}
            </div>

            {/* Table */}
            {filtered.length === 0 ? (
                <div style={{
                    textAlign: 'center', padding: '80px 20px',
                    background: 'var(--surface)', borderRadius: 16, border: '1px solid var(--border)',
                }}>
                    <div style={{ fontSize: 56, marginBottom: 16 }}>✅</div>
                    <div style={{ fontSize: 18, fontWeight: 700, color: 'var(--text-primary)', marginBottom: 8 }}>
                        {filter ? `No ${filter.toLowerCase()} reports` : 'No damage reports'}
                    </div>
                    <div style={{ fontSize: 13, color: 'var(--text-muted)', marginBottom: 20 }}>
                        Your fleet is in great shape! Report any damage you notice to keep records updated.
                    </div>
                    <button className="btn-primary" onClick={() => setShowModal(true)}>+ Report Damage</button>
                </div>
            ) : (
                <div className="table-container">
                    <div className="table-header">
                        <div className="table-title">Damage Reports</div>
                        <div style={{ fontSize: 12, color: 'var(--text-muted)', fontWeight: 600, background: 'var(--bg2)', padding: '4px 10px', borderRadius: 6 }}>
                            {filtered.length} records
                        </div>
                    </div>
                    <table>
                        <thead>
                            <tr>
                                <th>#</th>
                                <th>Car</th>
                                <th>Booking</th>
                                <th>Reported By</th>
                                <th>Description</th>
                                <th>Severity</th>
                                <th>Est. Cost</th>
                                <th>Status</th>
                                <th>Date</th>
                            </tr>
                        </thead>
                        <tbody>
                            {filtered.map((r, idx) => (
                                <tr key={r.id}>
                                    <td style={{ color: 'var(--text-muted)', fontWeight: 600 }}>{idx + 1}</td>
                                    <td>
                                        <div style={{ fontWeight: 700, color: 'var(--text-primary)' }}>
                                            {r.brand && r.model ? `${r.brand} ${r.model}` : `Car #${r.car_id || r.carId}`}
                                        </div>
                                        {r.registration_no && (
                                            <div style={{ fontSize: 11, color: 'var(--text-muted)', fontFamily: 'monospace' }}>{r.registration_no}</div>
                                        )}
                                    </td>
                                    <td style={{ fontFamily: 'monospace', fontSize: 12 }}>
                                        {r.booking_id || r.bookingId ? `#${r.booking_id || r.bookingId}` : <span style={{ color: 'var(--text-muted)' }}>—</span>}
                                    </td>
                                    <td style={{ fontWeight: 600 }}>
                                        {r.reported_by_name || r.reportedByName || `User #${r.reported_by || r.reportedBy}`}
                                    </td>
                                    <td style={{ maxWidth: 220 }}>
                                        <div style={{
                                            fontSize: 12, color: 'var(--text-secondary)',
                                            whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis', maxWidth: 220,
                                        }} title={r.description}>
                                            {r.description || '—'}
                                        </div>
                                    </td>
                                    <td><SeverityBadge severity={r.severity} /></td>
                                    <td style={{ fontWeight: 700, color: r.estimated_cost || r.estimatedCost ? 'var(--text-primary)' : 'var(--text-muted)' }}>
                                        {fmtCurrency(r.estimated_cost || r.estimatedCost)}
                                    </td>
                                    <td><StatusBadge status={r.status} /></td>
                                    <td style={{ fontSize: 12, color: 'var(--text-muted)' }}>{fmtDate(r.created_at || r.createdAt)}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            )}
        </div>
    );
}

const inputStyle = {
    width: '100%', padding: '10px 14px', borderRadius: 8, boxSizing: 'border-box',
    border: '1px solid var(--border)', background: 'var(--bg2)',
    color: 'var(--text-primary)', fontSize: 13,
};