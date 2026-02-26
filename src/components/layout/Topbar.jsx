import React, { useEffect, useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import { notificationsAPI } from '../../services/api';

const ROLE_NAV = {
  ROLE_ADMIN: [
    { icon: '◈', label: 'Dashboard', page: 'dashboard' },
    { icon: '📈', label: 'Analytics', page: 'reports' },
    { icon: '📋', label: 'Bookings', page: 'bookings' },
    { icon: '🚘', label: 'Cars', page: 'cars' },
    { icon: '🏢', label: 'Vendors', page: 'vendors' },
    { icon: '🧑‍✈️', label: 'Drivers', page: 'drivers' },
    { icon: '👥', label: 'Users', page: 'users' },
    { icon: '💳', label: 'Payments', page: 'payments' },
    { icon: '🔧', label: 'Damage', page: 'damage-reports' },
    { icon: '🛡️', label: 'Trust', page: 'trust-scores' },
    { icon: '🔐', label: 'Audit', page: 'audit-logs' },
  ],
  ROLE_VENDOR: [
    { icon: '◈', label: 'Dashboard', page: 'vendor-dashboard' },
    { icon: '🚘', label: 'My Cars', page: 'vendor-cars' },
    { icon: '🧑‍✈️', label: 'Drivers', page: 'vendor-drivers' },
    { icon: '📋', label: 'Bookings', page: 'vendor-bookings' },
  ],
  ROLE_CUSTOMER: [
    { icon: '◈', label: 'Dashboard', page: 'customer-dashboard' },
    { icon: '🚘', label: 'Browse Cars', page: 'browse-cars' },
    { icon: '📋', label: 'My Bookings', page: 'my-bookings' },
    { icon: '🔍', label: 'Track', page: 'track-booking' },
    { icon: '👤', label: 'Profile', page: 'customer-profile' },
    { icon: '🔔', label: 'Notifications', page: 'notifications' },
  ],
  ROLE_DRIVER: [
    { icon: '◈', label: 'My Portal', page: 'driver-portal' },
  ],
};

const ROLE_COLORS = {
  ADMIN: { bg: '#ef444415', text: '#ef4444', badge: '#ef4444' },
  VENDOR: { bg: '#f59e0b15', text: '#d97706', badge: '#f59e0b' },
  CUSTOMER: { bg: '#3b82f615', text: '#2563eb', badge: '#3b82f6' },
  DRIVER: { bg: '#10b98115', text: '#059669', badge: '#10b981' },
};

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

  const handleLogout = () => { logout(); onNavigate && onNavigate('home'); };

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
      {/* ── Top row: logo area + breadcrumb + user controls ── */}
      <div style={{
        display: 'flex', alignItems: 'center',
        paddingInline: 24, height: 56, gap: 12,
        borderBottom: '1px solid var(--border)',
      }}>
        {/* Back button */}
        {canGoBack && onBack && (
          <button onClick={onBack} style={{
            display: 'flex', alignItems: 'center', gap: 5,
            background: 'var(--bg2)', border: '1px solid var(--border)',
            borderRadius: 8, padding: '5px 12px', cursor: 'pointer',
            fontSize: 12.5, fontWeight: 600, color: 'var(--text-muted)',
            fontFamily: 'var(--font)', flexShrink: 0, transition: 'all 0.15s',
          }}>
            ← Back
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
          }}>{initials}</div>
          <span style={{ fontSize: 12, fontWeight: 700, color: roleColor.text, letterSpacing: '0.5px' }}>
            {roleLabel}
          </span>
        </div>

        {/* Spacer */}
        <div style={{ flex: 1 }} />

        {/* Notification bell */}
        <button
          onClick={() => onNavigate && onNavigate('notifications')}
          style={{
            position: 'relative', width: 36, height: 36,
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            background: 'var(--bg2)', border: '1px solid var(--border)',
            borderRadius: 9, cursor: 'pointer', fontSize: 16,
            transition: 'all 0.15s',
          }}>
          🔔
          {unread > 0 && (
            <span style={{
              position: 'absolute', top: -4, right: -4,
              background: '#ef4444', color: '#fff',
              borderRadius: '50%', width: 17, height: 17,
              fontSize: 9, fontWeight: 800,
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              border: '2px solid var(--card-bg)',
            }}>
              {unread > 9 ? '9+' : unread}
            </span>
          )}
        </button>

        {/* User dropdown */}
        <div style={{ position: 'relative' }}>
          <button
            onClick={() => setShowDropdown(d => !d)}
            style={{
              display: 'flex', alignItems: 'center', gap: 9,
              background: 'var(--bg)', border: '1px solid var(--border)',
              borderRadius: 10, padding: '5px 10px 5px 6px',
              cursor: 'pointer', fontFamily: 'var(--font)',
              transition: 'all 0.15s',
            }}>
            <div style={{
              width: 28, height: 28, borderRadius: 8,
              background: `linear-gradient(135deg, ${roleColor.badge}, ${roleColor.badge}cc)`,
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              fontSize: 12, fontWeight: 800, color: '#fff', fontFamily: 'var(--font-display)',
            }}>{initials}</div>
            <div style={{ textAlign: 'left' }}>
              <div style={{ fontSize: 13, fontWeight: 700, color: 'var(--text-primary)', lineHeight: 1.2 }}>
                {user?.fullName?.split(' ')[0] || 'User'}
              </div>
              <div style={{ fontSize: 10, fontWeight: 700, color: roleColor.text, textTransform: 'uppercase', letterSpacing: '0.5px' }}>
                {roleLabel}
              </div>
            </div>
            <span style={{ fontSize: 9, color: 'var(--text-muted)', marginLeft: 2 }}>▼</span>
          </button>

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
                {/* Links */}
                {[
                  role === 'ROLE_CUSTOMER' && { icon: '👤', label: 'My Profile', page: 'customer-profile' },
                  role === 'ROLE_CUSTOMER' && { icon: '📋', label: 'My Bookings', page: 'my-bookings' },
                  role === 'ROLE_VENDOR' && { icon: '🚘', label: 'My Cars', page: 'vendor-cars' },
                  role === 'ROLE_VENDOR' && { icon: '📋', label: 'Bookings', page: 'vendor-bookings' },
                  role === 'ROLE_ADMIN' && { icon: '◈', label: 'Admin Panel', page: 'dashboard' },
                  role === 'ROLE_DRIVER' && { icon: '◈', label: 'Driver Portal', page: 'driver-portal' },
                  { icon: '🔔', label: 'Notifications', page: 'notifications' },
                ].filter(Boolean).map(item => (
                  <button key={item.page}
                    onClick={() => { onNavigate(item.page); setShowDropdown(false); }}
                    style={{
                      width: '100%', padding: '11px 16px', border: 'none',
                      background: 'none', cursor: 'pointer', textAlign: 'left',
                      fontSize: 13.5, fontWeight: 500, color: 'var(--text-secondary)',
                      fontFamily: 'var(--font)', display: 'flex', alignItems: 'center', gap: 10,
                      borderBottom: '1px solid var(--border)', transition: 'background 0.1s',
                    }}
                    onMouseEnter={e => e.currentTarget.style.background = 'var(--bg2)'}
                    onMouseLeave={e => e.currentTarget.style.background = 'none'}
                  >
                    <span>{item.icon}</span>{item.label}
                  </button>
                ))}
                <button onClick={handleLogout}
                  style={{
                    width: '100%', padding: '11px 16px', border: 'none',
                    background: 'none', cursor: 'pointer', textAlign: 'left',
                    fontSize: 13.5, fontWeight: 600, color: '#ef4444',
                    fontFamily: 'var(--font)', display: 'flex', alignItems: 'center', gap: 10,
                    transition: 'background 0.1s',
                  }}
                  onMouseEnter={e => e.currentTarget.style.background = '#fee2e2'}
                  onMouseLeave={e => e.currentTarget.style.background = 'none'}
                >
                  <span>🚪</span>Sign Out
                </button>
              </div>
            </>
          )}
        </div>
      </div>

      {/* ── Bottom row: role-specific nav tabs ── */}
      <div style={{
        display: 'flex', alignItems: 'center',
        paddingInline: 24, height: 44, gap: 2,
        overflowX: 'auto', scrollbarWidth: 'none',
      }}>
        {navLinks.map(({ icon, label, page }) => {
          const isActive = currentPage === page;
          return (
            <button key={page} onClick={() => onNavigate(page)}
              style={{
                display: 'flex', alignItems: 'center', gap: 6,
                padding: '0 14px', height: 44, flexShrink: 0,
                background: 'none', border: 'none', cursor: 'pointer',
                fontFamily: 'var(--font)', fontSize: 13,
                fontWeight: isActive ? 700 : 500,
                color: isActive ? roleColor.text : 'var(--text-muted)',
                borderBottom: isActive
                  ? `2px solid ${roleColor.badge}`
                  : '2px solid transparent',
                borderTop: '2px solid transparent',
                transition: 'all 0.15s',
                position: 'relative',
              }}
              onMouseEnter={e => { if (!isActive) { e.currentTarget.style.color = 'var(--text-primary)'; e.currentTarget.style.background = 'var(--bg2)'; } }}
              onMouseLeave={e => { if (!isActive) { e.currentTarget.style.color = 'var(--text-muted)'; e.currentTarget.style.background = 'none'; } }}
            >
              <span style={{ fontSize: 14, lineHeight: 1 }}>{icon}</span>
              {label}
            </button>
          );
        })}
      </div>
    </header>
  );
}