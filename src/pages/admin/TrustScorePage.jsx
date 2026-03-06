// 
import React, { useEffect, useState } from 'react';
import { trustScoreAPI, adminExtAPI } from '../../services/api';
import { Loading, Alert, Pagination } from '../../components/common/UIComponents';

export default function TrustScorePage() {
    const [activeTab, setActiveTab] = useState('trust');
    const [scores, setScores] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');
    const [success, setSuccess] = useState('');
    const [page, setPage] = useState(0);
    const [recalcId, setRecalcId] = useState(null);

    // Fraud tab state
    const [suspiciousUsers, setSuspiciousUsers] = useState([]);
    const [paymentFailures, setPaymentFailures] = useState([]);
    const [fraudLoading, setFraudLoading] = useState(false);
    const [fraudError, setFraudError] = useState('');

    useEffect(() => {
        const fetchScores = async () => {
            setLoading(true);
            try {
                const res = await trustScoreAPI.getAll(page, 20);
                const list = Array.isArray(res?.data) ? res.data
                    : Array.isArray(res?.data?.content) ? res.data.content
                        : Array.isArray(res) ? res : [];
                setScores(list);
            } catch (e) { setError(e.message); }
            finally { setLoading(false); }
        };
        fetchScores();
    }, [page]);

    // ✅ NEW: Load fraud data when switching to fraud tab — calls GET /api/admin/fraud/suspicious-users
    useEffect(() => {
        if (activeTab !== 'fraud') return;
        setFraudLoading(true); setFraudError('');
        Promise.all([
            adminExtAPI.getSuspiciousUsers(),
            adminExtAPI.getPaymentFailures(),
        ]).then(([susRes, failRes]) => {
            setSuspiciousUsers(Array.isArray(susRes?.data) ? susRes.data : []);
            setPaymentFailures(Array.isArray(failRes?.data) ? failRes.data : []);
        }).catch(e => setFraudError(e.message))
            .finally(() => setFraudLoading(false));
    }, [activeTab]);

    const handleRecalculate = async (userId) => {
        setRecalcId(userId);
        try {
            const res = await trustScoreAPI.recalculate(userId);
            if (res.success !== false) {
                setSuccess(`Score recalculated for user #${userId}`);
                setScores(prev => prev.map(s => s.userId === userId ? (res.data || s) : s));
            } else setError(res.message);
        } catch (e) { setError(e.message); }
        finally { setRecalcId(null); }
    };

    const gradeColor = { A: '#16a34a', B: '#2563eb', C: '#d97706', D: '#ea580c', F: '#dc2626' };

    const scoreBar = (score) => {
        const pct = Math.min(100, Math.max(0, score));
        const color = pct >= 80 ? '#16a34a' : pct >= 60 ? '#2563eb' : pct >= 40 ? '#d97706' : '#dc2626';
        return (
            <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                <div style={{ flex: 1, height: 8, background: 'var(--bg2)', borderRadius: 999, overflow: 'hidden' }}>
                    <div style={{ width: `${pct}%`, height: '100%', background: color, borderRadius: 999, transition: 'width 0.4s' }} />
                </div>
                <span style={{ fontSize: 13, fontWeight: 800, color, minWidth: 32 }}>{pct}</span>
            </div>
        );
    };

    return (
        <div className="page-container">
            <div className="page-header">
                <div>
                    <h1 className="page-title">Trust Score & Fraud</h1>
                    <p className="page-subtitle">Customer reliability scores and suspicious activity</p>
                </div>
            </div>

            {/* Tabs */}
            <div style={{ display: 'flex', gap: 4, marginBottom: 24, background: 'var(--bg2)', borderRadius: 12, padding: 4, width: 'fit-content' }}>
                {[
                    { id: 'trust', label: '🏅 Trust Scores' },
                    { id: 'fraud', label: '🚨 Fraud Detection' },
                ].map(tab => (
                    <button key={tab.id} onClick={() => setActiveTab(tab.id)}
                        style={{
                            padding: '8px 20px', borderRadius: 10, border: 'none', cursor: 'pointer',
                            fontWeight: 700, fontSize: 13, fontFamily: 'var(--font)',
                            background: activeTab === tab.id ? 'var(--card-bg)' : 'transparent',
                            color: activeTab === tab.id ? 'var(--primary)' : 'var(--text-muted)',
                            boxShadow: activeTab === tab.id ? 'var(--shadow-sm)' : 'none',
                        }}>{tab.label}</button>
                ))}
            </div>

            {/* ── TRUST SCORES TAB ── */}
            {activeTab === 'trust' && (<>

                {success && <Alert type="success">{success}</Alert>}
                {error && <Alert type="error">{error}</Alert>}

                {/* Legend */}
                <div style={{ display: 'flex', gap: 12, marginBottom: 20, flexWrap: 'wrap' }}>
                    {[['A', '80-100', '#16a34a'], ['B', '60-79', '#2563eb'], ['C', '40-59', '#d97706'], ['D', '20-39', '#ea580c'], ['F', '0-19', '#dc2626']].map(([grade, range, color]) => (
                        <div key={grade} style={{ display: 'flex', alignItems: 'center', gap: 6, padding: '4px 12px', borderRadius: 20, background: `${color}15`, border: `1px solid ${color}30` }}>
                            <span style={{ fontWeight: 800, color, fontSize: 14 }}>{grade}</span>
                            <span style={{ fontSize: 12, color: 'var(--text-muted)' }}>{range}</span>
                        </div>
                    ))}
                </div>

                {loading ? <Loading /> : (
                    <div className="table-container">
                        <table>
                            <thead>
                                <tr>
                                    <th>User</th><th>Grade</th><th>Score</th><th>Completed</th>
                                    <th>Cancelled</th><th>Late Returns</th><th>Damages</th><th>Actions</th>
                                </tr>
                            </thead>
                            <tbody>
                                {scores.length === 0 ? (
                                    <tr><td colSpan={8} style={{ textAlign: 'center', padding: 32, color: 'var(--text-muted)' }}>No trust scores found</td></tr>
                                ) : scores.map(s => (
                                    <tr key={s.id || s.userId}>
                                        <td>
                                            <div style={{ fontWeight: 700 }}>{s.userName || s.userFullName || `User #${s.userId}`}</div>
                                            <div style={{ fontSize: 11, color: 'var(--text-muted)' }}>{s.userEmail || ''}</div>
                                        </td>
                                        <td>
                                            <span style={{ fontSize: 20, fontWeight: 900, color: gradeColor[s.grade] || '#6b7280' }}>
                                                {s.grade || '?'}
                                            </span>
                                        </td>
                                        <td style={{ minWidth: 140 }}>{scoreBar(s.score || 0)}</td>
                                        <td style={{ fontWeight: 700, color: '#16a34a' }}>{s.completedBookings || 0}</td>
                                        <td style={{ fontWeight: 700, color: '#dc2626' }}>{s.cancelledBookings || 0}</td>
                                        <td style={{ fontWeight: 700, color: '#d97706' }}>{s.lateReturns || 0}</td>
                                        <td style={{ fontWeight: 700, color: '#7c3aed' }}>{s.damageIncidents || 0}</td>
                                        <td>
                                            <button className="btn-secondary" style={{ fontSize: 12 }}
                                                disabled={recalcId === s.userId}
                                                onClick={() => handleRecalculate(s.userId)}>
                                                {recalcId === s.userId ? '...' : '🔄 Recalc'}
                                            </button>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                        <Pagination page={page} onPageChange={setPage} hasMore={scores.length === 20} />
                    </div>
                )}
            </>)}

            {/* ── FRAUD DETECTION TAB ── calls GET /api/admin/fraud/suspicious-users + payment-failures */}
            {activeTab === 'fraud' && (
                <>
                    {fraudError && <Alert type="error">{fraudError}</Alert>}
                    {fraudLoading ? <Loading text="Scanning for suspicious activity..." /> : (
                        <div style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
                            <div>
                                <div style={{ fontFamily: 'var(--font-display)', fontSize: 16, fontWeight: 800, color: 'var(--text-primary)', marginBottom: 14, display: 'flex', alignItems: 'center', gap: 8 }}>
                                    <span style={{ background: '#fee2e2', color: '#dc2626', padding: '4px 10px', borderRadius: 8, fontSize: 13 }}>🚩</span>
                                    High Cancellation Rate (&ge;50% cancel rate, &ge;3 bookings)
                                </div>
                                <div className="table-container">
                                    <table>
                                        <thead><tr><th>User</th><th>Email</th><th>Total Bookings</th><th>Cancellations</th><th>Cancel Rate</th></tr></thead>
                                        <tbody>
                                            {suspiciousUsers.length === 0 ? (
                                                <tr><td colSpan={5} style={{ textAlign: 'center', padding: 24, color: 'var(--text-muted)' }}>✅ No suspicious users detected</td></tr>
                                            ) : suspiciousUsers.map((u, i) => (
                                                <tr key={i}>
                                                    <td style={{ fontWeight: 700 }}>{u.full_name || u.fullName || `User #${u.id}`}</td>
                                                    <td style={{ fontSize: 12, color: 'var(--text-muted)' }}>{u.email}</td>
                                                    <td style={{ fontWeight: 600 }}>{u.totalBookings}</td>
                                                    <td style={{ fontWeight: 700, color: '#dc2626' }}>{u.cancellations}</td>
                                                    <td><span style={{ background: '#fee2e2', color: '#991b1b', padding: '2px 10px', borderRadius: 20, fontSize: 12, fontWeight: 800 }}>{Number(u.cancelRate || 0).toFixed(1)}%</span></td>
                                                </tr>
                                            ))}
                                        </tbody>
                                    </table>
                                </div>
                            </div>
                            <div>
                                <div style={{ fontFamily: 'var(--font-display)', fontSize: 16, fontWeight: 800, color: 'var(--text-primary)', marginBottom: 14, display: 'flex', alignItems: 'center', gap: 8 }}>
                                    <span style={{ background: '#fef3c7', color: '#d97706', padding: '4px 10px', borderRadius: 8, fontSize: 13 }}>💳</span>
                                    Repeated Payment Failures (&ge;2 failures in last 30 days)
                                </div>
                                <div className="table-container">
                                    <table>
                                        <thead><tr><th>User</th><th>Email</th><th>Failed Payments</th><th>Last Failure</th></tr></thead>
                                        <tbody>
                                            {paymentFailures.length === 0 ? (
                                                <tr><td colSpan={4} style={{ textAlign: 'center', padding: 24, color: 'var(--text-muted)' }}>✅ No repeated payment failures</td></tr>
                                            ) : paymentFailures.map((u, i) => (
                                                <tr key={i}>
                                                    <td style={{ fontWeight: 700 }}>{u.full_name || u.fullName || `User #${u.id}`}</td>
                                                    <td style={{ fontSize: 12, color: 'var(--text-muted)' }}>{u.email}</td>
                                                    <td style={{ fontWeight: 700, color: '#d97706' }}>{u.failedPayments}</td>
                                                    <td style={{ fontSize: 12, color: 'var(--text-muted)' }}>{u.lastFailure ? new Date(u.lastFailure).toLocaleDateString('en-IN') : '—'}</td>
                                                </tr>
                                            ))}
                                        </tbody>
                                    </table>
                                </div>
                            </div>
                        </div>
                    )}
                </>
            )}
        </div>
    );
}