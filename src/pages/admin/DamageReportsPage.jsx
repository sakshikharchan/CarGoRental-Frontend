import React, { useEffect, useState } from 'react';
import { damageReportsAPI } from '../../services/api';
import { Loading, Alert, Modal, Pagination } from '../../components/common/UIComponents';

export default function DamageReportsPage() {
    const [reports, setReports] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');
    const [success, setSuccess] = useState('');
    const [page, setPage] = useState(0);
    const [statusFilter, setStatusFilter] = useState('');
    const [selectedReport, setSelectedReport] = useState(null);
    const [updatingId, setUpdatingId] = useState(null);

    const fetchReports = async () => {
        setLoading(true);
        setError('');
        try {
            const res = await damageReportsAPI.getAll(page, 20);
            const list = Array.isArray(res?.data) ? res.data
                : Array.isArray(res?.data?.content) ? res.data.content
                    : Array.isArray(res) ? res : [];
            setReports(list);
        } catch (e) { setError(e.message); }
        finally { setLoading(false); }
    };

    useEffect(() => { fetchReports(); }, [page]);

    const handleStatusUpdate = async (id, status) => {
        setUpdatingId(id);
        try {
            const res = await damageReportsAPI.updateStatus(id, status);
            if (res.success !== false) {
                setSuccess(`Report ${status.toLowerCase()} successfully`);
                fetchReports();
                setSelectedReport(null);
            } else setError(res.message || 'Update failed');
        } catch (e) { setError(e.message); }
        finally { setUpdatingId(null); }
    };

    const severityColor = { LOW: '#16a34a', MEDIUM: '#d97706', HIGH: '#dc2626', CRITICAL: '#7c3aed' };
    const statusColor = { OPEN: '#dc2626', UNDER_REVIEW: '#d97706', RESOLVED: '#16a34a', CLOSED: '#6b7280' };

    const filtered = statusFilter ? reports.filter(r => r.status === statusFilter) : reports;

    return (
        <div className="page-container">
            <div className="page-header">
                <div>
                    <h1 className="page-title">Damage Reports</h1>
                    <p className="page-subtitle">{reports.length} total reports</p>
                </div>
            </div>

            {success && <Alert type="success">{success}</Alert>}
            {error && <Alert type="error">{error}</Alert>}

            {/* Status Filter */}
            <div style={{ display: 'flex', gap: 8, marginBottom: 20, flexWrap: 'wrap' }}>
                {['', 'OPEN', 'UNDER_REVIEW', 'RESOLVED', 'CLOSED'].map(s => (
                    <button key={s}
                        onClick={() => setStatusFilter(s)}
                        style={{
                            padding: '6px 16px', borderRadius: 20, border: '1px solid var(--border)',
                            background: statusFilter === s ? 'var(--primary)' : 'var(--card-bg)',
                            color: statusFilter === s ? '#fff' : 'var(--text-secondary)',
                            fontWeight: 600, fontSize: 13, cursor: 'pointer', fontFamily: 'var(--font)'
                        }}>
                        {s || 'All'}
                    </button>
                ))}
            </div>

            {loading ? <Loading /> : (
                <div className="table-container">
                    <table>
                        <thead>
                            <tr>
                                <th>Car</th><th>Booking #</th><th>Reported By</th>
                                <th>Severity</th><th>Est. Cost</th><th>Status</th><th>Date</th><th>Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {filtered.length === 0 ? (
                                <tr><td colSpan={8} style={{ textAlign: 'center', padding: 32, color: 'var(--text-muted)' }}>No damage reports found</td></tr>
                            ) : filtered.map(r => (
                                <tr key={r.id}>
                                    <td><strong>{r.brand} {r.model}</strong><br /><span style={{ fontSize: 11, color: 'var(--text-muted)' }}>{r.registrationNo}</span></td>
                                    <td style={{ fontFamily: 'var(--font-mono)', fontSize: 12 }}>{r.bookingNumber || '—'}</td>
                                    <td>{r.reportedByName || '—'}</td>
                                    <td>
                                        <span style={{ background: `${severityColor[r.severity]}18`, color: severityColor[r.severity], padding: '2px 10px', borderRadius: 20, fontSize: 12, fontWeight: 700 }}>
                                            {r.severity}
                                        </span>
                                    </td>
                                    <td style={{ fontWeight: 700 }}>₹{Number(r.estimatedCost || 0).toLocaleString()}</td>
                                    <td>
                                        <span style={{ background: `${statusColor[r.status] || '#6b7280'}18`, color: statusColor[r.status] || '#6b7280', padding: '2px 10px', borderRadius: 20, fontSize: 12, fontWeight: 700 }}>
                                            {r.status}
                                        </span>
                                    </td>
                                    <td style={{ fontSize: 12, color: 'var(--text-muted)' }}>{r.createdAt ? new Date(r.createdAt).toLocaleDateString('en-IN') : '—'}</td>
                                    <td>
                                        <button className="btn-secondary" style={{ fontSize: 12 }} onClick={() => setSelectedReport(r)}>View</button>
                                        {r.status === 'OPEN' && (
                                            <>
                                                <button className="btn-primary" style={{ fontSize: 12, marginLeft: 6 }}
                                                    disabled={updatingId === r.id}
                                                    onClick={() => handleStatusUpdate(r.id, 'UNDER_REVIEW')}>Review</button>
                                                <button style={{ fontSize: 12, marginLeft: 6, padding: '6px 12px', borderRadius: 8, border: 'none', background: '#16a34a', color: '#fff', cursor: 'pointer', fontFamily: 'var(--font)', fontWeight: 600 }}
                                                    disabled={updatingId === r.id}
                                                    onClick={() => handleStatusUpdate(r.id, 'RESOLVED')}>Resolve</button>
                                            </>
                                        )}
                                        {r.status === 'UNDER_REVIEW' && (
                                            <button style={{ fontSize: 12, marginLeft: 6, padding: '6px 12px', borderRadius: 8, border: 'none', background: '#16a34a', color: '#fff', cursor: 'pointer', fontFamily: 'var(--font)', fontWeight: 600 }}
                                                disabled={updatingId === r.id}
                                                onClick={() => handleStatusUpdate(r.id, 'RESOLVED')}>✓ Resolve</button>
                                        )}
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                    <Pagination page={page} onPageChange={setPage} hasMore={reports.length === 20} />
                </div>
            )}

            {/* Detail Modal */}
            {selectedReport && (
                <Modal title="Damage Report Detail" onClose={() => setSelectedReport(null)}>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
                        {[
                            ['Car', `${selectedReport.brand} ${selectedReport.model} (${selectedReport.registrationNo})`],
                            ['Booking #', selectedReport.bookingNumber || '—'],
                            ['Reported By', selectedReport.reportedByName || '—'],
                            ['Vendor', selectedReport.vendorName || '—'],
                            ['Description', selectedReport.description],
                            ['Severity', selectedReport.severity],
                            ['Estimated Cost', `₹${Number(selectedReport.estimatedCost || 0).toLocaleString()}`],
                            ['Status', selectedReport.status],
                            ['Date', selectedReport.createdAt ? new Date(selectedReport.createdAt).toLocaleString('en-IN') : '—'],
                        ].map(([label, value]) => (
                            <div key={label} style={{ display: 'flex', gap: 12 }}>
                                <span style={{ width: 130, fontSize: 12, fontWeight: 700, color: 'var(--text-muted)', textTransform: 'uppercase', flexShrink: 0 }}>{label}</span>
                                <span style={{ fontSize: 13, color: 'var(--text-primary)', fontWeight: 600 }}>{value}</span>
                            </div>
                        ))}
                    </div>
                    <div style={{ display: 'flex', gap: 10, marginTop: 20 }}>
                        <button className="btn-secondary" onClick={() => setSelectedReport(null)}>Close</button>
                        {selectedReport.status === 'OPEN' && (
                            <button className="btn-primary" onClick={() => handleStatusUpdate(selectedReport.id, 'RESOLVED')}>Mark Resolved</button>
                        )}
                        {(selectedReport.status === 'OPEN' || selectedReport.status === 'RESOLVED') && (
                            <button style={{ padding: '8px 16px', borderRadius: 8, border: 'none', background: '#6b7280', color: '#fff', cursor: 'pointer', fontFamily: 'var(--font)', fontWeight: 600 }}
                                onClick={() => handleStatusUpdate(selectedReport.id, 'CLOSED')}>Close Report</button>
                        )}
                    </div>
                </Modal>
            )}
        </div>
    );
}