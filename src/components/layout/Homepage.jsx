import React, { useState, useEffect } from 'react';

const style = `
  @import url('https://fonts.googleapis.com/css2?family=Nunito:ital,wght@0,300;0,400;0,500;0,600;0,700;0,800;1,400&family=Sora:wght@400;500;600;700;800&family=Fira+Code:wght@400;500&display=swap');

  * { margin: 0; padding: 0; box-sizing: border-box; }

  :root {
    --bg:       #f0f2f7;
    --bg2:      #e4e8f2;
    --bg3:      #d6dcea;
    --surface:  #f8f9fc;
    --card:     #ffffff;
    --border:   rgba(15,35,80,0.09);
    --border2:  rgba(15,35,80,0.16);

    --primary:       #1a3566;
    --primary-dark:  #0f2048;
    --primary-light: #dde5f5;
    --primary-glow:  rgba(26,53,102,0.16);

    --gold:          #c9960a;
    --gold-light:    #f5e9c0;
    --gold-bright:   #f0b429;
    --accent:        #c9960a;
    --accent-light:  #f5e9c0;
    --secondary:     #2d5fa6;
    --secondary-light: #ddeaf8;

    --text:    #0d1b3e;
    --muted:   #4a5578;
    --softer:  #8892b0;

    --shadow-sm: 0 1px 4px rgba(10,20,60,0.08);
    --shadow:    0 4px 20px rgba(10,20,60,0.11);
    --shadow-lg: 0 12px 48px rgba(10,20,60,0.14);
    --shadow-xl: 0 24px 72px rgba(10,20,60,0.18);

    --transition: 0.24s cubic-bezier(0.4,0,0.2,1);

    --font:         'Nunito', sans-serif;
    --font-display: 'Sora', sans-serif;
    --font-mono:    'Fira Code', monospace;
  }

  body { background: var(--bg); color: var(--text); font-family: var(--font); -webkit-font-smoothing: antialiased; }

  /* ── HERO ─────────────────────────────────────────── */
  .hero {
    min-height: 100vh;
    background: var(--bg);
    position: relative;
    overflow: hidden;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
  }

  /* Navy & Gold radial blobs */
  .hero-mesh {
    position: absolute; inset: 0; pointer-events: none;
    background:
      radial-gradient(ellipse 65% 55% at 75% 25%, rgba(26,53,102,0.12) 0%, transparent 65%),
      radial-gradient(ellipse 50% 45% at 20% 80%, rgba(201,150,10,0.08) 0%, transparent 60%),
      radial-gradient(ellipse 40% 40% at 85% 75%, rgba(45,95,166,0.06) 0%, transparent 55%);
  }

  .hero-orb {
    position: absolute;
    top: -200px; left: 50%; transform: translateX(-15%);
    width: 700px; height: 700px;
    background: radial-gradient(circle, rgba(26,53,102,0.13) 0%, rgba(15,32,72,0.05) 45%, transparent 70%);
    border-radius: 50%;
    pointer-events: none;
    animation: pulse-orb 7s ease-in-out infinite;
  }

  @keyframes pulse-orb {
    0%,100% { transform: translateX(-15%) scale(1); opacity: 0.7; }
    50%      { transform: translateX(-15%) scale(1.07); opacity: 1; }
  }

  /* Subtle warm dot grid */
  .hero-grid-lines {
    position: absolute; inset: 0; pointer-events: none;
    background-image:
      radial-gradient(circle, rgba(26,53,102,0.15) 1px, transparent 1px);
    background-size: 36px 36px;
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

  /* Pill eyebrow tag */
  .hero-eyebrow {
    display: inline-flex; align-items: center; gap: 8px;
    border: 1px solid rgba(26,53,102,0.25);
    background: rgba(26,53,102,0.07);
    border-radius: 100px;
    padding: 6px 16px;
    margin-bottom: 28px;
    backdrop-filter: blur(6px);
  }

  .hero-dot {
    width: 7px; height: 7px;
    background: var(--primary);
    border-radius: 50%;
    animation: blink 2.2s infinite;
    box-shadow: 0 0 6px rgba(26,53,102,0.6);
  }
  @keyframes blink { 0%,100%{opacity:1} 50%{opacity:0.25} }

  .hero-eyebrow span:last-child {
    font-family: var(--font-display);
    font-size: 11px; font-weight: 700;
    letter-spacing: 1.5px; text-transform: uppercase;
    color: var(--primary);
  }

  .hero-h1 {
    font-family: var(--font-display);
    font-size: clamp(36px, 5vw, 72px);
    font-weight: 800;
    line-height: 1.04;
    letter-spacing: -2px;
    color: var(--text);
    margin-bottom: 22px;
  }

  .hero-h1 em {
    font-style: normal;
    background: linear-gradient(135deg, var(--primary) 0%, var(--secondary) 50%, var(--gold-bright) 100%);
    -webkit-background-clip: text; -webkit-text-fill-color: transparent;
    background-clip: text;
  }

  .hero-p {
    font-size: 16.5px; line-height: 1.75;
    color: var(--muted);
    max-width: 420px;
    margin-bottom: 36px;
    font-weight: 500;
  }

  .hero-btns { display: flex; gap: 14px; flex-wrap: wrap; margin-bottom: 52px; }

  .btn-primary {
    padding: 13px 30px;
    background: linear-gradient(135deg, var(--primary) 0%, var(--primary-dark) 100%);
    color: #fff; border: none; border-radius: 14px;
    font-family: var(--font-display); font-size: 15px; font-weight: 700;
    cursor: pointer; letter-spacing: 0.2px;
    box-shadow: 0 8px 28px rgba(26,53,102,0.38), 0 0 0 1px rgba(26,53,102,0.25);
    transition: all var(--transition);
  }
  .btn-primary:hover {
    transform: translateY(-2px);
    box-shadow: 0 14px 40px rgba(26,53,102,0.48), 0 0 0 1px rgba(201,150,10,0.4);
  }

  .btn-ghost {
    padding: 13px 30px;
    background: var(--card);
    color: var(--primary); border: 1.5px solid rgba(26,53,102,0.25);
    border-radius: 14px;
    font-family: var(--font-display); font-size: 15px; font-weight: 700;
    cursor: pointer; letter-spacing: 0.2px;
    box-shadow: var(--shadow-sm);
    transition: all var(--transition);
  }
  .btn-ghost:hover {
    background: var(--primary-light);
    border-color: var(--primary);
    color: var(--primary-dark);
    transform: translateY(-1px);
    box-shadow: var(--shadow);
  }

  .hero-stats { display: flex; gap: 36px; }
  .hero-stat-num {
    font-family: var(--font-display);
    font-size: 26px; font-weight: 800;
    color: var(--text); letter-spacing: -0.8px;
    margin-bottom: 3px;
  }
  .hero-stat-label {
    font-size: 11px; text-transform: uppercase;
    letter-spacing: 1px; color: var(--muted); font-weight: 700;
  }

  /* ── HERO CARD ────────────────────────────────────── */
  .hero-card {
    background: var(--card);
    border: 1px solid var(--border2);
    border-radius: 28px;
    padding: 28px;
    box-shadow: var(--shadow-xl);
    position: relative;
    overflow: hidden;
    transition: transform var(--transition), box-shadow var(--transition);
  }
  .hero-card:hover { transform: translateY(-4px); box-shadow: 0 32px 80px rgba(60,40,10,0.18); }

  /* Warm top shimmer line */
  .hero-card::before {
    content: '';
    position: absolute; top: 0; left: 0; right: 0;
    height: 3px;
    background: linear-gradient(90deg, var(--primary), var(--secondary), var(--gold-bright));
    border-radius: 28px 28px 0 0;
  }

  .hero-card-badge {
    display: inline-flex; align-items: center; gap: 6px;
    background: var(--gold-light);
    border: 1px solid rgba(201,150,10,0.28);
    border-radius: 100px;
    padding: 5px 14px;
    font-size: 11px; font-weight: 700;
    color: var(--gold);
    letter-spacing: 0.4px;
    margin-bottom: 18px;
  }
  .hero-card-badge svg { width: 14px; height: 14px; stroke: var(--gold); }

  .hero-car-visual {
    width: 100%; aspect-ratio: 16/9;
    border-radius: 16px;
    margin-bottom: 20px;
    border: 1px solid var(--border);
    position: relative;
    overflow: hidden;
    background: var(--bg2);
    box-shadow: var(--shadow);
  }
  .hero-car-visual::after {
    content: '';
    position: absolute; bottom: 0; left: 0; right: 0;
    height: 30%;
    background: linear-gradient(to top, rgba(245,243,239,0.5), transparent);
    pointer-events: none;
    z-index: 1;
  }

  .car-name {
    font-family: var(--font-display);
    font-size: 19px; font-weight: 800;
    color: var(--text); margin-bottom: 3px;
  }
  .car-sub { font-size: 13px; color: var(--muted); margin-bottom: 18px; font-weight: 500; }

  .car-specs {
    display: grid; grid-template-columns: repeat(3,1fr);
    gap: 10px;
  }
  .car-spec {
    background: var(--bg2);
    border: 1px solid var(--border);
    border-radius: 12px; padding: 12px;
    text-align: center;
    transition: background var(--transition);
  }
  .car-spec:hover { background: var(--primary-light); }
  .car-spec-val {
    font-family: var(--font-display);
    font-size: 15px; font-weight: 800;
    color: var(--primary); margin-bottom: 3px;
  }
  .car-spec-key {
    font-size: 10px; text-transform: uppercase;
    letter-spacing: 0.8px; color: var(--muted); font-weight: 700;
  }

  .hero-dots { display: flex; gap: 6px; justify-content: center; margin-top: 18px; }
  .hero-dot-item {
    width: 7px; height: 7px; border-radius: 50%;
    background: var(--border2);
    cursor: pointer; transition: all 0.22s;
    border: none;
  }
  .hero-dot-item.active { width: 22px; border-radius: 4px; background: var(--gold); }

  /* ── QUOTE SECTION ────────────────────────────────── */
  .quote-section {
    padding: 100px 32px;
    background: var(--bg2);
    position: relative;
    overflow: hidden;
  }
  .quote-section::before {
    content: '';
    position: absolute; top: 0; left: 0; right: 0; height: 1px;
    background: linear-gradient(90deg, transparent, rgba(201,150,10,0.35), transparent);
  }
  .quote-section::after {
    content: '';
    position: absolute; bottom: 0; left: 0; right: 0; height: 1px;
    background: linear-gradient(90deg, transparent, rgba(201,150,10,0.35), transparent);
  }
  .quote-orb {
    position: absolute; top: 50%; left: 50%;
    transform: translate(-50%,-50%);
    width: 600px; height: 300px;
    background: radial-gradient(ellipse, rgba(26,53,102,0.09) 0%, transparent 70%);
    pointer-events: none;
  }
  .quote-inner {
    max-width: 860px; margin: 0 auto;
    position: relative; z-index: 1;
    text-align: center;
  }
  .quote-mark {
    font-family: var(--font-display);
    font-size: 110px; line-height: 0.5;
    color: var(--gold);
    opacity: 0.3;
    display: block;
    margin-bottom: 24px;
    user-select: none;
  }
  .quote-text {
    font-family: var(--font-display);
    font-size: clamp(24px, 4vw, 38px);
    font-weight: 700;
    line-height: 1.35;
    letter-spacing: -0.8px;
    color: var(--text);
    margin-bottom: 32px;
  }
  .quote-text .highlight {
    background: linear-gradient(135deg, var(--primary), var(--gold-bright));
    -webkit-background-clip: text; -webkit-text-fill-color: transparent;
    background-clip: text;
  }
  .quote-divider {
    width: 56px; height: 3px;
    background: linear-gradient(90deg, var(--primary), var(--gold-bright));
    margin: 0 auto 20px;
    border-radius: 3px;
  }
  .quote-author {
    font-size: 12px; font-weight: 800;
    letter-spacing: 2px; text-transform: uppercase;
    color: var(--muted);
  }

  /* ── STATS BAR ────────────────────────────────────── */
  .stats-bar {
    padding: 60px 32px;
    background: var(--card);
    border-top: 1px solid var(--border);
    border-bottom: 1px solid var(--border);
    box-shadow: var(--shadow-sm);
  }
  .stats-inner {
    max-width: 1000px; margin: 0 auto;
    display: grid; grid-template-columns: repeat(4,1fr);
    gap: 32px; text-align: center;
  }
  .stat-val {
    font-family: var(--font-display);
    font-size: 38px; font-weight: 800;
    letter-spacing: -2px;
    background: linear-gradient(135deg, var(--primary) 0%, var(--gold-bright) 100%);
    -webkit-background-clip: text; -webkit-text-fill-color: transparent;
    background-clip: text;
    margin-bottom: 6px;
  }
  .stat-lbl {
    font-size: 11px; text-transform: uppercase; letter-spacing: 1.5px;
    color: var(--muted); font-weight: 700;
  }

  /* ── FEATURES ─────────────────────────────────────── */
  .features-section {
    padding: 100px 32px;
    background: var(--bg);
    position: relative;
  }
  .features-inner { max-width: 1160px; margin: 0 auto; }

  .section-eyebrow {
    font-size: 11px; font-weight: 800;
    letter-spacing: 2.5px; text-transform: uppercase;
    color: var(--primary);
    margin-bottom: 14px;
    display: block;
    text-align: center;
  }
  .section-h2 {
    font-family: var(--font-display);
    font-size: clamp(32px, 5vw, 50px);
    font-weight: 800;
    letter-spacing: -1.5px;
    color: var(--text);
    text-align: center;
    line-height: 1.1;
    margin-bottom: 60px;
  }
  .section-h2 span {
    background: linear-gradient(135deg, var(--primary), var(--gold-bright));
    -webkit-background-clip: text; -webkit-text-fill-color: transparent;
    background-clip: text;
  }

  .features-grid {
    display: grid;
    grid-template-columns: repeat(3,1fr);
    gap: 18px;
  }
  .feature-card {
    background: var(--card);
    border: 1px solid var(--border);
    border-radius: 22px;
    padding: 28px;
    transition: all var(--transition);
    cursor: default;
    position: relative;
    overflow: hidden;
    box-shadow: var(--shadow-sm);
  }
  .feature-card::before {
    content: '';
    position: absolute; top: 0; left: 0; right: 0;
    height: 3px;
    background: linear-gradient(90deg, var(--primary), var(--gold-bright));
    opacity: 0;
    transition: opacity var(--transition);
    border-radius: 22px 22px 0 0;
  }
  .feature-card:hover {
    transform: translateY(-5px);
    border-color: rgba(26,53,102,0.22);
    box-shadow: 0 20px 56px rgba(10,20,60,0.12);
  }
  .feature-card:hover::before { opacity: 1; }

  .feature-icon-wrap {
    width: 52px; height: 52px;
    background: var(--primary-light);
    border: 1px solid rgba(45,143,116,0.2);
    border-radius: 14px;
    display: flex; align-items: center; justify-content: center;
    font-size: 24px;
    margin-bottom: 18px;
    transition: background var(--transition);
    color: var(--primary);
  }
  .feature-card:hover .feature-icon-wrap { background: rgba(26,53,102,0.15); }

  .feature-title {
    font-family: var(--font-display);
    font-size: 16px; font-weight: 700;
    color: var(--text);
    margin-bottom: 8px;
    letter-spacing: -0.2px;
  }
  .feature-desc {
    font-size: 13.5px; line-height: 1.65;
    color: var(--muted); font-weight: 500;
  }

  /* ── CTA SECTION ──────────────────────────────────── */
  .cta-section {
    padding: 100px 32px;
    background: var(--bg2);
    position: relative; overflow: hidden;
  }
  .cta-bg {
    position: absolute; inset: 0; pointer-events: none;
    background: radial-gradient(ellipse 60% 80% at 50% 50%, rgba(26,53,102,0.09) 0%, transparent 70%);
  }
  .cta-inner {
    max-width: 680px; margin: 0 auto;
    text-align: center; position: relative; z-index: 1;
  }
  .cta-h2 {
    font-family: var(--font-display);
    font-size: clamp(32px, 5vw, 50px);
    font-weight: 800;
    letter-spacing: -1.5px;
    color: var(--text);
    line-height: 1.08;
    margin-bottom: 16px;
  }
  .cta-p {
    font-size: 16px; line-height: 1.72;
    color: var(--muted);
    margin-bottom: 36px;
    font-weight: 500;
  }
  .cta-btns { display: flex; gap: 14px; justify-content: center; flex-wrap: wrap; }

  /* ── FOOTER ───────────────────────────────────────── */
  .footer {
    background: #0a1428;
    padding: 64px 32px 32px;
    border-top: 1px solid rgba(201,150,10,0.12);
  }
  .footer-inner { max-width: 1160px; margin: 0 auto; }
  .footer-top {
    display: flex;
    justify-content: space-between;
    gap: 48px;
    flex-wrap: wrap;
    margin-bottom: 48px;
    padding-bottom: 48px;
    border-bottom: 1px solid rgba(201,150,10,0.08);
  }
  .footer-brand { max-width: 280px; }
  .footer-logo { display: flex; align-items: center; gap: 10px; margin-bottom: 16px; }
  .footer-logo-icon {
    width: 36px; height: 36px;
    background: linear-gradient(135deg, var(--primary), var(--primary-dark));
    border-radius: 10px;
    display: flex; align-items: center; justify-content: center;
    font-size: 18px;
    box-shadow: 0 4px 16px rgba(26,53,102,0.45);
  }
  .footer-logo-text {
    font-family: var(--font-display);
    font-size: 18px; font-weight: 800;
    color: #e8edf8; letter-spacing: -0.3px;
  }
  .footer-logo-text em { font-style: normal; color: var(--gold-bright); }
  .footer-desc { font-size: 13.5px; line-height: 1.72; color: rgba(180,190,220,0.5); font-weight: 500; }

  .footer-links { display: flex; gap: 56px; flex-wrap: wrap; }
  .footer-col-title {
    font-size: 10px; font-weight: 800;
    letter-spacing: 2px; text-transform: uppercase;
    color: rgba(201,150,10,0.5);
    margin-bottom: 16px;
  }
  .footer-col { display: flex; flex-direction: column; gap: 10px; }
  .footer-link {
    font-size: 13.5px; color: rgba(180,190,220,0.45);
    cursor: pointer; transition: color 0.2s;
    background: none; border: none;
    text-align: left; font-family: var(--font); font-weight: 500;
  }
  .footer-link:hover { color: var(--gold-bright); }

  .footer-bottom {
    display: flex; justify-content: space-between;
    align-items: center; flex-wrap: wrap; gap: 12px;
  }
  .footer-copy { font-size: 12px; color: rgba(180,190,220,0.22); font-weight: 500; }
  .footer-bottom-links { display: flex; gap: 20px; }
  .footer-bottom-link {
    font-size: 12px; color: rgba(180,190,220,0.22);
    cursor: pointer; transition: color 0.2s; font-weight: 500;
  }
  .footer-bottom-link:hover { color: rgba(180,190,220,0.55); }

  @media (max-width: 768px) {
    .hero-inner { grid-template-columns: 1fr; padding-top: 100px; }
    .hero-card { display: none; }
    .features-grid { grid-template-columns: 1fr; }
    .stats-inner { grid-template-columns: repeat(2,1fr); }
    .footer-top { flex-direction: column; }
  }
`;

const HERO_CARS = [
  { img: 'https://i.pinimg.com/736x/ce/e7/e7/cee7e7eadbf3ea6c8323db2710e94a2a.jpg', brand: 'Ferrari 488', model: 'Spider', tagline: 'Pure Exhilaration' },
  { img: 'https://i.pinimg.com/736x/29/fa/cd/29facd917913f0988b15e83ab7f9c4b1.jpg', brand: 'Lamborghini', model: 'Urus', tagline: 'Born Wild' },
];

const CarIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M5 17H3a2 2 0 01-2-2V9a2 2 0 012-2h1l2-3h12l2 3h1a2 2 0 012 2v6a2 2 0 01-2 2h-2" />
    <circle cx="7" cy="17" r="2" /><circle cx="17" cy="17" r="2" />
  </svg>
);
const BoltIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" />
  </svg>
);
const UserIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M20 21v-2a4 4 0 00-4-4H8a4 4 0 00-4 4v2" />
    <circle cx="12" cy="7" r="4" />
  </svg>
);
const ShieldIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
  </svg>
);
const MapPinIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M21 10c0 7-9 13-9 13S3 17 3 10a9 9 0 0118 0z" />
    <circle cx="12" cy="10" r="3" />
  </svg>
);
const CreditCardIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect x="1" y="4" width="22" height="16" rx="2" ry="2" />
    <line x1="1" y1="10" x2="23" y2="10" />
  </svg>
);
const TrophyIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <polyline points="8 21 12 17 16 21" />
    <path d="M5 3H19M5 3C5 3 4 12 12 12C20 12 19 3 19 3" />
    <line x1="12" y1="17" x2="12" y2="12" />
  </svg>
);

const features = [
  { icon: <CarIcon />, title: 'Vast Fleet', desc: 'Choose from hundreds of verified vehicles across all categories, from economy to exotic.' },
  { icon: <BoltIcon />, title: 'Instant Booking', desc: 'Book in minutes with our streamlined reservation system. No waiting, no hassle.' },
  { icon: <UserIcon />, title: 'Pro Drivers', desc: 'Optional vetted professional drivers for every journey, 24/7 availability.' },
  { icon: <ShieldIcon />, title: 'Fully Insured', desc: 'All vehicles are fully insured with 24/7 roadside assistance included.' },
  { icon: <MapPinIcon />, title: 'Live Tracking', desc: 'Track your booking status and vehicle location in real time from your phone.' },
  { icon: <CreditCardIcon />, title: 'Secure Payments', desc: 'Multiple payment options with enterprise-grade security and encryption.' },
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
              <TrophyIcon /> Featured Vehicle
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
              <div key={title} className="feature-card">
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
                <div className="footer-logo-icon">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#f0b429" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M5 17H3a2 2 0 01-2-2V9a2 2 0 012-2h1l2-3h12l2 3h1a2 2 0 012 2v6a2 2 0 01-2 2h-2" />
                    <circle cx="7" cy="17" r="2" /><circle cx="17" cy="17" r="2" />
                  </svg>
                </div>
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