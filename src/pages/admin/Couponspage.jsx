import React, { useEffect, useState } from 'react';
import { couponsAPI } from '../../services/api';
import { Loading, EmptyState, Alert, Modal } from '../../components/common/UIComponents';

export default function CouponsPage() {
  const [coupons, setCoupons] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [showModal, setShowModal] = useState(false);
  const [form, setForm] = useState({ code: '', discountType: 'PERCENTAGE', discountValue: '', minBookingAmount: '', usageLimit: '', validUntil: '' });
  const [saving, setSaving] = useState(false);

  const fetch = async () => {
    setLoading(true);
    try {
      const r = await couponsAPI.getAll();
      if (r.success) setCoupons(r.data || []);
      else setError(r.message);
    } catch (e) { setError(e.message); }
    finally { setLoading(false); }
  };

  useEffect(() => { fetch(); }, []);

  const handleCreate = async () => {
    setSaving(true); setError('');
    try {
      const r = await couponsAPI.create(form);
      if (r.success) { setSuccess('Coupon created!'); setShowModal(false); fetch(); }
      else setError(r.message);
    } catch (e) { setError(e.message); }
    finally { setSaving(false); }
  };

  const handleToggle = async (c) => {
    try {
      const r = await couponsAPI.toggle(c.id, !c.active);
      if (r.success) { setSuccess('Updated.'); fetch(); }
      else setError(r.message);
    } catch (e) { setError(e.message); }
  };

  const set = (k) => (e) => setForm(f => ({ ...f, [k]: e.target.value }));
  const fmt = (d) => d ? new Date(d).toLocaleDateString('en-IN') : '—';

  return (
    <div className="page-container">
      <div className="page-header">
        <div>
          <h1 className="page-title">Coupons</h1>
          <p className="page-subtitle">Manage discount coupons and promotions</p>
        </div>
        <button className="btn-primary" onClick={() => setShowModal(true)}>+ Create Coupon</button>
      </div>

      {success && <Alert type="success">{success}</Alert>}
      {error && <Alert type="error">{error}</Alert>}

      {loading ? <Loading /> : (
        <div className="table-container">
          <div className="table-header"><div className="table-title">Active Coupons ({coupons.filter(c => c.active).length})</div></div>
          {coupons.length === 0 ? <EmptyState icon="🎟" title="No coupons yet" /> : (
            <table>
              <thead>
                <tr><th>Code</th><th>Type</th><th>Discount</th><th>Min. Amount</th><th>Max Uses</th><th>Expiry</th><th>Status</th><th>Actions</th></tr>
              </thead>
              <tbody>
                {coupons.map(c => (
                  <tr key={c.id}>
                    <td>
                      <span style={{ fontFamily: 'var(--font-mono)', fontSize: 13, fontWeight: 800, color: 'var(--secondary)', background: 'var(--secondary-light)', padding: '3px 10px', borderRadius: 6, letterSpacing: '1px' }}>
                        {c.code}
                      </span>
                    </td>
                    <td><span style={{ fontSize: 12, background: 'var(--bg2)', padding: '2px 8px', borderRadius: 5, fontWeight: 600 }}>{c.discountType || 'PERCENTAGE'}</span></td>
                    <td style={{ fontWeight: 700, color: 'var(--success)' }}>
                      {c.discountType === 'PERCENTAGE' ? `${c.discountValue}%` : `₹${Number(c.discountValue || 0).toLocaleString('en-IN')}`}
                    </td>
                    <td>{c.minBookingAmount ? `₹${Number(c.minBookingAmount).toLocaleString('en-IN')}` : '—'}</td>
                    <td>{c.usageLimit != null ? c.usageLimit : '∞'}</td>
                    <td style={{ fontSize: 12, color: 'var(--text-muted)' }}>{fmt(c.validUntil)}</td>
                    <td>
                      <span className={`badge-cg ${c.active ? 'badge-available' : 'badge-unavailable'}`}>
                        {c.active ? '● Active' : '○ Inactive'}
                      </span>
                    </td>
                    <td>
                      <button className="btn-icon" onClick={() => handleToggle(c)} title={c.active ? 'Deactivate' : 'Activate'}>
                        {c.active ? '🔒' : '🔓'}
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      )}

      {showModal && (
        <Modal title="Create Coupon" onClose={() => setShowModal(false)}>
          <div className="form-row">
            <div className="form-group">
              <label className="form-label">Coupon Code *</label>
              <input className="form-input" placeholder="SUMMER25" value={form.code} onChange={set('code')} style={{ textTransform: 'uppercase' }} />
            </div>
            <div className="form-group">
              <label className="form-label">Discount Type</label>
              <select className="form-select" value={form.discountType} onChange={set('discountType')}>
                <option value="PERCENTAGE">Percentage (%)</option>
                <option value="FLAT">Flat Amount (₹)</option>
              </select>
            </div>
          </div>
          <div className="form-row">
            <div className="form-group">
              <label className="form-label">Discount Value *</label>
              <input className="form-input" type="number" placeholder={form.discountType === 'PERCENTAGE' ? '25' : '500'} value={form.discountValue} onChange={set('discountValue')} />
            </div>
            <div className="form-group">
              <label className="form-label">Min. Order Amount</label>
              <input className="form-input" type="number" placeholder="1000" value={form.minBookingAmount} onChange={set('minBookingAmount')} />
            </div>
          </div>
          <div className="form-row">
            <div className="form-group">
              <label className="form-label">Max Uses</label>
              <input className="form-input" type="number" placeholder="100" value={form.usageLimit} onChange={set('usageLimit')} />
            </div>
            <div className="form-group">
              <label className="form-label">Expiry Date</label>
              <input className="form-input" type="date" value={form.validUntil} onChange={set('validUntil')} min={new Date().toISOString().split('T')[0]} />
            </div>
          </div>
          {error && <Alert type="error">{error}</Alert>}
          <div style={{ display: 'flex', gap: 10, justifyContent: 'flex-end', marginTop: 8 }}>
            <button className="btn-cg-secondary" onClick={() => setShowModal(false)}>Cancel</button>
            <button className="btn-cg-primary" onClick={handleCreate} disabled={saving}>{saving ? 'Creating...' : 'Create Coupon'}</button>
          </div>
        </Modal>
      )}
    </div>
  );
}