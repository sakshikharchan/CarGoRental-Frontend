import React, { useEffect, useState } from 'react';
import { trustScoreAPI } from '../../services/api';
import { Loading, Alert, Pagination } from '../../components/common/UIComponents';

export default function TrustScorePage() {
    const [scores, setScores] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');
    const [success, setSuccess] = useState('');
    const [page, setPage] = useState(0);
    const [recalcId, setRecalcId] = useState(null);

    useEffect(() => {
        const fetch = async () => {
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
        fetch();
    }, [page]);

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
                    <h1 className="page-title">Trust Score Management</h1>
                    <p className="page-subtitle">Customer reliability scores based on booking behavior</p>
                </div>
            </div>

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
        </div>
    );
}