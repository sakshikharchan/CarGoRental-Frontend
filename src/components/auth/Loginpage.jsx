// import React, { useState } from 'react';
// import { authAPI } from '../../services/api';
// import { useAuth } from '../../context/AuthContext';

// export default function LoginPage({ onDone, onNavigateRegister, onNavigateForgot }) {
//   const { login } = useAuth();
//   const [email, setEmail] = useState('');
//   const [password, setPassword] = useState('');
//   const [loading, setLoading] = useState(false);
//   const [error, setError] = useState('');
//   const [showPw, setShowPw] = useState(false);

//   /* ── OAuth ── */
//   const handleOAuth = (provider) => {
//     window.location.href = `http://localhost:8080/oauth2/authorize/${provider}`;
//   };

//   /* ── Role normalizer ── */
//   const normalizeRole = (role) => {
//     if (!role) return 'ROLE_CUSTOMER';
//     const r = String(role).toUpperCase().trim();
//     return r.startsWith('ROLE_') ? r : `ROLE_${r}`;
//   };

//   /* ── Submit ── */
//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     setLoading(true); setError('');

//     try {
//       const res = await authAPI.login({ email, password });
//       console.log('LOGIN RAW RESPONSE:', JSON.stringify(res, null, 2));

//       if (res && res.success === false) {
//         setError(res.message || 'Login failed. Please check your credentials.');
//         return;
//       }

//       let payload = null;
//       if (res?.data?.accessToken) payload = res.data;
//       else if (res?.accessToken) payload = res;
//       else {
//         setError(res?.message || res?.data?.message || 'Login failed — server did not return an access token.');
//         return;
//       }

//       const { accessToken, refreshToken, ...rest } = payload;
//       const normalizedRole = normalizeRole(rest.role);
//       const userData = {
//         ...rest,
//         role: normalizedRole,
//         email: rest.email || email,
//         fullName: rest.fullName || rest.full_name || '',
//         userId: rest.userId || rest.id || null,
//       };

//       login(userData, accessToken, refreshToken ?? null);
//       onDone?.(normalizedRole);

//     } catch (err) {
//       console.error('Login exception:', err);
//       if (err.message?.includes('Failed to fetch'))
//         setError('Cannot connect to server. Make sure the backend is running on port 8080.');
//       else if (err.message?.includes('401') || err.message?.includes('Unauthorized'))
//         setError('Invalid email or password.');
//       else
//         setError(err.message || 'Connection error. Please try again.');
//     } finally {
//       setLoading(false);
//     }
//   };

//   return (
//     <>
//       <style>{`
//         @import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@300;400;500;600;700&family=DM+Serif+Display&display=swap');

//         *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

//         .lg-root {
//           min-height: 100vh;
//           display: grid;
//           grid-template-columns: 1fr 1fr;
//           font-family: 'DM Sans', sans-serif;
//           background: #f5f4f0;
//         }

//         /* ── Left panel ── */
//         .lg-left {
//           background: #0f1117;
//           display: flex;
//           flex-direction: column;
//           justify-content: space-between;
//           padding: 48px 52px;
//           position: relative;
//           overflow: hidden;
//         }
//         .lg-left::before {
//           content: '';
//           position: absolute;
//           top: -120px; right: -80px;
//           width: 380px; height: 380px;
//           border-radius: 50%;
//           background: radial-gradient(circle, rgba(99,102,241,0.18) 0%, transparent 70%);
//           pointer-events: none;
//         }
//         .lg-left::after {
//           content: '';
//           position: absolute;
//           bottom: -100px; left: -60px;
//           width: 300px; height: 300px;
//           border-radius: 50%;
//           background: radial-gradient(circle, rgba(16,185,129,0.1) 0%, transparent 70%);
//           pointer-events: none;
//         }

//         .lg-brand {
//           font-family: 'DM Serif Display', serif;
//           font-size: 26px;
//           color: #fff;
//           letter-spacing: -0.3px;
//         }
//         .lg-brand span { color: #818cf8; }

//         .lg-left-body { position: relative; z-index: 1; }
//         .lg-left-tagline {
//           font-family: 'DM Serif Display', serif;
//           font-size: 38px;
//           line-height: 1.22;
//           color: #fff;
//           letter-spacing: -0.5px;
//           margin-bottom: 20px;
//         }
//         .lg-left-tagline em { font-style: italic; color: #818cf8; }

//         .lg-left-desc {
//           font-size: 15px;
//           color: rgba(255,255,255,0.42);
//           line-height: 1.65;
//           max-width: 320px;
//         }

//         .lg-features { display: flex; flex-direction: column; gap: 12px; }
//         .lg-feature {
//           display: flex; align-items: center; gap: 12px;
//           font-size: 14px;
//           color: rgba(255,255,255,0.45);
//         }
//         .lg-feature-dot {
//           width: 7px; height: 7px; border-radius: 50%; flex-shrink: 0;
//           background: #6366f1;
//           box-shadow: 0 0 8px rgba(99,102,241,0.7);
//         }

//         /* ── Right panel ── */
//         .lg-right {
//           display: flex;
//           align-items: center;
//           justify-content: center;
//           padding: 40px 32px;
//           overflow-y: auto;
//         }

//         .lg-form-wrap {
//           width: 100%;
//           max-width: 400px;
//         }

//         .lg-form-title {
//           font-family: 'DM Serif Display', serif;
//           font-size: 28px;
//           color: #0f1117;
//           letter-spacing: -0.4px;
//           margin-bottom: 4px;
//         }
//         .lg-form-sub {
//           font-size: 14px;
//           color: #8b8fa8;
//           margin-bottom: 28px;
//         }

//         /* ── OAuth ── */
//         .lg-oauth { display: grid; grid-template-columns: 1fr 1fr; gap: 10px; margin-bottom: 20px; }
//         .lg-oauth-btn {
//           display: flex; align-items: center; justify-content: center; gap: 8px;
//           padding: 11px 16px;
//           background: #fff;
//           border: 1.5px solid #e2e4ec;
//           border-radius: 10px;
//           color: #1a1d2e;
//           font-family: 'DM Sans', sans-serif;
//           font-size: 13.5px; font-weight: 500;
//           cursor: pointer;
//           transition: border-color .18s, box-shadow .18s;
//           white-space: nowrap;
//         }
//         .lg-oauth-btn:hover {
//           border-color: #6366f1;
//           box-shadow: 0 2px 12px rgba(99,102,241,0.12);
//         }

//         /* ── Divider ── */
//         .lg-divider {
//           display: flex; align-items: center; gap: 12px;
//           margin-bottom: 20px;
//         }
//         .lg-divider::before, .lg-divider::after {
//           content: ''; flex: 1; height: 1px; background: #e2e4ec;
//         }
//         .lg-divider span { font-size: 12px; color: #b0b3c8; white-space: nowrap; }

//         /* ── Field ── */
//         .lg-field { margin-bottom: 14px; }

//         .lg-lbl {
//           display: flex; align-items: center; justify-content: space-between;
//           font-size: 13px; font-weight: 600;
//           color: #3d3f52; margin-bottom: 6px;
//         }

//         /* ── THIS IS THE FIX: the forgot password button ── */
//         .lg-lbl-hint {
//           font-size: 12px; font-weight: 500;
//           color: #6366f1;
//           cursor: pointer;
//           transition: color .18s;
//           background: none;
//           border: none;
//           font-family: 'DM Sans', sans-serif;
//           padding: 0;
//           text-decoration: none;
//         }
//         .lg-lbl-hint:hover { color: #4338ca; text-decoration: underline; }

//         .lg-inp-wrap { position: relative; }
//         .lg-inp {
//           width: 100%;
//           padding: 11px 14px;
//           background: #fff;
//           border: 1.5px solid #e2e4ec;
//           border-radius: 10px;
//           color: #0f1117;
//           font-family: 'DM Sans', sans-serif;
//           font-size: 14px;
//           outline: none;
//           transition: border-color .18s, box-shadow .18s;
//         }
//         .lg-inp::placeholder { color: #c0c3d8; }
//         .lg-inp:focus {
//           border-color: #6366f1;
//           box-shadow: 0 0 0 3px rgba(99,102,241,0.1);
//         }
//         .lg-inp.has-toggle { padding-right: 76px; }

//         .lg-pass-toggle {
//           position: absolute;
//           right: 12px; top: 50%;
//           transform: translateY(-50%);
//           background: none; border: none;
//           cursor: pointer;
//           font-size: 12px;
//           color: #8b8fa8;
//           font-family: 'DM Sans', sans-serif;
//           font-weight: 600;
//           padding: 2px 4px;
//           transition: color .18s;
//         }
//         .lg-pass-toggle:hover { color: #6366f1; }

//         /* ── Error ── */
//         .lg-err {
//           background: #fef2f2;
//           border: 1px solid #fecaca;
//           color: #dc2626;
//           padding: 10px 14px;
//           border-radius: 10px;
//           font-size: 13.5px;
//           margin-bottom: 14px;
//           line-height: 1.5;
//         }

//         /* ── Submit ── */
//         .lg-btn {
//           width: 100%;
//           padding: 13px;
//           background: #4f46e5;
//           color: #fff;
//           border: none;
//           border-radius: 10px;
//           font-family: 'DM Sans', sans-serif;
//           font-size: 15px; font-weight: 600;
//           cursor: pointer;
//           margin-top: 6px;
//           transition: background .2s, box-shadow .2s, transform .12s;
//           box-shadow: 0 4px 14px rgba(79,70,229,0.3);
//           display: flex; align-items: center; justify-content: center; gap: 8px;
//         }
//         .lg-btn:hover:not(:disabled) {
//           background: #4338ca;
//           box-shadow: 0 6px 20px rgba(79,70,229,0.4);
//           transform: translateY(-1px);
//         }
//         .lg-btn:active:not(:disabled) { transform: translateY(0); }
//         .lg-btn:disabled { opacity: .5; cursor: not-allowed; transform: none; }

//         .lg-spinner {
//           width: 15px; height: 15px;
//           border: 2px solid rgba(255,255,255,0.3);
//           border-top-color: #fff;
//           border-radius: 50%;
//           animation: lgSpin .7s linear infinite;
//         }
//         @keyframes lgSpin { to { transform: rotate(360deg); } }

//         .lg-sw {
//           text-align: center;
//           margin-top: 18px;
//           font-size: 13.5px;
//           color: #8b8fa8;
//         }
//         .lg-sw button {
//           background: none; border: none; cursor: pointer;
//           font-family: 'DM Sans', sans-serif;
//           font-size: 13.5px; font-weight: 600;
//           color: #4f46e5;
//           transition: color .18s;
//         }
//         .lg-sw button:hover { color: #4338ca; text-decoration: underline; }

//         /* ── Responsive ── */
//         @media (max-width: 768px) {
//           .lg-root { grid-template-columns: 1fr; }
//           .lg-left { display: none; }
//           .lg-right { padding: 32px 20px; }
//         }
//         @media (max-width: 440px) {
//           .lg-oauth { grid-template-columns: 1fr; }
//         }
//       `}</style>

//       <div className="lg-root">

//         {/* ── Left branding panel ── */}
//         <div className="lg-left">
//           <div className="lg-brand">Cargo<span>Rent</span></div>

//           <div className="lg-left-body">
//             <div className="lg-left-tagline">
//               Welcome<br />back to<br /><em>your fleet.</em>
//             </div>
//             <div className="lg-left-desc" style={{ marginBottom: 32 }}>
//               Sign in to manage bookings, track your vehicles, and stay on top of every trip.
//             </div>

//             <div className="lg-features">
//               {[
//                 'Real-time booking tracking',
//                 'AI-based trust scoring',
//                 'Multi-vendor fleet control',
//                 'Zero hidden charges',
//               ].map(f => (
//                 <div className="lg-feature" key={f}>
//                   <div className="lg-feature-dot" />
//                   {f}
//                 </div>
//               ))}
//             </div>
//           </div>

//           <div style={{ display: 'flex', alignItems: 'center', gap: 8, position: 'relative', zIndex: 1 }}>
//             <div style={{
//               width: 7, height: 7, borderRadius: '50%',
//               background: '#10b981',
//               boxShadow: '0 0 7px rgba(16,185,129,0.8)',
//             }} />
//             <span style={{ fontSize: 12, color: 'rgba(255,255,255,0.28)', fontFamily: 'DM Sans, sans-serif' }}>
//               All systems operational
//             </span>
//           </div>
//         </div>

//         {/* ── Right form panel ── */}
//         <div className="lg-right">
//           <div className="lg-form-wrap">

//             <div className="lg-form-title">Sign in</div>
//             <div className="lg-form-sub">Enter your credentials to access your account.</div>

//             {/* OAuth */}
//             <div className="lg-oauth">
//               <button type="button" className="lg-oauth-btn" onClick={() => handleOAuth('google')}>
//                 <svg width="15" height="15" viewBox="0 0 24 24">
//                   <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
//                   <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
//                   <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l3.66-2.84z" />
//                   <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" />
//                 </svg>
//                 Google
//               </button>
//               <button type="button" className="lg-oauth-btn" onClick={() => handleOAuth('github')}>
//                 <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor">
//                   <path d="M12 2A10 10 0 002 12c0 4.42 2.87 8.17 6.84 9.5.5.08.66-.23.66-.5v-1.69c-2.77.6-3.36-1.34-3.36-1.34-.46-1.16-1.11-1.47-1.11-1.47-.91-.62.07-.6.07-.6 1 .07 1.53 1.03 1.53 1.03.87 1.52 2.34 1.07 2.91.83.09-.65.35-1.09.63-1.34-2.22-.25-4.55-1.11-4.55-4.92 0-1.11.38-2 1.03-2.71-.1-.25-.45-1.29.1-2.64 0 0 .84-.27 2.75 1.02.79-.22 1.65-.33 2.5-.33.85 0 1.71.11 2.5.33 1.91-1.29 2.75-1.02 2.75-1.02.55 1.35.2 2.39.1 2.64.65.71 1.03 1.6 1.03 2.71 0 3.82-2.34 4.66-4.57 4.91.36.31.69.92.69 1.85V21c0 .27.16.59.67.5C19.14 20.16 22 16.42 22 12A10 10 0 0012 2z" />
//                 </svg>
//                 GitHub
//               </button>
//             </div>

//             <div className="lg-divider"><span>or continue with email</span></div>

//             {error && <div className="lg-err">{error}</div>}

//             <form onSubmit={handleSubmit} noValidate>

//               <div className="lg-field">
//                 <label className="lg-lbl">Email Address</label>
//                 <input
//                   className="lg-inp"
//                   type="email"
//                   placeholder="you@company.com"
//                   value={email}
//                   onChange={e => setEmail(e.target.value)}
//                   required
//                   autoFocus
//                   autoComplete="email"
//                 />
//               </div>

//               <div className="lg-field">
//                 <div className="lg-lbl">
//                   <span>Password</span>
//                   {/* ✅ THE FIX: onClick now calls onNavigateForgot prop */}
//                   <button
//                     type="button"
//                     className="lg-lbl-hint"
//                     onClick={() => onNavigateForgot?.()}
//                   >
//                     Forgot password?
//                   </button>
//                 </div>
//                 <div className="lg-inp-wrap">
//                   <input
//                     className="lg-inp has-toggle"
//                     type={showPw ? 'text' : 'password'}
//                     placeholder="Enter your password"
//                     value={password}
//                     onChange={e => setPassword(e.target.value)}
//                     required
//                     autoComplete="current-password"
//                   />
//                   <button
//                     type="button"
//                     className="lg-pass-toggle"
//                     onClick={() => setShowPw(s => !s)}
//                   >
//                     {showPw ? 'Hide' : 'Show'}
//                   </button>
//                 </div>
//               </div>

//               <button
//                 className="lg-btn"
//                 type="submit"
//                 disabled={loading || !email || !password}
//               >
//                 {loading
//                   ? <><div className="lg-spinner" /> Signing in…</>
//                   : 'Sign In'
//                 }
//               </button>
//             </form>

//             <div className="lg-sw">
//               Don't have an account?{' '}
//               <button type="button" onClick={onNavigateRegister}>Create account</button>
//             </div>

//           </div>
//         </div>
//       </div>
//     </>
//   );
// }
import React, { useState, useEffect } from 'react';
import { authAPI } from '../../services/api';
import { useAuth } from '../../context/AuthContext';

export default function LoginPage({ onDone, onNavigateRegister, onNavigateForgot }) {
  const { login } = useAuth();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [showPw, setShowPw] = useState(false);
  const [oauthLoading, setOauthLoading] = useState(''); // 'google' | 'github' | ''

  // ── Show error if redirected back from OAuth with ?error= ──────────────────
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const oauthError = params.get('error');
    if (oauthError) {
      setError('OAuth login failed: ' + decodeURIComponent(oauthError));
      // Clean the URL
      window.history.replaceState({}, '', window.location.pathname);
    }
  }, []);

  // ── OAuth redirect ─────────────────────────────────────────────────────────
  const handleOAuth = (provider) => {
    setOauthLoading(provider);
    setError('');
    // Small delay so the loading state renders before redirect
    setTimeout(() => {
      window.location.href = `http://localhost:8080/oauth2/authorize/${provider}`;
    }, 100);
  };

  // ── Role normalizer ────────────────────────────────────────────────────────
  const normalizeRole = (role) => {
    if (!role) return 'ROLE_CUSTOMER';
    const r = String(role).toUpperCase().trim();
    return r.startsWith('ROLE_') ? r : `ROLE_${r}`;
  };

  // ── Submit ─────────────────────────────────────────────────────────────────
  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      const res = await authAPI.login({ email, password });

      if (res && res.success === false) {
        setError(res.message || 'Login failed. Please check your credentials.');
        return;
      }

      let payload = null;
      if (res?.data?.accessToken) payload = res.data;
      else if (res?.accessToken) payload = res;
      else {
        setError(res?.message || res?.data?.message || 'Login failed — server did not return a token.');
        return;
      }

      const { accessToken, refreshToken, ...rest } = payload;
      const normalizedRole = normalizeRole(rest.role);
      const userData = {
        ...rest,
        role: normalizedRole,
        email: rest.email || email,
        fullName: rest.fullName || rest.full_name || '',
        userId: rest.userId || rest.id || null,
      };

      login(userData, accessToken, refreshToken ?? null);
      onDone?.(normalizedRole);

    } catch (err) {
      if (err.message?.includes('Failed to fetch'))
        setError('Cannot connect to server. Make sure the backend is running on port 8080.');
      else if (err.message?.includes('401') || err.message?.includes('Unauthorized'))
        setError('Invalid email or password.');
      else
        setError(err.message || 'Connection error. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const canSubmit = email.trim() && password.trim() && !loading;

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@300;400;500;600;700&family=DM+Serif+Display&display=swap');
        *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

        /* ── Root layout ── */
        .lg-root {
          min-height: 100vh;
          display: grid;
          grid-template-columns: 1fr 1fr;
          font-family: 'DM Sans', sans-serif;
          background: #f5f4f0;
        }

        /* ── Left branding panel ── */
        .lg-left {
          background: #0f1117;
          display: flex;
          flex-direction: column;
          justify-content: space-between;
          padding: 48px 52px;
          position: relative;
          overflow: hidden;
        }
        .lg-left::before {
          content: '';
          position: absolute; top: -120px; right: -80px;
          width: 380px; height: 380px; border-radius: 50%;
          background: radial-gradient(circle, rgba(99,102,241,0.18) 0%, transparent 70%);
          pointer-events: none;
        }
        .lg-left::after {
          content: '';
          position: absolute; bottom: -100px; left: -60px;
          width: 300px; height: 300px; border-radius: 50%;
          background: radial-gradient(circle, rgba(16,185,129,0.1) 0%, transparent 70%);
          pointer-events: none;
        }
        .lg-brand {
          font-family: 'DM Serif Display', serif;
          font-size: 26px; color: #fff; letter-spacing: -0.3px;
        }
        .lg-brand span { color: #818cf8; }

        .lg-left-body { position: relative; z-index: 1; }
        .lg-tagline {
          font-family: 'DM Serif Display', serif;
          font-size: 38px; line-height: 1.22;
          color: #fff; letter-spacing: -0.5px; margin-bottom: 20px;
        }
        .lg-tagline em { font-style: italic; color: #818cf8; }
        .lg-desc {
          font-size: 15px; color: rgba(255,255,255,0.42);
          line-height: 1.65; max-width: 320px; margin-bottom: 32px;
        }
        .lg-features { display: flex; flex-direction: column; gap: 12px; }
        .lg-feature {
          display: flex; align-items: center; gap: 12px;
          font-size: 14px; color: rgba(255,255,255,0.45);
        }
        .lg-feature-dot {
          width: 7px; height: 7px; border-radius: 50%; flex-shrink: 0;
          background: #6366f1; box-shadow: 0 0 8px rgba(99,102,241,0.7);
        }
        .lg-status {
          display: flex; align-items: center; gap: 8px;
          position: relative; z-index: 1;
        }
        .lg-status-dot {
          width: 7px; height: 7px; border-radius: 50%;
          background: #10b981; box-shadow: 0 0 7px rgba(16,185,129,0.8);
        }
        .lg-status-text { font-size: 12px; color: rgba(255,255,255,0.28); }

        /* ── Right form panel ── */
        .lg-right {
          display: flex; align-items: center; justify-content: center;
          padding: 40px 32px; overflow-y: auto;
        }
        .lg-form-wrap { width: 100%; max-width: 400px; }

        .lg-title {
          font-family: 'DM Serif Display', serif;
          font-size: 28px; color: #0f1117;
          letter-spacing: -0.4px; margin-bottom: 4px;
        }
        .lg-sub { font-size: 14px; color: #8b8fa8; margin-bottom: 28px; }

        /* ── OAuth buttons ── */
        .lg-oauth { display: grid; grid-template-columns: 1fr 1fr; gap: 10px; margin-bottom: 20px; }
        .lg-oauth-btn {
          display: flex; align-items: center; justify-content: center; gap: 8px;
          padding: 11px 16px;
          border-radius: 10px;
          font-family: 'DM Sans', sans-serif;
          font-size: 13.5px; font-weight: 500;
          cursor: pointer;
          transition: all .18s;
          white-space: nowrap;
          position: relative;
        }
        /* Google: white with colored border */
        .lg-oauth-btn.google {
          background: #fff;
          border: 1.5px solid #e2e4ec;
          color: #1a1d2e;
        }
        .lg-oauth-btn.google:hover:not(:disabled) {
          border-color: #4285F4;
          box-shadow: 0 2px 12px rgba(66,133,244,0.15);
        }
        /* GitHub: dark with light text */
        .lg-oauth-btn.github {
          background: #24292f;
          border: 1.5px solid #24292f;
          color: #fff;
        }
        .lg-oauth-btn.github:hover:not(:disabled) {
          background: #1b1f23;
          box-shadow: 0 2px 12px rgba(0,0,0,0.2);
        }
        .lg-oauth-btn:disabled { opacity: 0.6; cursor: not-allowed; }
        .lg-oauth-spinner {
          width: 13px; height: 13px;
          border: 2px solid rgba(0,0,0,0.15);
          border-top-color: currentColor;
          border-radius: 50%;
          animation: lgSpin .7s linear infinite;
        }
        .github .lg-oauth-spinner {
          border-color: rgba(255,255,255,0.2);
          border-top-color: #fff;
        }

        /* ── Divider ── */
        .lg-divider {
          display: flex; align-items: center; gap: 12px; margin-bottom: 20px;
        }
        .lg-divider::before, .lg-divider::after {
          content: ''; flex: 1; height: 1px; background: #e2e4ec;
        }
        .lg-divider span { font-size: 12px; color: #b0b3c8; white-space: nowrap; }

        /* ── Fields ── */
        .lg-field { margin-bottom: 14px; }
        .lg-lbl {
          display: flex; align-items: center; justify-content: space-between;
          font-size: 13px; font-weight: 600; color: #3d3f52; margin-bottom: 6px;
        }
        .lg-forgot {
          font-size: 12px; font-weight: 500; color: #6366f1;
          cursor: pointer; background: none; border: none;
          font-family: 'DM Sans', sans-serif; padding: 0;
          transition: color .18s;
        }
        .lg-forgot:hover { color: #4338ca; text-decoration: underline; }

        .lg-inp-wrap { position: relative; }
        .lg-inp {
          width: 100%; padding: 11px 14px;
          background: #fff; border: 1.5px solid #e2e4ec;
          border-radius: 10px; color: #0f1117;
          font-family: 'DM Sans', sans-serif; font-size: 14px;
          outline: none; transition: border-color .18s, box-shadow .18s;
        }
        .lg-inp::placeholder { color: #c0c3d8; }
        .lg-inp:focus {
          border-color: #6366f1;
          box-shadow: 0 0 0 3px rgba(99,102,241,0.1);
        }
        .lg-inp.has-toggle { padding-right: 76px; }

        .lg-toggle {
          position: absolute; right: 12px; top: 50%; transform: translateY(-50%);
          background: none; border: none; cursor: pointer;
          font-size: 12px; color: #8b8fa8;
          font-family: 'DM Sans', sans-serif; font-weight: 600;
          padding: 2px 4px; transition: color .18s;
        }
        .lg-toggle:hover { color: #6366f1; }

        /* ── Error box ── */
        .lg-err {
          background: #fef2f2; border: 1px solid #fecaca;
          color: #dc2626; padding: 10px 14px;
          border-radius: 10px; font-size: 13.5px;
          margin-bottom: 14px; line-height: 1.5;
          display: flex; align-items: flex-start; gap: 8px;
        }
        .lg-err-icon { flex-shrink: 0; margin-top: 1px; font-size: 14px; }

        /* ── Submit button ── */
        .lg-btn {
          width: 100%; padding: 13px;
          background: #4f46e5; color: #fff;
          border: none; border-radius: 10px;
          font-family: 'DM Sans', sans-serif;
          font-size: 15px; font-weight: 600;
          cursor: pointer; margin-top: 6px;
          transition: background .2s, box-shadow .2s, transform .12s;
          box-shadow: 0 4px 14px rgba(79,70,229,0.3);
          display: flex; align-items: center; justify-content: center; gap: 8px;
        }
        .lg-btn:hover:not(:disabled) {
          background: #4338ca;
          box-shadow: 0 6px 20px rgba(79,70,229,0.4);
          transform: translateY(-1px);
        }
        .lg-btn:active:not(:disabled) { transform: translateY(0); }
        .lg-btn:disabled { opacity: .5; cursor: not-allowed; transform: none; }

        .lg-spinner {
          width: 15px; height: 15px;
          border: 2px solid rgba(255,255,255,0.3);
          border-top-color: #fff; border-radius: 50%;
          animation: lgSpin .7s linear infinite;
        }
        @keyframes lgSpin { to { transform: rotate(360deg); } }

        /* ── Sign up link ── */
        .lg-sw {
          text-align: center; margin-top: 18px;
          font-size: 13.5px; color: #8b8fa8;
        }
        .lg-sw button {
          background: none; border: none; cursor: pointer;
          font-family: 'DM Sans', sans-serif;
          font-size: 13.5px; font-weight: 600; color: #4f46e5;
          transition: color .18s;
        }
        .lg-sw button:hover { color: #4338ca; text-decoration: underline; }

        /* ── OAuth redirecting banner ── */
        .lg-redirecting {
          background: rgba(99,102,241,0.06);
          border: 1px solid rgba(99,102,241,0.2);
          border-radius: 10px; padding: 10px 14px;
          font-size: 13px; color: #6366f1; margin-bottom: 14px;
          display: flex; align-items: center; gap: 10px;
        }

        /* ── Responsive ── */
        @media (max-width: 768px) {
          .lg-root { grid-template-columns: 1fr; }
          .lg-left { display: none; }
          .lg-right { padding: 32px 20px; }
        }
        @media (max-width: 440px) {
          .lg-oauth { grid-template-columns: 1fr; }
        }
      `}</style>

      <div className="lg-root">

        {/* ── Left branding panel ── */}
        <div className="lg-left">
          <div className="lg-brand">Cargo<span>Rent</span></div>

          <div className="lg-left-body">
            <div className="lg-tagline">
              Welcome<br />back to<br /><em>your fleet.</em>
            </div>
            <div className="lg-desc">
              Sign in to manage bookings, track your vehicles, and stay on top of every trip.
            </div>
            <div className="lg-features">
              {[
                'Real-time booking tracking',
                'AI-based trust scoring',
                'Multi-vendor fleet control',
                'Zero hidden charges',
              ].map(f => (
                <div className="lg-feature" key={f}>
                  <div className="lg-feature-dot" />
                  {f}
                </div>
              ))}
            </div>
          </div>

          <div className="lg-status">
            <div className="lg-status-dot" />
            <span className="lg-status-text">All systems operational</span>
          </div>
        </div>

        {/* ── Right form panel ── */}
        <div className="lg-right">
          <div className="lg-form-wrap">

            <div className="lg-title">Sign in</div>
            <div className="lg-sub">Enter your credentials to access your account.</div>

            {/* ── OAuth redirecting feedback ── */}
            {oauthLoading && (
              <div className="lg-redirecting">
                <div className="lg-spinner" style={{ borderColor: 'rgba(99,102,241,0.3)', borderTopColor: '#6366f1' }} />
                Redirecting to {oauthLoading === 'google' ? 'Google' : 'GitHub'}…
              </div>
            )}

            {/* ── OAuth buttons ── */}
            <div className="lg-oauth">
              <button
                type="button"
                className="lg-oauth-btn google"
                onClick={() => handleOAuth('google')}
                disabled={!!oauthLoading || loading}
              >
                {oauthLoading === 'google' ? (
                  <div className="lg-oauth-spinner" />
                ) : (
                  <svg width="15" height="15" viewBox="0 0 24 24">
                    <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
                    <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
                    <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l3.66-2.84z" />
                    <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" />
                  </svg>
                )}
                Google
              </button>

              <button
                type="button"
                className="lg-oauth-btn github"
                onClick={() => handleOAuth('github')}
                disabled={!!oauthLoading || loading}
              >
                {oauthLoading === 'github' ? (
                  <div className="lg-oauth-spinner" />
                ) : (
                  <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M12 2A10 10 0 002 12c0 4.42 2.87 8.17 6.84 9.5.5.08.66-.23.66-.5v-1.69c-2.77.6-3.36-1.34-3.36-1.34-.46-1.16-1.11-1.47-1.11-1.47-.91-.62.07-.6.07-.6 1 .07 1.53 1.03 1.53 1.03.87 1.52 2.34 1.07 2.91.83.09-.65.35-1.09.63-1.34-2.22-.25-4.55-1.11-4.55-4.92 0-1.11.38-2 1.03-2.71-.1-.25-.45-1.29.1-2.64 0 0 .84-.27 2.75 1.02.79-.22 1.65-.33 2.5-.33.85 0 1.71.11 2.5.33 1.91-1.29 2.75-1.02 2.75-1.02.55 1.35.2 2.39.1 2.64.65.71 1.03 1.6 1.03 2.71 0 3.82-2.34 4.66-4.57 4.91.36.31.69.92.69 1.85V21c0 .27.16.59.67.5C19.14 20.16 22 16.42 22 12A10 10 0 0012 2z" />
                  </svg>
                )}
                GitHub
              </button>
            </div>

            <div className="lg-divider"><span>or continue with email</span></div>

            {/* ── Error ── */}
            {error && (
              <div className="lg-err">
                <span className="lg-err-icon">⚠</span>
                {error}
              </div>
            )}

            {/* ── Form ── */}
            <form onSubmit={handleSubmit} noValidate>

              <div className="lg-field">
                <label className="lg-lbl">Email Address</label>
                <input
                  className="lg-inp"
                  type="email"
                  placeholder="you@example.com"
                  value={email}
                  onChange={e => { setEmail(e.target.value); setError(''); }}
                  required
                  autoFocus
                  autoComplete="email"
                />
              </div>

              <div className="lg-field">
                <div className="lg-lbl">
                  <span>Password</span>
                  <button
                    type="button"
                    className="lg-forgot"
                    onClick={() => onNavigateForgot?.()}
                  >
                    Forgot password?
                  </button>
                </div>
                <div className="lg-inp-wrap">
                  <input
                    className="lg-inp has-toggle"
                    type={showPw ? 'text' : 'password'}
                    placeholder="Enter your password"
                    value={password}
                    onChange={e => { setPassword(e.target.value); setError(''); }}
                    required
                    autoComplete="current-password"
                  />
                  <button
                    type="button"
                    className="lg-toggle"
                    onClick={() => setShowPw(s => !s)}
                  >
                    {showPw ? 'Hide' : 'Show'}
                  </button>
                </div>
              </div>

              <button className="lg-btn" type="submit" disabled={!canSubmit}>
                {loading
                  ? <><div className="lg-spinner" /> Signing in…</>
                  : 'Sign In'
                }
              </button>
            </form>

            <div className="lg-sw">
              Don't have an account?{' '}
              <button type="button" onClick={onNavigateRegister}>Create account</button>
            </div>

          </div>
        </div>
      </div>
    </>
  );
}