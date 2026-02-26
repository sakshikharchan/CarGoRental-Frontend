import React, { useState, useEffect, useRef } from 'react';
import { authAPI } from '../../services/api';
import { useAuth } from '../../context/AuthContext';

const ROLES = [
  { value: 'CUSTOMER', icon: '🧑', label: 'Customer', desc: 'Rent & track bookings' },
  { value: 'VENDOR', icon: '🏢', label: 'Vendor', desc: 'Manage your fleet' },
  { value: 'DRIVER', icon: '🧑‍✈️', label: 'Driver', desc: 'Accept & complete trips' },
];

export default function RegisterPage({ onNavigateLogin, onDone }) {
  const { login } = useAuth();
  const [form, setForm] = useState({
    fullName: '', email: '', password: '', phone: '', role: 'CUSTOMER',
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [focused, setFocused] = useState('');
  const canvasRef = useRef(null);
  const rafRef = useRef(null);

  /* ── Same aurora canvas ─────────────────────────────────────────────── */
  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    const resize = () => { canvas.width = window.innerWidth; canvas.height = window.innerHeight; };
    resize();
    window.addEventListener('resize', resize);

    const orbs = [
      { cx: .12, cy: .20, r: .52, cr: '144,67,213', spd: .00026 },
      { cx: .82, cy: .15, r: .48, cr: '104,33,121', spd: .00020 },
      { cx: .90, cy: .82, r: .55, cr: '77,61,114', spd: .00017 },
      { cx: .22, cy: .88, r: .42, cr: '190,116,190', spd: .00030 },
      { cx: .58, cy: .45, r: .36, cr: '21,69,237', spd: .00019 },
      { cx: .70, cy: .62, r: .38, cr: '95,17,148', spd: .00023 },
    ];

    const draw = (ts) => {
      const W = canvas.width, H = canvas.height;
      ctx.fillStyle = '#020003';
      ctx.fillRect(0, 0, W, H);
      orbs.forEach((o, i) => {
        const px = (o.cx + Math.sin(ts * o.spd + i * 1.7) * 0.13) * W;
        const py = (o.cy + Math.cos(ts * o.spd + i * 1.2) * 0.10) * H;
        const rad = o.r * Math.max(W, H) * 0.68;
        const g = ctx.createRadialGradient(px, py, 0, px, py, rad);
        g.addColorStop(0, `rgba(${o.cr},0.52)`);
        g.addColorStop(0.45, `rgba(${o.cr},0.16)`);
        g.addColorStop(1, `rgba(${o.cr},0)`);
        ctx.fillStyle = g;
        ctx.beginPath(); ctx.arc(px, py, rad, 0, Math.PI * 2); ctx.fill();
      });
      ctx.fillStyle = 'rgba(255,255,255,0.011)';
      for (let i = 0; i < 100; i++)
        ctx.fillRect(Math.random() * W, Math.random() * H, 1, 1);
      rafRef.current = requestAnimationFrame(draw);
    };
    rafRef.current = requestAnimationFrame(draw);
    return () => { cancelAnimationFrame(rafRef.current); window.removeEventListener('resize', resize); };
  }, []);

  /* ── Register → auto login → dashboard ─────────────────────────────── */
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

      // Auto-login with same credentials
      const logRes = await authAPI.login({ email: form.email, password: form.password });
      if (logRes.success && logRes.data) {
        const { accessToken, refreshToken, role, ...userData } = logRes.data;
        login(userData, accessToken, refreshToken);
        // Go straight to correct dashboard — NOT login page
        setTimeout(() => onDone?.(role || `ROLE_${form.role}`), 500);
      } else {
        // Fallback: send to login if auto-login somehow fails
        setTimeout(() => onNavigateLogin?.(), 1400);
      }
    } catch (err) {
      setError(err.message || 'Connection error');
      setLoading(false);
    }
  };

  const set = k => e => setForm(f => ({ ...f, [k]: e.target.value }));
  const foc = k => () => setFocused(k);
  const blr = () => setFocused('');

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Syne:wght@400;500;600;700;800&family=Manrope:wght@300;400;500;600;700&display=swap');
        *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

        .rg-root {
          min-height: 100vh; width: 100%;
          display: flex; align-items: center; justify-content: center;
          position: relative; overflow: hidden;
          font-family: 'Manrope', sans-serif;
          padding: 24px 16px;
        }
        .rg-canvas { position: absolute; inset: 0; width:100%; height:100%; }

        .rg-pt {
          position: absolute; border-radius: 50%;
          background: rgba(190,116,190,0.65);
          animation: ptRise linear infinite;
          pointer-events: none;
        }
        @keyframes ptRise {
          0%   { transform: translateY(110vh) scale(0); opacity:0; }
          8%   { opacity:1; } 92% { opacity:.5; }
          100% { transform: translateY(-10vh) scale(1); opacity:0; }
        }

        /* ── Card ── */
        .rg-card {
          position: relative; z-index: 10;
          width: min(500px, 100%);
          padding: 44px 46px 38px;
          background: rgba(7,3,18,0.86);
          backdrop-filter: blur(34px);
          -webkit-backdrop-filter: blur(34px);
          border-radius: 28px;
          border: 1px solid rgba(190,116,190,0.17);
          box-shadow:
            0 0 0 0.5px rgba(190,116,190,0.1),
            0 40px 90px rgba(2,0,3,0.75),
            inset 0 1px 0 rgba(255,255,255,0.07);
          animation: cardIn .65s cubic-bezier(0.16,1,0.3,1) both;
        }
        @keyframes cardIn {
          from { opacity:0; transform: translateY(24px) scale(0.97); }
          to   { opacity:1; transform: translateY(0)    scale(1); }
        }

        /* Inner glow top-right */
        .rg-card::before {
          content:''; position:absolute; top:-60px; right:-60px;
          width:200px; height:200px; border-radius:50%;
          background: radial-gradient(circle, rgba(144,67,213,0.35) 0%, transparent 65%);
          pointer-events:none;
          animation: glwPulse 5s ease-in-out infinite;
        }
        @keyframes glwPulse {
          0%,100% { transform:scale(1); opacity:.7; }
          50%      { transform:scale(1.2); opacity:1; }
        }

        /* ── Logo ── */
        .rg-logo { display:flex; align-items:center; gap:11px; margin-bottom:28px; }
        .rg-logo-icon {
          width:42px; height:42px; border-radius:13px;
          background: linear-gradient(135deg, #9043d5, #4118a0);
          display:flex; align-items:center; justify-content:center;
          font-size:20px; flex-shrink:0;
          box-shadow: 0 0 18px rgba(144,67,213,0.6), 0 0 36px rgba(144,67,213,0.18);
        }
        .rg-brand {
          font-family:'Syne',sans-serif; font-size:18px; font-weight:800;
          color:#fff; letter-spacing:0.3px;
        }
        .rg-brand span { color:#c87bff; }
        .rg-brand-sub { font-size:10px; color:rgba(255,255,255,0.28); margin-top:1px; }

        .rg-title {
          font-family:'Syne',sans-serif; font-size:25px; font-weight:800;
          color:#ede8ff; letter-spacing:-.4px; margin-bottom:4px;
        }
        .rg-sub { font-size:13px; color:rgba(200,170,255,0.35); margin-bottom:24px; }

        /* ── Two-col row ── */
        .rg-row { display:grid; grid-template-columns:1fr 1fr; gap:12px; }

        .rg-field { margin-bottom:14px; }
        .rg-lbl {
          display:block; font-size:10.5px; font-weight:700;
          letter-spacing:1px; text-transform:uppercase;
          color:rgba(190,116,190,0.55); margin-bottom:6px;
        }
        .rg-inp {
          width:100%; padding:11px 14px;
          background:rgba(255,255,255,0.04);
          border:1.5px solid rgba(190,116,190,0.15);
          border-radius:11px; color:#ede8ff;
          font-family:'Manrope',sans-serif; font-size:13.5px;
          outline:none; transition:border-color .22s, background .22s, box-shadow .22s;
        }
        .rg-inp::placeholder { color:rgba(190,116,190,0.2); }
        .rg-inp:focus, .rg-inp.on {
          border-color:rgba(144,67,213,0.6);
          background:rgba(144,67,213,0.07);
          box-shadow:0 0 0 3px rgba(144,67,213,0.13), 0 0 16px rgba(144,67,213,0.07);
        }

        /* ── Role picker ── */
        .rg-roles { display:flex; gap:8px; }
        .rg-role {
          flex:1; padding:10px 6px; border-radius:12px; cursor:pointer;
          border:1.5px solid rgba(190,116,190,0.14);
          background:rgba(255,255,255,0.03);
          text-align:center; transition:all .22s;
          font-family:'Manrope',sans-serif;
        }
        .rg-role.active {
          border-color:rgba(144,67,213,0.65);
          background:rgba(144,67,213,0.1);
          box-shadow:0 0 0 3px rgba(144,67,213,0.12);
        }
        .rg-role-ico { font-size:20px; margin-bottom:4px; }
        .rg-role-lbl {
          font-size:11px; font-weight:700; color:rgba(220,200,255,0.65); letter-spacing:.2px;
        }
        .rg-role.active .rg-role-lbl { color:#c87bff; }
        .rg-role-dsc { font-size:9.5px; color:rgba(190,116,190,0.28); margin-top:2px; }

        /* Alerts */
        .rg-err {
          display:flex; align-items:center; gap:8px;
          background:rgba(220,38,38,0.1); border:1px solid rgba(220,38,38,0.28);
          color:#fca5a5; padding:10px 14px; border-radius:10px;
          font-size:13px; margin-bottom:14px;
        }
        .rg-ok {
          background:rgba(16,185,129,0.1); border:1px solid rgba(16,185,129,0.28);
          color:#6ee7b7; padding:10px 14px; border-radius:10px;
          font-size:13px; margin-bottom:14px; font-weight:500;
        }

        /* ── Button ── */
        .rg-btn {
          width:100%; padding:13px;
          background: linear-gradient(135deg, #9043d5 0%, #5119b0 55%, #4d3f72 100%);
          color:#fff; border:none; border-radius:12px;
          font-family:'Syne',sans-serif; font-size:15px; font-weight:700;
          cursor:pointer; margin-top:6px;
          box-shadow:0 8px 28px rgba(144,67,213,0.42);
          transition:box-shadow .28s, background .28s;
          position:relative; overflow:hidden;
        }
        .rg-btn::after {
          content:''; position:absolute; inset:0;
          background:linear-gradient(180deg,rgba(255,255,255,0.1) 0%,transparent 60%);
          border-radius:inherit; pointer-events:none;
        }
        .rg-btn::before {
          content:''; position:absolute;
          top:0; left:-100%; width:60%; height:100%;
          background:linear-gradient(90deg, transparent, rgba(255,255,255,0.14), transparent);
          transform:skewX(-20deg); transition:left .55s;
        }
        .rg-btn:hover:not(:disabled)::before { left:160%; }
        .rg-btn:hover:not(:disabled) {
          box-shadow:0 12px 36px rgba(144,67,213,0.6);
          background:linear-gradient(135deg,#a050e5 0%,#6028c5 55%,#5a4a82 100%);
        }
        .rg-btn:disabled { opacity:.48; cursor:not-allowed; }

        .rg-sw {
          text-align:center; margin-top:18px;
          font-size:13px; color:rgba(190,116,190,0.35);
        }
        .rg-sw button {
          background:none; border:none; cursor:pointer;
          font-family:'Manrope',sans-serif; font-size:13px; font-weight:700;
          color:#c87bff; transition:color .2s;
        }
        .rg-sw button:hover { color:#d89bff; text-decoration:underline; }

        @media (max-width:500px) {
          .rg-card { padding:32px 22px 28px; }
          .rg-row  { grid-template-columns:1fr; }
          .rg-roles { flex-direction:column; }
        }
      `}</style>

      <div className="rg-root">
        <canvas className="rg-canvas" ref={canvasRef} />

        {/* Particles */}
        {Array.from({ length: 18 }).map((_, i) => (
          <div key={i} className="rg-pt" style={{
            width: `${2 + Math.random() * 3}px`,
            height: `${2 + Math.random() * 3}px`,
            left: `${Math.random() * 100}%`,
            animationDuration: `${14 + Math.random() * 12}s`,
            animationDelay: `${Math.random() * 20}s`,
          }} />
        ))}

        <div className="rg-card">
          {/* Logo */}
          <div className="rg-logo">
            <div className="rg-logo-icon">🚘</div>
            <div>
              <div className="rg-brand">CARGO<span>RENT</span></div>
              <div className="rg-brand-sub">Fleet Management Platform</div>
            </div>
          </div>

          <div className="rg-title">Create account</div>
          <div className="rg-sub">Join in 30 seconds — no credit card needed</div>

          {error && <div className="rg-err">⚠️ {error}</div>}
          {success && <div className="rg-ok">✅ {success}</div>}

          <form onSubmit={handleSubmit}>
            <div className="rg-row">
              <div className="rg-field">
                <label className="rg-lbl">Full Name</label>
                <input className={`rg-inp${focused === 'name' ? ' on' : ''}`}
                  placeholder="John Smith" value={form.fullName} onChange={set('fullName')}
                  onFocus={foc('name')} onBlur={blr} required />
              </div>
              <div className="rg-field">
                <label className="rg-lbl">Phone</label>
                <input className={`rg-inp${focused === 'ph' ? ' on' : ''}`}
                  placeholder="+91 98765 43210" value={form.phone} onChange={set('phone')}
                  onFocus={foc('ph')} onBlur={blr} />
              </div>
            </div>

            <div className="rg-field">
              <label className="rg-lbl">Email Address</label>
              <input className={`rg-inp${focused === 'em' ? ' on' : ''}`}
                type="email" placeholder="you@company.com"
                value={form.email} onChange={set('email')}
                onFocus={foc('em')} onBlur={blr} required />
            </div>

            <div className="rg-field">
              <label className="rg-lbl">Password</label>
              <input className={`rg-inp${focused === 'pw' ? ' on' : ''}`}
                type="password" placeholder="Min. 8 characters"
                value={form.password} onChange={set('password')}
                onFocus={foc('pw')} onBlur={blr} required minLength={8} />
            </div>

            <div className="rg-field" style={{ marginBottom: 20 }}>
              <label className="rg-lbl">Account Type</label>
              <div className="rg-roles">
                {ROLES.map(r => (
                  <button key={r.value} type="button"
                    className={`rg-role${form.role === r.value ? ' active' : ''}`}
                    onClick={() => setForm(f => ({ ...f, role: r.value }))}>
                    <div className="rg-role-ico">{r.icon}</div>
                    <div className="rg-role-lbl">{r.label}</div>
                    <div className="rg-role-dsc">{r.desc}</div>
                  </button>
                ))}
              </div>
            </div>

            <button className="rg-btn" type="submit" disabled={loading || !!success}>
              {loading ? 'Creating account…' : success ? 'Redirecting…' : 'Create Account →'}
            </button>
          </form>

          <div className="rg-sw">
            Already have an account? <button onClick={onNavigateLogin}>Sign in</button>
          </div>
        </div>
      </div>
    </>
  );
}