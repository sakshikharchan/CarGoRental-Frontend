import React, { useEffect, useState } from 'react';
import { Loading, EmptyState, Alert, Pagination } from '../../components/common/UIComponents';

const BASE_URL = 'http://localhost:8080/api';
const getToken = () => localStorage.getItem('accessToken');
const authHeaders = () => {
  const token = getToken();
  return {
    'Content-Type': 'application/json',
    ...(token ? { Authorization: `Bearer ${token}` } : {}),
  };
};

const ACTION_COLORS = {
  LOGIN: 'var(--primary)',
  LOGOUT: 'var(--text-muted)',
  CREATE: 'var(--success)',
  UPDATE: 'var(--warning)',
  DELETE: 'var(--danger)',
  APPROVE: 'var(--success)',
  APPROVE_VENDOR: 'var(--success)',
  REJECT: 'var(--danger)',
  REJECT_VENDOR: 'var(--danger)',
  TOGGLE_USER: 'var(--warning)',
  RESET_PASSWORD: 'var(--warning)',
  PROCESS_PAYOUT: 'var(--primary)',
};

export default function AuditLogsPage() {
  const [logs, setLogs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [page, setPage] = useState(0);
  const [search, setSearch] = useState('');

  useEffect(() => {
    setLoading(true);
    setError('');
    fetch(`${BASE_URL}/admin/audit-logs?page=${page}&size=20`, { headers: authHeaders() })
      .then(r => {
        if (!r.ok) throw new Error(`Request failed: ${r.status} ${r.statusText}`);
        return r.json();
      })
      .then(r => { if (r.success) setLogs(r.data || []); else setError(r.message || 'Failed to load audit logs'); })
      .catch(e => setError(e.message))
      .finally(() => setLoading(false));
  }, [page]);

  const fmt = (d) => d ? new Date(d).toLocaleString('en-IN', { day: '2-digit', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit' }) : '—';

  // Backend returns snake_case keys from raw SQL (al.*), so handle both cases
  const getField = (l, ...keys) => {
    for (const k of keys) {
      if (l[k] !== undefined && l[k] !== null) return l[k];
    }
    return null;
  };

  const filtered = logs.filter(l => {
    if (!search) return true;
    const searchStr = `${getField(l, 'action', '')} ${getField(l, 'entity_type', 'entityType', '')} ${getField(l, 'userFullName', 'userEmail', '')}`.toLowerCase();
    return searchStr.includes(search.toLowerCase());
  });

  return (
    <div className="page-container">
      <div className="page-header">
        <div>
          <h1 className="page-title">Audit Logs</h1>
          <p className="page-subtitle">Complete audit trail of all system actions</p>
        </div>
      </div>
      {error && <Alert type="error">{error}</Alert>}

      {loading ? <Loading /> : (
        <div className="table-container">
          <div className="table-header">
            <div className="table-title">Activity Log</div>
            <div style={{ position: 'relative', width: 280 }}>
              <span style={{ position: 'absolute', left: 12, top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }}>🔍</span>
              <input className="form-input" placeholder="Search logs..." value={search} onChange={e => setSearch(e.target.value)} style={{ paddingLeft: 36 }} />
            </div>
          </div>
          {filtered.length === 0 ? <EmptyState icon="🔐" title="No audit logs found" /> : (
            <table>
              <thead>
                <tr><th>Timestamp</th><th>User</th><th>Action</th><th>Entity</th><th>Details</th><th>IP</th></tr>
              </thead>
              <tbody>
                {filtered.map((l, idx) => (
                  <tr key={l.id || idx}>
                    <td style={{ fontSize: 12, color: 'var(--text-muted)', whiteSpace: 'nowrap' }}>
                      {fmt(getField(l, 'created_at', 'createdAt', 'timestamp'))}
                    </td>
                    <td style={{ fontWeight: 600, fontSize: 13 }}>
                      {getField(l, 'userFullName', 'user_full_name') || getField(l, 'userEmail', 'user_email') || '—'}
                    </td>
                    <td>
                      <span style={{ fontSize: 11.5, fontWeight: 700, padding: '2px 10px', borderRadius: 999, background: `${ACTION_COLORS[l.action] || 'var(--text-muted)'}15`, color: ACTION_COLORS[l.action] || 'var(--text-muted)', border: `1px solid ${ACTION_COLORS[l.action] || 'var(--border2)'}30` }}>
                        {l.action || '—'}
                      </span>
                    </td>
                    <td>
                      <span style={{ fontSize: 12.5, background: 'var(--bg2)', padding: '2px 8px', borderRadius: 5, fontWeight: 600 }}>
                        {getField(l, 'entity_type', 'entityType') || '—'}
                      </span>
                    </td>
                    <td style={{ fontSize: 12.5, color: 'var(--text-secondary)', maxWidth: 240, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                      {getField(l, 'details', 'old_value', 'new_value', 'description') || '—'}
                    </td>
                    <td style={{ fontSize: 11.5, fontFamily: 'var(--font-mono)', color: 'var(--text-muted)' }}>
                      {getField(l, 'ip_address', 'ipAddress') || '—'}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
          <Pagination page={page} onPageChange={setPage} hasMore={logs.length === 20} />
        </div>
      )}
    </div>
  );
}
