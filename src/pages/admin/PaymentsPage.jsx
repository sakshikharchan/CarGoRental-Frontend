import React, { useEffect, useState } from 'react';
import { paymentsAPI } from '../../services/api';
import { Loading, EmptyState, Alert, StatusBadge, Pagination } from '../../components/common/UIComponents';

export default function PaymentsPage() {
  const [payments, setPayments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [page, setPage] = useState(0);

  // ✅ FIX 1: Renamed from `fetch` → `loadPayments` (was shadowing window.fetch)
  const loadPayments = async () => {
    setLoading(true);
    setError('');
    try {
      const res = await paymentsAPI.getAll(page);
      if (res.success) setPayments(res.data || []);
      else setError(res.message);
    } catch (e) {
      setError(e.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { loadPayments(); }, [page]);

  const handleRefund = async (id) => {
    if (!window.confirm('Process refund for this payment?')) return;
    setError('');
    try {
      const res = await paymentsAPI.refund(id);
      if (res.success) {
        setSuccess('Refund processed successfully.');
        // ✅ FIX 2: Auto-clear success message after 3 seconds
        setTimeout(() => setSuccess(''), 3000);
        loadPayments();
      } else {
        setError(res.message);
      }
    } catch (e) {
      setError(e.message);
    }
  };

  const currency = (n) => `₹${Number(n || 0).toLocaleString('en-IN')}`;

  const fmt = (d) =>
    d
      ? new Date(d).toLocaleDateString('en-IN', {
        day: '2-digit',
        month: 'short',
        year: 'numeric',
        hour: '2-digit',
        minute: '2-digit',
      })
      : '—';

  // ✅ FIX 3: Page-scoped revenue — clearly labelled, not misleading all-time total
  const successPayments = payments.filter((p) => p.paymentStatus === 'SUCCESS');
  const pageRevenue = successPayments.reduce((s, p) => s + Number(p.amount || 0), 0);

  // ✅ FIX 4: Determine if a row is a Razorpay test entry (for display hint)
  const isRazorpayTest = (p) =>
    p.transactionId && p.transactionId.startsWith('rzp_test_');

  // ✅ FIX 5: Resolve best display label for payment method
  const resolveMethod = (p) => {
    if (p.paymentMethod && p.paymentMethod !== 'UNKNOWN') return p.paymentMethod;
    if (isRazorpayTest(p)) return 'UPI'; // Razorpay test rows are UPI
    return '—';
  };

  // ✅ FIX 6: Resolve best booking display — prefer bookingNumber, fall back to B#id
  const resolveBooking = (p) => {
    if (p.bookingNumber) return p.bookingNumber;
    if (p.bookingId) return `B#${p.bookingId}`;
    return '—';
  };

  // ✅ FIX 7: Whether to show refund button — only SUCCESS, not REFUNDED/PENDING/FAILED
  const canRefund = (p) => p.paymentStatus === 'SUCCESS';

  return (
    <div className="page-container">
      <div className="page-header">
        <div>
          <h1 className="page-title">Payments</h1>
          {/* ✅ FIX 3: Clearly page-scoped label */}
          <p className="page-subtitle">
            Page revenue:{' '}
            <strong style={{ color: 'var(--success)' }}>{currency(pageRevenue)}</strong>{' '}
            from {successPayments.length} successful transaction
            {successPayments.length !== 1 ? 's' : ''}
          </p>
        </div>
      </div>

      {success && <Alert type="success">{success}</Alert>}
      {error && <Alert type="error">{error}</Alert>}

      {loading ? (
        <Loading />
      ) : (
        <div className="table-container">
          <div className="table-header">
            <div className="table-title">Transaction History</div>
            <div style={{ fontSize: 12, color: 'var(--text-muted)', fontWeight: 600 }}>
              {payments.length} records
            </div>
          </div>

          {payments.length === 0 ? (
            <EmptyState icon="💳" title="No payments yet" />
          ) : (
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
                {payments.map((p) => (
                  <tr key={p.id}>

                    {/* Transaction ID */}
                    <td>
                      <span style={{ fontFamily: 'var(--font-mono)', fontSize: 11.5, color: 'var(--text-muted)' }}>
                        #{p.transactionId || p.id}
                      </span>
                      {/* ✅ FIX 4: Visual hint for Razorpay test entries */}
                      {isRazorpayTest(p) && (
                        <span style={{
                          marginLeft: 6,
                          fontSize: 10,
                          background: '#fff3cd',
                          color: '#856404',
                          padding: '1px 5px',
                          borderRadius: 4,
                          fontWeight: 700,
                        }}>
                          TEST
                        </span>
                      )}
                    </td>

                    {/* Booking number — ✅ FIX 6: never shows raw B#id ambiguously */}
                    <td>
                      <span style={{ fontFamily: 'var(--font-mono)', fontSize: 12, color: 'var(--primary)', fontWeight: 600 }}>
                        {resolveBooking(p)}
                      </span>
                    </td>

                    {/* Customer name */}
                    <td style={{ fontWeight: 600 }}>
                      {p.customerName || '—'}
                    </td>

                    {/* Amount */}
                    <td style={{ fontWeight: 800, color: 'var(--text-primary)', fontFamily: 'var(--font-display)', fontSize: 15 }}>
                      {currency(p.amount)}
                    </td>

                    {/* Payment method — ✅ FIX 5: resolves UNKNOWN for Razorpay rows */}
                    <td>
                      <span style={{ fontSize: 12, background: 'var(--bg2)', padding: '2px 8px', borderRadius: 5, fontWeight: 600 }}>
                        {resolveMethod(p)}
                      </span>
                    </td>

                    {/* Status — ✅ FIX: never passes empty string to StatusBadge */}
                    <td>
                      <StatusBadge status={p.paymentStatus || 'UNKNOWN'} />
                    </td>

                    {/* Date */}
                    <td style={{ fontSize: 12, color: 'var(--text-muted)' }}>
                      {fmt(p.createdAt)}
                    </td>

                    {/* Actions — ✅ FIX 7: only SUCCESS rows get refund button */}
                    <td>
                      {canRefund(p) && (
                        <button
                          className="btn-icon"
                          title="Process Refund"
                          onClick={() => handleRefund(p.id)}
                          style={{ color: 'var(--secondary)' }}
                        >
                          ↩
                        </button>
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