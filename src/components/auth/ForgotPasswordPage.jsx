import React, { useState } from 'react';

// ─── API call ─────────────────────────────────────────────────────────────────
const forgotPasswordAPI = async (email) => {
    const res = await fetch('http://localhost:8080/api/auth/forgot-password', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email }),
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.message || 'Request failed');
    return data;
};

export default function ForgotPasswordPage({ onNavigateLogin }) {
    const [email, setEmail] = useState('');
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');
    const [sent, setSent] = useState(false);

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!email.trim()) { setError('Please enter your email address.'); return; }
        setLoading(true); setError('');
        try {
            await forgotPasswordAPI(email.trim());
            setSent(true);
        } catch (err) {
            setError(err.message || 'Something went wrong. Please try again.');
        } finally {
            setLoading(false);
        }
    };

    return (
        <>
            <style>{`
        @import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@300;400;500;600;700&family=DM+Serif+Display&display=swap');
        *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

        .fp-root {
          min-height: 100vh;
          display: flex;
          align-items: center;
          justify-content: center;
          background: #f5f4f0;
          font-family: 'DM Sans', sans-serif;
          padding: 24px 16px;
        }

        /* Subtle background pattern */
        .fp-root::before {
          content: '';
          position: fixed;
          inset: 0;
          background-image:
            radial-gradient(circle at 20% 20%, rgba(99,102,241,0.07) 0%, transparent 50%),
            radial-gradient(circle at 80% 80%, rgba(16,185,129,0.05) 0%, transparent 50%);
          pointer-events: none;
        }

        .fp-card {
          position: relative;
          background: #fff;
          border-radius: 20px;
          border: 1.5px solid #e2e4ec;
          box-shadow: 0 8px 40px rgba(15,17,23,0.08);
          padding: 48px 44px 40px;
          width: 100%;
          max-width: 440px;
          animation: fpIn 0.5s cubic-bezier(0.16,1,0.3,1) both;
        }
        @keyframes fpIn {
          from { opacity: 0; transform: translateY(20px) scale(0.98); }
          to   { opacity: 1; transform: translateY(0) scale(1); }
        }

        /* Top icon */
        .fp-icon-wrap {
          width: 56px; height: 56px;
          border-radius: 16px;
          background: linear-gradient(135deg, #eef2ff 0%, #e0e7ff 100%);
          border: 1.5px solid #c7d2fe;
          display: flex; align-items: center; justify-content: center;
          margin-bottom: 24px;
        }

        .fp-brand {
          font-family: 'DM Serif Display', serif;
          font-size: 14px;
          color: #8b8fa8;
          margin-bottom: 6px;
          letter-spacing: 0.3px;
        }
        .fp-brand span { color: #4f46e5; }

        .fp-title {
          font-family: 'DM Serif Display', serif;
          font-size: 26px;
          color: #0f1117;
          letter-spacing: -0.4px;
          margin-bottom: 8px;
        }
        .fp-sub {
          font-size: 14px;
          color: #8b8fa8;
          line-height: 1.6;
          margin-bottom: 28px;
        }

        /* Sent state */
        .fp-sent {
          text-align: center;
          padding: 8px 0;
        }
        .fp-sent-icon {
          width: 64px; height: 64px;
          border-radius: 50%;
          background: #f0fdf4;
          border: 2px solid #bbf7d0;
          display: flex; align-items: center; justify-content: center;
          margin: 0 auto 20px;
          animation: fpIconPop 0.4s cubic-bezier(0.34,1.56,0.64,1) both;
        }
        @keyframes fpIconPop {
          from { transform: scale(0); opacity: 0; }
          to   { transform: scale(1); opacity: 1; }
        }
        .fp-sent-title {
          font-family: 'DM Serif Display', serif;
          font-size: 22px;
          color: #0f1117;
          margin-bottom: 10px;
        }
        .fp-sent-desc {
          font-size: 14px;
          color: #6b7280;
          line-height: 1.65;
          margin-bottom: 24px;
        }
        .fp-sent-email {
          display: inline-block;
          background: #f3f4f6;
          border: 1px solid #e5e7eb;
          color: #374151;
          font-weight: 600;
          padding: 4px 12px;
          border-radius: 6px;
          font-size: 13px;
          margin: 0 4px;
        }
        .fp-note {
          font-size: 12px;
          color: #9ca3af;
          margin-top: 8px;
        }

        /* Form */
        .fp-field { margin-bottom: 16px; }
        .fp-lbl {
          display: block;
          font-size: 13px; font-weight: 600;
          color: #3d3f52;
          margin-bottom: 6px;
        }
        .fp-inp {
          width: 100%;
          padding: 12px 14px;
          background: #fff;
          border: 1.5px solid #e2e4ec;
          border-radius: 10px;
          color: #0f1117;
          font-family: 'DM Sans', sans-serif;
          font-size: 14px;
          outline: none;
          transition: border-color .18s, box-shadow .18s;
        }
        .fp-inp::placeholder { color: #c0c3d8; }
        .fp-inp:focus {
          border-color: #6366f1;
          box-shadow: 0 0 0 3px rgba(99,102,241,0.1);
        }

        /* Error */
        .fp-err {
          background: #fef2f2;
          border: 1px solid #fecaca;
          color: #dc2626;
          padding: 10px 14px;
          border-radius: 10px;
          font-size: 13px;
          margin-bottom: 14px;
        }

        /* Button */
        .fp-btn {
          width: 100%;
          padding: 13px;
          background: #4f46e5;
          color: #fff;
          border: none;
          border-radius: 10px;
          font-family: 'DM Sans', sans-serif;
          font-size: 15px; font-weight: 600;
          cursor: pointer;
          margin-top: 4px;
          transition: background .18s, box-shadow .18s, transform .12s;
          box-shadow: 0 4px 14px rgba(79,70,229,0.3);
          display: flex; align-items: center; justify-content: center; gap: 8px;
        }
        .fp-btn:hover:not(:disabled) {
          background: #4338ca;
          box-shadow: 0 6px 20px rgba(79,70,229,0.4);
          transform: translateY(-1px);
        }
        .fp-btn:active:not(:disabled) { transform: translateY(0); }
        .fp-btn:disabled { opacity: .5; cursor: not-allowed; transform: none; }

        /* Spinner */
        .fp-spinner {
          width: 15px; height: 15px;
          border: 2px solid rgba(255,255,255,0.35);
          border-top-color: #fff;
          border-radius: 50%;
          animation: fpSpin .65s linear infinite;
        }
        @keyframes fpSpin { to { transform: rotate(360deg); } }

        /* Back link */
        .fp-back {
          display: flex; align-items: center; justify-content: center; gap: 6px;
          margin-top: 20px;
          font-size: 13.5px;
          color: #8b8fa8;
        }
        .fp-back button {
          background: none; border: none; cursor: pointer;
          font-family: 'DM Sans', sans-serif;
          font-size: 13.5px; font-weight: 600;
          color: #4f46e5;
          transition: color .18s;
        }
        .fp-back button:hover { color: #4338ca; text-decoration: underline; }

        /* Divider */
        .fp-div {
          height: 1px;
          background: #f3f4f6;
          margin: 20px 0;
        }

        .fp-help {
          font-size: 12px;
          color: #9ca3af;
          text-align: center;
          line-height: 1.6;
        }
        .fp-help a {
          color: #6366f1;
          text-decoration: none;
          font-weight: 500;
        }
        .fp-help a:hover { text-decoration: underline; }

        @media (max-width: 480px) {
          .fp-card { padding: 32px 24px 28px; }
        }
      `}</style>

            <div className="fp-root">
                <div className="fp-card">

                    {/* Brand */}
                    <div className="fp-brand">Cargo<span>Rent</span></div>

                    {/* ── SENT STATE ── */}
                    {sent ? (
                        <div className="fp-sent">
                            <div className="fp-sent-icon">
                                <svg width="28" height="28" viewBox="0 0 24 24" fill="none">
                                    <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"
                                        stroke="#16a34a" strokeWidth="1.8" fill="none" />
                                    <polyline points="22,6 12,13 2,6" stroke="#16a34a" strokeWidth="1.8" fill="none" />
                                    <path d="M9 12l2 2 4-4" stroke="#16a34a" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                                </svg>
                            </div>
                            <div className="fp-sent-title">Check your inbox</div>
                            <div className="fp-sent-desc">
                                We sent a password reset link to
                                <span className="fp-sent-email">{email}</span>.
                                The link expires in 30 minutes.
                            </div>
                            <div className="fp-note">
                                Didn't receive it? Check your spam folder or
                            </div>
                            <button
                                style={{
                                    background: 'none', border: 'none', cursor: 'pointer',
                                    color: '#4f46e5', fontFamily: "'DM Sans', sans-serif",
                                    fontSize: 13, fontWeight: 600, marginTop: 4,
                                    padding: 0,
                                }}
                                onClick={() => { setSent(false); setEmail(''); }}
                            >
                                try a different email address
                            </button>

                            <div className="fp-div" />

                            <div className="fp-back">
                                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                    <polyline points="15 18 9 12 15 6" />
                                </svg>
                                <button onClick={onNavigateLogin}>Back to Sign In</button>
                            </div>
                        </div>
                    ) : (
                        /* ── FORM STATE ── */
                        <>
                            <div className="fp-icon-wrap">
                                <svg width="26" height="26" viewBox="0 0 24 24" fill="none">
                                    <rect x="3" y="11" width="18" height="11" rx="2" ry="2"
                                        stroke="#4f46e5" strokeWidth="1.8" />
                                    <path d="M7 11V7a5 5 0 0110 0v4" stroke="#4f46e5" strokeWidth="1.8" />
                                    <circle cx="12" cy="16" r="1.5" fill="#4f46e5" />
                                </svg>
                            </div>

                            <div className="fp-title">Forgot password?</div>
                            <div className="fp-sub">
                                No worries! Enter your registered email and we'll send you a link to reset your password.
                            </div>

                            {error && <div className="fp-err">{error}</div>}

                            <form onSubmit={handleSubmit}>
                                <div className="fp-field">
                                    <label className="fp-lbl">Email Address</label>
                                    <input
                                        className="fp-inp"
                                        type="email"
                                        placeholder="you@company.com"
                                        value={email}
                                        onChange={e => setEmail(e.target.value)}
                                        required
                                        autoFocus
                                        autoComplete="email"
                                    />
                                </div>

                                <button className="fp-btn" type="submit" disabled={loading || !email}>
                                    {loading
                                        ? <><div className="fp-spinner" /> Sending link…</>
                                        : 'Send Reset Link'
                                    }
                                </button>
                            </form>

                            <div className="fp-div" />

                            <div className="fp-back">
                                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                    <polyline points="15 18 9 12 15 6" />
                                </svg>
                                <button onClick={onNavigateLogin}>Back to Sign In</button>
                            </div>

                            <div className="fp-help" style={{ marginTop: 16 }}>
                                Don't have an account?{' '}
                                <a href="#" onClick={e => { e.preventDefault(); onNavigateLogin?.(); }}>
                                    Create one here
                                </a>
                            </div>
                        </>
                    )}

                </div>
            </div>
        </>
    );
}