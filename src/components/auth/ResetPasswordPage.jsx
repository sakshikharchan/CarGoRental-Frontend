import React, { useState, useEffect } from 'react';

// ─── API call ─────────────────────────────────────────────────────────────────
const resetPasswordAPI = async (token, newPassword) => {
    const res = await fetch('http://localhost:8080/api/auth/reset-password', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ token, newPassword }),
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.message || 'Reset failed');
    return data;
};

// ─── Password strength checker ────────────────────────────────────────────────
function getStrength(pw) {
    let score = 0;
    if (pw.length >= 8) score++;
    if (pw.length >= 12) score++;
    if (/[A-Z]/.test(pw)) score++;
    if (/[0-9]/.test(pw)) score++;
    if (/[^A-Za-z0-9]/.test(pw)) score++;
    return score; // 0–5
}

function StrengthBar({ password }) {
    const score = getStrength(password);
    const labels = ['', 'Very Weak', 'Weak', 'Fair', 'Strong', 'Very Strong'];
    const colors = ['', '#ef4444', '#f97316', '#eab308', '#22c55e', '#16a34a'];
    if (!password) return null;
    return (
        <div style={{ marginTop: 8 }}>
            <div style={{ display: 'flex', gap: 4, marginBottom: 5 }}>
                {[1, 2, 3, 4, 5].map(i => (
                    <div key={i} style={{
                        flex: 1, height: 3, borderRadius: 4,
                        background: i <= score ? colors[score] : '#e5e7eb',
                        transition: 'background 0.2s',
                    }} />
                ))}
            </div>
            <div style={{ fontSize: 11, color: score >= 3 ? colors[score] : '#9ca3af', fontWeight: 500 }}>
                {labels[score]}
            </div>
        </div>
    );
}

export default function ResetPasswordPage({ onNavigateLogin }) {
    const [token, setToken] = useState('');
    const [password, setPassword] = useState('');
    const [confirm, setConfirm] = useState('');
    const [showPw, setShowPw] = useState(false);
    const [showCf, setShowCf] = useState(false);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');
    const [success, setSuccess] = useState(false);
    const [tokenError, setTokenError] = useState('');

    // Read token from URL query param: /reset-password?token=xxxxx
    useEffect(() => {
        const params = new URLSearchParams(window.location.search);
        const t = params.get('token');
        if (!t) {
            setTokenError('Invalid or missing reset link. Please request a new one.');
        } else {
            setToken(t);
        }
    }, []);

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (password !== confirm) { setError('Passwords do not match.'); return; }
        if (getStrength(password) < 2) { setError('Please choose a stronger password (min 8 chars).'); return; }
        setLoading(true); setError('');
        try {
            await resetPasswordAPI(token, password);
            setSuccess(true);
        } catch (err) {
            setError(err.message || 'Failed to reset password. The link may have expired.');
        } finally {
            setLoading(false);
        }
    };

    return (
        <>
            <style>{`
        @import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@300;400;500;600;700&family=DM+Serif+Display&display=swap');
        *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

        .rp-root {
          min-height: 100vh;
          display: flex; align-items: center; justify-content: center;
          background: #f5f4f0;
          font-family: 'DM Sans', sans-serif;
          padding: 24px 16px;
        }
        .rp-root::before {
          content: '';
          position: fixed; inset: 0;
          background-image:
            radial-gradient(circle at 20% 20%, rgba(99,102,241,0.07) 0%, transparent 50%),
            radial-gradient(circle at 80% 80%, rgba(16,185,129,0.05) 0%, transparent 50%);
          pointer-events: none;
        }

        .rp-card {
          position: relative;
          background: #fff;
          border-radius: 20px;
          border: 1.5px solid #e2e4ec;
          box-shadow: 0 8px 40px rgba(15,17,23,0.08);
          padding: 48px 44px 40px;
          width: 100%; max-width: 440px;
          animation: rpIn 0.5s cubic-bezier(0.16,1,0.3,1) both;
        }
        @keyframes rpIn {
          from { opacity: 0; transform: translateY(20px) scale(0.98); }
          to   { opacity: 1; transform: translateY(0) scale(1); }
        }

        .rp-brand {
          font-family: 'DM Serif Display', serif;
          font-size: 14px; color: #8b8fa8; margin-bottom: 6px;
        }
        .rp-brand span { color: #4f46e5; }

        .rp-icon-wrap {
          width: 56px; height: 56px; border-radius: 16px;
          background: linear-gradient(135deg, #eef2ff 0%, #e0e7ff 100%);
          border: 1.5px solid #c7d2fe;
          display: flex; align-items: center; justify-content: center;
          margin-bottom: 24px;
        }

        .rp-title {
          font-family: 'DM Serif Display', serif;
          font-size: 26px; color: #0f1117;
          letter-spacing: -0.4px; margin-bottom: 8px;
        }
        .rp-sub {
          font-size: 14px; color: #8b8fa8;
          line-height: 1.6; margin-bottom: 28px;
        }

        .rp-field { margin-bottom: 16px; }
        .rp-lbl {
          display: block; font-size: 13px; font-weight: 600;
          color: #3d3f52; margin-bottom: 6px;
        }
        .rp-inp-wrap { position: relative; }
        .rp-inp {
          width: 100%; padding: 12px 44px 12px 14px;
          background: #fff;
          border: 1.5px solid #e2e4ec;
          border-radius: 10px; color: #0f1117;
          font-family: 'DM Sans', sans-serif; font-size: 14px;
          outline: none;
          transition: border-color .18s, box-shadow .18s;
        }
        .rp-inp::placeholder { color: #c0c3d8; }
        .rp-inp:focus {
          border-color: #6366f1;
          box-shadow: 0 0 0 3px rgba(99,102,241,0.1);
        }
        .rp-inp.match { border-color: #22c55e; box-shadow: 0 0 0 3px rgba(34,197,94,0.1); }
        .rp-inp.no-match { border-color: #ef4444; box-shadow: 0 0 0 3px rgba(239,68,68,0.1); }

        .rp-toggle {
          position: absolute; right: 12px; top: 50%; transform: translateY(-50%);
          background: none; border: none; cursor: pointer;
          font-size: 12px; color: #8b8fa8;
          font-family: 'DM Sans', sans-serif; font-weight: 600;
          padding: 2px 4px; transition: color .18s;
        }
        .rp-toggle:hover { color: #6366f1; }

        .rp-err {
          background: #fef2f2; border: 1px solid #fecaca;
          color: #dc2626; padding: 10px 14px;
          border-radius: 10px; font-size: 13px; margin-bottom: 14px;
        }

        .rp-token-err {
          text-align: center; padding: 20px 0;
        }
        .rp-token-err-icon {
          width: 56px; height: 56px; border-radius: 50%;
          background: #fef2f2; border: 2px solid #fecaca;
          display: flex; align-items: center; justify-content: center;
          margin: 0 auto 16px;
        }

        .rp-btn {
          width: 100%; padding: 13px;
          background: #4f46e5; color: #fff;
          border: none; border-radius: 10px;
          font-family: 'DM Sans', sans-serif; font-size: 15px; font-weight: 600;
          cursor: pointer; margin-top: 4px;
          transition: background .18s, box-shadow .18s, transform .12s;
          box-shadow: 0 4px 14px rgba(79,70,229,0.3);
          display: flex; align-items: center; justify-content: center; gap: 8px;
        }
        .rp-btn:hover:not(:disabled) {
          background: #4338ca;
          box-shadow: 0 6px 20px rgba(79,70,229,0.4);
          transform: translateY(-1px);
        }
        .rp-btn:active:not(:disabled) { transform: translateY(0); }
        .rp-btn:disabled { opacity: .5; cursor: not-allowed; transform: none; }

        .rp-spinner {
          width: 15px; height: 15px;
          border: 2px solid rgba(255,255,255,0.35);
          border-top-color: #fff; border-radius: 50%;
          animation: rpSpin .65s linear infinite;
        }
        @keyframes rpSpin { to { transform: rotate(360deg); } }

        .rp-success {
          text-align: center; padding: 8px 0;
        }
        .rp-success-icon {
          width: 64px; height: 64px; border-radius: 50%;
          background: #f0fdf4; border: 2px solid #bbf7d0;
          display: flex; align-items: center; justify-content: center;
          margin: 0 auto 20px;
          animation: rpIconPop 0.4s cubic-bezier(0.34,1.56,0.64,1) both;
        }
        @keyframes rpIconPop {
          from { transform: scale(0); opacity: 0; }
          to   { transform: scale(1); opacity: 1; }
        }
        .rp-success-title {
          font-family: 'DM Serif Display', serif;
          font-size: 22px; color: #0f1117; margin-bottom: 10px;
        }
        .rp-success-desc {
          font-size: 14px; color: #6b7280; line-height: 1.65; margin-bottom: 24px;
        }

        .rp-div { height: 1px; background: #f3f4f6; margin: 20px 0; }

        .rp-back {
          display: flex; align-items: center; justify-content: center; gap: 6px;
          margin-top: 20px; font-size: 13.5px; color: #8b8fa8;
        }
        .rp-back button {
          background: none; border: none; cursor: pointer;
          font-family: 'DM Sans', sans-serif; font-size: 13.5px; font-weight: 600;
          color: #4f46e5; transition: color .18s;
        }
        .rp-back button:hover { color: #4338ca; text-decoration: underline; }

        .rp-requirements {
          background: #f9fafb; border: 1px solid #f3f4f6;
          border-radius: 8px; padding: 10px 14px;
          margin-bottom: 16px;
        }
        .rp-req-title { font-size: 11px; font-weight: 700; color: #9ca3af; margin-bottom: 6px; text-transform: uppercase; letter-spacing: 0.5px; }
        .rp-req-item {
          display: flex; align-items: center; gap: 7px;
          font-size: 12px; color: #6b7280; margin-bottom: 3px;
        }
        .rp-req-dot {
          width: 5px; height: 5px; border-radius: 50%;
          background: #d1d5db; flex-shrink: 0;
        }

        @media (max-width: 480px) {
          .rp-card { padding: 32px 24px 28px; }
        }
      `}</style>

            <div className="rp-root">
                <div className="rp-card">
                    <div className="rp-brand">Cargo<span>Rent</span></div>

                    {/* ── TOKEN ERROR ── */}
                    {tokenError ? (
                        <div className="rp-token-err">
                            <div className="rp-token-err-icon">
                                <svg width="26" height="26" viewBox="0 0 24 24" fill="none">
                                    <circle cx="12" cy="12" r="9" stroke="#ef4444" strokeWidth="1.8" />
                                    <line x1="12" y1="8" x2="12" y2="12" stroke="#ef4444" strokeWidth="2" strokeLinecap="round" />
                                    <circle cx="12" cy="16" r="1" fill="#ef4444" />
                                </svg>
                            </div>
                            <div className="rp-title" style={{ fontSize: 20 }}>Link Invalid or Expired</div>
                            <div className="rp-sub">{tokenError}</div>
                            <button
                                className="rp-btn"
                                style={{ maxWidth: 280, margin: '0 auto' }}
                                onClick={onNavigateLogin}
                            >
                                Back to Sign In
                            </button>
                        </div>
                    ) : success ? (
                        /* ── SUCCESS STATE ── */
                        <div className="rp-success">
                            <div className="rp-success-icon">
                                <svg width="30" height="30" viewBox="0 0 24 24" fill="none">
                                    <path d="M20 6L9 17l-5-5" stroke="#16a34a" strokeWidth="2.2"
                                        strokeLinecap="round" strokeLinejoin="round" />
                                </svg>
                            </div>
                            <div className="rp-success-title">Password Reset!</div>
                            <div className="rp-success-desc">
                                Your password has been updated successfully.
                                You can now sign in with your new password.
                            </div>
                            <button className="rp-btn" onClick={onNavigateLogin}>
                                Sign In Now
                            </button>
                        </div>
                    ) : (
                        /* ── FORM STATE ── */
                        <>
                            <div className="rp-icon-wrap">
                                <svg width="26" height="26" viewBox="0 0 24 24" fill="none">
                                    <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"
                                        stroke="#4f46e5" strokeWidth="1.8" fill="none" />
                                    <path d="M9 12l2 2 4-4" stroke="#4f46e5" strokeWidth="2"
                                        strokeLinecap="round" strokeLinejoin="round" />
                                </svg>
                            </div>

                            <div className="rp-title">Set new password</div>
                            <div className="rp-sub">
                                Choose a strong password you haven't used before.
                            </div>

                            {error && <div className="rp-err">{error}</div>}

                            <div className="rp-requirements">
                                <div className="rp-req-title">Requirements</div>
                                {[
                                    'At least 8 characters',
                                    'At least one uppercase letter',
                                    'At least one number',
                                ].map(r => (
                                    <div className="rp-req-item" key={r}>
                                        <div className="rp-req-dot" />
                                        {r}
                                    </div>
                                ))}
                            </div>

                            <form onSubmit={handleSubmit}>
                                <div className="rp-field">
                                    <label className="rp-lbl">New Password</label>
                                    <div className="rp-inp-wrap">
                                        <input
                                            className="rp-inp"
                                            type={showPw ? 'text' : 'password'}
                                            placeholder="Create a strong password"
                                            value={password}
                                            onChange={e => setPassword(e.target.value)}
                                            required minLength={8}
                                            autoFocus
                                        />
                                        <button type="button" className="rp-toggle"
                                            onClick={() => setShowPw(s => !s)}>
                                            {showPw ? 'Hide' : 'Show'}
                                        </button>
                                    </div>
                                    <StrengthBar password={password} />
                                </div>

                                <div className="rp-field">
                                    <label className="rp-lbl">Confirm Password</label>
                                    <div className="rp-inp-wrap">
                                        <input
                                            className={`rp-inp ${confirm && password
                                                ? password === confirm ? 'match' : 'no-match'
                                                : ''}`}
                                            type={showCf ? 'text' : 'password'}
                                            placeholder="Repeat your password"
                                            value={confirm}
                                            onChange={e => setConfirm(e.target.value)}
                                            required
                                        />
                                        <button type="button" className="rp-toggle"
                                            onClick={() => setShowCf(s => !s)}>
                                            {showCf ? 'Hide' : 'Show'}
                                        </button>
                                    </div>
                                    {confirm && password !== confirm && (
                                        <div style={{ fontSize: 12, color: '#ef4444', marginTop: 5 }}>
                                            Passwords don't match
                                        </div>
                                    )}
                                </div>

                                <button
                                    className="rp-btn"
                                    type="submit"
                                    disabled={loading || !password || !confirm || password !== confirm}
                                >
                                    {loading
                                        ? <><div className="rp-spinner" /> Resetting…</>
                                        : 'Reset Password'
                                    }
                                </button>
                            </form>

                            <div className="rp-div" />
                            <div className="rp-back">
                                <svg width="14" height="14" viewBox="0 0 24 24" fill="none"
                                    stroke="currentColor" strokeWidth="2">
                                    <polyline points="15 18 9 12 15 6" />
                                </svg>
                                <button onClick={onNavigateLogin}>Back to Sign In</button>
                            </div>
                        </>
                    )}
                </div>
            </div>
        </>
    );
}