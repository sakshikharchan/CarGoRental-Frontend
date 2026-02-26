import React, { useState } from 'react';
import { useAuth } from '../../context/AuthContext';

const NAV_ITEMS = {
  ROLE_ADMIN: [
    {
      section: 'Overview', items: [
        { icon: '◈', label: 'Dashboard', page: 'dashboard' },
        { icon: '📈', label: 'Analytics', page: 'reports' },
      ]
    },
    {
      section: 'Operations', items: [
        { icon: '📋', label: 'All Bookings', page: 'bookings' },
        { icon: '💳', label: 'Payments', page: 'payments' },
        { icon: '🎟', label: 'Coupons', page: 'coupons' },
      ]
    },
    {
      section: 'Fleet', items: [
        { icon: '🚘', label: 'Cars', page: 'cars' },
        { icon: '🏷', label: 'Categories', page: 'categories' },
        { icon: '🔧', label: 'Damage Reports', page: 'damage-reports' },
      ]
    },
    {
      section: 'People', items: [
        { icon: '🏢', label: 'Vendors', page: 'vendors' },
        { icon: '🧑‍✈️', label: 'Drivers', page: 'drivers' },
        { icon: '👥', label: 'Users', page: 'users' },
        { icon: '⭐', label: 'Reviews', page: 'reviews' },
        { icon: '🛡️', label: 'Trust Scores', page: 'trust-scores' },
      ]
    },
    {
      section: 'Security', items: [
        { icon: '🔐', label: 'Audit Logs', page: 'audit-logs' },
      ]
    },
  ],
  ROLE_VENDOR: [
    {
      section: 'Overview', items: [
        { icon: '◈', label: 'Dashboard', page: 'vendor-dashboard' },
      ]
    },
    {
      section: 'Fleet', items: [
        { icon: '🚘', label: 'My Cars', page: 'vendor-cars' },
        { icon: '🧑‍✈️', label: 'Drivers', page: 'vendor-drivers' },
      ]
    },
    {
      section: 'Operations', items: [
        { icon: '📋', label: 'Bookings', page: 'vendor-bookings' },
      ]
    },
  ],
  ROLE_CUSTOMER: [
    {
      section: 'Overview', items: [
        { icon: '◈', label: 'Dashboard', page: 'customer-dashboard' },
      ]
    },
    {
      section: 'Explore', items: [
        { icon: '🚘', label: 'Browse Cars', page: 'browse-cars' },
      ]
    },
    {
      section: 'My Account', items: [
        { icon: '📋', label: 'My Bookings', page: 'my-bookings' },
        { icon: '🔍', label: 'Track Booking', page: 'track-booking' },
        { icon: '👤', label: 'My Profile', page: 'customer-profile' },
        { icon: '🔔', label: 'Notifications', page: 'notifications' },
      ]
    },
  ],
  ROLE_DRIVER: [
    {
      section: 'Overview', items: [
        { icon: '◈', label: 'Driver Portal', page: 'driver-portal' },
      ]
    },
  ],
};

export default function Sidebar({ currentPage, onNavigate }) {
  const { user, logout } = useAuth();
  const [collapsed, setCollapsed] = useState(false);

  const role = user?.role || 'ROLE_CUSTOMER';
  const sections = NAV_ITEMS[role] || NAV_ITEMS.ROLE_CUSTOMER;
  const initials = user?.fullName
    ? user.fullName.split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2)
    : 'U';
  const roleLabel = role.replace('ROLE_', '');

  return (
    <aside className="sidebar" style={{
      width: collapsed ? 64 : 248,
      transition: 'width 0.25s cubic-bezier(.4,0,.2,1)',
      overflow: 'hidden',
      flexShrink: 0,
      display: 'flex',
      flexDirection: 'column',
      background: 'var(--sidebar-bg)',
      borderRight: '1px solid rgba(255,255,255,0.04)',
    }}>
      {/* Logo */}
      <div style={{
        height: 56, display: 'flex', alignItems: 'center',
        paddingInline: collapsed ? 0 : 20, gap: 10,
        borderBottom: '1px solid rgba(255,255,255,0.06)',
        justifyContent: collapsed ? 'center' : 'flex-start',
        flexShrink: 0,
      }}>
        <div style={{
          width: 32, height: 32, background: 'linear-gradient(135deg, #2563EB, #1d4ed8)',
          borderRadius: 9, display: 'flex', alignItems: 'center', justifyContent: 'center',
          fontSize: 16, flexShrink: 0,
          boxShadow: '0 4px 12px rgba(37,99,235,0.4)',
        }}>🚘</div>
        {!collapsed && (
          <>
            <span style={{
              fontFamily: 'var(--font-display)', fontSize: 18, fontWeight: 900,
              color: '#fff', letterSpacing: '-0.5px', whiteSpace: 'nowrap',
            }}>
              CARGO<span style={{ color: '#60a5fa' }}>RENT</span>
            </span>
            <button onClick={() => setCollapsed(true)} style={{
              marginLeft: 'auto', background: 'none', border: 'none',
              color: 'rgba(148,163,184,0.4)', cursor: 'pointer',
              fontSize: 13, padding: 4, lineHeight: 1, flexShrink: 0,
            }}>◀</button>
          </>
        )}
      </div>

      {/* Expand button when collapsed */}
      {collapsed && (
        <button onClick={() => setCollapsed(false)} style={{
          background: 'none', border: 'none', color: 'rgba(148,163,184,0.4)',
          cursor: 'pointer', padding: '10px 0', fontSize: 13, width: '100%',
        }}>▶</button>
      )}

      {/* Nav items */}
      <nav style={{ flex: 1, overflowY: 'auto', padding: '8px 0', scrollbarWidth: 'none' }}>
        {sections.map(section => (
          <div key={section.section}>
            {!collapsed && (
              <div style={{
                fontSize: 10, fontWeight: 700, letterSpacing: '1.2px',
                textTransform: 'uppercase', color: 'rgba(148,163,184,0.45)',
                padding: '14px 20px 5px',
              }}>{section.section}</div>
            )}
            {section.items.map(item => {
              const isActive = currentPage === item.page;
              return (
                <button key={item.page}
                  onClick={() => onNavigate(item.page)}
                  title={collapsed ? item.label : undefined}
                  style={{
                    display: 'flex', alignItems: 'center',
                    gap: collapsed ? 0 : 11,
                    justifyContent: collapsed ? 'center' : 'flex-start',
                    width: collapsed ? '100%' : 'calc(100% - 16px)',
                    margin: collapsed ? '1px 0' : '1px 8px',
                    padding: collapsed ? '10px 0' : '9px 14px',
                    borderRadius: collapsed ? 0 : 8,
                    background: isActive
                      ? 'rgba(37,99,235,0.2)'
                      : 'none',
                    border: 'none',
                    color: isActive ? '#93c5fd' : 'rgba(148,163,184,0.85)',
                    fontFamily: 'var(--font)', fontSize: 13.5,
                    fontWeight: isActive ? 600 : 400,
                    cursor: 'pointer', transition: 'all 0.15s',
                    textAlign: 'left', whiteSpace: 'nowrap',
                    borderLeft: isActive && !collapsed ? '2px solid #3b82f6' : '2px solid transparent',
                  }}
                  onMouseEnter={e => { if (!isActive) { e.currentTarget.style.background = 'rgba(255,255,255,0.05)'; e.currentTarget.style.color = '#e2e8f0'; } }}
                  onMouseLeave={e => { if (!isActive) { e.currentTarget.style.background = 'none'; e.currentTarget.style.color = 'rgba(148,163,184,0.85)'; } }}
                >
                  <span style={{ fontSize: 16, width: 22, textAlign: 'center', flexShrink: 0 }}>{item.icon}</span>
                  {!collapsed && <span>{item.label}</span>}
                </button>
              );
            })}
          </div>
        ))}
      </nav>

      {/* Footer */}
      <div style={{
        borderTop: '1px solid rgba(255,255,255,0.06)',
        padding: collapsed ? '12px 0' : '14px 16px',
        flexShrink: 0,
      }}>
        <div style={{
          display: 'flex', alignItems: 'center',
          gap: 10,
          justifyContent: collapsed ? 'center' : 'flex-start',
        }}>
          <div style={{
            width: 34, height: 34, borderRadius: 9,
            background: 'linear-gradient(135deg, #2563EB, #7c3aed)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            fontSize: 12, fontWeight: 800, color: '#fff',
            fontFamily: 'var(--font-display)', flexShrink: 0,
          }}>{initials}</div>
          {!collapsed && (
            <>
              <div style={{ overflow: 'hidden', flex: 1 }}>
                <div style={{ fontSize: 13, fontWeight: 600, color: '#e2e8f0', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                  {user?.fullName || 'User'}
                </div>
                <div style={{ fontSize: 10, color: 'rgba(148,163,184,0.6)', fontWeight: 500, textTransform: 'uppercase', letterSpacing: '0.5px' }}>
                  {roleLabel}
                </div>
              </div>
              <button onClick={logout} title="Sign Out" style={{
                background: 'none', border: 'none', cursor: 'pointer',
                color: 'rgba(148,163,184,0.5)', fontSize: 15, padding: 4,
                borderRadius: 6, display: 'flex', alignItems: 'center',
                transition: 'all 0.15s',
              }}
                onMouseEnter={e => { e.currentTarget.style.color = '#f87171'; e.currentTarget.style.background = 'rgba(239,68,68,0.1)'; }}
                onMouseLeave={e => { e.currentTarget.style.color = 'rgba(148,163,184,0.5)'; e.currentTarget.style.background = 'none'; }}
              >🚪</button>
            </>
          )}
        </div>
      </div>
    </aside>
  );
}