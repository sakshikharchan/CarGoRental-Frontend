import React, { useEffect, useState } from 'react';
import { bookingsAPI } from '../../services/api';
import { Loading, EmptyState, Alert, StatusBadge, Modal, Pagination } from '../../components/common/UIComponents';

const STATUSES = ['ALL', 'PENDING', 'CONFIRMED', 'ACTIVE', 'COMPLETED', 'CANCELLED'];

export default function BookingsPage({ customerOnly = false }) {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [page, setPage] = useState(0);
  const [statusFilter, setStatusFilter] = useState('ALL');
  const [selected, setSelected] = useState(null);
  const [newStatus, setNewStatus] = useState('');
  const [updating, setUpdating] = useState(false);

  const fetchBookings = async () => {
    setLoading(true); setError('');
    try {
      let res;
      if (customerOnly) {
        res = await bookingsAPI.getMy(page);
      } else if (statusFilter !== 'ALL') {
        res = await bookingsAPI.getByStatus(statusFilter, page);
      } else {
        res = await bookingsAPI.getAll(page);
      }
      if (res.success) setBookings(res.data || []);
      else setError(res.message);
    } catch (e) { setError(e.message); }
    finally { setLoading(false); }
  };

  useEffect(() => { fetchBookings(); }, [page, statusFilter, customerOnly]);

  const handleStatusUpdate = async () => {
    if (!newStatus || !selected) return;
    setUpdating(true);
    try {
      const res = await bookingsAPI.updateStatus(selected.id, newStatus);
      if (res.success) { setSuccess('Status updated successfully!'); setSelected(null); fetchBookings(); }
      else setError(res.message);
    } catch (e) { setError(e.message); }
    finally { setUpdating(false); }
  };

  const handleCancel = async (id) => {
    if (!window.confirm('Are you sure you want to cancel this booking?')) return;
    try {
      const res = await bookingsAPI.cancel(id);
      if (res.success) { setSuccess('Booking cancelled.'); fetchBookings(); }
      else setError(res.message);
    } catch (e) { setError(e.message); }
  };

  const fmt = (d) => {
    if (!d) return '—';
    // Handle LocalDate serialized as array [year, month, day]
    if (Array.isArray(d)) {
      const [y, m, day] = d;
      return new Date(y, m - 1, day).toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' });
    }
    return new Date(d).toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' });
  };
  const currency = (n) => n ? `₹${Number(n).toLocaleString('en-IN')}` : '—';

  const statusCounts = STATUSES.slice(1).reduce((acc, s) => {
    acc[s] = bookings.filter(b => b.status === s).length;
    return acc;
  }, {});

  return (
    <div className="page-container">
      <div className="page-header">
        <div>
          <h1 className="page-title">{customerOnly ? 'My Bookings' : 'All Bookings'}</h1>
          <p className="page-subtitle">Manage and track all rental bookings</p>
        </div>
        <div style={{ background: 'var(--card-bg)', border: '1px solid var(--border)', borderRadius: 8, padding: '6px 14px', fontSize: 13, fontWeight: 700, color: 'var(--text-muted)' }}>
          {bookings.length} records
        </div>
      </div>

      {success && <Alert type="success">{success}</Alert>}
      {error && <Alert type="error">{error}</Alert>}

      {/* Status Tabs */}
      <div className="cg-tabs">
        {STATUSES.map(s => (
          <button key={s} className={`cg-tab ${statusFilter === s ? 'active' : ''}`}
            onClick={() => { setStatusFilter(s); setPage(0); }}>
            {s}
            {s !== 'ALL' && statusCounts[s] > 0 && (
              <span style={{ marginLeft: 6, background: statusFilter === s ? 'var(--primary)' : 'var(--bg3)', color: statusFilter === s ? '#fff' : 'var(--text-muted)', borderRadius: 999, padding: '1px 6px', fontSize: 10, fontWeight: 800 }}>
                {statusCounts[s]}
              </span>
            )}
          </button>
        ))}
      </div>

      {loading ? <Loading /> : (
        <>
          {bookings.length === 0 ? (
            <EmptyState icon="📋" title="No bookings found" desc={statusFilter !== 'ALL' ? `No ${statusFilter.toLowerCase()} bookings` : 'No bookings available'} />
          ) : (
            <div className="table-container">
              <table>
                <thead>
                  <tr>
                    <th>Booking #</th>
                    <th>Customer</th>
                    <th>Car</th>
                    <th>Start Date</th>
                    <th>End Date</th>
                    <th>Amount</th>
                    <th>Status</th>
                    {!customerOnly && <th>Actions</th>}
                  </tr>
                </thead>
                <tbody>
                  {bookings.map(b => (
                    <tr key={b.id}>
                      <td>
                        <span style={{ fontFamily: 'var(--font-mono)', fontSize: 12, color: 'var(--primary)', fontWeight: 700, background: 'var(--primary-light)', padding: '2px 8px', borderRadius: 5 }}>
                          {b.bookingNumber || `#${b.id}`}
                        </span>
                      </td>
                      <td>
                        <div style={{ fontWeight: 600, color: 'var(--text-primary)' }}>{b.customerName || '—'}</div>
                        <div style={{ fontSize: 11.5, color: 'var(--text-muted)' }}>{b.customerEmail || b.customerPhone || ''}</div>
                      </td>
                      <td>
                        <div style={{ fontWeight: 600 }}>{b.carBrand && b.carModel ? `${b.carBrand} ${b.carModel}` : (b.carBrand || b.carModel || '—')}</div>
                        {b.carRegistrationNo && <div style={{ fontSize: 11.5, color: 'var(--text-muted)' }}>{b.carRegistrationNo}</div>}
                      </td>
                      <td style={{ fontSize: 13 }}>{fmt(b.pickupDate)}</td>
                      <td style={{ fontSize: 13 }}>{fmt(b.returnDate)}</td>
                      <td style={{ fontWeight: 700, color: 'var(--text-primary)' }}>{currency(b.totalAmount)}</td>
                      <td><StatusBadge status={b.status} /></td>
                      {!customerOnly && (
                        <td>
                          <div style={{ display: 'flex', gap: 6 }}>
                            <button className="btn-icon" title="Update Status" onClick={() => { setSelected(b); setNewStatus(b.status); }}>✏️</button>
                            {b.status !== 'CANCELLED' && b.status !== 'COMPLETED' && (
                              <button className="btn-icon" title="Cancel" style={{ color: 'var(--danger)' }} onClick={() => handleCancel(b.id)}>✕</button>
                            )}
                          </div>
                        </td>
                      )}
                    </tr>
                  ))}
                </tbody>
              </table>
              <Pagination page={page} onPageChange={setPage} hasMore={bookings.length === 10} />
            </div>
          )}
        </>
      )}

      {/* Update Status Modal */}
      {selected && (
        <Modal title="Update Booking Status" onClose={() => setSelected(null)}>
          <div style={{ marginBottom: 16 }}>
            <div style={{ fontSize: 13, color: 'var(--text-muted)', marginBottom: 12 }}>
              Booking <strong style={{ color: 'var(--primary)' }}>{selected.bookingNumber || `#${selected.id}`}</strong> — Current: <StatusBadge status={selected.status} />
            </div>
            <label className="form-label">New Status</label>
            <select className="form-select" value={newStatus} onChange={e => setNewStatus(e.target.value)}>
              {STATUSES.slice(1).map(s => <option key={s} value={s}>{s}</option>)}
            </select>
          </div>
          <div style={{ display: 'flex', gap: 10, justifyContent: 'flex-end' }}>
            <button className="btn-cg-secondary" onClick={() => setSelected(null)}>Cancel</button>
            <button className="btn-cg-primary" onClick={handleStatusUpdate} disabled={updating}>
              {updating ? 'Updating...' : 'Update Status'}
            </button>
          </div>
        </Modal>
      )}
    </div>
  );
}