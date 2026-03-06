import React, { useState } from 'react';
import { useAuth } from '../../context/AuthContext';

/* ═══════════════════════ SVG ICON LIBRARY ═══════════════════════════════ */
const Icon = ({ name, size = 16, color = 'currentColor' }) => {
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
    payments: (
      <svg style={s} viewBox="0 0 24 24" {...p}>
        <rect x="2" y="5" width="20" height="14" rx="2" />
        <line x1="2" y1="10" x2="22" y2="10" />
      </svg>
    ),
    coupons: (
      <svg style={s} viewBox="0 0 24 24" {...p}>
        <path d="M20.59 13.41l-7.17 7.17a2 2 0 01-2.83 0L2 12V2h10l8.59 8.59a2 2 0 010 2.82z" />
        <line x1="7" y1="7" x2="7.01" y2="7" strokeWidth="2.5" strokeLinecap="round" />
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
    categories: (
      <svg style={s} viewBox="0 0 24 24" {...p}>
        <path d="M4 6h16M4 10h16M4 14h16M4 18h16" />
      </svg>
    ),
    damage: (
      <svg style={s} viewBox="0 0 24 24" {...p}>
        <path d="M10.29 3.86L1.82 18a2 2 0 001.71 3h16.94a2 2 0 001.71-3L13.71 3.86a2 2 0 00-3.42 0z" />
        <line x1="12" y1="9" x2="12" y2="13" />
        <line x1="12" y1="17" x2="12.01" y2="17" strokeWidth="2.5" />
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
    reviews: (
      <svg style={s} viewBox="0 0 24 24" {...p}>
        <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
      </svg>
    ),
    trust: (
      <svg style={s} viewBox="0 0 24 24" {...p}>
        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
      </svg>
    ),
    payouts: (
      <svg style={s} viewBox="0 0 24 24" {...p}>
        <line x1="12" y1="1" x2="12" y2="23" />
        <path d="M17 5H9.5a3.5 3.5 0 000 7h5a3.5 3.5 0 010 7H6" />
      </svg>
    ),
    disputes: (
      <svg style={s} viewBox="0 0 24 24" {...p}>
        <path d="M21 15a2 2 0 01-2 2H7l-4 4V5a2 2 0 012-2h14a2 2 0 012 2z" />
      </svg>
    ),
    licenses: (
      <svg style={s} viewBox="0 0 24 24" {...p}>
        <rect x="2" y="7" width="20" height="14" rx="2" />
        <path d="M16 7V5a2 2 0 00-4 0v2M8 11h8M8 15h5" />
      </svg>
    ),
    auditLogs: (
      <svg style={s} viewBox="0 0 24 24" {...p}>
        <path d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8z" />
        <polyline points="14 2 14 8 20 8" />
        <line x1="16" y1="13" x2="8" y2="13" />
        <line x1="16" y1="17" x2="8" y2="17" />
        <polyline points="10 9 9 9 8 9" />
      </svg>
    ),
    fraud: (
      <svg style={s} viewBox="0 0 24 24" {...p}>
        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
        <line x1="12" y1="9" x2="12" y2="13" />
        <line x1="12" y1="17" x2="12.01" y2="17" strokeWidth="2.5" />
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
    logoMark: (
      <svg style={s} viewBox="0 0 24 24" fill="none" stroke="rgba(255,255,255,0.9)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M5 17H3a2 2 0 01-2-2V9a2 2 0 012-2h11l4 4h1a2 2 0 012 2v2a2 2 0 01-2 2h-1" />
        <circle cx="7" cy="17" r="2" />
        <circle cx="17" cy="17" r="2" />
      </svg>
    ),
    chevronLeft: (
      <svg style={s} viewBox="0 0 24 24" {...p} strokeWidth={2}>
        <polyline points="15 18 9 12 15 6" />
      </svg>
    ),
    chevronRight: (
      <svg style={s} viewBox="0 0 24 24" {...p} strokeWidth={2}>
        <polyline points="9 18 15 12 9 6" />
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
const NAV_ITEMS = {
  ROLE_ADMIN: [
    {
      section: 'Overview', items: [
        { iconName: 'dashboard', label: 'Dashboard', page: 'dashboard' },
        { iconName: 'analytics', label: 'Analytics', page: 'reports' },
      ]
    },
    {
      section: 'Operations', items: [
        { iconName: 'bookings', label: 'All Bookings', page: 'bookings' },
        { iconName: 'payments', label: 'Payments', page: 'payments' },
        { iconName: 'coupons', label: 'Coupons', page: 'coupons' },
      ]
    },
    {
      section: 'Fleet', items: [
        { iconName: 'car', label: 'Cars', page: 'cars' },
        { iconName: 'categories', label: 'Categories', page: 'categories' },
        { iconName: 'damage', label: 'Damage Reports', page: 'damage-reports' },
      ]
    },
    {
      section: 'People', items: [
        { iconName: 'vendors', label: 'Vendors', page: 'vendors' },
        { iconName: 'drivers', label: 'Drivers', page: 'drivers' },
        { iconName: 'users', label: 'Users', page: 'users' },
        { iconName: 'reviews', label: 'Reviews', page: 'reviews' },
        { iconName: 'trust', label: 'Trust Scores', page: 'trust-scores' },
      ]
    },
    {
      section: 'Finance', items: [
        { iconName: 'payouts', label: 'Payouts', page: 'admin-payouts' },
        { iconName: 'disputes', label: 'Disputes', page: 'admin-disputes' },
        { iconName: 'licenses', label: 'Licenses', page: 'admin-licenses' },
      ]
    },
    {
      section: 'Security', items: [
        { iconName: 'auditLogs', label: 'Audit Logs', page: 'audit-logs' },
        { iconName: 'fraud', label: 'Fraud Monitor', page: 'fraud-dashboard' },
      ]
    },
  ],
  ROLE_VENDOR: [
    {
      section: 'Overview', items: [
        { iconName: 'dashboard', label: 'Dashboard', page: 'vendor-dashboard' },
      ]
    },
    {
      section: 'Fleet', items: [
        { iconName: 'car', label: 'My Cars', page: 'vendor-cars' },
        { iconName: 'drivers', label: 'Drivers', page: 'vendor-drivers' },
      ]
    },
    {
      section: 'Operations', items: [
        { iconName: 'bookings', label: 'Bookings', page: 'vendor-bookings' },
      ]
    },
  ],
  ROLE_CUSTOMER: [
    {
      section: 'Overview', items: [
        { iconName: 'dashboard', label: 'Dashboard', page: 'customer-dashboard' },
      ]
    },
    {
      section: 'Explore', items: [
        { iconName: 'browse', label: 'Browse Cars', page: 'browse-cars' },
      ]
    },
    {
      section: 'My Account', items: [
        { iconName: 'bookings', label: 'My Bookings', page: 'my-bookings' },
        { iconName: 'track', label: 'Track Booking', page: 'track-booking' },
        { iconName: 'profile', label: 'My Profile', page: 'customer-profile' },
        { iconName: 'notifications', label: 'Notifications', page: 'notifications' },
      ]
    },
  ],
  ROLE_DRIVER: [
    {
      section: 'Overview', items: [
        { iconName: 'driverPortal', label: 'Driver Portal', page: 'driver-portal' },
      ]
    },
  ],
};

/* ═══════════════════════ SIDEBAR COMPONENT ═════════════════════════════ */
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
    <aside style={{
      width: collapsed ? 64 : 248,
      transition: 'width 0.25s cubic-bezier(.4,0,.2,1)',
      overflow: 'hidden',
      flexShrink: 0,
      display: 'flex',
      flexDirection: 'column',
      background: 'var(--sidebar-bg)',
      borderRight: '1px solid rgba(255,255,255,0.04)',
    }}>

      {/* ── Logo bar ─────────────────────────────────────────────────────── */}
      <div style={{
        height: 56,
        display: 'flex',
        alignItems: 'center',
        paddingInline: collapsed ? 0 : 20,
        gap: 10,
        borderBottom: '1px solid rgba(255,255,255,0.06)',
        justifyContent: collapsed ? 'center' : 'flex-start',
        flexShrink: 0,
      }}>
        {/* Logo mark */}
        <div style={{
          width: 32, height: 32,
          background: 'linear-gradient(135deg, #2563EB, #1d4ed8)',
          borderRadius: 9,
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          flexShrink: 0,
          boxShadow: '0 4px 12px rgba(37,99,235,0.4)',
        }}>
          <Icon name="logoMark" size={17} />
        </div>

        {!collapsed && (
          <>
            <span style={{
              fontFamily: 'var(--font-display)', fontSize: 18, fontWeight: 900,
              color: '#fff', letterSpacing: '-0.5px', whiteSpace: 'nowrap',
            }}>
              CARGO<span style={{ color: '#60a5fa' }}>RENT</span>
            </span>
            <button
              onClick={() => setCollapsed(true)}
              title="Collapse sidebar"
              style={{
                marginLeft: 'auto', background: 'none', border: 'none',
                color: 'rgba(148,163,184,0.35)', cursor: 'pointer',
                padding: 4, borderRadius: 5, display: 'flex',
                alignItems: 'center', justifyContent: 'center',
                transition: 'color .15s, background .15s', flexShrink: 0,
              }}
              onMouseEnter={e => { e.currentTarget.style.color = '#94a3b8'; e.currentTarget.style.background = 'rgba(255,255,255,0.06)'; }}
              onMouseLeave={e => { e.currentTarget.style.color = 'rgba(148,163,184,0.35)'; e.currentTarget.style.background = 'none'; }}
            >
              <Icon name="chevronLeft" size={15} color="currentColor" />
            </button>
          </>
        )}
      </div>

      {/* ── Expand button when collapsed ─────────────────────────────────── */}
      {collapsed && (
        <button
          onClick={() => setCollapsed(false)}
          title="Expand sidebar"
          style={{
            background: 'none', border: 'none',
            color: 'rgba(148,163,184,0.35)', cursor: 'pointer',
            padding: '10px 0', width: '100%',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            transition: 'color .15s, background .15s',
          }}
          onMouseEnter={e => { e.currentTarget.style.color = '#94a3b8'; e.currentTarget.style.background = 'rgba(255,255,255,0.05)'; }}
          onMouseLeave={e => { e.currentTarget.style.color = 'rgba(148,163,184,0.35)'; e.currentTarget.style.background = 'none'; }}
        >
          <Icon name="chevronRight" size={15} color="currentColor" />
        </button>
      )}

      {/* ── Nav items ─────────────────────────────────────────────────────── */}
      <nav style={{ flex: 1, overflowY: 'auto', padding: '8px 0', scrollbarWidth: 'none' }}>
        {sections.map(section => (
          <div key={section.section}>

            {/* Section label */}
            {!collapsed && (
              <div style={{
                fontSize: 10, fontWeight: 700, letterSpacing: '1.2px',
                textTransform: 'uppercase', color: 'rgba(148,163,184,0.4)',
                padding: '14px 20px 5px',
              }}>
                {section.section}
              </div>
            )}

            {/* Nav buttons */}
            {section.items.map(item => {
              const isActive = currentPage === item.page;
              return (
                <button
                  key={item.page}
                  onClick={() => onNavigate(item.page)}
                  title={collapsed ? item.label : undefined}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: collapsed ? 0 : 11,
                    justifyContent: collapsed ? 'center' : 'flex-start',
                    width: collapsed ? '100%' : 'calc(100% - 16px)',
                    margin: collapsed ? '1px 0' : '1px 8px',
                    padding: collapsed ? '10px 0' : '9px 14px',
                    borderRadius: collapsed ? 0 : 8,
                    background: isActive ? 'rgba(37,99,235,0.18)' : 'none',
                    border: 'none',
                    borderLeft: isActive && !collapsed ? '2px solid #3b82f6' : '2px solid transparent',
                    color: isActive ? '#93c5fd' : 'rgba(148,163,184,0.8)',
                    fontFamily: 'var(--font)',
                    fontSize: 13.5,
                    fontWeight: isActive ? 600 : 400,
                    cursor: 'pointer',
                    transition: 'all 0.15s',
                    textAlign: 'left',
                    whiteSpace: 'nowrap',
                  }}
                  onMouseEnter={e => {
                    if (!isActive) {
                      e.currentTarget.style.background = 'rgba(255,255,255,0.05)';
                      e.currentTarget.style.color = '#e2e8f0';
                    }
                  }}
                  onMouseLeave={e => {
                    if (!isActive) {
                      e.currentTarget.style.background = 'none';
                      e.currentTarget.style.color = 'rgba(148,163,184,0.8)';
                    }
                  }}
                >
                  {/* SVG icon */}
                  <span style={{
                    width: 22, display: 'flex', alignItems: 'center',
                    justifyContent: 'center', flexShrink: 0,
                    color: isActive ? '#60a5fa' : 'rgba(148,163,184,0.7)',
                  }}>
                    <Icon name={item.iconName} size={16} color="currentColor" />
                  </span>

                  {!collapsed && <span>{item.label}</span>}
                </button>
              );
            })}
          </div>
        ))}
      </nav>

      {/* ── Footer / User ─────────────────────────────────────────────────── */}
      <div style={{
        borderTop: '1px solid rgba(255,255,255,0.06)',
        padding: collapsed ? '12px 0' : '14px 16px',
        flexShrink: 0,
      }}>
        <div style={{
          display: 'flex', alignItems: 'center', gap: 10,
          justifyContent: collapsed ? 'center' : 'flex-start',
        }}>
          {/* Avatar */}
          <div style={{
            width: 34, height: 34, borderRadius: 9,
            background: 'linear-gradient(135deg, #2563EB, #7c3aed)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            fontSize: 12, fontWeight: 800, color: '#fff',
            fontFamily: 'var(--font-display)', flexShrink: 0,
            userSelect: 'none',
          }}>
            {initials}
          </div>

          {!collapsed && (
            <>
              <div style={{ overflow: 'hidden', flex: 1 }}>
                <div style={{
                  fontSize: 13, fontWeight: 600, color: '#e2e8f0',
                  whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis',
                }}>
                  {user?.fullName || 'User'}
                </div>
                <div style={{
                  fontSize: 10, color: 'rgba(148,163,184,0.55)',
                  fontWeight: 500, textTransform: 'uppercase', letterSpacing: '0.5px',
                }}>
                  {roleLabel}
                </div>
              </div>

              {/* Logout button */}
              <button
                onClick={logout}
                title="Sign Out"
                style={{
                  background: 'none', border: 'none', cursor: 'pointer',
                  color: 'rgba(148,163,184,0.45)', padding: 6,
                  borderRadius: 6, display: 'flex', alignItems: 'center',
                  justifyContent: 'center', transition: 'all 0.15s', flexShrink: 0,
                }}
                onMouseEnter={e => {
                  e.currentTarget.style.color = '#f87171';
                  e.currentTarget.style.background = 'rgba(239,68,68,0.1)';
                }}
                onMouseLeave={e => {
                  e.currentTarget.style.color = 'rgba(148,163,184,0.45)';
                  e.currentTarget.style.background = 'none';
                }}
              >
                <Icon name="logout" size={16} color="currentColor" />
              </button>
            </>
          )}
        </div>
      </div>

    </aside>
  );
}