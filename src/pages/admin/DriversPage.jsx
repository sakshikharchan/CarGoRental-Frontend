import React, { useEffect, useState } from 'react';
import { driversAPI, authAPI } from '../../services/api';
import { Loading, EmptyState, Alert, AvailBadge, Modal, Pagination } from '../../components/common/UIComponents';
import { useAuth } from '../../context/AuthContext';

const BASE_URL = 'http://localhost:8080/api';
const getToken = () => localStorage.getItem('accessToken');
const authHeaders = () => ({
  'Content-Type': 'application/json',
  ...(getToken() ? { Authorization: `Bearer ${getToken()}` } : {}),
});

// GET /api/vendor/profile → returns vendors row (v.*), so .id = vendors.id
const fetchMyVendorProfile = () =>
  fetch(`${BASE_URL}/vendor/profile`, { headers: authHeaders() }).then(r => r.json());

const EMPTY_FORM = {
  // Step 1: create user account for driver
  fullName: '',
  email: '',
  password: '',
  phone: '',
  // Step 2: driver profile fields
  licenseNumber: '',
  experienceYears: '',
};

export default function DriversPage({ vendorId: vendorUserId }) {
  const { isAdmin } = useAuth();

  const [drivers, setDrivers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [page, setPage] = useState(0);
  const [showModal, setShowModal] = useState(false);
  const [form, setForm] = useState(EMPTY_FORM);
  const [saving, setSaving] = useState(false);
  const [savingStep, setSavingStep] = useState('');
  const [tab, setTab] = useState('ALL');

  // resolvedVendorId = vendors.id (FK needed by drivers.vendor_id)
  const [resolvedVendorId, setResolvedVendorId] = useState(null);

  // ── Resolve vendors.id on mount (vendor role only) ────────────────────────
  // Same fix as CarsPage: GET /api/vendors is ADMIN-only.
  // GET /api/vendor/profile is VENDOR-accessible and returns v.id = vendors.id ✅
  useEffect(() => {
    if (isAdmin()) return;
    fetchMyVendorProfile()
      .then(res => {
        const row = res?.data || res;
        if (row?.id) setResolvedVendorId(Number(row.id));
      })
      .catch(() => { });
  }, []);

  const fetchData = async () => {
    setLoading(true);
    try {
      let res;
      if (resolvedVendorId && !isAdmin()) {
        // ✅ Use resolvedVendorId (vendors.id), NOT vendorUserId (users.id)
        res = await driversAPI.getByVendor(resolvedVendorId, page);
      } else if (isAdmin()) {
        res = tab === 'AVAILABLE'
          ? await driversAPI.getAvailable(page)
          : await driversAPI.getAll(page);
      } else {
        // resolvedVendorId not loaded yet - wait
        setLoading(false);
        return;
      }
      if (res.success) setDrivers(res.data || []);
      else setError(res.message || 'Failed to load drivers');
    } catch (e) { setError(e.message); }
    finally { setLoading(false); }
  };

  // Re-fetch when resolvedVendorId is ready or page/tab changes
  useEffect(() => { fetchData(); }, [page, tab, resolvedVendorId]);

  useEffect(() => {
    if (success) { const t = setTimeout(() => setSuccess(''), 4000); return () => clearTimeout(t); }
  }, [success]);

  // ── Add Driver (2-step: register user → add driver profile) ──────────────
  // The drivers table needs: user_id (users.id of the driver account) + vendor_id (vendors.id)
  // Step 1: POST /api/auth/register with ROLE_DRIVER → get new userId
  // Step 2: POST /api/drivers with { userId, vendorId: resolvedVendorId, licenseNumber, ... }
  const handleAdd = async () => {
    if (!form.fullName.trim()) { setError('Full name is required'); return; }
    if (!form.email.trim()) { setError('Email is required'); return; }
    if (!form.password.trim()) { setError('Password is required'); return; }
    if (!form.licenseNumber.trim()) { setError('License number is required'); return; }

    const vendorIdToUse = isAdmin() ? null : resolvedVendorId;
    if (!isAdmin() && !vendorIdToUse) {
      setError('Could not load your vendor account. Please reload the page.');
      return;
    }

    setSaving(true); setError('');

    try {
      // ── Step 1: Register the driver as a user ──────────────────────────
      setSavingStep('Creating driver account...');
      const regRes = await authAPI.register({
        fullName: form.fullName.trim(),
        email: form.email.trim(),
        password: form.password.trim(),
        phone: form.phone.trim() || undefined,
        roleName: 'ROLE_DRIVER',
      });

      if (!regRes.success) {
        setError(regRes.message || 'Failed to create driver user account');
        setSaving(false); setSavingStep('');
        return;
      }

      // Extract the new user's ID from register response
      const newUserId = regRes.data?.userId || regRes.data?.id;
      if (!newUserId) {
        setError('Driver account created but could not get user ID. Please check Users page.');
        setSaving(false); setSavingStep('');
        return;
      }

      // ── Step 2: Add driver profile ─────────────────────────────────────
      setSavingStep('Creating driver profile...');
      const driverPayload = {
        userId: newUserId,          // users.id of the new driver account
        vendorId: vendorIdToUse,      // vendors.id (correct FK)
        licenseNumber: form.licenseNumber.trim(),
        experienceYears: form.experienceYears ? Number(form.experienceYears) : 0,
        isAvailable: true,
      };

      const driverRes = await driversAPI.add(driverPayload);
      if (driverRes.success) {
        setSuccess(`Driver "${form.fullName}" added successfully!`);
        setShowModal(false);
        setForm(EMPTY_FORM);
        fetchData();
      } else {
        setError(driverRes.message || 'Driver profile creation failed');
      }
    } catch (e) {
      setError(e.message || 'Connection error');
    } finally {
      setSaving(false); setSavingStep('');
    }
  };

  const toggleAvail = async (d) => {
    try {
      const res = await driversAPI.toggleAvailability(d.id, !d.available);
      if (res.success) { setSuccess('Availability updated.'); fetchData(); }
      else setError(res.message);
    } catch (e) { setError(e.message); }
  };

  const set = (k) => (e) => setForm(f => ({ ...f, [k]: e.target.value }));

  return (
    <div className="page-container">
      <div className="page-header">
        <div>
          <h1 className="page-title">{vendorUserId ? 'My Drivers' : 'Driver Management'}</h1>
          <p className="page-subtitle">{drivers.length} drivers registered</p>
        </div>
        <button className="btn-primary" onClick={() => { setForm(EMPTY_FORM); setError(''); setShowModal(true); }}>
          + Add Driver
        </button>
      </div>

      {success && <Alert type="success">{success}</Alert>}
      {error && !showModal && <Alert type="error">{error}</Alert>}

      {/* Tabs (admin only) */}
      {isAdmin() && (
        <div className="cg-tabs">
          {['ALL', 'AVAILABLE'].map(t => (
            <button key={t} className={`cg-tab ${tab === t ? 'active' : ''}`}
              onClick={() => { setTab(t); setPage(0); }}>{t}</button>
          ))}
        </div>
      )}

      {/* Vendor: show loading state while resolving vendorId */}
      {!isAdmin() && !resolvedVendorId && !loading && (
        <Alert type="error">
          Could not load your vendor profile. Please reload the page.
        </Alert>
      )}

      {loading ? <Loading /> : (
        <div className="table-container">
          <div className="table-header">
            <div className="table-title">Drivers ({drivers.length})</div>
          </div>

          {drivers.length === 0 ? (
            <EmptyState icon="🧑‍✈️" title="No drivers found" desc="Add your first driver to get started" />
          ) : (
            <table>
              <thead>
                <tr>
                  <th>Driver</th>
                  <th>Email</th>
                  <th>Phone</th>
                  <th>License</th>
                  <th>Experience</th>
                  <th>Rating</th>
                  <th>Availability</th>
                </tr>
              </thead>
              <tbody>
                {drivers.map(d => (
                  <tr key={d.id}>
                    <td>
                      <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                        <div style={{ width: 36, height: 36, borderRadius: 10, background: 'linear-gradient(135deg, var(--secondary-light), var(--primary-light))', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 18 }}>
                          🧑‍✈️
                        </div>
                        <div style={{ fontWeight: 700 }}>{d.userFullName || '—'}</div>
                      </div>
                    </td>
                    <td style={{ fontSize: 13, color: 'var(--text-muted)' }}>{d.userEmail || '—'}</td>
                    <td style={{ fontSize: 13 }}>{d.userPhone || '—'}</td>
                    <td>
                      <span style={{ fontFamily: 'var(--font-mono)', fontSize: 12.5, background: 'var(--bg2)', padding: '2px 8px', borderRadius: 5, fontWeight: 600 }}>
                        {d.licenseNumber || '—'}
                      </span>
                    </td>
                    <td style={{ fontSize: 13 }}>{d.experienceYears != null ? `${d.experienceYears} yrs` : '—'}</td>
                    <td style={{ fontSize: 13 }}>
                      {d.rating != null ? (
                        <span style={{ color: '#f59e0b', fontWeight: 700 }}>★ {Number(d.rating).toFixed(1)}</span>
                      ) : '—'}
                    </td>
                    <td>
                      <button onClick={() => toggleAvail(d)} style={{ background: 'none', border: 'none', cursor: 'pointer' }}>
                        <AvailBadge available={d.available} />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
          <Pagination page={page} onPageChange={setPage} hasMore={drivers.length === 10} />
        </div>
      )}

      {/* ── Add Driver Modal ──────────────────────────────────────────────── */}
      {showModal && (
        <Modal title="Add New Driver" onClose={() => { setShowModal(false); setError(''); }} size="520px">

          {/* Info banner explaining the 2-step process */}
          <div style={{ background: 'rgba(59,130,246,0.08)', border: '1px solid rgba(59,130,246,0.2)', borderRadius: 8, padding: '10px 14px', marginBottom: 18, fontSize: 13, color: 'var(--text-muted)', display: 'flex', gap: 8 }}>
            <span>ℹ️</span>
            <span>This will create a login account for the driver, then link them to your fleet.</span>
          </div>

          <div style={{ fontWeight: 700, fontSize: 12, textTransform: 'uppercase', letterSpacing: 1, color: 'var(--text-muted)', marginBottom: 10 }}>
            Driver Account Details
          </div>

          <div className="form-row">
            <div className="form-group">
              <label className="form-label">Full Name <span style={{ color: 'var(--danger)' }}>*</span></label>
              <input className="form-input" placeholder="e.g. Ravi Kumar" value={form.fullName} onChange={set('fullName')} />
            </div>
            <div className="form-group">
              <label className="form-label">Phone</label>
              <input className="form-input" placeholder="+91 9876543210" value={form.phone} onChange={set('phone')} />
            </div>
          </div>

          <div className="form-group">
            <label className="form-label">Email <span style={{ color: 'var(--danger)' }}>*</span></label>
            <input className="form-input" type="email" placeholder="driver@example.com" value={form.email} onChange={set('email')} />
          </div>

          <div className="form-group">
            <label className="form-label">Password <span style={{ color: 'var(--danger)' }}>*</span></label>
            <input className="form-input" type="password" placeholder="Min. 8 characters" value={form.password} onChange={set('password')} minLength={8} />
            <div style={{ fontSize: 11, color: 'var(--text-muted)', marginTop: 4 }}>
              Share this password with the driver so they can log in.
            </div>
          </div>

          <div style={{ fontWeight: 700, fontSize: 12, textTransform: 'uppercase', letterSpacing: 1, color: 'var(--text-muted)', margin: '16px 0 10px' }}>
            Driver Profile
          </div>

          <div className="form-row">
            <div className="form-group">
              <label className="form-label">License Number <span style={{ color: 'var(--danger)' }}>*</span></label>
              <input className="form-input" placeholder="MH1420240012345" value={form.licenseNumber} onChange={set('licenseNumber')} />
            </div>
            <div className="form-group">
              <label className="form-label">Experience (Years)</label>
              <input className="form-input" type="number" placeholder="3" value={form.experienceYears} onChange={set('experienceYears')} min="0" max="50" />
            </div>
          </div>

          {/* Show which vendor account will be used */}
          {!isAdmin() && (
            <div style={{ background: 'var(--bg2)', border: '1px solid var(--border)', borderRadius: 8, padding: '8px 14px', fontSize: 13, color: 'var(--text-muted)', display: 'flex', gap: 8, marginTop: 4 }}>
              <span>🏢</span>
              <span>{resolvedVendorId ? `Will be linked to your fleet (Vendor ID: ${resolvedVendorId})` : '⏳ Loading vendor info...'}</span>
            </div>
          )}

          {/* Progress indicator while saving */}
          {savingStep && (
            <div style={{ background: 'rgba(59,130,246,0.08)', border: '1px solid rgba(59,130,246,0.2)', borderRadius: 8, padding: '8px 14px', fontSize: 13, color: '#3b82f6', marginTop: 12, display: 'flex', gap: 8 }}>
              <span>⏳</span> {savingStep}
            </div>
          )}

          {error && <Alert type="error">{error}</Alert>}

          <div style={{ display: 'flex', gap: 10, justifyContent: 'flex-end', marginTop: 16 }}>
            <button className="btn-cg-secondary" onClick={() => { setShowModal(false); setError(''); }}>Cancel</button>
            <button className="btn-cg-primary" onClick={handleAdd}
              disabled={saving || (!isAdmin() && !resolvedVendorId)}>
              {saving ? savingStep || 'Adding...' : 'Add Driver'}
            </button>
          </div>
        </Modal>
      )}
    </div>
  );
}