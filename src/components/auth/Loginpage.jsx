// import React, { useState, useEffect, useRef } from 'react';
// import { authAPI } from '../../services/api';
// import { useAuth } from '../../context/AuthContext';

// export default function LoginPage({ onDone, onNavigateRegister }) {
//   const { login } = useAuth();
//   const [email, setEmail] = useState('');
//   const [password, setPassword] = useState('');
//   const [loading, setLoading] = useState(false);
//   const [error, setError] = useState('');
//   const [showPw, setShowPw] = useState(false);
//   const [focused, setFocused] = useState('');
//   const canvasRef = useRef(null);
//   const rafRef = useRef(null);

//   /* ── Mesh-gradient canvas ───────────────────────────────────────────── */
//   useEffect(() => {
//     const canvas = canvasRef.current;
//     const ctx = canvas.getContext('2d');

//     const resize = () => {
//       canvas.width = window.innerWidth;
//       canvas.height = window.innerHeight;
//     };
//     resize();
//     window.addEventListener('resize', resize);

//     const orbs = [
//       { cx: 0.18, cy: 0.22, r: 0.55, cr: '144,67,213', spd: 0.00028 },
//       { cx: 0.80, cy: 0.18, r: 0.50, cr: '104,33,121', spd: 0.00022 },
//       { cx: 0.88, cy: 0.80, r: 0.58, cr: '77,61,114', spd: 0.00018 },
//       { cx: 0.25, cy: 0.85, r: 0.45, cr: '190,116,190', spd: 0.00032 },
//       { cx: 0.55, cy: 0.48, r: 0.38, cr: '21,69,237', spd: 0.00020 },
//       { cx: 0.68, cy: 0.65, r: 0.40, cr: '95,17,148', spd: 0.00025 },
//     ];

//     let t = 0;
//     const draw = (ts) => {
//       t = ts;
//       const W = canvas.width, H = canvas.height;
//       ctx.fillStyle = '#020003';
//       ctx.fillRect(0, 0, W, H);
//       orbs.forEach((o, i) => {
//         const px = (o.cx + Math.sin(t * o.spd + i * 1.7) * 0.14) * W;
//         const py = (o.cy + Math.cos(t * o.spd + i * 1.2) * 0.11) * H;
//         const rad = o.r * Math.max(W, H) * 0.7;
//         const g = ctx.createRadialGradient(px, py, 0, px, py, rad);
//         g.addColorStop(0, `rgba(${o.cr},0.55)`);
//         g.addColorStop(0.45, `rgba(${o.cr},0.18)`);
//         g.addColorStop(1, `rgba(${o.cr},0)`);
//         ctx.fillStyle = g;
//         ctx.beginPath();
//         ctx.arc(px, py, rad, 0, Math.PI * 2);
//         ctx.fill();
//       });
//       ctx.fillStyle = 'rgba(255,255,255,0.012)';
//       for (let i = 0; i < 120; i++) {
//         ctx.fillRect(Math.random() * W, Math.random() * H, 1, 1);
//       }
//       rafRef.current = requestAnimationFrame(draw);
//     };

//     rafRef.current = requestAnimationFrame(draw);
//     return () => {
//       cancelAnimationFrame(rafRef.current);
//       window.removeEventListener('resize', resize);
//     };
//   }, []);

//   /* ── Normalize role from backend ─────────────────────────────────────── */
//   // Backend DB has both "VENDOR" (role_id 1-4) and "ROLE_VENDOR" (role_id 5-8).
//   // This ensures the frontend always works with the ROLE_ prefix format.
//   const normalizeRole = (role) => {
//     if (!role) return 'ROLE_CUSTOMER';
//     const r = String(role).toUpperCase().trim();
//     if (r.startsWith('ROLE_')) return r;
//     return `ROLE_${r}`;
//   };

//   /* ── Auth ───────────────────────────────────────────────────────────── */
//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     setLoading(true);
//     setError('');
//     try {
//       const res = await authAPI.login({ email, password });
//       if (res.success && res.data) {
//         const { accessToken, refreshToken, ...rest } = res.data;

//         // ✅ FIX: Keep role inside userData, normalize it so both
//         //    "VENDOR" and "ROLE_VENDOR" from DB both work correctly.
//         const normalizedRole = normalizeRole(rest.role);
//         const userData = { ...rest, role: normalizedRole };

//         login(userData, accessToken, refreshToken);
//         onDone?.(normalizedRole);
//       } else {
//         setError(res.message || 'Login failed');
//       }
//     } catch (err) {
//       setError(err.message || 'Connection error');
//     } finally {
//       setLoading(false);
//     }
//   };

//   return (
//     <>
//       <style>{`
//         @import url('https://fonts.googleapis.com/css2?family=Syne:wght@400;500;600;700;800&family=Manrope:wght@300;400;500;600;700&display=swap');
//         *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

//         .lg-root {
//           min-height: 100vh; width: 100%;
//           display: flex; align-items: center; justify-content: center;
//           position: relative; overflow: hidden;
//           font-family: 'Manrope', sans-serif;
//         }
//         .lg-canvas { position: absolute; inset: 0; width:100%; height:100%; }
//         .lg-orb {
//           position: absolute; border-radius: 50%;
//           filter: blur(70px); pointer-events: none;
//           animation: orbDrift ease-in-out infinite alternate;
//         }
//         @keyframes orbDrift {
//           from { transform: translate(0,0) scale(1);   opacity:.7; }
//           to   { transform: translate(30px,-24px) scale(1.1); opacity:1; }
//         }
//         .lg-pt {
//           position: absolute; border-radius: 50%;
//           background: rgba(190,116,190,0.7);
//           animation: ptRise linear infinite;
//           pointer-events: none;
//         }
//         @keyframes ptRise {
//           0%   { transform: translateY(110vh) scale(0); opacity:0; }
//           8%   { opacity:1; }
//           92%  { opacity:.5; }
//           100% { transform: translateY(-10vh) scale(1); opacity:0; }
//         }
//         .lg-wrap {
//           position: relative; z-index: 10;
//           display: flex;
//           width: min(700px, calc(100vw - 32px));
//           min-height: 590px;
//           border-radius: 30px; overflow: hidden;
//           box-shadow:
//             0 0 0 1px rgba(190,116,190,0.18),
//             0 40px 100px rgba(2,0,3,0.75),
//             inset 0 1px 0 rgba(255,255,255,0.08);
//           animation: cardIn 0.7s cubic-bezier(0.16,1,0.3,1) both;
//         }
//         @keyframes cardIn {
//           from { opacity:0; transform: translateY(28px) scale(0.97); }
//           to   { opacity:1; transform: translateY(0)    scale(1); }
//         }
//         .lg-left {
//           width: 320px; flex-shrink: 0;
//           padding: 52px 38px;
//           background: linear-gradient(160deg,
//             rgba(104,33,121,0.85) 0%,
//             rgba(77,61,114,0.9) 45%,
//             rgba(2,0,3,0.92) 100%);
//           backdrop-filter: blur(20px);
//           -webkit-backdrop-filter: blur(20px);
//           border-right: 1px solid rgba(190,116,190,0.15);
//           display: flex; flex-direction: column; justify-content: space-between;
//           position: relative; overflow: hidden;
//         }
//         .lg-left::before {
//           content:'';
//           position: absolute; top:-80px; right:-80px;
//           width: 260px; height: 260px; border-radius: 50%;
//           background: radial-gradient(circle, rgba(144,67,213,0.5) 0%, transparent 65%);
//           animation: orbDrift 5s ease-in-out infinite alternate;
//         }
//         .lg-left::after {
//           content:'';
//           position: absolute; bottom:-60px; left:-50px;
//           width: 200px; height: 200px; border-radius: 50%;
//           background: radial-gradient(circle, rgba(21,69,237,0.35) 0%, transparent 65%);
//           animation: orbDrift 7s ease-in-out 2s infinite alternate-reverse;
//         }
//         .lg-logo {
//           display: flex; align-items: center; gap: 11px;
//           margin-bottom: 44px; position: relative; z-index:1;
//         }
//         .lg-logo-icon {
//           width: 44px; height: 44px; border-radius: 13px;
//           background: linear-gradient(135deg, #9043d5, #4118a0);
//           display: flex; align-items: center; justify-content: center;
//           font-size: 21px; flex-shrink:0;
//           box-shadow: 0 0 20px rgba(144,67,213,0.65), 0 0 40px rgba(144,67,213,0.2);
//         }
//         .lg-brand-name {
//           font-family: 'Syne', sans-serif;
//           font-size: 19px; font-weight: 800; color: #fff; letter-spacing: 0.3px;
//         }
//         .lg-brand-name span { color: #c87bff; }
//         .lg-brand-sub { font-size: 10.5px; color: rgba(255,255,255,0.32); margin-top: 2px; letter-spacing: 0.3px; }
//         .lg-tagline {
//           font-family: 'Syne', sans-serif;
//           font-size: 36px; font-weight: 800;
//           line-height: 1.12; color: #fff;
//           letter-spacing: -0.5px;
//           position: relative; z-index:1;
//         }
//         .lg-tagline span { color: #be74be; }
//         .lg-feats { position: relative; z-index:1; }
//         .lg-feat {
//           display: flex; align-items: center; gap: 10px;
//           color: rgba(255,255,255,0.38); font-size: 12px; margin-top: 14px;
//         }
//         .lg-feat-pip {
//           width: 5px; height: 5px; border-radius: 50%; flex-shrink:0;
//           background: linear-gradient(135deg, #9043d5, #be74be);
//           box-shadow: 0 0 7px rgba(144,67,213,0.9);
//         }
//         .lg-right {
//           flex: 1;
//           padding: 52px 48px;
//           background: rgba(7,3,18,0.88);
//           backdrop-filter: blur(32px);
//           -webkit-backdrop-filter: blur(32px);
//           display: flex; flex-direction: column; justify-content: center;
//         }
//         .lg-title {
//           font-family: 'Syne', sans-serif;
//           font-size: 28px; font-weight: 800; color: #ede8ff;
//           letter-spacing: -0.4px; margin-bottom: 5px;
//         }
//         .lg-sub { font-size: 13px; color: rgba(200,170,255,0.38); margin-bottom: 30px; }
//         .lg-field { margin-bottom: 17px; }
//         .lg-lbl {
//           display: block; font-size: 10.5px; font-weight: 700;
//           letter-spacing: 1.1px; text-transform: uppercase;
//           color: rgba(190,116,190,0.6); margin-bottom: 7px;
//         }
//         .lg-inp-wrap { position: relative; }
//         .lg-inp {
//           width: 100%; padding: 13px 16px;
//           background: rgba(255,255,255,0.04);
//           border: 1.5px solid rgba(190,116,190,0.16);
//           border-radius: 12px; color: #ede8ff;
//           font-family: 'Manrope', sans-serif; font-size: 14px;
//           outline: none; transition: border-color .22s, background .22s, box-shadow .22s;
//         }
//         .lg-inp::placeholder { color: rgba(190,116,190,0.22); }
//         .lg-inp:focus, .lg-inp.on {
//           border-color: rgba(144,67,213,0.65);
//           background: rgba(144,67,213,0.07);
//           box-shadow: 0 0 0 3px rgba(144,67,213,0.14), 0 0 18px rgba(144,67,213,0.08);
//         }
//         .lg-eye {
//           position: absolute; right: 13px; top: 50%; transform: translateY(-50%);
//           background: none; border: none; cursor: pointer; padding: 4px;
//           font-size: 15px; color: rgba(190,116,190,0.3); transition: color .2s;
//         }
//         .lg-eye:hover { color: rgba(190,116,190,.75); }
//         .lg-err {
//           display: flex; align-items: center; gap: 8px;
//           background: rgba(220,38,38,0.1); border: 1px solid rgba(220,38,38,0.28);
//           color: #fca5a5; padding: 11px 14px; border-radius: 10px;
//           font-size: 13px; margin-bottom: 17px;
//         }
//         .lg-btn {
//           width: 100%; padding: 13.5px;
//           background: linear-gradient(135deg, #9043d5 0%, #5119b0 55%, #4d3f72 100%);
//           color: #fff; border: none; border-radius: 12px;
//           font-family: 'Syne', sans-serif; font-size: 15px; font-weight: 700;
//           cursor: pointer; letter-spacing: 0.2px; margin-top: 6px;
//           box-shadow: 0 8px 28px rgba(144,67,213,0.45);
//           transition: box-shadow .28s, background .28s;
//           position: relative; overflow: hidden;
//         }
//         .lg-btn::after {
//           content: '';
//           position: absolute; inset: 0;
//           background: linear-gradient(180deg, rgba(255,255,255,0.1) 0%, transparent 60%);
//           border-radius: inherit; pointer-events:none;
//         }
//         .lg-btn::before {
//           content: ''; position: absolute;
//           top: 0; left: -100%; width: 60%; height: 100%;
//           background: linear-gradient(90deg, transparent, rgba(255,255,255,0.14), transparent);
//           transform: skewX(-20deg); transition: left .55s;
//         }
//         .lg-btn:hover:not(:disabled)::before { left: 160%; }
//         .lg-btn:hover:not(:disabled) {
//           box-shadow: 0 12px 36px rgba(144,67,213,0.62);
//           background: linear-gradient(135deg, #a050e5 0%, #6028c5 55%, #5a4a82 100%);
//         }
//         .lg-btn:disabled { opacity: .48; cursor: not-allowed; }
//         .lg-div {
//           display: flex; align-items: center; gap: 12px;
//           margin: 22px 0; color: rgba(190,116,190,0.22); font-size: 10.5px; letter-spacing: 1px;
//         }
//         .lg-div::before, .lg-div::after {
//           content:''; flex:1; height:1px;
//           background: linear-gradient(90deg, transparent, rgba(190,116,190,0.18), transparent);
//         }
//         .lg-sw { text-align: center; font-size: 13px; color: rgba(190,116,190,0.38); }
//         .lg-sw button {
//           background: none; border: none; cursor: pointer;
//           font-family: 'Manrope', sans-serif;
//           font-size: 13px; font-weight: 700; color: #c87bff;
//           transition: color .2s;
//         }
//         .lg-sw button:hover { color: #d89bff; text-decoration: underline; }
//         @media (max-width: 680px) {
//           .lg-left { display: none; }
//           .lg-wrap  { width: calc(100vw - 32px); min-height: unset; }
//           .lg-right { padding: 36px 26px; }
//         }
//       `}</style>

//       <div className="lg-root">
//         <canvas className="lg-canvas" ref={canvasRef} />

//         {Array.from({ length: 20 }).map((_, i) => (
//           <div key={i} className="lg-pt" style={{
//             width: `${2 + Math.random() * 3}px`,
//             height: `${2 + Math.random() * 3}px`,
//             left: `${Math.random() * 100}%`,
//             animationDuration: `${14 + Math.random() * 12}s`,
//             animationDelay: `${Math.random() * 20}s`,
//           }} />
//         ))}

//         <div className="lg-wrap">
//           <div className="lg-left">
//             <div>
//               <div className="lg-logo">
//                 <div className="lg-logo-icon">🚘</div>
//                 <div>
//                   <div className="lg-brand-name">CARGO<span>RENT</span></div>
//                   <div className="lg-brand-sub">Fleet Management Platform</div>
//                 </div>
//               </div>
//               <div className="lg-tagline">
//                 Drive<br />the <span>future</span><br />of fleet.
//               </div>
//             </div>
//             <div className="lg-feats">
//               {[
//                 'AI-based trust scoring',
//                 'Multi-vendor fleet control',
//                 'Zero hidden charges',
//                 'Real-time booking tracking',
//               ].map(f => (
//                 <div className="lg-feat" key={f}>
//                   <div className="lg-feat-pip" />
//                   {f}
//                 </div>
//               ))}
//             </div>
//           </div>

//           <div className="lg-right">
//             <div className="lg-title">Welcome back</div>
//             <div className="lg-sub">Sign in to your CargoRent account</div>

//             {error && <div className="lg-err">⚠️ {error}</div>}

//             <form onSubmit={handleSubmit}>
//               <div className="lg-field">
//                 <label className="lg-lbl">Email Address</label>
//                 <input
//                   className={`lg-inp${focused === 'email' ? ' on' : ''}`}
//                   type="email" placeholder="you@company.com"
//                   value={email} onChange={e => setEmail(e.target.value)}
//                   onFocus={() => setFocused('email')} onBlur={() => setFocused('')}
//                   required autoFocus
//                 />
//               </div>

//               <div className="lg-field">
//                 <label className="lg-lbl">Password</label>
//                 <div className="lg-inp-wrap">
//                   <input
//                     className={`lg-inp${focused === 'pw' ? ' on' : ''}`}
//                     type={showPw ? 'text' : 'password'}
//                     placeholder="Enter your password"
//                     value={password} onChange={e => setPassword(e.target.value)}
//                     onFocus={() => setFocused('pw')} onBlur={() => setFocused('')}
//                     required style={{ paddingRight: 44 }}
//                   />
//                   <button type="button" className="lg-eye" onClick={() => setShowPw(s => !s)}>
//                     {showPw ? '🙈' : '👁'}
//                   </button>
//                 </div>
//               </div>

//               <button className="lg-btn" type="submit" disabled={loading}>
//                 {loading ? 'Signing in…' : 'Sign In →'}
//               </button>
//             </form>

//             <div className="lg-div">or</div>

//             <div className="lg-sw">
//               Don't have an account?{' '}
//               <button onClick={onNavigateRegister}>Create account</button>
//             </div>
//           </div>
//         </div>
//       </div>
//     </>
//   );
// }

import React, { useState, useEffect, useRef } from 'react';
import { authAPI } from '../../services/api';
import { useAuth } from '../../context/AuthContext';

export default function LoginPage({ onDone, onNavigateRegister }) {
  const { login } = useAuth();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [showPw, setShowPw] = useState(false);
  const [focused, setFocused] = useState('');
  const canvasRef = useRef(null);
  const rafRef = useRef(null);

  /* ── Mesh-gradient canvas ─────────────────────────────────────────── */
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener('resize', resize);

    const orbs = [
      { cx: 0.18, cy: 0.22, r: 0.55, cr: '144,67,213', spd: 0.00028 },
      { cx: 0.80, cy: 0.18, r: 0.50, cr: '104,33,121', spd: 0.00022 },
      { cx: 0.88, cy: 0.80, r: 0.58, cr: '77,61,114', spd: 0.00018 },
      { cx: 0.25, cy: 0.85, r: 0.45, cr: '190,116,190', spd: 0.00032 },
      { cx: 0.55, cy: 0.48, r: 0.38, cr: '21,69,237', spd: 0.00020 },
      { cx: 0.68, cy: 0.65, r: 0.40, cr: '95,17,148', spd: 0.00025 },
    ];

    const draw = (ts) => {
      const W = canvas.width, H = canvas.height;
      ctx.fillStyle = '#020003';
      ctx.fillRect(0, 0, W, H);
      orbs.forEach((o, i) => {
        const px = (o.cx + Math.sin(ts * o.spd + i * 1.7) * 0.14) * W;
        const py = (o.cy + Math.cos(ts * o.spd + i * 1.2) * 0.11) * H;
        const rad = o.r * Math.max(W, H) * 0.7;
        const g = ctx.createRadialGradient(px, py, 0, px, py, rad);
        g.addColorStop(0, `rgba(${o.cr},0.55)`);
        g.addColorStop(0.45, `rgba(${o.cr},0.18)`);
        g.addColorStop(1, `rgba(${o.cr},0)`);
        ctx.fillStyle = g;
        ctx.beginPath();
        ctx.arc(px, py, rad, 0, Math.PI * 2);
        ctx.fill();
      });
      ctx.fillStyle = 'rgba(255,255,255,0.012)';
      for (let i = 0; i < 120; i++) {
        ctx.fillRect(Math.random() * W, Math.random() * H, 1, 1);
      }
      rafRef.current = requestAnimationFrame(draw);
    };
    rafRef.current = requestAnimationFrame(draw);

    return () => {
      cancelAnimationFrame(rafRef.current);
      window.removeEventListener('resize', resize);
    };
  }, []);

  /* ── Role normalizer ─────────────────────────────────────────────── */
  const normalizeRole = (role) => {
    if (!role) return 'ROLE_CUSTOMER';
    const r = String(role).toUpperCase().trim();
    return r.startsWith('ROLE_') ? r : `ROLE_${r}`;
  };

  /* ══════════════════════════════════════════════════════════════════
     FIXED handleSubmit — handles every possible backend response shape
     ══════════════════════════════════════════════════════════════════ */
  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      const res = await authAPI.login({ email, password });

      // ── STEP 1: Log the raw response so you can see what backend returns ──
      console.log('🔍 LOGIN RAW RESPONSE:', JSON.stringify(res, null, 2));

      // ── STEP 2: Handle explicit backend error ─────────────────────────────
      // Backend returned { success: false, message: "Bad credentials" }
      if (res && res.success === false) {
        setError(res.message || 'Login failed. Please check your credentials.');
        return;
      }

      // ── STEP 3: Unwrap payload ─────────────────────────────────────────────
      // Shape A (your backend): { success: true, message: "...", data: { accessToken, role, ... } }
      // Shape B (flat):         { accessToken, role, ... }
      let payload = null;

      if (res && res.data && typeof res.data === 'object' && res.data.accessToken) {
        // ✅ Shape A — wrapped response (this is what YOUR AuthController returns)
        payload = res.data;
      } else if (res && res.accessToken) {
        // ✅ Shape B — flat response
        payload = res;
      } else {
        // ❌ Neither shape has an accessToken — something went wrong
        console.error('❌ No accessToken found in response:', res);
        setError(
          res?.message ||
          res?.data?.message ||
          'Login failed — server did not return an access token. Check console for details.'
        );
        return;
      }

      // ── STEP 4: Validate required fields ──────────────────────────────────
      if (!payload.accessToken) {
        setError('Login failed — missing access token in server response.');
        return;
      }

      // ── STEP 5: Build user data & call login() ─────────────────────────────
      const { accessToken, refreshToken, ...rest } = payload;
      const normalizedRole = normalizeRole(rest.role);
      const userData = {
        ...rest,
        role: normalizedRole,
        // Ensure these key fields always exist on the userData object
        email: rest.email || email,  // fallback to form email if not in response
        fullName: rest.fullName || rest.full_name || '',
        userId: rest.userId || rest.id || null,
      };

      console.log('✅ Login success — userData:', userData, '| role:', normalizedRole);

      // Save token + user to context/localStorage
      login(userData, accessToken, refreshToken ?? null);

      // Navigate based on role
      onDone?.(normalizedRole);

    } catch (err) {
      // Network error, CORS error, or JSON parse error
      console.error('❌ Login exception:', err);

      if (err.message?.includes('Failed to fetch')) {
        setError('Cannot connect to server. Make sure the backend is running on port 8080.');
      } else if (err.message?.includes('401') || err.message?.includes('Unauthorized')) {
        setError('Invalid email or password.');
      } else {
        setError(err.message || 'Connection error. Please try again.');
      }
    } finally {
      setLoading(false);
    }
  };

  /* ── Render ─────────────────────────────────────────────────────── */
  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Syne:wght@400;500;600;700;800&family=Manrope:wght@300;400;500;600;700&display=swap');
        *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

        .lg-root {
          min-height: 100vh; width: 100%;
          display: flex; align-items: center; justify-content: center;
          position: relative; overflow: hidden;
          font-family: 'Manrope', sans-serif;
        }
        .lg-canvas { position: absolute; inset: 0; width:100%; height:100%; }
        .lg-pt {
          position: absolute; border-radius: 50%;
          background: rgba(190,116,190,0.7);
          animation: ptRise linear infinite;
          pointer-events: none;
        }
        @keyframes orbDrift {
          from { transform: translate(0,0) scale(1);          opacity:.7; }
          to   { transform: translate(30px,-24px) scale(1.1); opacity:1;  }
        }
        @keyframes ptRise {
          0%   { transform: translateY(110vh) scale(0); opacity:0; }
          8%   { opacity:1; }
          92%  { opacity:.5; }
          100% { transform: translateY(-10vh) scale(1); opacity:0; }
        }
        .lg-wrap {
          position: relative; z-index: 10;
          display: flex;
          width: min(700px, calc(100vw - 32px));
          min-height: 590px;
          border-radius: 30px; overflow: hidden;
          box-shadow:
            0 0 0 1px rgba(190,116,190,0.18),
            0 40px 100px rgba(2,0,3,0.75),
            inset 0 1px 0 rgba(255,255,255,0.08);
          animation: cardIn 0.7s cubic-bezier(0.16,1,0.3,1) both;
        }
        @keyframes cardIn {
          from { opacity:0; transform: translateY(28px) scale(0.97); }
          to   { opacity:1; transform: translateY(0)    scale(1);    }
        }
        .lg-left {
          width: 320px; flex-shrink: 0;
          padding: 52px 38px;
          background: linear-gradient(160deg,
            rgba(104,33,121,0.85) 0%,
            rgba(77,61,114,0.9)  45%,
            rgba(2,0,3,0.92)     100%);
          backdrop-filter: blur(20px);
          -webkit-backdrop-filter: blur(20px);
          border-right: 1px solid rgba(190,116,190,0.15);
          display: flex; flex-direction: column; justify-content: space-between;
          position: relative; overflow: hidden;
        }
        .lg-left::before {
          content:''; position: absolute; top:-80px; right:-80px;
          width:260px; height:260px; border-radius:50%;
          background: radial-gradient(circle, rgba(144,67,213,0.5) 0%, transparent 65%);
          animation: orbDrift 5s ease-in-out infinite alternate;
        }
        .lg-left::after {
          content:''; position: absolute; bottom:-60px; left:-50px;
          width:200px; height:200px; border-radius:50%;
          background: radial-gradient(circle, rgba(21,69,237,0.35) 0%, transparent 65%);
          animation: orbDrift 7s ease-in-out 2s infinite alternate-reverse;
        }
        .lg-logo { display:flex; align-items:center; gap:11px; margin-bottom:44px; position:relative; z-index:1; }
        .lg-logo-icon {
          width:44px; height:44px; border-radius:13px;
          background: linear-gradient(135deg, #9043d5, #4118a0);
          display:flex; align-items:center; justify-content:center;
          font-size:21px; flex-shrink:0;
          box-shadow: 0 0 20px rgba(144,67,213,0.65), 0 0 40px rgba(144,67,213,0.2);
        }
        .lg-brand-name { font-family:'Syne',sans-serif; font-size:19px; font-weight:800; color:#fff; letter-spacing:0.3px; }
        .lg-brand-name span { color:#c87bff; }
        .lg-brand-sub  { font-size:10.5px; color:rgba(255,255,255,0.32); margin-top:2px; letter-spacing:0.3px; }
        .lg-tagline {
          font-family:'Syne',sans-serif; font-size:36px; font-weight:800;
          line-height:1.12; color:#fff; letter-spacing:-0.5px; position:relative; z-index:1;
        }
        .lg-tagline span { color:#be74be; }
        .lg-feats { position:relative; z-index:1; }
        .lg-feat  { display:flex; align-items:center; gap:10px; color:rgba(255,255,255,0.38); font-size:12px; margin-top:14px; }
        .lg-feat-pip {
          width:5px; height:5px; border-radius:50%; flex-shrink:0;
          background: linear-gradient(135deg,#9043d5,#be74be);
          box-shadow: 0 0 7px rgba(144,67,213,0.9);
        }
        .lg-right {
          flex:1; padding:52px 48px;
          background: rgba(7,3,18,0.88);
          backdrop-filter: blur(32px); -webkit-backdrop-filter: blur(32px);
          display:flex; flex-direction:column; justify-content:center;
        }
        .lg-title { font-family:'Syne',sans-serif; font-size:28px; font-weight:800; color:#ede8ff; letter-spacing:-0.4px; margin-bottom:5px; }
        .lg-sub   { font-size:13px; color:rgba(200,170,255,0.38); margin-bottom:30px; }
        .lg-field { margin-bottom:17px; }
        .lg-lbl   { display:block; font-size:10.5px; font-weight:700; letter-spacing:1.1px; text-transform:uppercase; color:rgba(190,116,190,0.6); margin-bottom:7px; }
        .lg-inp-wrap { position:relative; }
        .lg-inp {
          width:100%; padding:13px 16px;
          background:rgba(255,255,255,0.04); border:1.5px solid rgba(190,116,190,0.16);
          border-radius:12px; color:#ede8ff;
          font-family:'Manrope',sans-serif; font-size:14px;
          outline:none; transition:border-color .22s,background .22s,box-shadow .22s;
        }
        .lg-inp::placeholder { color:rgba(190,116,190,0.22); }
        .lg-inp:focus, .lg-inp.on {
          border-color:rgba(144,67,213,0.65); background:rgba(144,67,213,0.07);
          box-shadow:0 0 0 3px rgba(144,67,213,0.14),0 0 18px rgba(144,67,213,0.08);
        }
        .lg-eye {
          position:absolute; right:13px; top:50%; transform:translateY(-50%);
          background:none; border:none; cursor:pointer; padding:4px;
          font-size:15px; color:rgba(190,116,190,0.3); transition:color .2s;
        }
        .lg-eye:hover { color:rgba(190,116,190,.75); }
        .lg-err {
          display:flex; align-items:center; gap:8px;
          background:rgba(220,38,38,0.1); border:1px solid rgba(220,38,38,0.28);
          color:#fca5a5; padding:11px 14px; border-radius:10px;
          font-size:13px; margin-bottom:17px; line-height:1.4;
        }
        .lg-btn {
          width:100%; padding:13.5px;
          background:linear-gradient(135deg,#9043d5 0%,#5119b0 55%,#4d3f72 100%);
          color:#fff; border:none; border-radius:12px;
          font-family:'Syne',sans-serif; font-size:15px; font-weight:700;
          cursor:pointer; letter-spacing:0.2px; margin-top:6px;
          box-shadow:0 8px 28px rgba(144,67,213,0.45);
          transition:box-shadow .28s,background .28s;
          position:relative; overflow:hidden;
        }
        .lg-btn::after  { content:''; position:absolute; inset:0; background:linear-gradient(180deg,rgba(255,255,255,0.1) 0%,transparent 60%); border-radius:inherit; pointer-events:none; }
        .lg-btn::before { content:''; position:absolute; top:0; left:-100%; width:60%; height:100%; background:linear-gradient(90deg,transparent,rgba(255,255,255,0.14),transparent); transform:skewX(-20deg); transition:left .55s; }
        .lg-btn:hover:not(:disabled)::before { left:160%; }
        .lg-btn:hover:not(:disabled) { box-shadow:0 12px 36px rgba(144,67,213,0.62); background:linear-gradient(135deg,#a050e5 0%,#6028c5 55%,#5a4a82 100%); }
        .lg-btn:disabled { opacity:.48; cursor:not-allowed; }
        .lg-div { display:flex; align-items:center; gap:12px; margin:22px 0; color:rgba(190,116,190,0.22); font-size:10.5px; letter-spacing:1px; }
        .lg-div::before,.lg-div::after { content:''; flex:1; height:1px; background:linear-gradient(90deg,transparent,rgba(190,116,190,0.18),transparent); }
        .lg-sw { text-align:center; font-size:13px; color:rgba(190,116,190,0.38); }
        .lg-sw button { background:none; border:none; cursor:pointer; font-family:'Manrope',sans-serif; font-size:13px; font-weight:700; color:#c87bff; transition:color .2s; }
        .lg-sw button:hover { color:#d89bff; text-decoration:underline; }
        @media (max-width:680px) {
          .lg-left { display:none; }
          .lg-wrap  { width:calc(100vw - 32px); min-height:unset; }
          .lg-right { padding:36px 26px; }
        }
      `}</style>

      <div className="lg-root">
        <canvas className="lg-canvas" ref={canvasRef} />

        {Array.from({ length: 20 }).map((_, i) => (
          <div key={i} className="lg-pt" style={{
            width: `${2 + Math.random() * 3}px`,
            height: `${2 + Math.random() * 3}px`,
            left: `${Math.random() * 100}%`,
            animationDuration: `${14 + Math.random() * 12}s`,
            animationDelay: `${Math.random() * 20}s`,
          }} />
        ))}

        <div className="lg-wrap">
          {/* ── Left branding panel ───────────────────────────────── */}
          <div className="lg-left">
            <div>
              <div className="lg-logo">
                <div className="lg-logo-icon">🚘</div>
                <div>
                  <div className="lg-brand-name">CARGO<span>RENT</span></div>
                  <div className="lg-brand-sub">Fleet Management Platform</div>
                </div>
              </div>
              <div className="lg-tagline">Drive<br />the <span>future</span><br />of fleet.</div>
            </div>
            <div className="lg-feats">
              {['AI-based trust scoring', 'Multi-vendor fleet control', 'Zero hidden charges', 'Real-time booking tracking'].map(f => (
                <div className="lg-feat" key={f}><div className="lg-feat-pip" />{f}</div>
              ))}
            </div>
          </div>

          {/* ── Right form panel ──────────────────────────────────── */}
          <div className="lg-right">
            <div className="lg-title">Welcome back</div>
            <div className="lg-sub">Sign in to your CargoRent account</div>

            {error && (
              <div className="lg-err">
                <span>⚠️</span>
                <span>{error}</span>
              </div>
            )}

            <form onSubmit={handleSubmit} noValidate>
              <div className="lg-field">
                <label className="lg-lbl">Email Address</label>
                <input
                  className={`lg-inp${focused === 'email' ? ' on' : ''}`}
                  type="email"
                  placeholder="you@company.com"
                  value={email}
                  onChange={e => setEmail(e.target.value)}
                  onFocus={() => setFocused('email')}
                  onBlur={() => setFocused('')}
                  required
                  autoFocus
                />
              </div>

              <div className="lg-field">
                <label className="lg-lbl">Password</label>
                <div className="lg-inp-wrap">
                  <input
                    className={`lg-inp${focused === 'pw' ? ' on' : ''}`}
                    type={showPw ? 'text' : 'password'}
                    placeholder="Enter your password"
                    value={password}
                    onChange={e => setPassword(e.target.value)}
                    onFocus={() => setFocused('pw')}
                    onBlur={() => setFocused('')}
                    required
                    style={{ paddingRight: 44 }}
                  />
                  <button type="button" className="lg-eye" onClick={() => setShowPw(s => !s)}>
                    {showPw ? '🙈' : '👁'}
                  </button>
                </div>
              </div>

              <button className="lg-btn" type="submit" disabled={loading}>
                {loading ? 'Signing in…' : 'Sign In →'}
              </button>
            </form>

            <div className="lg-div">or</div>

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