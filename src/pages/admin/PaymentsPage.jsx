import React, { useEffect, useState } from 'react';
import { paymentsAPI } from '../../services/api';
import { Loading, EmptyState, Alert, StatusBadge, Pagination } from '../../components/common/UIComponents';

export default function PaymentsPage() {
  const [payments, setPayments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [page, setPage] = useState(0);

  const fetch = async () => {
    setLoading(true); setError('');
    try {
      const res = await paymentsAPI.getAll(page);
      if (res.success) setPayments(res.data || []);
      else setError(res.message);
    } catch (e) { setError(e.message); }
    finally { setLoading(false); }
  };

  useEffect(() => { fetch(); }, [page]);

  const handleRefund = async (id) => {
    if (!window.confirm('Process refund for this payment?')) return;
    try {
      const res = await paymentsAPI.refund(id);
      if (res.success) { setSuccess('Refund processed.'); fetch(); }
      else setError(res.message);
    } catch (e) { setError(e.message); }
  };

  const currency = (n) => `₹${Number(n || 0).toLocaleString('en-IN')}`;
  const fmt = (d) => d ? new Date(d).toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit' }) : '—';

  const totalRevenue = payments.filter(p => p.status === 'SUCCESS').reduce((s, p) => s + Number(p.amount || 0), 0);

  return (
    <div className="page-container">
      <div className="page-header">
        <div>
          <h1 className="page-title">Payments</h1>
          <p className="page-subtitle">Revenue: <strong style={{ color: 'var(--success)' }}>{currency(totalRevenue)}</strong> from {payments.filter(p => p.status === 'SUCCESS').length} transactions</p>
        </div>
      </div>

      {success && <Alert type="success">{success}</Alert>}
      {error && <Alert type="error">{error}</Alert>}

      {loading ? <Loading /> : (
        <div className="table-container">
          <div className="table-header">
            <div className="table-title">Transaction History</div>
            <div style={{ fontSize: 12, color: 'var(--text-muted)', fontWeight: 600 }}>{payments.length} records</div>
          </div>
          {payments.length === 0 ? <EmptyState icon="💳" title="No payments yet" /> : (
            <table>
              <thead>
                <tr>
                  <th>Transaction ID</th>
                  <th>Booking #</th>
                  <th>Customer</th>
                  <th>Amount</th>
                  <th>Method</th>
                  <th>Status</th>
                  <th>Date</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {payments.map(p => (
                  <tr key={p.id}>
                    <td><span style={{ fontFamily: 'var(--font-mono)', fontSize: 11.5, color: 'var(--text-muted)' }}>#{p.transactionId || p.id}</span></td>
                    <td><span style={{ fontFamily: 'var(--font-mono)', fontSize: 12, color: 'var(--primary)', fontWeight: 600 }}>{p.bookingNumber || `B#${p.bookingId}`}</span></td>
                    <td style={{ fontWeight: 600 }}>{p.customerName || '—'}</td>
                    <td style={{ fontWeight: 800, color: 'var(--text-primary)', fontFamily: 'var(--font-display)', fontSize: 15 }}>{currency(p.amount)}</td>
                    <td><span style={{ fontSize: 12, background: 'var(--bg2)', padding: '2px 8px', borderRadius: 5, fontWeight: 600 }}>{p.paymentMethod || 'CASH'}</span></td>
                    <td><StatusBadge status={p.status} /></td>
                    <td style={{ fontSize: 12, color: 'var(--text-muted)' }}>{fmt(p.createdAt)}</td>
                    <td>
                      {p.status === 'SUCCESS' && (
                        <button className="btn-icon" title="Process Refund" onClick={() => handleRefund(p.id)} style={{ color: 'var(--secondary)' }}>↩</button>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
          <Pagination page={page} onPageChange={setPage} hasMore={payments.length === 10} />
        </div>
      )}
    </div>
  );
}
