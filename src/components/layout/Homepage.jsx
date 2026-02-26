import React, { useState, useEffect } from 'react';

const style = `
  @import url('https://fonts.googleapis.com/css2?family=Syne:wght@400;600;700;800&family=DM+Sans:ital,wght@0,300;0,400;0,500;1,300&display=swap');

  * { margin: 0; padding: 0; box-sizing: border-box; }

  :root {
    --void: #06040f;
    --deep: #0d0820;
    --surface: #130f2a;
    --card: #1a1535;
    --border: rgba(139,92,246,0.15);
    --border-bright: rgba(139,92,246,0.35);
    --violet: #7c3aed;
    --purple: #8b5cf6;
    --lavender: #a78bfa;
    --pink: #c084fc;
    --glow: rgba(124,58,237,0.4);
    --text: #f1f0ff;
    --muted: rgba(241,240,255,0.45);
    --softer: rgba(241,240,255,0.25);
  }

  body { background: var(--void); color: var(--text); font-family: 'DM Sans', sans-serif; }

  /* --- HERO --- */
  .hero {
    min-height: 100vh;
    background: var(--void);
    position: relative;
    overflow: hidden;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
  }

  .hero-mesh {
    position: absolute; inset: 0; pointer-events: none;
    background:
      radial-gradient(ellipse 70% 60% at 70% 30%, rgba(124,58,237,0.25) 0%, transparent 65%),
      radial-gradient(ellipse 50% 50% at 20% 80%, rgba(192,132,252,0.12) 0%, transparent 60%),
      radial-gradient(ellipse 40% 40% at 85% 75%, rgba(139,92,246,0.08) 0%, transparent 55%);
  }

  .hero-orb {
    position: absolute;
    top: -180px; left: 50%; transform: translateX(-20%);
    width: 700px; height: 700px;
    background: radial-gradient(circle, rgba(109,40,217,0.3) 0%, rgba(76,29,149,0.12) 45%, transparent 70%);
    border-radius: 50%;
    pointer-events: none;
    animation: pulse-orb 6s ease-in-out infinite;
  }

  @keyframes pulse-orb {
    0%, 100% { transform: translateX(-20%) scale(1); opacity: 0.8; }
    50% { transform: translateX(-20%) scale(1.08); opacity: 1; }
  }

  .hero-grid-lines {
    position: absolute; inset: 0; pointer-events: none;
    background-image:
      linear-gradient(rgba(139,92,246,0.04) 1px, transparent 1px),
      linear-gradient(90deg, rgba(139,92,246,0.04) 1px, transparent 1px);
    background-size: 60px 60px;
    mask-image: radial-gradient(ellipse 80% 80% at 50% 0%, black 0%, transparent 70%);
  }

  .hero-inner {
    position: relative; z-index: 2;
    max-width: 1160px; width: 100%;
    padding: 140px 32px 100px;
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 60px;
    align-items: center;
  }

  .hero-eyebrow {
    display: inline-flex; align-items: center; gap: 8px;
    border: 1px solid var(--border-bright);
    background: rgba(124,58,237,0.12);
    border-radius: 100px;
    padding: 6px 16px;
    margin-bottom: 28px;
    backdrop-filter: blur(8px);
  }

  .hero-dot { width: 7px; height: 7px; background: var(--purple); border-radius: 50%; animation: blink 2s infinite; }
  @keyframes blink { 0%,100%{opacity:1} 50%{opacity:0.3} }

  .hero-eyebrow span:last-child {
    font-family: 'Syne', sans-serif;
    font-size: 11px; font-weight: 700;
    letter-spacing: 1.5px; text-transform: uppercase;
    color: var(--lavender);
  }

  .hero-h1 {
    font-family: 'Syne', sans-serif;
    font-size: clamp(35px, 5vw, 80px);
    font-weight: 500;
    line-height: 1.02;
    letter-spacing: -2.5px;
    color: var(--text);
    margin-bottom: 22px;
  }

  .hero-h1 em {
    font-style: normal;
    background: linear-gradient(135deg, var(--purple) 0%, var(--pink) 60%, #e879f9 100%);
    -webkit-background-clip: text; -webkit-text-fill-color: transparent;
    background-clip: text;
  }

  .hero-p {
    font-size: 17px; line-height: 1.75;
    color: var(--muted);
    max-width: 420px;
    margin-bottom: 38px;
  }

  .hero-btns { display: flex; gap: 14px; flex-wrap: wrap; margin-bottom: 52px; }

  .btn-primary {
    padding: 13px 30px;
    background: linear-gradient(135deg, var(--violet) 0%, #6d28d9 100%);
    color: #fff; border: none; border-radius: 12px;
    font-family: 'Syne', sans-serif; font-size: 15px; font-weight: 700;
    cursor: pointer; letter-spacing: 0.3px;
    box-shadow: 0 8px 32px rgba(124,58,237,0.45), 0 0 0 1px rgba(139,92,246,0.3);
    transition: all 0.25s;
  }
  .btn-primary:hover { transform: translateY(-2px); box-shadow: 0 14px 40px rgba(124,58,237,0.55), 0 0 0 1px rgba(167,139,250,0.4); }

  .btn-ghost {
    padding: 13px 30px;
    background: rgba(255,255,255,0.04);
    color: var(--lavender); border: 1px solid var(--border-bright);
    border-radius: 12px;
    font-family: 'Syne', sans-serif; font-size: 15px; font-weight: 600;
    cursor: pointer; letter-spacing: 0.3px;
    backdrop-filter: blur(8px);
    transition: all 0.25s;
  }
  .btn-ghost:hover { background: rgba(139,92,246,0.1); border-color: var(--purple); color: #fff; }

  .hero-stats { display: flex; gap: 36px; }
  .hero-stat-num {
    font-family: 'Syne', sans-serif;
    font-size: 28px; font-weight: 800;
    color: var(--text); letter-spacing: -1px;
    margin-bottom: 2px;
  }
  .hero-stat-label { font-size: 11px; text-transform: uppercase; letter-spacing: 1px; color: var(--muted); font-weight: 500; }

  /* Hero Card */
  .hero-card {
    background: linear-gradient(135deg, rgba(26,21,53,0.9) 0%, rgba(19,15,42,0.95) 100%);
    border: 1px solid var(--border-bright);
    border-radius: 28px;
    padding: 66px;
    backdrop-filter: blur(20px);
    box-shadow: 0 32px 80px rgba(0,0,0,0.5), inset 0 1px 0 rgba(167,139,250,0.15);
    position: relative;
    overflow: hidden;
  }

  .hero-card::before {
    content: '';
    position: absolute; top: 0; left: 0; right: 0;
    height: 1px;
    background: linear-gradient(90deg, transparent, rgba(167,139,250,0.6), transparent);
  }

  .hero-card-badge {
    display: inline-flex; align-items: center; gap: 6px;
    background: rgba(124,58,237,0.2);
    border: 1px solid rgba(139,92,246,0.3);
    border-radius: 100px;
    padding: 4px 12px;
    font-size: 11px; font-weight: 700;
    color: var(--lavender);
    letter-spacing: 0.5px;
    margin-bottom: 24px;
  }

  .hero-car-visual {
    width: 100%; aspect-ratio: 16/9;
    border-radius: 16px;
    margin-bottom: 24px;
    border: 1px solid rgba(139,92,246,0.2);
    position: relative;
    overflow: hidden;
    background: #0d0820;
    box-shadow: 0 8px 32px rgba(0,0,0,0.5), 0 0 0 1px rgba(139,92,246,0.1);
  }

  .hero-car-visual::after {
    content: '';
    position: absolute; bottom: 0; left: 0; right: 0;
    height: 35%;
    background: linear-gradient(to top, rgba(13,8,32,0.75), transparent);
    pointer-events: none;
    z-index: 1;
  }

  .car-name {
    font-family: 'Syne', sans-serif;
    font-size: 20px; font-weight: 800;
    color: var(--text); margin-bottom: 4px;
  }

  .car-sub { font-size: 13px; color: var(--muted); margin-bottom: 20px; }

  .car-specs {
    display: grid; grid-template-columns: repeat(3, 1fr);
    gap: 12px;
  }

  .car-spec {
    background: rgba(139,92,246,0.08);
    border: 1px solid rgba(139,92,246,0.12);
    border-radius: 12px; padding: 12px;
    text-align: center;
  }

  .car-spec-val {
    font-family: 'Syne', sans-serif;
    font-size: 16px; font-weight: 800;
    color: var(--lavender); margin-bottom: 2px;
  }

  .car-spec-key { font-size: 10px; text-transform: uppercase; letter-spacing: 0.8px; color: var(--softer); }

  .hero-dots { display: flex; gap: 6px; justify-content: center; margin-top: 20px; }
  .hero-dot-item {
    width: 6px; height: 6px; border-radius: 50%;
    background: var(--border-bright);
    cursor: pointer; transition: all 0.2s;
    border: none;
  }
  .hero-dot-item.active { width: 20px; border-radius: 3px; background: var(--purple); }

  /* --- QUOTE SECTION --- */
  .quote-section {
    padding: 100px 32px;
    background: var(--deep);
    position: relative;
    overflow: hidden;
  }

  .quote-section::before {
    content: '';
    position: absolute; top: 0; left: 0; right: 0;
    height: 1px;
    background: linear-gradient(90deg, transparent, rgba(139,92,246,0.4), transparent);
  }

  .quote-section::after {
    content: '';
    position: absolute; bottom: 0; left: 0; right: 0;
    height: 1px;
    background: linear-gradient(90deg, transparent, rgba(139,92,246,0.4), transparent);
  }

  .quote-orb {
    position: absolute; top: 50%; left: 50%;
    transform: translate(-50%, -50%);
    width: 600px; height: 300px;
    background: radial-gradient(ellipse, rgba(109,40,217,0.15) 0%, transparent 70%);
    pointer-events: none;
  }

  .quote-inner {
    max-width: 860px; margin: 0 auto;
    position: relative; z-index: 1;
    text-align: center;
  }

  .quote-mark {
    font-family: 'Syne', sans-serif;
    font-size: 120px; line-height: 0.5;
    color: var(--violet);
    opacity: 0.4;
    display: block;
    margin-bottom: 20px;
    user-select: none;
  }

  .quote-text {
    font-family: 'Syne', sans-serif;
    font-size: clamp(26px, 4vw, 42px);
    font-weight: 700;
    line-height: 1.3;
    letter-spacing: -1px;
    color: var(--text);
    margin-bottom: 32px;
  }

  .quote-text .highlight {
    background: linear-gradient(135deg, var(--purple), var(--pink));
    -webkit-background-clip: text; -webkit-text-fill-color: transparent;
    background-clip: text;
  }

  .quote-divider {
    width: 60px; height: 2px;
    background: linear-gradient(90deg, var(--violet), var(--pink));
    margin: 0 auto 20px;
    border-radius: 2px;
  }

  .quote-author {
    font-size: 13px; font-weight: 600;
    letter-spacing: 2px; text-transform: uppercase;
    color: var(--muted);
  }

  /* --- FEATURES --- */
  .features-section {
    padding: 100px 32px;
    background: var(--void);
    position: relative;
  }

  .features-inner { max-width: 1160px; margin: 0 auto; }

  .section-eyebrow {
    font-size: 11px; font-weight: 700;
    letter-spacing: 2.5px; text-transform: uppercase;
    color: var(--purple);
    margin-bottom: 14px;
    display: block;
    text-align: center;
  }

  .section-h2 {
    font-family: 'Syne', sans-serif;
    font-size: clamp(36px, 5vw, 56px);
    font-weight: 800;
    letter-spacing: -2px;
    color: var(--text);
    text-align: center;
    line-height: 1.05;
    margin-bottom: 64px;
  }

  .section-h2 span {
    background: linear-gradient(135deg, var(--purple), var(--pink));
    -webkit-background-clip: text; -webkit-text-fill-color: transparent;
    background-clip: text;
  }

  .features-grid {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 18px;
  }

  .feature-card {
    background: var(--card);
    border: 1px solid var(--border);
    border-radius: 22px;
    padding: 28px;
    transition: all 0.3s;
    cursor: default;
    position: relative;
    overflow: hidden;
  }

  .feature-card::before {
    content: '';
    position: absolute; top: 0; left: 0; right: 0;
    height: 1px;
    background: linear-gradient(90deg, transparent, rgba(139,92,246,0.4), transparent);
    opacity: 0;
    transition: opacity 0.3s;
  }

  .feature-card:hover {
    transform: translateY(-4px);
    border-color: rgba(139,92,246,0.3);
    box-shadow: 0 20px 60px rgba(0,0,0,0.4), 0 0 40px rgba(109,40,217,0.1);
  }

  .feature-card:hover::before { opacity: 1; }

  .feature-icon-wrap {
    width: 52px; height: 52px;
    background: linear-gradient(135deg, rgba(124,58,237,0.25), rgba(192,132,252,0.1));
    border: 1px solid rgba(139,92,246,0.25);
    border-radius: 14px;
    display: flex; align-items: center; justify-content: center;
    font-size: 24px;
    margin-bottom: 18px;
  }

  .feature-title {
    font-family: 'Syne', sans-serif;
    font-size: 17px; font-weight: 700;
    color: var(--text);
    margin-bottom: 8px;
    letter-spacing: -0.3px;
  }

  .feature-desc {
    font-size: 13.5px; line-height: 1.65;
    color: var(--muted);
  }

  /* --- STATS BAR --- */
  .stats-bar {
    padding: 60px 32px;
    background: linear-gradient(135deg, rgba(109,40,217,0.15) 0%, rgba(76,29,149,0.08) 100%);
    border-top: 1px solid var(--border);
    border-bottom: 1px solid var(--border);
  }

  .stats-inner {
    max-width: 1000px; margin: 0 auto;
    display: grid; grid-template-columns: repeat(4, 1fr);
    gap: 32px; text-align: center;
  }

  .stat-val {
    font-family: 'Syne', sans-serif;
    font-size: 40px; font-weight: 800;
    letter-spacing: -2px;
    background: linear-gradient(135deg, var(--text) 0%, var(--lavender) 100%);
    -webkit-background-clip: text; -webkit-text-fill-color: transparent;
    background-clip: text;
    margin-bottom: 6px;
  }

  .stat-lbl {
    font-size: 11px; text-transform: uppercase; letter-spacing: 1.5px;
    color: var(--muted); font-weight: 600;
  }

  /* --- CTA --- */
  .cta-section {
    padding: 100px 32px;
    background: var(--deep);
    position: relative; overflow: hidden;
  }

  .cta-bg {
    position: absolute; inset: 0; pointer-events: none;
    background:
      radial-gradient(ellipse 60% 80% at 50% 50%, rgba(109,40,217,0.2) 0%, transparent 70%);
  }

  .cta-inner {
    max-width: 680px; margin: 0 auto;
    text-align: center; position: relative; z-index: 1;
  }

  .cta-h2 {
    font-family: 'Syne', sans-serif;
    font-size: clamp(36px, 5vw, 56px);
    font-weight: 800;
    letter-spacing: -2px;
    color: var(--text);
    line-height: 1.05;
    margin-bottom: 16px;
  }

  .cta-p {
    font-size: 16px; line-height: 1.7;
    color: var(--muted);
    margin-bottom: 36px;
  }

  .cta-btns { display: flex; gap: 14px; justify-content: center; flex-wrap: wrap; }

  /* --- FOOTER --- */
  .footer {
    background: #040310;
    padding: 64px 32px 32px;
    border-top: 1px solid var(--border);
  }

  .footer-inner {
    max-width: 1160px; margin: 0 auto;
  }

  .footer-top {
    display: flex;
    justify-content: space-between;
    gap: 48px;
    flex-wrap: wrap;
    margin-bottom: 56px;
    padding-bottom: 48px;
    border-bottom: 1px solid rgba(139,92,246,0.08);
  }

  .footer-brand { max-width: 280px; }

  .footer-logo {
    display: flex; align-items: center; gap: 10px;
    margin-bottom: 16px;
  }

  .footer-logo-icon {
    width: 36px; height: 36px;
    background: linear-gradient(135deg, var(--violet), #4c1d95);
    border-radius: 10px;
    display: flex; align-items: center; justify-content: center;
    font-size: 18px;
    box-shadow: 0 4px 16px rgba(109,40,217,0.4);
  }

  .footer-logo-text {
    font-family: 'Syne', sans-serif;
    font-size: 19px; font-weight: 800;
    color: var(--text); letter-spacing: -0.5px;
  }

  .footer-logo-text em {
    font-style: normal; color: var(--lavender);
  }

  .footer-desc {
    font-size: 13.5px; line-height: 1.7;
    color: var(--softer);
  }

  .footer-links { display: flex; gap: 56px; flex-wrap: wrap; }

  .footer-col-title {
    font-size: 10px; font-weight: 800;
    letter-spacing: 2px; text-transform: uppercase;
    color: rgba(241,240,255,0.3);
    margin-bottom: 16px;
  }

  .footer-col { display: flex; flex-direction: column; gap: 10px; }

  .footer-link {
    font-size: 13.5px; color: var(--softer);
    cursor: pointer; transition: color 0.2s;
    background: none; border: none;
    text-align: left; font-family: 'DM Sans', sans-serif;
  }

  .footer-link:hover { color: var(--lavender); }

  .footer-bottom {
    display: flex; justify-content: space-between;
    align-items: center; flex-wrap: wrap; gap: 12px;
  }

  .footer-copy {
    font-size: 12px; color: rgba(241,240,255,0.2);
  }

  .footer-bottom-links {
    display: flex; gap: 20px;
  }

  .footer-bottom-link {
    font-size: 12px; color: rgba(241,240,255,0.2);
    cursor: pointer; transition: color 0.2s;
  }

  .footer-bottom-link:hover { color: var(--muted); }

  @media (max-width: 768px) {
    .hero-inner { grid-template-columns: 1fr; padding-top: 100px; }
    .hero-card { display: none; }
    .features-grid { grid-template-columns: 1fr; }
    .stats-inner { grid-template-columns: repeat(2, 1fr); }
    .footer-top { flex-direction: column; }
  }
`;

const HERO_CARS = [
  { img: 'https://i.pinimg.com/736x/ce/e7/e7/cee7e7eadbf3ea6c8323db2710e94a2a.jpg', brand: 'Ferrari 488', model: 'Spider', tagline: 'Pure Exhilaration' },
  { img: 'https://i.pinimg.com/736x/29/fa/cd/29facd917913f0988b15e83ab7f9c4b1.jpg', brand: 'Lamborghini', model: 'Urus', tagline: 'Born Wild' },
];

const features = [
  { icon: '🚘', title: 'Vast Fleet', desc: 'Choose from hundreds of verified vehicles across all categories, from economy to exotic.' },
  { icon: '⚡', title: 'Instant Booking', desc: 'Book in minutes with our streamlined reservation system. No waiting, no hassle.' },
  { icon: '🧑‍✈️', title: 'Pro Drivers', desc: 'Optional vetted professional drivers for every journey, 24/7 availability.' },
  { icon: '🛡️', title: 'Fully Insured', desc: 'All vehicles are fully insured with 24/7 roadside assistance included.' },
  { icon: '📍', title: 'Live Tracking', desc: 'Track your booking status and vehicle location in real time from your phone.' },
  { icon: '💳', title: 'Secure Payments', desc: 'Multiple payment options with enterprise-grade security and encryption.' },
];

const stats = [
  { value: '10K+', label: 'Happy Customers' },
  { value: '500+', label: 'Verified Vehicles' },
  { value: '50+', label: 'Trusted Vendors' },
  { value: '99.2%', label: 'Satisfaction Rate' },
];

export default function Homepage({ onNavigate, onLogin }) {
  const [carIdx, setCarIdx] = useState(0);

  useEffect(() => {
    const t = setInterval(() => setCarIdx(i => (i + 1) % HERO_CARS.length), 4000);
    return () => clearInterval(t);
  }, []);

  const car = HERO_CARS[carIdx];

  return (
    <>
      <style>{style}</style>

      {/* HERO */}
      <section className="hero">
        <div className="hero-mesh" />
        <div className="hero-orb" />
        <div className="hero-grid-lines" />

        <div className="hero-inner">
          {/* Left */}
          <div>
            <div className="hero-eyebrow">
              <div className="hero-dot" />
              <span>Enterprise Fleet Management Platform</span>
            </div>

            <h1 className="hero-h1">
              Premium Car<br />
              <em>Rentals</em> Made<br />
              Simple.
            </h1>

            <p className="hero-p">
              Access the finest vehicles, professional drivers, and seamless booking — all in one enterprise-grade platform built for discerning travelers.
            </p>

            <div className="hero-btns">
              <button className="btn-primary" onClick={() => onNavigate?.('browse-public')}>
                Browse Fleet →
              </button>
              <button className="btn-ghost" onClick={onLogin}>
                Sign In
              </button>
            </div>

            <div className="hero-stats">
              {[['500+', 'Premium Cars'], ['50+', 'Locations'], ['10K+', 'Happy Clients']].map(([n, l]) => (
                <div key={l}>
                  <div className="hero-stat-num">{n}</div>
                  <div className="hero-stat-label">{l}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Right Card */}
          <div className="hero-card">
            <div className="hero-card-badge">
              <span>🏆</span> Featured Vehicle
            </div>

            <div className="hero-car-visual">
              <img
                src={car.img}
                alt={car.brand}
                style={{
                  width: '100%', height: '100%',
                  objectFit: 'cover', objectPosition: 'center',
                  borderRadius: 16,
                  display: 'block',
                  transition: 'opacity 0.5s ease',
                }}
              />
            </div>

            <div className="car-name">{car.brand}</div>
            <div className="car-sub">{car.model} · {car.tagline}</div>

            <div className="car-specs">
              {[['∞', 'Power'], ['5 ★', 'Rated'], ['24h', 'Support']].map(([v, k]) => (
                <div className="car-spec" key={k}>
                  <div className="car-spec-val">{v}</div>
                  <div className="car-spec-key">{k}</div>
                </div>
              ))}
            </div>

            <div className="hero-dots">
              {HERO_CARS.map((_, i) => (
                <button
                  key={i}
                  className={`hero-dot-item${i === carIdx ? ' active' : ''}`}
                  onClick={() => setCarIdx(i)}
                />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* QUOTE */}
      <section className="quote-section">
        <div className="quote-orb" />
        <div className="quote-inner">
          <span className="quote-mark">"</span>
          <p className="quote-text">
            A car is not just transportation — it's the{' '}
            <span className="highlight">freedom to go anywhere</span>,{' '}
            the power to feel everything, and the story you choose to write on every open road.
          </p>
          <div className="quote-divider" />
          <div className="quote-author">The CargoRent Philosophy</div>
        </div>
      </section>

      {/* STATS */}
      <div className="stats-bar">
        <div className="stats-inner">
          {stats.map(({ value, label }) => (
            <div key={label}>
              <div className="stat-val">{value}</div>
              <div className="stat-lbl">{label}</div>
            </div>
          ))}
        </div>
      </div>

      {/* FEATURES */}
      <section className="features-section">
        <div className="features-inner">
          <span className="section-eyebrow">Why Choose CargoRent</span>
          <h2 className="section-h2">
            Everything you need<br />
            <span>in one platform</span>
          </h2>

          <div className="features-grid">
            {features.map(({ icon, title, desc }) => (
              <div
                key={title}
                className="feature-card"
                onMouseEnter={e => e.currentTarget.style.transform = 'translateY(-4px)'}
                onMouseLeave={e => e.currentTarget.style.transform = 'translateY(0)'}
              >
                <div className="feature-icon-wrap">{icon}</div>
                <div className="feature-title">{title}</div>
                <div className="feature-desc">{desc}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="cta-section">
        <div className="cta-bg" />
        <div className="cta-inner">
          <h2 className="cta-h2">Ready to hit the road?</h2>
          <p className="cta-p">
            Join thousands of satisfied customers experiencing premium fleet rental management, every single day.
          </p>
          <div className="cta-btns">
            <button className="btn-primary" onClick={() => onNavigate?.('register')}>
              Create Free Account
            </button>
            <button className="btn-ghost" onClick={() => onNavigate?.('browse-public')}>
              Browse Fleet
            </button>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="footer">
        <div className="footer-inner">
          <div className="footer-top">
            <div className="footer-brand">
              <div className="footer-logo">
                <div className="footer-logo-icon">🚘</div>
                <div className="footer-logo-text">CARGO<em>RENT</em></div>
              </div>
              <p className="footer-desc">
                Enterprise fleet management platform. Trusted by thousands of businesses and travelers across India.
              </p>
            </div>

            <div className="footer-links">
              {[
                { title: 'Platform', links: ['Browse Cars', 'How it works', 'Pricing', 'Enterprise'] },
                { title: 'Company', links: ['About Us', 'Careers', 'Blog', 'Press'] },
                { title: 'Support', links: ['Help Center', 'Contact Us', 'Privacy Policy', 'Terms'] },
              ].map(({ title, links }) => (
                <div key={title}>
                  <div className="footer-col-title">{title}</div>
                  <div className="footer-col">
                    {links.map(l => (
                      <button key={l} className="footer-link">{l}</button>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="footer-bottom">
            <div className="footer-copy">© 2025 CargoRent. All rights reserved.</div>
            <div className="footer-bottom-links">
              {['Privacy', 'Terms', 'Cookies'].map(l => (
                <span key={l} className="footer-bottom-link">{l}</span>
              ))}
            </div>
          </div>
        </div>
      </footer>
    </>
  );
}