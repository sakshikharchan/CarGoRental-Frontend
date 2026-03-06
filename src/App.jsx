import React, { useState, useEffect } from 'react';
import { BrowserRouter, useLocation, useNavigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';

import LoginPage from './components/auth/Loginpage';
import RegisterPage from './components/auth/RegisterPage';
import ForgotPasswordPage from './components/auth/ForgotPasswordPage';
import ResetPasswordPage from './components/auth/ResetPasswordPage';
import Sidebar from './components/layout/Sidebar';
import Topbar from './components/layout/Topbar';
import Homepage from './components/layout/Homepage';
import Navbar from './components/layout/Navbar';

// Admin pages
import AdminDashboard from './pages/admin/AdminDashboard';
import CarsPage from './pages/admin/CarsPage';
import BookingsPage from './pages/admin/BookingsPage';
import VendorsPage from './pages/admin/VendorsPage';
import DriversPage from './pages/admin/DriversPage';
import PaymentsPage from './pages/admin/PaymentsPage';
import ReviewsPage from './pages/admin/ReviewsPage';
import CategoriesPage from './pages/admin/CategoriesPage';
import CouponsPage from './pages/admin/Couponspage';
import UserPage from './pages/admin/UserPage';
import AuditLogsPage from './pages/admin/Auditlogspage';
import ReportsPage from './pages/admin/Reportspage';
import DamageReportsPage from './pages/admin/DamageReportsPage';
import TrustScorePage from './pages/admin/TrustScorePage';
import AdminPayoutsPage from './pages/admin/AdminPayoutsPage';
import AdminDisputesPage from './pages/admin/AdminDisputesPage';
import AdminLicensesPage from './pages/admin/AdminLicensesPage';
import FraudDashboardPage from './pages/admin/FraudDashboardPage';

// Vendor pages
import VendorDashboard from './pages/vendor/VendorDashboard';

// Customer pages
import BrowseCarsPage from './pages/customer/BrowseCarsPage';
import TrackBookingPage from './pages/customer/TrackBookingPage';
import CustomerDashboardPage from './pages/customer/CustomerDashboardPage';
import CustomerProfilePage from './pages/customer/CustomerProfilePage';
import NotificationsPage from './pages/customer/NotificationsPage';

// Driver pages
import DriverPortalPage from './pages/driver/DriverPortalPage';

// Public pages
import AboutPage from './components/layout/AboutPage';
import ContactPage from './components/layout/ContactPage';

import './App.css';
import './index.css';


/* ─────────────────────────────────────────────────────────────────────────────
   OAUTH CALLBACK PAGE
───────────────────────────────────────────────────────────────────────────── */
function OAuthCallbackPage({ onDone }) {
  const { login } = useAuth();
  const [status, setStatus] = useState('Signing you in…');

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const accessToken = params.get('accessToken');
    const refreshToken = params.get('refreshToken');
    const role = params.get('role');
    const userId = params.get('userId');
    const fullName = decodeURIComponent(params.get('fullName') || '');
    const email = params.get('email');
    const error = params.get('error');

    if (error) {
      setStatus('OAuth failed: ' + decodeURIComponent(error));
      setTimeout(() => onDone?.('ERROR'), 2000);
      return;
    }

    if (accessToken && role) {
      const userData = { userId, fullName, email, role };
      login(userData, accessToken, refreshToken);
      setStatus('Success! Redirecting to your dashboard…');
      setTimeout(() => onDone?.(role), 400);
    } else {
      setStatus('Something went wrong. Redirecting…');
      setTimeout(() => onDone?.('ERROR'), 2000);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <div style={{
      minHeight: '100vh',
      display: 'flex', flexDirection: 'column',
      alignItems: 'center', justifyContent: 'center',
      background: '#f5f4f0', gap: 20,
    }}>
      <div style={{
        width: 44, height: 44,
        border: '3px solid rgba(79,70,229,0.15)',
        borderTop: '3px solid #4f46e5',
        borderRadius: '50%',
        animation: 'oauthSpin 0.75s linear infinite',
      }} />
      <style>{`@keyframes oauthSpin { to { transform: rotate(360deg); } }`}</style>

      <div style={{
        fontFamily: "'DM Serif Display', serif",
        fontSize: 22, fontWeight: 700,
        color: '#0f1117', letterSpacing: -0.3,
      }}>
        Cargo<span style={{ color: '#4f46e5' }}>Rent</span>
      </div>

      <p style={{
        fontFamily: "'DM Sans', sans-serif",
        fontSize: 14, color: '#8b8fa8',
      }}>
        {status}
      </p>
    </div>
  );
}


/* ─────────────────────────────────────────────────────────────────────────────
   HELPERS
───────────────────────────────────────────────────────────────────────────── */
function usePageHistory(initial) {
  const [history, setHistory] = useState([initial]);

  const navigate = (page) =>
    setHistory(prev =>
      prev[prev.length - 1] === page ? prev : [...prev, page]
    );

  const goBack = () =>
    setHistory(prev =>
      prev.length <= 1 ? prev : prev.slice(0, -1)
    );

  return {
    currentPage: history[history.length - 1],
    navigate,
    goBack,
    canGoBack: history.length > 1,
  };
}

function getDefaultPage(role) {
  switch (role) {
    case 'ROLE_ADMIN': return 'dashboard';
    case 'ROLE_VENDOR': return 'vendor-dashboard';
    case 'ROLE_CUSTOMER': return 'customer-dashboard';
    case 'ROLE_DRIVER': return 'driver-portal';
    default: return 'home';
  }
}

const PUBLIC_PAGES = ['home', 'cars', 'browse-public', 'about', 'contact'];
const AUTH_PAGES = ['login', 'register', 'forgot-password', 'reset-password'];


/* ─────────────────────────────────────────────────────────────────────────────
   DASHBOARD LAYOUT
───────────────────────────────────────────────────────────────────────────── */
function DashboardLayout({ currentPage, navigate, goBack, canGoBack, user }) {

  const renderPage = () => {
    switch (currentPage) {

      // ── ADMIN ──────────────────────────────────────────────────────────────
      case 'dashboard': return <AdminDashboard onNavigate={navigate} />;
      case 'reports': return <ReportsPage onNavigate={navigate} />;
      case 'bookings': return <BookingsPage onNavigate={navigate} />;
      case 'cars': return <CarsPage onNavigate={navigate} />;
      case 'vendors': return <VendorsPage onNavigate={navigate} />;
      case 'drivers': return <DriversPage onNavigate={navigate} />;
      case 'payments': return <PaymentsPage onNavigate={navigate} />;
      case 'reviews': return <ReviewsPage onNavigate={navigate} />;
      case 'categories': return <CategoriesPage onNavigate={navigate} />;
      case 'coupons': return <CouponsPage onNavigate={navigate} />;
      case 'users': return <UserPage onNavigate={navigate} />;
      case 'audit-logs': return <AuditLogsPage onNavigate={navigate} />;
      case 'damage-reports': return <DamageReportsPage onNavigate={navigate} />;
      case 'trust-scores': return <TrustScorePage onNavigate={navigate} />;
      case 'admin-payouts': return <AdminPayoutsPage onNavigate={navigate} />;
      case 'admin-disputes': return <AdminDisputesPage onNavigate={navigate} />;
      case 'admin-licenses': return <AdminLicensesPage onNavigate={navigate} />;
      case 'fraud-dashboard': return <FraudDashboardPage onNavigate={navigate} />;

      // ── VENDOR ─────────────────────────────────────────────────────────────
      case 'vendor-dashboard': return <VendorDashboard onNavigate={navigate} />;
      case 'vendor-cars': return <CarsPage onNavigate={navigate} />;
      case 'vendor-drivers': return <DriversPage onNavigate={navigate} />;
      case 'vendor-bookings': return <BookingsPage onNavigate={navigate} />;
      case 'vendor-payments': return <PaymentsPage onNavigate={navigate} />;
      case 'vendor-reviews': return <ReviewsPage onNavigate={navigate} />;
      case 'vendor-damage': return <DamageReportsPage onNavigate={navigate} />;

      // ── CUSTOMER ───────────────────────────────────────────────────────────
      case 'customer-dashboard': return <CustomerDashboardPage onNavigate={navigate} />;
      case 'customer-profile': return <CustomerProfilePage onNavigate={navigate} />;
      case 'notifications': return <NotificationsPage onNavigate={navigate} />;
      case 'browse-cars': return <BrowseCarsPage onNavigate={navigate} />;
      case 'track-booking': return <TrackBookingPage onNavigate={navigate} />;
      case 'my-bookings': return <CustomerDashboardPage onNavigate={navigate} />;
      case 'customer-disputes': return <CustomerDashboardPage onNavigate={navigate} />;

      // ── DRIVER ─────────────────────────────────────────────────────────────
      case 'driver-portal': return <DriverPortalPage onNavigate={navigate} />;

      // ── FALLBACK — role-aware ──────────────────────────────────────────────
      default: {
        const role = user?.role;
        if (role === 'ROLE_VENDOR') return <VendorDashboard onNavigate={navigate} />;
        if (role === 'ROLE_CUSTOMER') return <CustomerDashboardPage onNavigate={navigate} />;
        if (role === 'ROLE_DRIVER') return <DriverPortalPage onNavigate={navigate} />;
        return <AdminDashboard onNavigate={navigate} />;
      }
    }
  };

  return (
    <div style={{ display: 'flex', height: '100vh' }}>
      <Sidebar currentPage={currentPage} onNavigate={navigate} />
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>
        <Topbar
          currentPage={currentPage}
          onNavigate={navigate}
          canGoBack={canGoBack}
          onBack={goBack}
        />
        <div style={{ flex: 1, overflowY: 'auto' }}>
          {renderPage()}
        </div>
      </div>
    </div>
  );
}


/* ─────────────────────────────────────────────────────────────────────────────
   APP CONTENT
───────────────────────────────────────────────────────────────────────────── */
function AppContent() {
  const { user, loading } = useAuth();

  const defaultPage = user ? getDefaultPage(user.role) : 'home';
  const { currentPage, navigate, goBack, canGoBack } = usePageHistory(defaultPage);

  const location = useLocation();
  const routerNav = useNavigate();

  // ── Sync URL path → internal page state ──────────────────────────────────
  useEffect(() => {
    const path = location.pathname.replace(/^\//, '') || 'home';
    if (path !== currentPage) {
      navigate(path);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [location.pathname]);

  // ── Navigate internal state AND update browser URL ────────────────────────
  const navigateWithURL = (page) => {
    navigate(page);
    routerNav('/' + (page === 'home' ? '' : page));
  };

  // ── Loading spinner ───────────────────────────────────────────────────────
  if (loading) {
    return (
      <div style={{
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        height: '100vh', background: '#f5f4f0',
        fontFamily: "'DM Sans', sans-serif", color: '#8b8fa8', fontSize: 16,
        gap: 12,
      }}>
        <div style={{
          width: 24, height: 24,
          border: '2.5px solid rgba(79,70,229,0.2)',
          borderTop: '2.5px solid #4f46e5',
          borderRadius: '50%',
          animation: 'ldSpin 0.7s linear infinite',
        }} />
        <style>{`@keyframes ldSpin { to { transform: rotate(360deg); } }`}</style>
        Loading…
      </div>
    );
  }

  // ── OAuth2 Callback ───────────────────────────────────────────────────────
  if (location.pathname === '/oauth2/callback' || currentPage === 'oauth2/callback') {
    return (
      <OAuthCallbackPage
        onDone={(role) => {
          if (role === 'ERROR') {
            navigateWithURL('register');
          } else {
            const destination = getDefaultPage(role);
            navigateWithURL(destination);
          }
        }}
      />
    );
  }

  // ── Auth screens ──────────────────────────────────────────────────────────
  if (AUTH_PAGES.includes(currentPage)) {

    if (currentPage === 'register') {
      return (
        <RegisterPage
          onDone={() => navigateWithURL('login')}
          onNavigateLogin={() => navigateWithURL('login')}
        />
      );
    }

    if (currentPage === 'forgot-password') {
      return (
        <ForgotPasswordPage
          onNavigateLogin={() => navigateWithURL('login')}
        />
      );
    }

    if (currentPage === 'reset-password') {
      return (
        <ResetPasswordPage
          onNavigateLogin={() => navigateWithURL('login')}
        />
      );
    }

    // Default auth page = login
    return (
      <LoginPage
        onDone={(role) => {
          const destination = getDefaultPage(role);
          navigateWithURL(destination);
        }}
        onNavigateRegister={() => navigateWithURL('register')}
        onNavigateForgot={() => navigateWithURL('forgot-password')}
      />
    );
  }

  // ── Public pages (no login required) ─────────────────────────────────────
  if (!user) {
    return (
      <>
        <Navbar
          currentPage={currentPage}
          onNavigate={navigateWithURL}
          onLogin={() => navigateWithURL('login')}
        />
        <div style={{ paddingTop: 64 }}>
          {currentPage === 'home' && <Homepage onNavigate={navigateWithURL} />}
          {currentPage === 'cars' && <BrowseCarsPage onNavigate={navigateWithURL} />}
          {currentPage === 'browse-public' && <BrowseCarsPage onNavigate={navigateWithURL} />}
          {currentPage === 'about' && <AboutPage onNavigate={navigateWithURL} />}
          {currentPage === 'contact' && <ContactPage onNavigate={navigateWithURL} />}

          {/* Unknown page while logged out → homepage */}
          {!PUBLIC_PAGES.includes(currentPage) && !AUTH_PAGES.includes(currentPage) && (
            <Homepage onNavigate={navigateWithURL} />
          )}
        </div>
      </>
    );
  }

  // ── Authenticated → full dashboard layout ─────────────────────────────────
  return (
    <DashboardLayout
      currentPage={currentPage}
      navigate={navigateWithURL}
      goBack={goBack}
      canGoBack={canGoBack}
      user={user}
    />
  );
}


/* ─────────────────────────────────────────────────────────────────────────────
   ROOT
───────────────────────────────────────────────────────────────────────────── */
export default function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <AppContent />
      </AuthProvider>
    </BrowserRouter>
  );
}