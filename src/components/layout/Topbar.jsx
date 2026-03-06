import React, { useEffect, useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import { notificationsAPI } from '../../services/api';

/* ═══════════════════════ SVG ICON LIBRARY ═══════════════════════════════ */
const Icon = ({ name, size = 15, color = 'currentColor' }) => {
  const s = { width: size, height: size, display: 'block', flexShrink: 0 };
  const p = { fill: 'none', stroke: color, strokeWidth: 1.75, strokeLinecap: 'round', strokeLinejoin: 'round' };
  const icons = {
    dashboard: (
      <svg style={s} viewBox="0 0 24 24" {...p}>
        <rect x="3" y="3" width="7" height="7" rx="1" />
        <rect x="14" y="3" width="7" height="7" rx="1" />
        <rect x="3" y="14" width="7" height="7" rx="1" />
        <rect x="14" y="14" width="7" height="7" rx="1" />
      </svg>
    ),
    analytics: (
      <svg style={s} viewBox="0 0 24 24" {...p}>
        <line x1="18" y1="20" x2="18" y2="10" />
        <line x1="12" y1="20" x2="12" y2="4" />
        <line x1="6" y1="20" x2="6" y2="14" />
        <line x1="2" y1="20" x2="22" y2="20" />
      </svg>
    ),
    bookings: (
      <svg style={s} viewBox="0 0 24 24" {...p}>
        <rect x="3" y="4" width="18" height="18" rx="2" />
        <line x1="16" y1="2" x2="16" y2="6" />
        <line x1="8" y1="2" x2="8" y2="6" />
        <line x1="3" y1="10" x2="21" y2="10" />
      </svg>
    ),
    car: (
      <svg style={s} viewBox="0 0 24 24" {...p}>
        <path d="M5 17H3a2 2 0 01-2-2V9a2 2 0 012-2h11l4 4h1a2 2 0 012 2v2a2 2 0 01-2 2h-1" />
        <circle cx="7" cy="17" r="2" />
        <circle cx="17" cy="17" r="2" />
        <path d="M3 9h11" />
      </svg>
    ),
    vendors: (
      <svg style={s} viewBox="0 0 24 24" {...p}>
        <rect x="4" y="2" width="16" height="20" rx="2" />
        <line x1="9" y1="22" x2="9" y2="12" />
        <line x1="15" y1="22" x2="15" y2="12" />
        <path d="M9 7h1M14 7h1M9 12h1M14 12h1" />
      </svg>
    ),
    drivers: (
      <svg style={s} viewBox="0 0 24 24" {...p}>
        <circle cx="12" cy="8" r="4" />
        <path d="M6 20v-1a6 6 0 0112 0v1" />
        <circle cx="12" cy="12" r="10" />
      </svg>
    ),
    users: (
      <svg style={s} viewBox="0 0 24 24" {...p}>
        <path d="M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2" />
        <circle cx="9" cy="7" r="4" />
        <path d="M23 21v-2a4 4 0 00-3-3.87M16 3.13a4 4 0 010 7.75" />
      </svg>
    ),
    payments: (
      <svg style={s} viewBox="0 0 24 24" {...p}>
        <rect x="2" y="5" width="20" height="14" rx="2" />
        <line x1="2" y1="10" x2="22" y2="10" />
      </svg>
    ),
    damage: (
      <svg style={s} viewBox="0 0 24 24" {...p}>
        <path d="M10.29 3.86L1.82 18a2 2 0 001.71 3h16.94a2 2 0 001.71-3L13.71 3.86a2 2 0 00-3.42 0z" />
        <line x1="12" y1="9" x2="12" y2="13" />
        <line x1="12" y1="17" x2="12.01" y2="17" strokeWidth="2.5" />
      </svg>
    ),
    trust: (
      <svg style={s} viewBox="0 0 24 24" {...p}>
        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
      </svg>
    ),
    auditLogs: (
      <svg style={s} viewBox="0 0 24 24" {...p}>
        <path d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8z" />
        <polyline points="14 2 14 8 20 8" />
        <line x1="16" y1="13" x2="8" y2="13" />
        <line x1="16" y1="17" x2="8" y2="17" />
      </svg>
    ),
    browse: (
      <svg style={s} viewBox="0 0 24 24" {...p}>
        <circle cx="11" cy="11" r="8" />
        <line x1="21" y1="21" x2="16.65" y2="16.65" />
      </svg>
    ),
    track: (
      <svg style={s} viewBox="0 0 24 24" {...p}>
        <circle cx="12" cy="12" r="10" />
        <polygon points="10 8 16 12 10 16 10 8" />
      </svg>
    ),
    profile: (
      <svg style={s} viewBox="0 0 24 24" {...p}>
        <path d="M20 21v-2a4 4 0 00-4-4H8a4 4 0 00-4 4v2" />
        <circle cx="12" cy="7" r="4" />
      </svg>
    ),
    notifications: (
      <svg style={s} viewBox="0 0 24 24" {...p}>
        <path d="M18 8A6 6 0 006 8c0 7-3 9-3 9h18s-3-2-3-9" />
        <path d="M13.73 21a2 2 0 01-3.46 0" />
      </svg>
    ),
    driverPortal: (
      <svg style={s} viewBox="0 0 24 24" {...p}>
        <circle cx="12" cy="12" r="10" />
        <circle cx="12" cy="12" r="3" />
        <line x1="12" y1="2" x2="12" y2="4" />
        <line x1="12" y1="20" x2="12" y2="22" />
        <line x1="2" y1="12" x2="4" y2="12" />
        <line x1="20" y1="12" x2="22" y2="12" />
      </svg>
    ),
    chevronLeft: (
      <svg style={s} viewBox="0 0 24 24" {...p} strokeWidth={2}>
        <polyline points="15 18 9 12 15 6" />
      </svg>
    ),
    chevronDown: (
      <svg style={s} viewBox="0 0 24 24" {...p} strokeWidth={2.5}>
        <polyline points="6 9 12 15 18 9" />
      </svg>
    ),
    logout: (
      <svg style={s} viewBox="0 0 24 24" {...p}>
        <path d="M9 21H5a2 2 0 01-2-2V5a2 2 0 012-2h4" />
        <polyline points="16 17 21 12 16 7" />
        <line x1="21" y1="12" x2="9" y2="12" />
      </svg>
    ),
  };
  return icons[name] || null;
};

/* ═══════════════════════ NAV CONFIG ════════════════════════════════════ */
const ROLE_NAV = {
  ROLE_ADMIN: [
    { iconName: 'dashboard', label: 'Dashboard', page: 'dashboard' },
    { iconName: 'analytics', label: 'Analytics', page: 'reports' },
    { iconName: 'bookings', label: 'Bookings', page: 'bookings' },
    { iconName: 'car', label: 'Cars', page: 'cars' },
    { iconName: 'vendors', label: 'Vendors', page: 'vendors' },
    { iconName: 'drivers', label: 'Drivers', page: 'drivers' },
    { iconName: 'users', label: 'Users', page: 'users' },
    { iconName: 'payments', label: 'Payments', page: 'payments' },
    { iconName: 'damage', label: 'Damage', page: 'damage-reports' },
    { iconName: 'trust', label: 'Trust', page: 'trust-scores' },
    { iconName: 'auditLogs', label: 'Audit', page: 'audit-logs' },
  ],
  ROLE_VENDOR: [
    { iconName: 'dashboard', label: 'Dashboard', page: 'vendor-dashboard' },
    { iconName: 'car', label: 'My Cars', page: 'vendor-cars' },
    { iconName: 'drivers', label: 'Drivers', page: 'vendor-drivers' },
    { iconName: 'bookings', label: 'Bookings', page: 'vendor-bookings' },
  ],
  ROLE_CUSTOMER: [
    { iconName: 'dashboard', label: 'Dashboard', page: 'customer-dashboard' },
    { iconName: 'browse', label: 'Browse Cars', page: 'browse-cars' },
    { iconName: 'bookings', label: 'My Bookings', page: 'my-bookings' },
    { iconName: 'track', label: 'Track', page: 'track-booking' },
    { iconName: 'profile', label: 'Profile', page: 'customer-profile' },
    { iconName: 'notifications', label: 'Notifications', page: 'notifications' },
  ],
  ROLE_DRIVER: [
    { iconName: 'driverPortal', label: 'My Portal', page: 'driver-portal' },
  ],
};

const ROLE_COLORS = {
  ADMIN: { bg: '#ef444415', text: '#ef4444', badge: '#ef4444' },
  VENDOR: { bg: '#f59e0b15', text: '#d97706', badge: '#f59e0b' },
  CUSTOMER: { bg: '#3b82f615', text: '#2563eb', badge: '#3b82f6' },
  DRIVER: { bg: '#10b98115', text: '#059669', badge: '#10b981' },
};

/* ── Dropdown menu items per role ── */
const dropdownItems = (role) => [
  role === 'ROLE_CUSTOMER' && { iconName: 'profile', label: 'My Profile', page: 'customer-profile' },
  role === 'ROLE_CUSTOMER' && { iconName: 'bookings', label: 'My Bookings', page: 'my-bookings' },
  role === 'ROLE_VENDOR' && { iconName: 'car', label: 'My Cars', page: 'vendor-cars' },
  role === 'ROLE_VENDOR' && { iconName: 'bookings', label: 'Bookings', page: 'vendor-bookings' },
  role === 'ROLE_ADMIN' && { iconName: 'dashboard', label: 'Admin Panel', page: 'dashboard' },
  role === 'ROLE_DRIVER' && { iconName: 'driverPortal', label: 'Driver Portal', page: 'driver-portal' },
  { iconName: 'notifications', label: 'Notifications', page: 'notifications' },
].filter(Boolean);

/* ═══════════════════════ TOPBAR COMPONENT ══════════════════════════════ */
export default function Topbar({ currentPage, onNavigate, canGoBack, onBack }) {
  const { user, logout } = useAuth();
  const [unread, setUnread] = useState(0);
  const [showDropdown, setShowDropdown] = useState(false);

  const role = user?.role || 'ROLE_CUSTOMER';
  const roleLabel = role.replace('ROLE_', '');
  const roleColor = ROLE_COLORS[roleLabel] || ROLE_COLORS.CUSTOMER;
  const navLinks = ROLE_NAV[role] || [];
  const initials = user?.fullName
    ? user.fullName.split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2)
    : 'U';

  useEffect(() => {
    notificationsAPI.getUnreadCount()
      .then(r => { if (r.success) setUnread(Number(r.data?.count || r.data || 0)); })
      .catch(() => { });
  }, [currentPage]);

  const handleLogout = () => { logout(); onNavigate?.('home'); };

  return (
    <header style={{
      background: 'var(--card-bg)',
      borderBottom: '1px solid var(--border)',
      boxShadow: '0 1px 0 var(--border)',
      flexShrink: 0,
      position: 'sticky',
      top: 0,
      zIndex: 200,
    }}>

      {/* ── Top row ──────────────────────────────────────────────────────── */}
      <div style={{
        display: 'flex', alignItems: 'center',
        paddingInline: 24, height: 56, gap: 12,
        borderBottom: '1px solid var(--border)',
      }}>

        {/* Back button */}
        {canGoBack && onBack && (
          <button
            onClick={onBack}
            style={{
              display: 'flex', alignItems: 'center', gap: 5,
              background: 'var(--bg2)', border: '1px solid var(--border)',
              borderRadius: 8, padding: '5px 12px', cursor: 'pointer',
              fontSize: 12.5, fontWeight: 600, color: 'var(--text-muted)',
              fontFamily: 'var(--font)', flexShrink: 0, transition: 'all 0.15s',
            }}
            onMouseEnter={e => { e.currentTarget.style.borderColor = 'var(--text-muted)'; e.currentTarget.style.color = 'var(--text-primary)'; }}
            onMouseLeave={e => { e.currentTarget.style.borderColor = 'var(--border)'; e.currentTarget.style.color = 'var(--text-muted)'; }}
          >
            <Icon name="chevronLeft" size={13} color="currentColor" />
            Back
          </button>
        )}

        {/* Role badge */}
        <div style={{
          display: 'flex', alignItems: 'center', gap: 8,
          background: roleColor.bg, borderRadius: 8,
          padding: '4px 12px 4px 8px', flexShrink: 0,
        }}>
          <div style={{
            width: 26, height: 26, borderRadius: 7,
            background: roleColor.badge,
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            fontSize: 11, fontWeight: 800, color: '#fff',
            fontFamily: 'var(--font-display)',
          }}>
            {initials}
          </div>
          <span style={{ fontSize: 12, fontWeight: 700, color: roleColor.text, letterSpacing: '0.5px' }}>
            {roleLabel}
          </span>
        </div>

        <div style={{ flex: 1 }} />

        {/* Notification bell */}
        <button
          onClick={() => onNavigate?.('notifications')}
          title="Notifications"
          style={{
            position: 'relative', width: 36, height: 36,
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            background: 'var(--bg2)', border: '1px solid var(--border)',
            borderRadius: 9, cursor: 'pointer', color: 'var(--text-muted)',
            transition: 'all 0.15s',
          }}
          onMouseEnter={e => { e.currentTarget.style.color = 'var(--text-primary)'; e.currentTarget.style.borderColor = 'var(--text-muted)'; }}
          onMouseLeave={e => { e.currentTarget.style.color = 'var(--text-muted)'; e.currentTarget.style.borderColor = 'var(--border)'; }}
        >
          <Icon name="notifications" size={17} color="currentColor" />
          {unread > 0 && (
            <span style={{
              position: 'absolute', top: -4, right: -4,
              background: '#ef4444', color: '#fff',
              borderRadius: '50%', width: 17, height: 17,
              fontSize: 9, fontWeight: 800,
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              border: '2px solid var(--card-bg)',
              pointerEvents: 'none',
            }}>
              {unread > 9 ? '9+' : unread}
            </span>
          )}
        </button>

        {/* User dropdown trigger */}
        <div style={{ position: 'relative' }}>
          <button
            onClick={() => setShowDropdown(d => !d)}
            style={{
              display: 'flex', alignItems: 'center', gap: 9,
              background: 'var(--bg)', border: '1px solid var(--border)',
              borderRadius: 10, padding: '5px 10px 5px 6px',
              cursor: 'pointer', fontFamily: 'var(--font)',
              transition: 'all 0.15s',
            }}
            onMouseEnter={e => e.currentTarget.style.borderColor = 'var(--text-muted)'}
            onMouseLeave={e => e.currentTarget.style.borderColor = 'var(--border)'}
          >
            <div style={{
              width: 28, height: 28, borderRadius: 8,
              background: `linear-gradient(135deg, ${roleColor.badge}, ${roleColor.badge}cc)`,
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              fontSize: 12, fontWeight: 800, color: '#fff',
              fontFamily: 'var(--font-display)',
            }}>
              {initials}
            </div>
            <div style={{ textAlign: 'left' }}>
              <div style={{ fontSize: 13, fontWeight: 700, color: 'var(--text-primary)', lineHeight: 1.2 }}>
                {user?.fullName?.split(' ')[0] || 'User'}
              </div>
              <div style={{ fontSize: 10, fontWeight: 700, color: roleColor.text, textTransform: 'uppercase', letterSpacing: '0.5px' }}>
                {roleLabel}
              </div>
            </div>
            <span style={{ color: 'var(--text-muted)', display: 'flex', alignItems: 'center', marginLeft: 2 }}>
              <Icon name="chevronDown" size={12} color="currentColor" />
            </span>
          </button>

          {/* Dropdown menu */}
          {showDropdown && (
            <>
              <div style={{ position: 'fixed', inset: 0, zIndex: 998 }} onClick={() => setShowDropdown(false)} />
              <div style={{
                position: 'absolute', right: 0, top: 'calc(100% + 8px)',
                width: 220, zIndex: 999,
                background: 'var(--card-bg)', border: '1px solid var(--border)',
                borderRadius: 14, boxShadow: '0 12px 40px rgba(0,0,0,0.15)',
                overflow: 'hidden',
              }}>
                {/* Header */}
                <div style={{
                  padding: '14px 16px', borderBottom: '1px solid var(--border)',
                  background: roleColor.bg,
                }}>
                  <div style={{ fontSize: 14, fontWeight: 700, color: 'var(--text-primary)' }}>{user?.fullName}</div>
                  <div style={{ fontSize: 11, color: roleColor.text, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.5px', marginTop: 2 }}>{roleLabel}</div>
                  <div style={{ fontSize: 11, color: 'var(--text-muted)', marginTop: 3 }}>{user?.email}</div>
                </div>

                {/* Nav links */}
                {dropdownItems(role).map(item => (
                  <button
                    key={item.page}
                    onClick={() => { onNavigate(item.page); setShowDropdown(false); }}
                    style={{
                      width: '100%', padding: '11px 16px', border: 'none',
                      background: 'none', cursor: 'pointer', textAlign: 'left',
                      fontSize: 13.5, fontWeight: 500, color: 'var(--text-secondary)',
                      fontFamily: 'var(--font)',
                      display: 'flex', alignItems: 'center', gap: 10,
                      borderBottom: '1px solid var(--border)', transition: 'background 0.1s',
                    }}
                    onMouseEnter={e => e.currentTarget.style.background = 'var(--bg2)'}
                    onMouseLeave={e => e.currentTarget.style.background = 'none'}
                  >
                    <span style={{ color: 'var(--text-muted)', display: 'flex' }}>
                      <Icon name={item.iconName} size={15} color="currentColor" />
                    </span>
                    {item.label}
                  </button>
                ))}

                {/* Sign out */}
                <button
                  onClick={handleLogout}
                  style={{
                    width: '100%', padding: '11px 16px', border: 'none',
                    background: 'none', cursor: 'pointer', textAlign: 'left',
                    fontSize: 13.5, fontWeight: 600, color: '#ef4444',
                    fontFamily: 'var(--font)',
                    display: 'flex', alignItems: 'center', gap: 10,
                    transition: 'background 0.1s',
                  }}
                  onMouseEnter={e => e.currentTarget.style.background = '#fee2e2'}
                  onMouseLeave={e => e.currentTarget.style.background = 'none'}
                >
                  <Icon name="logout" size={15} color="#ef4444" />
                  Sign Out
                </button>
              </div>
            </>
          )}
        </div>
      </div>

      {/* ── Bottom row: nav tabs ──────────────────────────────────────────── */}
      <div style={{
        display: 'flex', alignItems: 'center',
        paddingInline: 24, height: 44, gap: 2,
        overflowX: 'auto', scrollbarWidth: 'none',
      }}>
        {navLinks.map(({ iconName, label, page }) => {
          const isActive = currentPage === page;
          return (
            <button
              key={page}
              onClick={() => onNavigate(page)}
              style={{
                display: 'flex', alignItems: 'center', gap: 6,
                padding: '0 14px', height: 44, flexShrink: 0,
                background: 'none', border: 'none', cursor: 'pointer',
                fontFamily: 'var(--font)', fontSize: 13,
                fontWeight: isActive ? 700 : 500,
                color: isActive ? roleColor.text : 'var(--text-muted)',
                borderBottom: isActive ? `2px solid ${roleColor.badge}` : '2px solid transparent',
                borderTop: '2px solid transparent',
                transition: 'all 0.15s',
              }}
              onMouseEnter={e => { if (!isActive) { e.currentTarget.style.color = 'var(--text-primary)'; e.currentTarget.style.background = 'var(--bg2)'; } }}
              onMouseLeave={e => { if (!isActive) { e.currentTarget.style.color = 'var(--text-muted)'; e.currentTarget.style.background = 'none'; } }}
            >
              <span style={{ color: isActive ? roleColor.badge : 'var(--text-muted)', display: 'flex' }}>
                <Icon name={iconName} size={14} color="currentColor" />
              </span>
              {label}
            </button>
          );
        })}
      </div>

    </header>
  );
}