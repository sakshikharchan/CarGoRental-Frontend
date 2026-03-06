import React, { useState } from 'react';
import { authAPI } from '../../services/api';
import { useAuth } from '../../context/AuthContext';

const ROLES = [
  { value: 'CUSTOMER', label: 'Customer', desc: 'Rent & track bookings' },
  { value: 'VENDOR', label: 'Vendor', desc: 'Manage your fleet' },
  { value: 'DRIVER', label: 'Driver', desc: 'Accept & complete trips' },
];

export default function RegisterPage({ onNavigateLogin, onDone }) {
  const { login } = useAuth();
  const [form, setForm] = useState({
    fullName: '', email: '', password: '', phone: '', role: 'CUSTOMER',
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [showPass, setShowPass] = useState(false);

  /* ── OAuth ── */
  const handleOAuth = (provider) => {
    window.location.href = `http://localhost:8080/oauth2/authorize/${provider}`;
  };

  /* ── Submit ── */
  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true); setError('');
    try {
      const regRes = await authAPI.register({
        fullName: form.fullName,
        email: form.email,
        password: form.password,
        phone: form.phone,
        roleName: `ROLE_${form.role}`,
      });
      if (!regRes.success) { setError(regRes.message || 'Registration failed'); setLoading(false); return; }

      setSuccess('Account created! Signing you in…');
      const logRes = await authAPI.login({ email: form.email, password: form.password });
      if (logRes.success && logRes.data) {
        const { accessToken, refreshToken, role, ...userData } = logRes.data;
        login(userData, accessToken, refreshToken);
        setTimeout(() => onDone?.(role || `ROLE_${form.role}`), 500);
      } else {
        setTimeout(() => onNavigateLogin?.(), 1400);
      }
    } catch (err) {
      setError(err.message || 'Connection error');
      setLoading(false);
    }
  };

  const set = k => e => setForm(f => ({ ...f, [k]: e.target.value }));

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@300;400;500;600;700&family=DM+Serif+Display&display=swap');

        *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

        .rg-root {
          min-height: 100vh;
          display: grid;
          grid-template-columns: 1fr 1fr;
          font-family: 'DM Sans', sans-serif;
          background: #f5f4f0;
        }

        /* ── Left panel ── */
        .rg-left {
          background: #0f1117;
          display: flex;
          flex-direction: column;
          justify-content: space-between;
          padding: 48px 52px;
          position: relative;
          overflow: hidden;
        }
        .rg-left::before {
          content: '';
          position: absolute;
          top: -120px; right: -80px;
          width: 380px; height: 380px;
          border-radius: 50%;
          background: radial-gradient(circle, rgba(99,102,241,0.18) 0%, transparent 70%);
          pointer-events: none;
        }
        .rg-left::after {
          content: '';
          position: absolute;
          bottom: -100px; left: -60px;
          width: 300px; height: 300px;
          border-radius: 50%;
          background: radial-gradient(circle, rgba(16,185,129,0.1) 0%, transparent 70%);
          pointer-events: none;
        }

        .rg-brand {
          font-family: 'DM Serif Display', serif;
          font-size: 26px;
          color: #fff;
          letter-spacing: -0.3px;
        }
        .rg-brand span { color: #818cf8; }

        .rg-left-body { position: relative; z-index: 1; }
        .rg-left-tagline {
          font-family: 'DM Serif Display', serif;
          font-size: 38px;
          line-height: 1.22;
          color: #fff;
          letter-spacing: -0.5px;
          margin-bottom: 20px;
        }
        .rg-left-tagline em {
          font-style: italic;
          color: #818cf8;
        }
        .rg-left-desc {
          font-size: 15px;
          color: rgba(255,255,255,0.42);
          line-height: 1.65;
          max-width: 320px;
        }

        .rg-stats {
          display: flex;
          gap: 36px;
          position: relative;
          z-index: 1;
        }
        .rg-stat-num {
          font-family: 'DM Serif Display', serif;
          font-size: 28px;
          color: #fff;
          letter-spacing: -0.5px;
        }
        .rg-stat-lbl {
          font-size: 12px;
          color: rgba(255,255,255,0.3);
          margin-top: 2px;
        }

        /* ── Right panel ── */
        .rg-right {
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 40px 32px;
          overflow-y: auto;
        }

        .rg-form-wrap {
          width: 100%;
          max-width: 420px;
        }

        .rg-form-title {
          font-family: 'DM Serif Display', serif;
          font-size: 28px;
          color: #0f1117;
          letter-spacing: -0.4px;
          margin-bottom: 4px;
        }
        .rg-form-sub {
          font-size: 14px;
          color: #8b8fa8;
          margin-bottom: 28px;
        }

        /* ── OAuth ── */
        .rg-oauth { display: grid; grid-template-columns: 1fr 1fr; gap: 10px; margin-bottom: 20px; }
        .rg-oauth-btn {
          display: flex; align-items: center; justify-content: center; gap: 8px;
          padding: 11px 16px;
          background: #fff;
          border: 1.5px solid #e2e4ec;
          border-radius: 10px;
          color: #1a1d2e;
          font-family: 'DM Sans', sans-serif;
          font-size: 13.5px;
          font-weight: 500;
          cursor: pointer;
          transition: border-color .18s, box-shadow .18s;
          white-space: nowrap;
        }
        .rg-oauth-btn:hover {
          border-color: #6366f1;
          box-shadow: 0 2px 12px rgba(99,102,241,0.12);
        }

        /* ── Divider ── */
        .rg-divider {
          display: flex; align-items: center; gap: 12px;
          margin-bottom: 20px;
        }
        .rg-divider::before, .rg-divider::after {
          content: ''; flex: 1; height: 1px; background: #e2e4ec;
        }
        .rg-divider span { font-size: 12px; color: #b0b3c8; white-space: nowrap; }

        /* ── Field ── */
        .rg-row   { display: grid; grid-template-columns: 1fr 1fr; gap: 12px; }
        .rg-field { margin-bottom: 14px; }

        .rg-lbl {
          display: block;
          font-size: 13px;
          font-weight: 600;
          color: #3d3f52;
          margin-bottom: 6px;
        }

        .rg-inp-wrap { position: relative; }
        .rg-inp {
          width: 100%;
          padding: 11px 14px;
          background: #fff;
          border: 1.5px solid #e2e4ec;
          border-radius: 10px;
          color: #0f1117;
          font-family: 'DM Sans', sans-serif;
          font-size: 14px;
          outline: none;
          transition: border-color .18s, box-shadow .18s;
        }
        .rg-inp::placeholder { color: #c0c3d8; }
        .rg-inp:focus {
          border-color: #6366f1;
          box-shadow: 0 0 0 3px rgba(99,102,241,0.1);
        }
        .rg-inp.has-toggle { padding-right: 44px; }

        .rg-pass-toggle {
          position: absolute;
          right: 12px; top: 50%;
          transform: translateY(-50%);
          background: none; border: none;
          cursor: pointer;
          font-size: 12px;
          color: #8b8fa8;
          font-family: 'DM Sans', sans-serif;
          font-weight: 600;
          padding: 2px 4px;
          transition: color .18s;
        }
        .rg-pass-toggle:hover { color: #6366f1; }

        /* ── Role ── */
        .rg-roles { display: flex; gap: 8px; }
        .rg-role {
          flex: 1; padding: 11px 8px; border-radius: 10px; cursor: pointer;
          border: 1.5px solid #e2e4ec;
          background: #fff;
          text-align: center;
          transition: all .18s;
          font-family: 'DM Sans', sans-serif;
        }
        .rg-role:hover { border-color: #a5b4fc; }
        .rg-role.active {
          border-color: #6366f1;
          background: #eef2ff;
          box-shadow: 0 0 0 3px rgba(99,102,241,0.1);
        }
        .rg-role-lbl {
          font-size: 13px;
          font-weight: 600;
          color: #6b7280;
        }
        .rg-role.active .rg-role-lbl { color: #4f46e5; }
        .rg-role-dsc {
          font-size: 11px;
          color: #b0b3c8;
          margin-top: 3px;
          line-height: 1.35;
        }
        .rg-role.active .rg-role-dsc { color: #818cf8; }

        /* ── Alerts ── */
        .rg-err {
          background: #fef2f2;
          border: 1px solid #fecaca;
          color: #dc2626;
          padding: 10px 14px;
          border-radius: 10px;
          font-size: 13.5px;
          margin-bottom: 14px;
        }
        .rg-ok {
          background: #f0fdf4;
          border: 1px solid #bbf7d0;
          color: #16a34a;
          padding: 10px 14px;
          border-radius: 10px;
          font-size: 13.5px;
          margin-bottom: 14px;
          font-weight: 500;
        }

        /* ── Submit ── */
        .rg-btn {
          width: 100%;
          padding: 13px;
          background: #4f46e5;
          color: #fff;
          border: none;
          border-radius: 10px;
          font-family: 'DM Sans', sans-serif;
          font-size: 15px;
          font-weight: 600;
          cursor: pointer;
          margin-top: 6px;
          transition: background .2s, box-shadow .2s, transform .12s;
          box-shadow: 0 4px 14px rgba(79,70,229,0.3);
        }
        .rg-btn:hover:not(:disabled) {
          background: #4338ca;
          box-shadow: 0 6px 20px rgba(79,70,229,0.4);
          transform: translateY(-1px);
        }
        .rg-btn:active:not(:disabled) { transform: translateY(0); }
        .rg-btn:disabled { opacity: .5; cursor: not-allowed; transform: none; }

        .rg-sw {
          text-align: center;
          margin-top: 18px;
          font-size: 13.5px;
          color: #8b8fa8;
        }
        .rg-sw button {
          background: none; border: none; cursor: pointer;
          font-family: 'DM Sans', sans-serif;
          font-size: 13.5px; font-weight: 600;
          color: #4f46e5;
          transition: color .18s;
        }
        .rg-sw button:hover { color: #4338ca; text-decoration: underline; }

        /* ── Responsive ── */
        @media (max-width: 768px) {
          .rg-root { grid-template-columns: 1fr; }
          .rg-left { display: none; }
          .rg-right { padding: 32px 20px; }
        }
        @media (max-width: 440px) {
          .rg-row  { grid-template-columns: 1fr; }
          .rg-oauth { grid-template-columns: 1fr; }
        }
      `}</style>

      <div className="rg-root">

        {/* ── Left branding panel ── */}
        <div className="rg-left">
          <div className="rg-brand">Cargo<span>Rent</span></div>

          <div className="rg-left-body">
            <div className="rg-left-tagline">
              Fleet management,<br /><em>simplified</em> for<br />everyone.
            </div>
            <div className="rg-left-desc">
              One platform for customers, vendors, and drivers.
              Book, manage, and track your fleet — all in one place.
            </div>
          </div>

          <div className="rg-stats">
            <div>
              <div className="rg-stat-num">12k+</div>
              <div className="rg-stat-lbl">Active users</div>
            </div>
            <div>
              <div className="rg-stat-num">3.4k</div>
              <div className="rg-stat-lbl">Vehicles listed</div>
            </div>
            <div>
              <div className="rg-stat-num">99%</div>
              <div className="rg-stat-lbl">Uptime</div>
            </div>
          </div>
        </div>

        {/* ── Right form panel ── */}
        <div className="rg-right">
          <div className="rg-form-wrap">

            <div className="rg-form-title">Create your account</div>
            <div className="rg-form-sub">Get started in under a minute — no credit card required.</div>

            {/* OAuth */}
            <div className="rg-oauth">
              <button type="button" className="rg-oauth-btn" onClick={() => handleOAuth('google')}>
                <svg width="15" height="15" viewBox="0 0 24 24">
                  <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
                  <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
                  <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l3.66-2.84z" />
                  <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" />
                </svg>
                Google
              </button>
              <button type="button" className="rg-oauth-btn" onClick={() => handleOAuth('github')}>
                <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M12 2A10 10 0 002 12c0 4.42 2.87 8.17 6.84 9.5.5.08.66-.23.66-.5v-1.69c-2.77.6-3.36-1.34-3.36-1.34-.46-1.16-1.11-1.47-1.11-1.47-.91-.62.07-.6.07-.6 1 .07 1.53 1.03 1.53 1.03.87 1.52 2.34 1.07 2.91.83.09-.65.35-1.09.63-1.34-2.22-.25-4.55-1.11-4.55-4.92 0-1.11.38-2 1.03-2.71-.1-.25-.45-1.29.1-2.64 0 0 .84-.27 2.75 1.02.79-.22 1.65-.33 2.5-.33.85 0 1.71.11 2.5.33 1.91-1.29 2.75-1.02 2.75-1.02.55 1.35.2 2.39.1 2.64.65.71 1.03 1.6 1.03 2.71 0 3.82-2.34 4.66-4.57 4.91.36.31.69.92.69 1.85V21c0 .27.16.59.67.5C19.14 20.16 22 16.42 22 12A10 10 0 0012 2z" />
                </svg>
                GitHub
              </button>
            </div>

            <div className="rg-divider"><span>or continue with email</span></div>

            {error && <div className="rg-err">{error}</div>}
            {success && <div className="rg-ok">{success}</div>}

            <form onSubmit={handleSubmit}>
              <div className="rg-row">
                <div className="rg-field">
                  <label className="rg-lbl">Full Name</label>
                  <input
                    className="rg-inp"
                    placeholder="John Smith"
                    value={form.fullName}
                    onChange={set('fullName')}
                    required
                  />
                </div>
                <div className="rg-field">
                  <label className="rg-lbl">Phone</label>
                  <input
                    className="rg-inp"
                    placeholder="+91 98765 43210"
                    value={form.phone}
                    onChange={set('phone')}
                  />
                </div>
              </div>

              <div className="rg-field">
                <label className="rg-lbl">Email Address</label>
                <input
                  className="rg-inp"
                  type="email"
                  placeholder="you@company.com"
                  value={form.email}
                  onChange={set('email')}
                  required
                />
              </div>

              <div className="rg-field">
                <label className="rg-lbl">Password</label>
                <div className="rg-inp-wrap">
                  <input
                    className="rg-inp has-toggle"
                    type={showPass ? 'text' : 'password'}
                    placeholder="Minimum 8 characters"
                    value={form.password}
                    onChange={set('password')}
                    required
                    minLength={8}
                  />
                  <button
                    type="button"
                    className="rg-pass-toggle"
                    onClick={() => setShowPass(v => !v)}
                  >
                    {showPass ? 'Hide' : 'Show'}
                  </button>
                </div>
              </div>

              <div className="rg-field" style={{ marginBottom: 20 }}>
                <label className="rg-lbl">Account Type</label>
                <div className="rg-roles">
                  {ROLES.map(r => (
                    <button
                      key={r.value}
                      type="button"
                      className={`rg-role${form.role === r.value ? ' active' : ''}`}
                      onClick={() => setForm(f => ({ ...f, role: r.value }))}
                    >
                      <div className="rg-role-lbl">{r.label}</div>
                      <div className="rg-role-dsc">{r.desc}</div>
                    </button>
                  ))}
                </div>
              </div>

              <button className="rg-btn" type="submit" disabled={loading || !!success}>
                {loading ? 'Creating account…' : success ? 'Redirecting…' : 'Create Account'}
              </button>
            </form>

            <div className="rg-sw">
              Already have an account?{' '}
              <button onClick={onNavigateLogin}>Sign in</button>
            </div>

          </div>
        </div>
      </div>
    </>
  );
}