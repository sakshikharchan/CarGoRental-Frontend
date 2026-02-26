import React, { useEffect, useState } from 'react';
import { Loading, EmptyState, Alert } from '../../components/common/UIComponents';

const BASE_URL = 'http://localhost:8080/api';
const getToken = () => localStorage.getItem('accessToken');
const authHeaders = () => ({ 'Content-Type': 'application/json', Authorization: `Bearer ${getToken()}` });

export default function UserPage() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [search, setSearch] = useState('');

  useEffect(() => {
    // ✅ Fixed: endpoint is /api/admin/users not /api/users
    fetch(`${BASE_URL}/admin/users?size=50`, { headers: authHeaders() })
      .then(r => r.json())
      .then(r => { if (r.success) setUsers(r.data || []); else setError(r.message || 'Failed to load users'); })
      .catch(e => setError(e.message))
      .finally(() => setLoading(false));
  }, []);

  // ✅ Fixed: backend returns roleName not role
  const roleColor = {
    ROLE_ADMIN: 'var(--danger)',
    ROLE_VENDOR: 'var(--warning)',
    ROLE_CUSTOMER: 'var(--primary)',
    ROLE_DRIVER: 'var(--success)'
  };

  const filtered = users.filter(u =>
    !search || `${u.fullName} ${u.email}`.toLowerCase().includes(search.toLowerCase())
  );

  const fmt = (d) => d ? new Date(d).toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' }) : '—';

  return (
    <div className="page-container">
      <div className="page-header">
        <div>
          <h1 className="page-title">User Management</h1>
          <p className="page-subtitle">{users.length} registered users</p>
        </div>
      </div>
      {error && <Alert type="error">{error}</Alert>}
      {loading ? <Loading /> : (
        <div className="table-container">
          <div className="table-header">
            <div className="table-title">All Users</div>
            <div style={{ position: 'relative', width: 280 }}>
              <span style={{ position: 'absolute', left: 12, top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }}>🔍</span>
              <input className="form-input" placeholder="Search users..." value={search} onChange={e => setSearch(e.target.value)} style={{ paddingLeft: 36 }} />
            </div>
          </div>
          {filtered.length === 0 ? <EmptyState icon="👥" title="No users found" /> : (
            <table>
              <thead>
                <tr><th>User</th><th>Email</th><th>Phone</th><th>Role</th><th>Bookings</th><th>Joined</th></tr>
              </thead>
              <tbody>
                {filtered.map(u => (
                  <tr key={u.id}>
                    <td>
                      <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                        <div style={{ width: 34, height: 34, borderRadius: 9, background: 'linear-gradient(135deg, var(--primary-light), var(--secondary-light))', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 13, fontWeight: 800, color: 'var(--primary)', fontFamily: 'var(--font-display)' }}>
                          {u.fullName?.split(' ').map(n => n[0]).join('').slice(0, 2).toUpperCase() || 'U'}
                        </div>
                        <div style={{ fontWeight: 600 }}>{u.fullName || '—'}</div>
                      </div>
                    </td>
                    <td style={{ fontSize: 13, color: 'var(--text-muted)' }}>{u.email}</td>
                    <td style={{ fontSize: 13 }}>{u.phone || '—'}</td>
                    <td>
                      {/* ✅ Fixed: roleName not role */}
                      <span style={{ fontSize: 11.5, fontWeight: 700, padding: '3px 10px', borderRadius: 999, background: `${roleColor[u.roleName] || 'var(--text-muted)'}15`, color: roleColor[u.roleName] || 'var(--text-muted)', border: `1px solid ${roleColor[u.roleName] || 'var(--border2)'}30` }}>
                        {u.roleName?.replace('ROLE_', '') || '—'}
                      </span>
                    </td>
                    <td style={{ fontSize: 13, textAlign: 'center' }}>{u.totalBookings ?? 0}</td>
                    <td style={{ fontSize: 12, color: 'var(--text-muted)' }}>{fmt(u.createdAt)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      )}
    </div>
  );
}