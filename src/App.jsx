import React, { useState, useEffect } from 'react';
import { BrowserRouter, useLocation, useNavigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';

import LoginPage from './components/auth/Loginpage';
import RegisterPage from './components/auth/RegisterPage';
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

// ✅ Maps a normalized role → the default landing page after login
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
const AUTH_PAGES = ['login', 'register'];


/* ─────────────────────────────────────────────────────────────────────────────
   DASHBOARD LAYOUT  (used once user is authenticated)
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

      // ── FALLBACK — role-aware, never shows wrong dashboard ─────────────────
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

  // ── Sync URL path → internal page state ───────────────────────────────────
  useEffect(() => {
    const path = location.pathname.replace(/^\//, '') || 'home';
    if (path !== currentPage) {
      navigate(path);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [location.pathname]);

  // ── Navigate internal state AND update browser URL ─────────────────────────
  const navigateWithURL = (page) => {
    navigate(page);
    routerNav('/' + (page === 'home' ? '' : page));
  };

  // ── Loading spinner ─────────────────────────────────────────────────────────
  if (loading) {
    return (
      <div style={{
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        height: '100vh', background: '#0f172a', color: '#fff', fontSize: 18,
      }}>
        Loading…
      </div>
    );
  }

  // ── Auth screens ────────────────────────────────────────────────────────────
  if (AUTH_PAGES.includes(currentPage)) {

    if (currentPage === 'register') {
      return (
        <RegisterPage
          // ✅ After registration, go to login
          onDone={() => navigateWithURL('login')}
          onNavigateLogin={() => navigateWithURL('login')}
        />
      );
    }

    // ✅ THE CRITICAL FIX:
    // onDone receives the normalizedRole from LoginPage after successful login.
    // We use it to navigate to the correct dashboard for that role.
    return (
      <LoginPage
        onDone={(role) => {
          console.log('✅ onDone called with role:', role);
          const destination = getDefaultPage(role);
          console.log('✅ Navigating to:', destination);
          navigateWithURL(destination);
        }}
        onNavigateRegister={() => navigateWithURL('register')}
      />
    );
  }

  // ── Public pages (no login required) ───────────────────────────────────────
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

          {/* Unknown page while logged out → show homepage */}
          {!PUBLIC_PAGES.includes(currentPage) && !AUTH_PAGES.includes(currentPage) && (
            <Homepage onNavigate={navigateWithURL} />
          )}
        </div>
      </>
    );
  }

  // ── Authenticated: full dashboard layout ────────────────────────────────────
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
   ROOT — BrowserRouter wraps everything here.
   Make sure you do NOT have another BrowserRouter in main.jsx / index.jsx.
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
// import React, { useState, useEffect } from 'react';
// import { BrowserRouter, useLocation, useNavigate } from 'react-router-dom';
// import { AuthProvider, useAuth } from './context/AuthContext';

// import LoginPage from './components/auth/Loginpage';
// import RegisterPage from './components/auth/RegisterPage';
// import Sidebar from './components/layout/Sidebar';
// import Topbar from './components/layout/Topbar';
// import Homepage from './components/layout/Homepage';
// import Navbar from './components/layout/Navbar';

// // Admin pages
// import AdminDashboard from './pages/admin/AdminDashboard';
// import CarsPage from './pages/admin/CarsPage';
// import BookingsPage from './pages/admin/BookingsPage';
// import VendorsPage from './pages/admin/VendorsPage';
// import DriversPage from './pages/admin/DriversPage';
// import PaymentsPage from './pages/admin/PaymentsPage';
// import ReviewsPage from './pages/admin/ReviewsPage';
// import CategoriesPage from './pages/admin/CategoriesPage';
// import CouponsPage from './pages/admin/Couponspage';
// import UserPage from './pages/admin/UserPage';
// import AuditLogsPage from './pages/admin/Auditlogspage';
// import ReportsPage from './pages/admin/Reportspage';
// import DamageReportsPage from './pages/admin/DamageReportsPage';
// import TrustScorePage from './pages/admin/TrustScorePage';

// // Vendor pages
// import VendorDashboard from './pages/vendor/VendorDashboard';

// // Customer pages
// import BrowseCarsPage from './pages/customer/BrowseCarsPage';
// import TrackBookingPage from './pages/customer/TrackBookingPage';
// import CustomerDashboardPage from './pages/customer/CustomerDashboardPage';
// import CustomerProfilePage from './pages/customer/CustomerProfilePage';
// import NotificationsPage from './pages/customer/NotificationsPage';

// // Driver pages
// import DriverPortalPage from './pages/driver/DriverPortalPage';

// // Public pages
// import AboutPage from './components/layout/AboutPage';       // ← your new About page
// import ContactPage from './components/layout/ContactPage';   // ← create this similarly

// import './App.css';
// import './index.css';


// /* ─────────────────────────────────────────────
//    PAGE HISTORY
// ───────────────────────────────────────────── */
// function usePageHistory(initial) {
//   const [history, setHistory] = useState([initial]);

//   const navigate = (page) =>
//     setHistory(prev =>
//       prev[prev.length - 1] === page ? prev : [...prev, page]
//     );

//   const goBack = () =>
//     setHistory(prev =>
//       prev.length <= 1 ? prev : prev.slice(0, -1)
//     );

//   const currentPage = history[history.length - 1];
//   const canGoBack = history.length > 1;

//   return { currentPage, navigate, goBack, canGoBack };
// }

// function getDefaultPage(role) {
//   switch (role) {
//     case 'ROLE_ADMIN': return 'dashboard';
//     case 'ROLE_VENDOR': return 'vendor-dashboard';
//     case 'ROLE_CUSTOMER': return 'customer-dashboard';
//     case 'ROLE_DRIVER': return 'driver-portal';
//     default: return 'home';
//   }
// }

// /* ─────────────────────────────────────────────
//    PUBLIC PAGES — visible without login
//    Add any new public routes here.
// ───────────────────────────────────────────── */
// const PUBLIC_PAGES = ['home', 'cars', 'browse-public', 'about', 'contact'];
// const AUTH_PAGES = ['login', 'register'];


// /* ─────────────────────────────────────────────
//    DASHBOARD LAYOUT
// ───────────────────────────────────────────── */
// function DashboardLayout({ currentPage, navigate, goBack, canGoBack, user }) {

//   const renderPage = () => {
//     switch (currentPage) {

//       // ── ADMIN ────────────────────────────────────────────
//       case 'dashboard': return <AdminDashboard onNavigate={navigate} />;
//       case 'reports': return <ReportsPage onNavigate={navigate} />;
//       case 'bookings': return <BookingsPage onNavigate={navigate} />;
//       case 'cars': return <CarsPage onNavigate={navigate} />;
//       case 'vendors': return <VendorsPage onNavigate={navigate} />;
//       case 'drivers': return <DriversPage onNavigate={navigate} />;
//       case 'payments': return <PaymentsPage onNavigate={navigate} />;
//       case 'reviews': return <ReviewsPage onNavigate={navigate} />;
//       case 'categories': return <CategoriesPage onNavigate={navigate} />;
//       case 'coupons': return <CouponsPage onNavigate={navigate} />;
//       case 'users': return <UserPage onNavigate={navigate} />;
//       case 'audit-logs': return <AuditLogsPage onNavigate={navigate} />;
//       case 'damage-reports': return <DamageReportsPage onNavigate={navigate} />;
//       case 'trust-scores': return <TrustScorePage onNavigate={navigate} />;

//       // ── VENDOR ───────────────────────────────────────────
//       case 'vendor-dashboard': return <VendorDashboard onNavigate={navigate} />;
//       case 'vendor-cars': return <CarsPage onNavigate={navigate} />;
//       case 'vendor-drivers': return <DriversPage onNavigate={navigate} />;
//       case 'vendor-bookings': return <BookingsPage onNavigate={navigate} />;
//       case 'vendor-payments': return <PaymentsPage onNavigate={navigate} />;
//       case 'vendor-reviews': return <ReviewsPage onNavigate={navigate} />;
//       case 'vendor-damage': return <DamageReportsPage onNavigate={navigate} />;

//       // ── CUSTOMER ─────────────────────────────────────────
//       case 'customer-dashboard': return <CustomerDashboardPage onNavigate={navigate} />;
//       case 'customer-profile': return <CustomerProfilePage onNavigate={navigate} />;
//       case 'notifications': return <NotificationsPage onNavigate={navigate} />;
//       case 'browse-cars': return <BrowseCarsPage onNavigate={navigate} />;
//       case 'track-booking': return <TrackBookingPage onNavigate={navigate} />;

//       // ── DRIVER ───────────────────────────────────────────
//       case 'driver-portal': return <DriverPortalPage onNavigate={navigate} />;

//       // ── FALLBACK — role-aware, never shows wrong dashboard
//       default: {
//         const role = user?.role;
//         if (role === 'ROLE_VENDOR') return <VendorDashboard onNavigate={navigate} />;
//         if (role === 'ROLE_CUSTOMER') return <CustomerDashboardPage onNavigate={navigate} />;
//         if (role === 'ROLE_DRIVER') return <DriverPortalPage onNavigate={navigate} />;
//         return <AdminDashboard onNavigate={navigate} />;
//       }
//     }
//   };

//   return (
//     <div style={{ display: 'flex', height: '100vh' }}>
//       <Sidebar currentPage={currentPage} onNavigate={navigate} />
//       <div style={{ flex: 1, display: 'flex', flexDirection: 'column' }}>
//         <Topbar
//           currentPage={currentPage}
//           onNavigate={navigate}
//           canGoBack={canGoBack}
//           onBack={goBack}
//         />
//         <div style={{ flex: 1, overflowY: 'auto' }}>
//           {renderPage()}
//         </div>
//       </div>
//     </div>
//   );
// }


// /* ─────────────────────────────────────────────
//    APP CONTENT
// ───────────────────────────────────────────── */
// function AppContent() {
//   const { user, loading } = useAuth();

//   const defaultPage = user ? getDefaultPage(user.role) : 'home';
//   const { currentPage, navigate, goBack, canGoBack } = usePageHistory(defaultPage);

//   const location = useLocation();
//   const routerNav = useNavigate();

//   // ── Sync URL → custom page state ──────────────────────────
//   useEffect(() => {
//     // Strip leading slash; empty string becomes 'home'
//     const path = location.pathname.replace(/^\//, '') || 'home';
//     if (path !== currentPage) {
//       navigate(path);
//     }
//     // eslint-disable-next-line react-hooks/exhaustive-deps
//   }, [location.pathname]);

//   // ── Navigate custom page state AND update URL ──────────────
//   const navigateWithURL = (page) => {
//     navigate(page);
//     routerNav('/' + (page === 'home' ? '' : page));
//   };

//   // ── Loading ────────────────────────────────────────────────
//   if (loading) {
//     return (
//       <div style={{
//         display: 'flex', alignItems: 'center', justifyContent: 'center',
//         height: '100vh', background: '#0f172a', color: '#fff', fontSize: 18,
//       }}>
//         Loading…
//       </div>
//     );
//   }

//   // ── Auth screens (login / register) ───────────────────────
//   if (AUTH_PAGES.includes(currentPage)) {
//     if (currentPage === 'register') {
//       return <RegisterPage onNavigateLogin={() => navigateWithURL('login')} />;
//     }
//     return <LoginPage onNavigateRegister={() => navigateWithURL('register')} />;
//   }

//   // ── Public pages (no login required) ──────────────────────
//   if (!user) {
//     return (
//       <>
//         <Navbar
//           currentPage={currentPage}
//           onNavigate={navigateWithURL}
//           onLogin={() => navigateWithURL('login')}
//         />

//         {/* Spacer so content isn't hidden under fixed navbar */}
//         <div style={{ paddingTop: 64 }}>
//           {currentPage === 'home' && <Homepage onNavigate={navigateWithURL} />}
//           {currentPage === 'cars' && <BrowseCarsPage onNavigate={navigateWithURL} />}
//           {currentPage === 'browse-public' && <BrowseCarsPage onNavigate={navigateWithURL} />}
//           {currentPage === 'about' && <AboutPage onNavigate={navigateWithURL} />}
//           {currentPage === 'contact' && <ContactPage onNavigate={navigateWithURL} />}

//           {/* Fallback: unknown public page → go home */}
//           {!PUBLIC_PAGES.includes(currentPage) && !AUTH_PAGES.includes(currentPage) && (
//             <Homepage onNavigate={navigateWithURL} />
//           )}
//         </div>
//       </>
//     );
//   }

//   // ── Authenticated: Dashboard layout ───────────────────────
//   return (
//     <DashboardLayout
//       currentPage={currentPage}
//       navigate={navigateWithURL}
//       goBack={goBack}
//       canGoBack={canGoBack}
//       user={user}
//     />
//   );
// }


// /* ─────────────────────────────────────────────
//    ROOT APP — wrap with BrowserRouter here
//    (remove any extra BrowserRouter from main.jsx
//     or index.jsx if you added one there)
// ───────────────────────────────────────────── */
// export default function App() {
//   return (
//     <BrowserRouter>
//       <AuthProvider>
//         <AppContent />
//       </AuthProvider>
//     </BrowserRouter>
//   );
// }