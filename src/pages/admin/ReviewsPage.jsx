import React, { useEffect, useState } from 'react';
import { reviewsAPI } from '../../services/api';
import { Loading, EmptyState, Alert, StarRating, Pagination } from '../../components/common/UIComponents';

export default function ReviewsPage() {
  const [reviews, setReviews] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [page, setPage] = useState(0);

  useEffect(() => {
    reviewsAPI.getAll(page)
      .then(r => { if (r.success) setReviews(r.data || []); else setError(r.message); })
      .catch(e => setError(e.message))
      .finally(() => setLoading(false));
  }, [page]);

  const avgRating = reviews.length > 0
    ? (reviews.reduce((s, r) => s + (r.rating || 0), 0) / reviews.length).toFixed(1)
    : 0;

  const fmt = (d) => d ? new Date(d).toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' }) : '—';

  return (
    <div className="page-container">
      <div className="page-header">
        <div>
          <h1 className="page-title">Reviews</h1>
          <p className="page-subtitle">{reviews.length} reviews • Average: {avgRating} ★</p>
        </div>
      </div>
      {error && <Alert type="error">{error}</Alert>}
      {loading ? <Loading /> : (
        <div className="table-container">
          <div className="table-header"><div className="table-title">Customer Reviews</div></div>
          {reviews.length === 0 ? <EmptyState icon="⭐" title="No reviews yet" /> : (
            <table>
              <thead>
                <tr><th>Customer</th><th>Car</th><th>Rating</th><th>Comment</th><th>Date</th></tr>
              </thead>
              <tbody>
                {reviews.map(r => (
                  <tr key={r.id}>
                    <td style={{ fontWeight: 600 }}>{r.customerName || '—'}</td>
                    <td>{r.carName || r.carModel || '—'}</td>
                    <td><StarRating rating={r.rating} /></td>
                    <td style={{ maxWidth: 280, color: 'var(--text-secondary)', fontSize: 13 }}>{r.comment || <span style={{ color: 'var(--text-light)' }}>No comment</span>}</td>
                    <td style={{ fontSize: 12, color: 'var(--text-muted)' }}>{fmt(r.createdAt)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
          <Pagination page={page} onPageChange={setPage} hasMore={reviews.length === 10} />
        </div>
      )}
    </div>
  );
}
