import React, { useEffect, useState } from 'react';
import { vendorsAPI } from '../../services/api';
import { Loading, EmptyState, Alert, ApprovalBadge, Modal, Pagination } from '../../components/common/UIComponents';

export default function VendorsPage() {
  const [vendors, setVendors] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [page, setPage] = useState(0);
  const [tab, setTab] = useState('ALL');
  const [selected, setSelected] = useState(null);

  const fetchData = async () => {
    setLoading(true); setError('');
    try {
      const res = tab === 'PENDING' ? await vendorsAPI.getPending(page) : await vendorsAPI.getAll(page);
      if (res.success) setVendors(res.data || []);
      else setError(res.message);
    } catch (e) { setError(e.message); }
    finally { setLoading(false); }
  };

  useEffect(() => { fetchData(); }, [page, tab]);

  const handleApprove = async (id, approved) => {
    try {
      const res = await vendorsAPI.approve(id, approved);
      if (res.success) { setSuccess(approved ? 'Vendor approved!' : 'Vendor rejected.'); setSelected(null); fetchData(); }
      else setError(res.message);
    } catch (e) { setError(e.message); }
  };

  return (
    <div className="page-container">
      <div className="page-header">
        <div>
          <h1 className="page-title">Vendor Management</h1>
          <p className="page-subtitle">Manage fleet vendors and approvals</p>
        </div>
      </div>

      {success && <Alert type="success">{success}</Alert>}
      {error && <Alert type="error">{error}</Alert>}

      <div className="cg-tabs">
        {['ALL', 'PENDING'].map(t => (
          <button key={t} className={`cg-tab ${tab === t ? 'active' : ''}`} onClick={() => { setTab(t); setPage(0); }}>{t}</button>
        ))}
      </div>

      {loading ? <Loading /> : (
        <div className="table-container">
          <div className="table-header">
            <div className="table-title">Vendors ({vendors.length})</div>
          </div>
          {vendors.length === 0 ? <EmptyState icon="🏢" title="No vendors found" /> : (
            <table>
              <thead>
                <tr>
                  <th>Vendor</th>
                  <th>Email</th>
                  <th>Phone</th>
                  <th>Company</th>
                  <th>Status</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {vendors.map(v => (
                  <tr key={v.id}>
                    <td>
                      <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                        <div style={{ width: 36, height: 36, borderRadius: 10, background: 'linear-gradient(135deg, var(--warning-light), #fef3c7)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 18 }}>🏢</div>
                        {/* ✅ Fixed: userFullName not fullName/name */}
                        <div style={{ fontWeight: 700 }}>{v.userFullName || '—'}</div>
                      </div>
                    </td>
                    {/* ✅ Fixed: userEmail, userPhone not email/phone */}
                    <td style={{ color: 'var(--text-muted)', fontSize: 13 }}>{v.userEmail || '—'}</td>
                    <td style={{ fontSize: 13 }}>{v.userPhone || '—'}</td>
                    <td>{v.companyName || '—'}</td>
                    {/* ✅ Fixed: isApproved (Lombok bool) → JSON key "approved" */}
                    <td><ApprovalBadge approved={v.approved} /></td>
                    <td>
                      <div style={{ display: 'flex', gap: 6 }}>
                        <button className="btn-icon" onClick={() => setSelected(v)} title="View Details">👁</button>
                        {!v.approved && <button className="btn-success" style={{ padding: '5px 12px', fontSize: 12 }} onClick={() => handleApprove(v.id, true)}>Approve</button>}
                        {v.approved && <button className="btn-danger" style={{ padding: '5px 12px', fontSize: 12 }} onClick={() => handleApprove(v.id, false)}>Revoke</button>}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
          <Pagination page={page} onPageChange={setPage} hasMore={vendors.length === 10} />
        </div>
      )}

      {selected && (
        <Modal title="Vendor Details" onClose={() => setSelected(null)}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
            {[
              ['Full Name', selected.userFullName],
              ['Email', selected.userEmail],
              ['Phone', selected.userPhone],
              ['Company', selected.companyName],
              ['License No.', selected.licenseNumber],
              ['GST No.', selected.gstNumber],
              ['Status', selected.approved ? '✅ Approved' : '⏳ Pending'],
            ].map(([label, value]) => value ? (
              <div key={label} style={{ display: 'flex', gap: 12, alignItems: 'flex-start' }}>
                <span style={{ fontSize: 12, fontWeight: 700, color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.5px', width: 90, flexShrink: 0, paddingTop: 1 }}>{label}</span>
                <span style={{ fontSize: 14, color: 'var(--text-primary)', fontWeight: 500 }}>{value}</span>
              </div>
            ) : null)}
          </div>
          <div style={{ display: 'flex', gap: 10, marginTop: 24, justifyContent: 'flex-end' }}>
            {!selected.approved && <button className="btn-cg-primary" onClick={() => handleApprove(selected.id, true)}>✅ Approve</button>}
            {selected.approved && <button className="btn-cg-danger" onClick={() => handleApprove(selected.id, false)}>Revoke</button>}
            <button className="btn-cg-secondary" onClick={() => setSelected(null)}>Close</button>
          </div>
        </Modal>
      )}
    </div>
  );
}