import React from 'react';

export const Loading = ({ text = 'Loading...' }) => (
  <div className="loading-center">
    <div className="cg-spinner" />
    <span style={{ color: 'var(--text-muted)', fontWeight: 500 }}>{text}</span>
  </div>
);

export const EmptyState = ({ icon = '📭', title = 'Nothing here', desc = '' }) => (
  <div className="empty-state">
    <div className="empty-icon">{icon}</div>
    <h3>{title}</h3>
    {desc && <p>{desc}</p>}
  </div>
);

export const Alert = ({ type = 'error', children }) => {
  const icons = { error: '⚠️', success: '✅', info: 'ℹ️', warning: '⚡' };
  return (
    <div className={`cg-alert cg-alert-${type}`}>
      <span style={{ flexShrink: 0 }}>{icons[type] || 'ℹ️'}</span>
      <span>{children}</span>
    </div>
  );
};

export const StatusBadge = ({ status }) => {
  const map = {
    PENDING: 'badge-pending',
    REQUESTED: 'badge-requested',
    CONFIRMED: 'badge-confirmed',
    ACTIVE: 'badge-active',
    ONGOING: 'badge-ongoing',
    COMPLETED: 'badge-completed',
    CANCELLED: 'badge-cancelled',
    SUCCESS: 'badge-success-pay',
    REFUNDED: 'badge-refunded',
  };

  const dots = {
    PENDING: 'warning',
    REQUESTED: 'info',
    CONFIRMED: 'info',
    ACTIVE: 'primary',
    ONGOING: 'primary',
    COMPLETED: 'success',
    CANCELLED: 'danger',
    SUCCESS: 'success',
    REFUNDED: 'purple',
  };

  const dotColors = {
    warning: 'var(--warning)',
    info: 'var(--info)',
    primary: 'var(--primary)',
    success: 'var(--success)',
    danger: 'var(--danger)',
    purple: 'var(--secondary)',
  };

  const dotKey = dots[status] || 'info';

  return (
    <span className={`badge-cg ${map[status] || 'badge-pending'}`}>
      <span style={{ width: 6, height: 6, borderRadius: '50%', background: dotColors[dotKey], display: 'inline-block', flexShrink: 0 }} />
      {status}
    </span>
  );
};

export const AvailBadge = ({ available }) => (
  <span className={`badge-cg ${available ? 'badge-available' : 'badge-unavailable'}`}>
    <span style={{ width: 6, height: 6, borderRadius: '50%', background: available ? 'var(--success)' : 'var(--text-light)', display: 'inline-block' }} />
    {available ? 'Available' : 'Unavailable'}
  </span>
);

export const ApprovalBadge = ({ approved }) => (
  <span className={`badge-cg ${approved ? 'badge-approved' : 'badge-pending-approval'}`}>
    {approved ? '✓ Approved' : '⏳ Pending'}
  </span>
);

export const Modal = ({ title, onClose, children, size = '520px' }) => (
  <div className="modal-overlay" onClick={(e) => e.target === e.currentTarget && onClose()}>
    <div className="modal-content" style={{ maxWidth: size }}>
      <div className="modal-header">
        <h2 className="modal-title">{title}</h2>
        <button
          onClick={onClose}
          style={{
            width: 32, height: 32, display: 'flex', alignItems: 'center', justifyContent: 'center',
            background: 'var(--bg2)', border: '1px solid var(--border)', borderRadius: 8,
            cursor: 'pointer', fontSize: 14, color: 'var(--text-muted)', fontWeight: 700
          }}>✕</button>
      </div>
      <div style={{ padding: '20px 26px 24px' }}>
        {children}
      </div>
    </div>
  </div>
);

export const Pagination = ({ page, onPageChange, hasMore }) => (
  <div className="cg-pagination">
    <button className="cg-page-btn" disabled={page === 0} onClick={() => onPageChange(page - 1)}>←</button>
    <span style={{ fontSize: 13, color: 'var(--text-muted)', fontWeight: 600, padding: '0 12px' }}>Page {page + 1}</span>
    <button className="cg-page-btn" disabled={!hasMore} onClick={() => onPageChange(page + 1)}>→</button>
  </div>
);

export const StarRating = ({ rating, max = 5 }) => (
  <span style={{ color: '#f59e0b', letterSpacing: '2px', fontSize: 14 }}>
    {Array.from({ length: max }, (_, i) => i < Math.round(rating) ? '★' : '☆').join('')}
  </span>
);

export const StatCard = ({ icon, label, value, accent = 'blue', trend, trendUp }) => (
  <div className={`stat-card accent-${accent}`}>
    <div className={`stat-icon ${accent}`}>{icon}</div>
    <div style={{ flex: 1 }}>
      <div className="stat-value">{value ?? '—'}</div>
      <div className="stat-label">{label}</div>
      {trend && (
        <div style={{ fontSize: 11, color: trendUp !== false ? 'var(--success)' : 'var(--danger)', marginTop: 3, fontWeight: 600 }}>
          {trendUp !== false ? '↑' : '↓'} {trend}
        </div>
      )}
    </div>
  </div>
);

export const ConfirmDialog = ({ title, message, onConfirm, onCancel, danger = false }) => (
  <Modal title={title} onClose={onCancel}>
    <p style={{ color: 'var(--text-secondary)', marginBottom: 24, lineHeight: 1.6 }}>{message}</p>
    <div style={{ display: 'flex', gap: 12, justifyContent: 'flex-end' }}>
      <button className="btn-cg-secondary" onClick={onCancel}>Cancel</button>
      <button className={danger ? 'btn-cg-danger' : 'btn-cg-primary'} onClick={onConfirm}>Confirm</button>
    </div>
  </Modal>
);

/* Inline mini bar chart for dashboard */
export const MiniBarChart = ({ data = [], color = 'var(--primary)' }) => {
  const max = Math.max(...data, 1);
  return (
    <div style={{ display: 'flex', alignItems: 'flex-end', gap: 3, height: 36 }}>
      {data.map((v, i) => (
        <div key={i} style={{
          flex: 1,
          height: `${(v / max) * 100}%`,
          minHeight: 4,
          background: i === data.length - 1 ? color : `${color}55`,
          borderRadius: '3px 3px 0 0',
          transition: 'height 0.3s ease'
        }} />
      ))}
    </div>
  );
};

/* Donut / progress ring */
export const ProgressRing = ({ value, max, color = 'var(--primary)', size = 80, label }) => {
  const pct = Math.min((value / Math.max(max, 1)) * 100, 100);
  const r = (size - 8) / 2;
  const circ = 2 * Math.PI * r;
  const dash = (pct / 100) * circ;

  return (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 4 }}>
      <svg width={size} height={size}>
        <circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke="var(--bg2)" strokeWidth={8} />
        <circle
          cx={size / 2} cy={size / 2} r={r} fill="none"
          stroke={color} strokeWidth={8}
          strokeDasharray={`${dash} ${circ}`}
          strokeLinecap="round"
          transform={`rotate(-90 ${size / 2} ${size / 2})`}
          style={{ transition: 'stroke-dasharray 0.5s ease' }}
        />
        <text x={size / 2} y={size / 2} textAnchor="middle" dy="0.35em"
          style={{ fill: 'var(--text-primary)', fontFamily: 'Outfit, sans-serif', fontSize: size * 0.2, fontWeight: 800 }}>
          {Math.round(pct)}%
        </text>
      </svg>
      {label && <div style={{ fontSize: 11, color: 'var(--text-muted)', fontWeight: 600 }}>{label}</div>}
    </div>
  );
};

/* Simple analytics bar chart */
export const BarChart = ({ data = [], height = 160, color = 'var(--primary)' }) => {
  const max = Math.max(...data.map(d => d.value), 1);
  return (
    <div style={{ display: 'flex', alignItems: 'flex-end', gap: 8, height, paddingBottom: 24, position: 'relative' }}>
      {data.map((d, i) => (
        <div key={i} style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 4, height: '100%', justifyContent: 'flex-end' }}>
          <div style={{ fontSize: 10, color: 'var(--text-muted)', fontWeight: 700 }}>{d.value > 0 ? d.value : ''}</div>
          <div
            style={{
              width: '100%',
              height: `${(d.value / max) * (height - 32)}px`,
              background: `linear-gradient(to top, ${color}, ${color}88)`,
              borderRadius: '5px 5px 0 0',
              transition: 'height 0.4s ease',
              minHeight: d.value > 0 ? 4 : 0,
              position: 'relative',
            }}
            title={`${d.label}: ${d.value}`}
          />
          <div style={{ fontSize: 10, color: 'var(--text-muted)', fontWeight: 600, position: 'absolute', bottom: 0, whiteSpace: 'nowrap' }}>
            {d.label}
          </div>
        </div>
      ))}
    </div>
  );
};

/* Pill tabs shorthand */
export const Tabs = ({ options, value, onChange }) => (
  <div className="cg-tabs">
    {options.map(opt => (
      <button
        key={opt}
        className={`cg-tab ${value === opt ? 'active' : ''}`}
        onClick={() => onChange(opt)}>
        {opt}
      </button>
    ))}
  </div>
);
