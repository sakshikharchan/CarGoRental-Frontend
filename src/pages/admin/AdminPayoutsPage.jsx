import React, { useEffect, useState, useCallback } from 'react';
import { adminExtAPI } from '../../services/api';
import { Loading, Alert, Modal, Pagination } from '../../components/common/UIComponents';

const fmt = (d) => d ? new Date(d).toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' }) : '—';
const currency = (n) => `₹${Number(n || 0).toLocaleString('en-IN', { minimumFractionDigits: 2 })}`;

const STATUS_STYLE = {
    PENDING: { bg: '#fef3c730', color: '#d97706', border: 'rgba(217,119,6,0.25)', dot: '#f59e0b' },
    PROCESSED: { bg: '#dbeafe30', color: '#2563eb', border: 'rgba(37,99,235,0.25)', dot: '#3b82f6' },
    PAID: { bg: '#d1fae530', color: '#059669', border: 'rgba(5,150,105,0.25)', dot: '#10b981' },
    FAILED: { bg: '#fee2e230', color: '#dc2626', border: 'rgba(220,38,38,0.25)', dot: '#ef4444' },
};

function PayoutBadge({ status }) {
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

export default function AdminPayoutsPage() {
    const [payouts, setPayouts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');
    const [success, setSuccess] = useState('');
    const [page, setPage] = useState(0);
    const [statusFilter, setStatus] = useState('');
    const [showGenerate, setShowGen] = useState(false);
    const [genForm, setGenForm] = useState({ vendorId: '', amount: '', periodStart: '', periodEnd: '', notes: '' });
    const [generating, setGenerating] = useState(false);
    const [processPayout, setProcess] = useState(null);
    const [processForm, setProcForm] = useState({ referenceNumber: '', notes: '' });
    const [processing, setProcessing] = useState(false);

    const load = useCallback(async () => {
        setLoading(true); setError('');
        try {
            const res = await adminExtAPI.getPayouts(page, 20, statusFilter);
            const list = Array.isArray(res?.data) ? res.data
                : Array.isArray(res?.data?.content) ? res.data.content
                    : Array.isArray(res) ? res : [];
            setPayouts(list);
        } catch (e) { setError(e.message); }
        finally { setLoading(false); }
    }, [page, statusFilter]);

    useEffect(() => { load(); }, [load]);

    const handleGenerate = async () => {
        if (!genForm.vendorId || !genForm.amount) { setError('Vendor ID and amount are required.'); return; }
        setGenerating(true); setError('');
        try {
            const res = await adminExtAPI.generatePayout(genForm.vendorId, {
                amount: Number(genForm.amount),
                periodStart: genForm.periodStart || null,
                periodEnd: genForm.periodEnd || null,
                notes: genForm.notes || null,
            });
            if (res.success !== false) {
                setSuccess('Payout generated!');
                setShowGen(false);
                setGenForm({ vendorId: '', amount: '', periodStart: '', periodEnd: '', notes: '' });
                load();
                setTimeout(() => setSuccess(''), 4000);
            } else setError(res.message || 'Failed');
        } catch (e) { setError(e.message); }
        finally { setGenerating(false); }
    };

    const handleProcess = async () => {
        if (!processPayout) return;
        setProcessing(true); setError('');
        try {
            const res = await adminExtAPI.processPayout(processPayout.id, {
                referenceNumber: processForm.referenceNumber || null,
                notes: processForm.notes || null,
            });
            if (res.success !== false) {
                setSuccess('Payout marked as processed!');
                setProcess(null);
                setProcForm({ referenceNumber: '', notes: '' });
                load();
                setTimeout(() => setSuccess(''), 4000);
            } else setError(res.message || 'Failed');
        } catch (e) { setError(e.message); }
        finally { setProcessing(false); }
    };

    const pendingTotal = payouts.filter(p => p.status === 'PENDING').reduce((s, p) => s + Number(p.amount || 0), 0);
    const processedTotal = payouts.filter(p => ['PROCESSED', 'PAID'].includes(p.status)).reduce((s, p) => s + Number(p.amount || 0), 0);
    const failedTotal = payouts.filter(p => p.status === 'FAILED').reduce((s, p) => s + Number(p.amount || 0), 0);

    return (
        <div className="page-container">

            {/* Generate Modal */}
            {showGenerate && (
                <Modal title="💸 Generate Vendor Payout" onClose={() => { setShowGen(false); setError(''); }} size="500px">
                    {error && <Alert type="error">{error}</Alert>}
                    <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
                        <div className="form-row">
                            <div className="form-group" style={{ marginBottom: 0 }}>
                                <label className="form-label">Vendor ID <span style={{ color: 'var(--danger)' }}>*</span></label>
                                <input className="form-input" type="number" placeholder="e.g. 3"
                                    value={genForm.vendorId} onChange={e => setGenForm(f => ({ ...f, vendorId: e.target.value }))} />
                            </div>
                            <div className="form-group" style={{ marginBottom: 0 }}>
                                <label className="form-label">Amount (₹) <span style={{ color: 'var(--danger)' }}>*</span></label>
                                <input className="form-input" type="number" placeholder="e.g. 50000"
                                    value={genForm.amount} onChange={e => setGenForm(f => ({ ...f, amount: e.target.value }))} />
                            </div>
                        </div>
                        <div className="form-row">
                            <div className="form-group" style={{ marginBottom: 0 }}>
                                <label className="form-label">Period Start</label>
                                <input className="form-input" type="date"
                                    value={genForm.periodStart} onChange={e => setGenForm(f => ({ ...f, periodStart: e.target.value }))} />
                            </div>
                            <div className="form-group" style={{ marginBottom: 0 }}>
                                <label className="form-label">Period End</label>
                                <input className="form-input" type="date"
                                    value={genForm.periodEnd} onChange={e => setGenForm(f => ({ ...f, periodEnd: e.target.value }))} />
                            </div>
                        </div>
                        <div className="form-group" style={{ marginBottom: 0 }}>
                            <label className="form-label">Notes</label>
                            <textarea className="form-textarea" rows={2} placeholder="Optional..."
                                value={genForm.notes} onChange={e => setGenForm(f => ({ ...f, notes: e.target.value }))} />
                        </div>
                    </div>
                    <div style={{ display: 'flex', gap: 10, marginTop: 20 }}>
                        <button className="btn-primary" onClick={handleGenerate} disabled={generating} style={{ flex: 1 }}>
                            {generating ? 'Generating...' : '💸 Generate'}
                        </button>
                        <button className="btn-secondary" onClick={() => { setShowGen(false); setError(''); }} style={{ flex: 1 }}>Cancel</button>
                    </div>
                </Modal>
            )}

            {/* Process Modal */}
            {processPayout && (
                <Modal title="✅ Process Payout" onClose={() => { setProcess(null); setError(''); }} size="460px">
                    {error && <Alert type="error">{error}</Alert>}
                    <div style={{ background: 'var(--bg2)', borderRadius: 10, padding: '14px 18px', marginBottom: 18, border: '1px solid var(--border)' }}>
                        <div style={{ fontSize: 12, color: 'var(--text-muted)', marginBottom: 4 }}>Payout to Vendor #{processPayout.vendorId}</div>
                        <div style={{ fontSize: 24, fontWeight: 800, color: 'var(--primary)', fontFamily: 'var(--font-display)' }}>{currency(processPayout.amount)}</div>
                        {processPayout.periodStart && (
                            <div style={{ fontSize: 12, color: 'var(--text-muted)', marginTop: 4 }}>{fmt(processPayout.periodStart)} → {fmt(processPayout.periodEnd)}</div>
                        )}
                    </div>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
                        <div className="form-group" style={{ marginBottom: 0 }}>
                            <label className="form-label">Transaction / Reference No.</label>
                            <input className="form-input" placeholder="UTR, NEFT ref, or transaction ID"
                                value={processForm.referenceNumber} onChange={e => setProcForm(f => ({ ...f, referenceNumber: e.target.value }))} />
                        </div>
                        <div className="form-group" style={{ marginBottom: 0 }}>
                            <label className="form-label">Notes</label>
                            <textarea className="form-textarea" rows={2} placeholder="Optional..."
                                value={processForm.notes} onChange={e => setProcForm(f => ({ ...f, notes: e.target.value }))} />
                        </div>
                    </div>
                    <div style={{ display: 'flex', gap: 10, marginTop: 20 }}>
                        <button className="btn-primary" onClick={handleProcess} disabled={processing} style={{ flex: 1 }}>
                            {processing ? 'Processing...' : '✅ Mark Processed'}
                        </button>
                        <button className="btn-secondary" onClick={() => { setProcess(null); setError(''); }} style={{ flex: 1 }}>Cancel</button>
                    </div>
                </Modal>
            )}

            {/* Page Header */}
            <div className="page-header">
                <div>
                    <h1 className="page-title">💸 Vendor Payouts</h1>
                    <p className="page-subtitle">Generate and process vendor earnings payouts</p>
                </div>
                <button className="btn-primary" onClick={() => { setShowGen(true); setError(''); }}>
                    + Generate Payout
                </button>
            </div>

            {success && <Alert type="success">{success}</Alert>}
            {error && !showGenerate && !processPayout && <Alert type="error">{error}</Alert>}

            {/* Summary Cards */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: 16, marginBottom: 24 }}>
                {[
                    { label: 'Pending', value: currency(pendingTotal), count: payouts.filter(p => p.status === 'PENDING').length, color: '#d97706', bg: '#fef3c7', border: '#fcd34d', icon: '⏳' },
                    { label: 'Processed / Paid', value: currency(processedTotal), count: payouts.filter(p => ['PROCESSED', 'PAID'].includes(p.status)).length, color: '#059669', bg: '#d1fae5', border: '#6ee7b7', icon: '✅' },
                    { label: 'Failed', value: currency(failedTotal), count: payouts.filter(p => p.status === 'FAILED').length, color: '#dc2626', bg: '#fee2e2', border: '#fca5a5', icon: '❌' },
                ].map(c => (
                    <div key={c.label} style={{ background: 'var(--card-bg)', border: '1px solid var(--border)', borderRadius: 'var(--radius-lg)', padding: '18px 22px', display: 'flex', alignItems: 'center', gap: 14 }}>
                        <div style={{ width: 46, height: 46, borderRadius: 'var(--radius)', background: c.bg, border: `1px solid ${c.border}`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 22, flexShrink: 0 }}>{c.icon}</div>
                        <div>
                            <div style={{ fontSize: 11, color: 'var(--text-muted)', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.8px', marginBottom: 3 }}>{c.label}</div>
                            <div style={{ fontSize: 19, fontWeight: 800, color: c.color, fontFamily: 'var(--font-display)', lineHeight: 1.1 }}>{c.value}</div>
                            <div style={{ fontSize: 11, color: 'var(--text-muted)', marginTop: 2 }}>{c.count} record{c.count !== 1 ? 's' : ''}</div>
                        </div>
                    </div>
                ))}
            </div>

            {/* Filter Pills */}
            <div style={{ display: 'flex', gap: 8, marginBottom: 20, flexWrap: 'wrap' }}>
                {['', 'PENDING', 'PROCESSED', 'PAID', 'FAILED'].map(s => (
                    <button key={s} onClick={() => { setStatus(s); setPage(0); }} style={{
                        padding: '6px 16px', borderRadius: 20, border: '1px solid var(--border)',
                        background: statusFilter === s ? 'var(--primary)' : 'var(--card-bg)',
                        color: statusFilter === s ? '#fff' : 'var(--text-secondary)',
                        fontWeight: 600, fontSize: 13, cursor: 'pointer', fontFamily: 'var(--font)', transition: 'all 0.15s',
                    }}>
                        {s || 'All'}
                    </button>
                ))}
            </div>

            {loading ? <Loading /> : (
                <div className="table-container">
                    <div className="table-header">
                        <div className="table-title">Payout Records</div>
                        <div style={{ fontSize: 12, color: 'var(--text-muted)', fontWeight: 600 }}>{payouts.length} records</div>
                    </div>
                    {payouts.length === 0 ? (
                        <div className="empty-state">
                            <div className="empty-icon">💸</div>
                            <h3>No payouts found</h3>
                            <p>Click "Generate Payout" to create a vendor payout</p>
                        </div>
                    ) : (
                        <table>
                            <thead>
                                <tr>
                                    <th>#</th><th>Vendor</th><th>Amount</th><th>Period</th>
                                    <th>Reference</th><th>Status</th><th>Created</th><th>Processed On</th><th>Action</th>
                                </tr>
                            </thead>
                            <tbody>
                                {payouts.map((p, idx) => (
                                    <tr key={p.id}>
                                        <td style={{ color: 'var(--text-muted)', fontWeight: 600 }}>{idx + 1 + page * 20}</td>
                                        <td>
                                            <span style={{ background: 'var(--primary-light)', color: 'var(--primary)', padding: '3px 10px', borderRadius: 6, fontWeight: 700, fontSize: 12 }}>
                                                Vendor #{p.vendorId}
                                            </span>
                                            {p.vendorName && <div style={{ fontSize: 11, color: 'var(--text-muted)', marginTop: 2 }}>{p.vendorName}</div>}
                                        </td>
                                        <td style={{ fontWeight: 800, fontSize: 15, color: 'var(--text-primary)', fontFamily: 'var(--font-display)' }}>
                                            {currency(p.amount)}
                                        </td>
                                        <td style={{ fontSize: 12 }}>
                                            {p.periodStart ? (
                                                <>
                                                    <div style={{ fontWeight: 600 }}>{fmt(p.periodStart)}</div>
                                                    <div style={{ color: 'var(--text-muted)' }}>→ {fmt(p.periodEnd)}</div>
                                                </>
                                            ) : <span style={{ color: 'var(--text-muted)' }}>—</span>}
                                        </td>
                                        <td style={{ fontFamily: 'var(--font-mono)', fontSize: 11, color: 'var(--text-muted)' }}>
                                            {p.referenceNumber || '—'}
                                        </td>
                                        <td><PayoutBadge status={p.status} /></td>
                                        <td style={{ fontSize: 12, color: 'var(--text-muted)' }}>{fmt(p.createdAt)}</td>
                                        <td style={{ fontSize: 12, color: 'var(--text-muted)' }}>{p.processedAt ? fmt(p.processedAt) : '—'}</td>
                                        <td>
                                            {p.status === 'PENDING' && (
                                                <button className="btn-primary" style={{ fontSize: 12, padding: '5px 12px' }}
                                                    onClick={() => { setProcess(p); setProcForm({ referenceNumber: '', notes: '' }); setError(''); }}>
                                                    Process
                                                </button>
                                            )}
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    )}
                    <Pagination page={page} onPageChange={setPage} hasMore={payouts.length === 20} />
                </div>
            )}
        </div>
    );
}