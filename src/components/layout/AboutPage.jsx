import React, { useEffect, useRef, useState } from "react";

/* ─── SVG ICONS ─────────────────────────────────────────────── */
const WrenchIcon = () => (
  <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
    <path d="M14.7 6.3a1 1 0 000 1.4l1.6 1.6a1 1 0 001.4 0l3.77-3.77a6 6 0 01-7.94 7.94l-6.91 6.91a2.12 2.12 0 01-3-3l6.91-6.91a6 6 0 017.94-7.94l-3.76 3.76z" />
  </svg>
);
const BoltIcon = () => (
  <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
    <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" />
  </svg>
);
const ShieldIcon = () => (
  <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
    <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
  </svg>
);
const LeafIcon = () => (
  <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
    <path d="M17 8C8 10 5.9 16.17 3.82 19.41a1 1 0 001.71 1.05C7.13 18.55 9 16 12 14c-1 3-2 5-4 7" />
    <path d="M22 2s-3 0-6 3c-4 4-4 8-4 8s4 0 8-4 2-7 2-7z" />
  </svg>
);
const HandshakeIcon = () => (
  <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
    <path d="M20.42 4.58a5.4 5.4 0 00-7.65 0l-.77.78-.77-.78a5.4 5.4 0 00-7.65 0C1.46 6.7 1.33 10.28 4 13l8 8 8-8c2.67-2.72 2.54-6.3.42-8.42z" />
  </svg>
);
const BarChartIcon = () => (
  <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
    <line x1="18" y1="20" x2="18" y2="10" />
    <line x1="12" y1="20" x2="12" y2="4" />
    <line x1="6" y1="20" x2="6" y2="14" />
  </svg>
);
const ArrowRightIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
    <line x1="5" y1="12" x2="19" y2="12" /><polyline points="12 5 19 12 12 19" />
  </svg>
);
const TrophyIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
    <polyline points="8 21 12 17 16 21" />
    <path d="M5 3H19M5 3C5 3 4 12 12 12C20 12 19 3 19 3" />
    <line x1="12" y1="17" x2="12" y2="12" />
  </svg>
);
const UserIcon = () => (
  <svg width="52" height="52" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M20 21v-2a4 4 0 00-4-4H8a4 4 0 00-4 4v2" />
    <circle cx="12" cy="7" r="4" />
  </svg>
);

/* ─── STYLES ─────────────────────────────────────────────────── */
const css = `
  @import url('https://fonts.googleapis.com/css2?family=Nunito:wght@300;400;500;600;700;800&family=Sora:wght@400;600;700;800&display=swap');

  :root {
    --bg:            #f0f2f7;
    --bg2:           #e4e8f2;
    --bg3:           #d6dcea;
    --surface:       #f8f9fc;
    --card:          #ffffff;
    --border:        rgba(15,35,80,0.09);
    --border2:       rgba(15,35,80,0.16);

    --primary:       #1a3566;
    --primary-dark:  #0f2048;
    --primary-light: #dde5f5;
    --primary-glow:  rgba(26,53,102,0.14);

    --gold:          #c9960a;
    --gold-light:    #f5e9c0;
    --gold-bright:   #f0b429;

    --text:          #0d1b3e;
    --muted:         #4a5578;
    --softer:        #8892b0;

    --shadow-sm: 0 1px 4px rgba(10,20,60,0.07);
    --shadow:    0 4px 20px rgba(10,20,60,0.10);
    --shadow-lg: 0 12px 48px rgba(10,20,60,0.13);
    --shadow-xl: 0 24px 72px rgba(10,20,60,0.17);

    --transition: 0.22s cubic-bezier(0.4,0,0.2,1);
    --font:         'Nunito', sans-serif;
    --font-display: 'Sora', sans-serif;
  }

  .about-root {
    background: var(--bg);
    color: var(--text);
    font-family: var(--font);
    min-height: 100vh;
    overflow-x: hidden;
    -webkit-font-smoothing: antialiased;
  }

  /* ── HERO ── */
  .ab-hero {
    position: relative;
    min-height: 100vh;
    display: flex;
    align-items: center;
    justify-content: center;
    overflow: hidden;
    background: var(--primary-dark);
  }
  .ab-hero-bg {
    position: absolute; inset: 0;
    background:
      radial-gradient(ellipse 75% 60% at 50% 110%, rgba(201,150,10,0.18) 0%, transparent 65%),
      radial-gradient(ellipse 50% 40% at 85% 20%, rgba(26,53,102,0.5) 0%, transparent 60%),
      repeating-linear-gradient(0deg, transparent, transparent 79px, rgba(255,255,255,0.025) 80px),
      repeating-linear-gradient(90deg, transparent, transparent 79px, rgba(255,255,255,0.025) 80px);
  }
  .ab-hero-content {
    position: relative; z-index: 2;
    text-align: center;
    padding: 0 24px;
    max-width: 900px;
  }
  .ab-eyebrow {
    font-size: 11px;
    font-weight: 800;
    letter-spacing: 0.3em;
    text-transform: uppercase;
    color: var(--gold-bright);
    margin-bottom: 24px;
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 12px;
  }
  .ab-eyebrow::before, .ab-eyebrow::after {
    content: '';
    width: 36px; height: 2px;
    background: var(--gold-bright);
    border-radius: 2px;
    opacity: 0.6;
  }
  .ab-hero-title {
    font-family: var(--font-display);
    font-size: clamp(64px, 13vw, 140px);
    line-height: 0.9;
    font-weight: 800;
    letter-spacing: -4px;
    margin: 0 0 32px;
    color: #fff;
  }
  .ab-hero-title span {
    display: block;
    color: transparent;
    -webkit-text-stroke: 2px rgba(240,180,41,0.4);
  }
  .ab-hero-sub {
    font-size: 16px;
    font-weight: 500;
    color: rgba(255,255,255,0.58);
    max-width: 520px;
    margin: 0 auto 48px;
    line-height: 1.75;
  }
  .ab-hero-cta {
    display: inline-flex;
    align-items: center;
    gap: 10px;
    background: var(--gold);
    color: #fff;
    font-family: var(--font-display);
    font-size: 13px;
    font-weight: 700;
    letter-spacing: 0.08em;
    text-transform: uppercase;
    padding: 15px 36px;
    border: none;
    border-radius: 12px;
    cursor: pointer;
    transition: all var(--transition);
    box-shadow: 0 8px 28px rgba(201,150,10,0.4);
  }
  .ab-hero-cta:hover {
    background: var(--gold-bright);
    transform: translateY(-2px);
    box-shadow: 0 14px 40px rgba(201,150,10,0.5);
  }

  /* ── TICKER ── */
  .ab-ticker {
    border-top: 1px solid rgba(201,150,10,0.2);
    border-bottom: 1px solid rgba(201,150,10,0.2);
    background: var(--primary-dark);
    padding: 14px 0;
    overflow: hidden;
    white-space: nowrap;
  }
  .ab-ticker-inner {
    display: inline-flex;
    animation: ticker 28s linear infinite;
  }
  .ab-ticker-item {
    display: inline-flex;
    align-items: center;
    gap: 20px;
    font-family: var(--font-display);
    font-size: 11px;
    font-weight: 700;
    letter-spacing: 0.2em;
    text-transform: uppercase;
    color: rgba(255,255,255,0.35);
    padding: 0 36px;
  }
  .ab-ticker-dot {
    width: 5px; height: 5px;
    border-radius: 50%;
    background: var(--gold-bright);
    flex-shrink: 0;
  }
  @keyframes ticker {
    0%   { transform: translateX(0); }
    100% { transform: translateX(-50%); }
  }

  /* ── STATS ── */
  .ab-stats {
    display: grid;
    grid-template-columns: repeat(4, 1fr);
    border-bottom: 1px solid var(--border);
    background: var(--card);
    box-shadow: var(--shadow-sm);
  }
  .ab-stat {
    padding: 56px 40px;
    border-right: 1px solid var(--border);
    position: relative;
    overflow: hidden;
    transition: background var(--transition);
  }
  .ab-stat:last-child { border-right: none; }
  .ab-stat:hover { background: var(--surface); }
  .ab-stat-num {
    font-family: var(--font-display);
    font-size: 58px;
    line-height: 1;
    font-weight: 800;
    letter-spacing: -3px;
    background: linear-gradient(135deg, var(--primary) 0%, var(--gold-bright) 100%);
    -webkit-background-clip: text; -webkit-text-fill-color: transparent;
    background-clip: text;
  }
  .ab-stat-num sup {
    font-size: 26px;
    vertical-align: super;
    letter-spacing: 0;
  }
  .ab-stat-label {
    font-size: 11px;
    font-weight: 700;
    letter-spacing: 0.18em;
    text-transform: uppercase;
    color: var(--muted);
    margin-top: 10px;
  }
  .ab-stat-bar {
    position: absolute;
    bottom: 0; left: 0;
    height: 3px;
    background: linear-gradient(90deg, var(--primary), var(--gold-bright), transparent);
    width: 0;
    transition: width 1.3s cubic-bezier(0.16,1,0.3,1);
    border-radius: 0 2px 0 0;
  }
  .ab-stat.visible .ab-stat-bar { width: 100%; }

  /* ── SECTION ── */
  .ab-section {
    max-width: 1200px;
    margin: 0 auto;
    padding: 100px 40px;
  }
  .ab-section-label {
    font-size: 10px;
    font-weight: 800;
    letter-spacing: 0.4em;
    text-transform: uppercase;
    color: var(--gold);
    margin-bottom: 12px;
  }
  .ab-section-title {
    font-family: var(--font-display);
    font-size: clamp(36px, 5vw, 60px);
    font-weight: 800;
    letter-spacing: -2px;
    line-height: 1.05;
    color: var(--text);
    margin: 0 0 48px;
  }

  /* ── STORY ── */
  .ab-story-grid {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 72px;
    align-items: center;
  }
  .ab-story-text p {
    font-size: 15.5px;
    font-weight: 500;
    line-height: 1.85;
    color: var(--muted);
    margin-bottom: 18px;
  }
  .ab-story-text p strong { color: var(--text); font-weight: 700; }
  .ab-story-visual {
    position: relative;
    aspect-ratio: 4/5;
    background: var(--bg2);
    border-radius: 18px;
    overflow: hidden;
    box-shadow: var(--shadow-xl);
    border: 1px solid var(--border);
  }
  .ab-story-visual img {
    width: 100%; height: 100%;
    object-fit: cover; object-position: center;
    display: block;
  }
  .ab-story-visual-badge {
    position: absolute;
    bottom: 20px; left: 20px;
    background: linear-gradient(135deg, var(--primary), var(--primary-dark));
    padding: 12px 18px;
    border-radius: 12px;
    box-shadow: var(--shadow-lg);
    border: 1px solid rgba(255,255,255,0.12);
  }
  .ab-story-visual-badge span {
    font-family: var(--font-display);
    font-size: 17px;
    font-weight: 800;
    letter-spacing: -0.3px;
    color: #fff;
    display: block;
  }
  .ab-story-visual-badge small {
    display: block;
    font-size: 10px;
    font-weight: 700;
    letter-spacing: 0.18em;
    text-transform: uppercase;
    color: rgba(255,255,255,0.6);
    margin-top: 2px;
  }
  .ab-story-accent {
    position: absolute;
    top: 18px; right: 18px;
    width: 48px; height: 48px;
    background: var(--gold-light);
    border: 1px solid rgba(201,150,10,0.3);
    border-radius: 12px;
    display: flex;
    align-items: center;
    justify-content: center;
    color: var(--gold);
    box-shadow: var(--shadow);
  }

  /* ── VALUES ── */
  .ab-values-bg {
    background: var(--surface);
    border-top: 1px solid var(--border);
    border-bottom: 1px solid var(--border);
  }
  .ab-values-grid {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 16px;
    padding: 0 40px 80px;
    max-width: 1200px;
    margin: 0 auto;
  }
  .ab-value-card {
    background: var(--card);
    border: 1px solid var(--border);
    border-radius: 18px;
    padding: 36px 32px;
    position: relative;
    overflow: hidden;
    transition: all var(--transition);
    box-shadow: var(--shadow-sm);
  }
  .ab-value-card::before {
    content: '';
    position: absolute; top: 0; left: 0; right: 0;
    height: 3px;
    background: linear-gradient(90deg, var(--primary), var(--gold-bright));
    opacity: 0;
    transition: opacity var(--transition);
    border-radius: 18px 18px 0 0;
  }
  .ab-value-card:hover {
    transform: translateY(-4px);
    border-color: rgba(26,53,102,0.2);
    box-shadow: var(--shadow-lg);
  }
  .ab-value-card:hover::before { opacity: 1; }
  .ab-value-num {
    font-family: var(--font-display);
    font-size: 11px;
    font-weight: 800;
    letter-spacing: 0.3em;
    color: var(--gold);
    margin-bottom: 20px;
  }
  .ab-value-icon {
    width: 52px; height: 52px;
    background: var(--primary-light);
    border: 1px solid rgba(26,53,102,0.15);
    border-radius: 14px;
    display: flex; align-items: center; justify-content: center;
    color: var(--primary);
    margin-bottom: 18px;
    transition: all var(--transition);
  }
  .ab-value-card:hover .ab-value-icon {
    background: var(--gold-light);
    border-color: rgba(201,150,10,0.2);
    color: var(--gold);
  }
  .ab-value-title {
    font-family: var(--font-display);
    font-size: 18px;
    font-weight: 700;
    color: var(--text);
    margin-bottom: 12px;
    letter-spacing: -0.3px;
  }
  .ab-value-desc {
    font-size: 13.5px;
    font-weight: 500;
    line-height: 1.75;
    color: var(--muted);
  }

  /* ── TEAM ── */
  .ab-team-grid {
    display: grid;
    grid-template-columns: repeat(4, 1fr);
    gap: 20px;
    margin-top: 48px;
  }
  .ab-team-card {
    position: relative;
    overflow: hidden;
    cursor: pointer;
    border-radius: 16px;
    border: 1px solid var(--border);
    box-shadow: var(--shadow-sm);
    transition: box-shadow var(--transition), transform var(--transition);
    background: var(--card);
  }
  .ab-team-card:hover { box-shadow: var(--shadow-lg); transform: translateY(-4px); }
  .ab-team-photo {
    aspect-ratio: 3/4;
    background: var(--bg2);
    position: relative;
    overflow: hidden;
  }
  .ab-team-photo-inner {
    position: absolute; inset: 0;
    display: flex; align-items: center; justify-content: center;
    background: linear-gradient(160deg, var(--primary-light) 0%, var(--bg3) 100%);
    color: var(--primary);
    transition: transform 0.5s cubic-bezier(0.16,1,0.3,1);
  }
  .ab-team-card:hover .ab-team-photo-inner { transform: scale(1.05); }
  .ab-team-overlay {
    position: absolute;
    bottom: 0; left: 0; right: 0;
    background: linear-gradient(transparent, rgba(15,32,72,0.92));
    padding: 40px 18px 18px;
    transform: translateY(100%);
    transition: transform 0.4s cubic-bezier(0.16,1,0.3,1);
  }
  .ab-team-card:hover .ab-team-overlay { transform: translateY(0); }
  .ab-team-overlay p {
    font-size: 12px;
    font-weight: 500;
    color: rgba(255,255,255,0.82);
    line-height: 1.6;
    margin: 0;
  }
  .ab-team-info {
    padding: 16px 18px 18px;
    border-top: 1px solid var(--border);
  }
  .ab-team-name {
    font-family: var(--font-display);
    font-size: 15px;
    font-weight: 700;
    letter-spacing: -0.2px;
    color: var(--text);
  }
  .ab-team-role {
    font-size: 11px;
    font-weight: 700;
    letter-spacing: 0.18em;
    text-transform: uppercase;
    color: var(--gold);
    margin-top: 4px;
  }

  /* ── TIMELINE ── */
  .ab-timeline {
    position: relative;
    padding-left: 56px;
    max-width: 700px;
  }
  .ab-timeline::before {
    content: '';
    position: absolute;
    left: 16px; top: 8px; bottom: 0;
    width: 2px;
    background: linear-gradient(to bottom, var(--primary), var(--gold-bright), transparent);
    border-radius: 2px;
  }
  .ab-timeline-item {
    position: relative;
    margin-bottom: 48px;
    opacity: 0;
    transform: translateX(-16px);
    transition: all 0.55s cubic-bezier(0.16,1,0.3,1);
  }
  .ab-timeline-item.visible { opacity: 1; transform: translateX(0); }
  .ab-timeline-dot {
    position: absolute;
    left: -44px; top: 6px;
    width: 14px; height: 14px;
    background: var(--gold);
    border-radius: 50%;
    border: 3px solid var(--bg);
    box-shadow: 0 0 0 2px var(--gold);
  }
  .ab-timeline-year {
    font-family: var(--font-display);
    font-size: 11px;
    font-weight: 800;
    letter-spacing: 0.25em;
    color: var(--gold);
    margin-bottom: 6px;
    text-transform: uppercase;
  }
  .ab-timeline-event {
    font-family: var(--font-display);
    font-size: 22px;
    font-weight: 700;
    letter-spacing: -0.4px;
    color: var(--text);
    margin-bottom: 8px;
  }
  .ab-timeline-desc {
    font-size: 14px;
    font-weight: 500;
    color: var(--muted);
    line-height: 1.72;
  }

  /* ── CTA ── */
  .ab-cta-section {
    background: var(--primary-dark);
    border-top: 1px solid rgba(201,150,10,0.15);
    padding: 110px 40px;
    text-align: center;
    position: relative;
    overflow: hidden;
  }
  .ab-cta-section::before {
    content: '';
    position: absolute; inset: 0;
    background: radial-gradient(ellipse 70% 70% at 50% 100%, rgba(201,150,10,0.14), transparent);
  }
  .ab-cta-section::after {
    content: '';
    position: absolute; inset: 0;
    background-image: radial-gradient(circle, rgba(255,255,255,0.05) 1px, transparent 1px);
    background-size: 36px 36px;
    mask-image: radial-gradient(ellipse 70% 70% at 50% 50%, black 0%, transparent 80%);
  }
  .ab-cta-title {
    font-family: var(--font-display);
    font-size: clamp(48px, 9vw, 100px);
    line-height: 0.95;
    font-weight: 800;
    letter-spacing: -4px;
    color: #fff;
    position: relative; z-index: 1;
    margin-bottom: 36px;
  }
  .ab-cta-title em {
    font-style: normal;
    background: linear-gradient(135deg, var(--gold-bright), var(--gold));
    -webkit-background-clip: text; -webkit-text-fill-color: transparent;
    background-clip: text;
  }
  .ab-cta-btns {
    display: flex;
    gap: 14px;
    justify-content: center;
    position: relative; z-index: 1;
  }
  .ab-btn-primary {
    display: inline-flex; align-items: center; gap: 8px;
    background: var(--gold);
    color: #fff;
    font-family: var(--font-display);
    font-size: 13px; font-weight: 700;
    letter-spacing: 0.08em; text-transform: uppercase;
    padding: 15px 36px;
    border: none; border-radius: 12px;
    cursor: pointer;
    transition: all var(--transition);
    box-shadow: 0 8px 28px rgba(201,150,10,0.4);
  }
  .ab-btn-primary:hover {
    background: var(--gold-bright);
    transform: translateY(-2px);
    box-shadow: 0 14px 40px rgba(201,150,10,0.5);
  }
  .ab-btn-outline {
    display: inline-flex; align-items: center; gap: 8px;
    background: rgba(255,255,255,0.06);
    color: rgba(255,255,255,0.9);
    font-family: var(--font-display);
    font-size: 13px; font-weight: 700;
    letter-spacing: 0.08em; text-transform: uppercase;
    padding: 14px 36px;
    border: 1.5px solid rgba(255,255,255,0.2);
    border-radius: 12px;
    cursor: pointer;
    transition: all var(--transition);
  }
  .ab-btn-outline:hover {
    border-color: rgba(240,180,41,0.5);
    background: rgba(240,180,41,0.08);
    color: #fff;
    transform: translateY(-1px);
  }

  /* ── RESPONSIVE ── */
  @media (max-width: 1024px) {
    .ab-stats { grid-template-columns: repeat(2, 1fr); }
    .ab-team-grid { grid-template-columns: repeat(2, 1fr); }
    .ab-values-grid { grid-template-columns: 1fr 1fr; }
    .ab-story-grid { grid-template-columns: 1fr; gap: 48px; }
  }
  @media (max-width: 640px) {
    .ab-stats { grid-template-columns: 1fr 1fr; }
    .ab-stat { padding: 36px 22px; }
    .ab-stat-num { font-size: 42px; }
    .ab-values-grid { grid-template-columns: 1fr; padding: 0 20px 60px; }
    .ab-team-grid { grid-template-columns: 1fr 1fr; }
    .ab-section { padding: 72px 20px; }
    .ab-cta-btns { flex-direction: column; align-items: center; }
    .ab-hero-title { letter-spacing: -2px; }
  }
`;

/* ─── DATA ─────────────────────────────────────────────────── */
const STATS = [
  { num: "12", suffix: "K+", label: "Vehicles Available" },
  { num: "98", suffix: "%", label: "Customer Satisfaction" },
  { num: "50", suffix: "+", label: "Cities Covered" },
  { num: "8", suffix: "Yrs", label: "Industry Experience" },
];

const VALUES = [
  { icon: <WrenchIcon />, title: "Zero Compromise", desc: "Every vehicle undergoes a rigorous 80-point inspection. We don't cut corners — not on safety, not on cleanliness, not on performance." },
  { icon: <BoltIcon />, title: "Instant Mobility", desc: "Book in under 60 seconds. Our real-time availability system eliminates the back-and-forth. Your time is the most valuable thing you own." },
  { icon: <ShieldIcon />, title: "Full Transparency", desc: "No hidden charges, no fine print traps. The price you see is the price you pay. Our trust score holds every party accountable." },
  { icon: <LeafIcon />, title: "Sustainable Fleet", desc: "30% of our fleet is electric or hybrid. We're investing in green mobility because the road ahead should be worth driving on." },
  { icon: <HandshakeIcon />, title: "Vendor Partnership", desc: "We don't just list cars — we build businesses. Our ecosystem gives local fleet owners the tools and reach to scale." },
  { icon: <BarChartIcon />, title: "Data-Driven Trust", desc: "Our trust score engine evaluates drivers, vendors, and customers. Better actors get better deals. That's how markets should work." },
];

const TEAM = [
  { name: "Arjun Mehta", role: "CEO & Founder", bio: "Former McKinsey consultant. Built two mobility startups before CarRental. Obsessed with operational excellence." },
  { name: "Priya Sharma", role: "CTO", bio: "Ex-Ola engineering lead. Architected systems serving 10M+ transactions monthly. Coffee-powered problem solver." },
  { name: "Rohan Das", role: "Head of Fleet", bio: "15 years in automotive operations. Managed fleets across 3 countries. If it has wheels, he knows it." },
  { name: "Ananya Rao", role: "Head of Partnerships", bio: "Scaled vendor networks from 12 to 400+ partners in 18 months. She turns relationships into revenue." },
];

const TIMELINE = [
  { year: "2017", event: "The Garage Begins", desc: "Founded in a Pune garage with 8 cars and a spreadsheet. Our first booking came from a wedding in Lonavala." },
  { year: "2019", event: "Tech-First Pivot", desc: "Rebuilt the entire platform from scratch. Introduced real-time tracking, digital KYC, and the vendor portal." },
  { year: "2021", event: "Series A — ₹42 Cr", desc: "Closed Series A funding. Expanded to 12 cities, launched the driver portal, and onboarded 200+ vendors." },
  { year: "2023", event: "EV Fleet Launch", desc: "India's first rental platform to offer dedicated EV booking lanes. 800 electric vehicles added in Year 1." },
  { year: "2024", event: "50 Cities. 12,000 Cars.", desc: "The numbers speak. But more importantly — a 98% satisfaction score. That's the metric we care about most." },
];

const TICKER_ITEMS = [
  "PREMIUM FLEET", "INSTANT BOOKING", "VERIFIED VENDORS", "REAL-TIME TRACKING",
  "ZERO HIDDEN FEES", "24/7 SUPPORT", "ELECTRIC VEHICLES", "TRUSTED BY 500K+",
];

/* ─── HOOK ─────────────────────────────────────────────────── */
function useInView(ref) {
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const obs = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) { setVisible(true); obs.disconnect(); } },
      { threshold: 0.15 }
    );
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, [ref]);
  return visible;
}

/* ─── COMPONENT ─────────────────────────────────────────────── */
export default function AboutPage({ onNavigate }) {
  const statsRef = useRef(null);
  const timelineRef = useRef(null);
  const statsVisible = useInView(statsRef);
  const timelineVisible = useInView(timelineRef);

  return (
    <>
      <style>{css}</style>
      <div className="about-root">

        {/* ── HERO ── */}
        <section className="ab-hero">
          <div className="ab-hero-bg" />
          <div className="ab-hero-content">
            <div className="ab-eyebrow">Est. 2017 — Pimpri, Pune</div>
            <h1 className="ab-hero-title">
              Drive
              <span>Further</span>
            </h1>
            <p className="ab-hero-sub">
              We're not a car rental company. We're a mobility infrastructure
              for the next generation of Indian drivers — bold, fast, and uncompromising.
            </p>
            <button className="ab-hero-cta" onClick={() => onNavigate?.("browse-cars")}>
              Explore Our Fleet <ArrowRightIcon />
            </button>
          </div>
        </section>

        {/* ── TICKER ── */}
        <div className="ab-ticker">
          <div className="ab-ticker-inner">
            {[...TICKER_ITEMS, ...TICKER_ITEMS].map((item, i) => (
              <span key={i} className="ab-ticker-item">
                <span className="ab-ticker-dot" />{item}
              </span>
            ))}
          </div>
        </div>

        {/* ── STATS ── */}
        <div className="ab-stats" ref={statsRef}>
          {STATS.map((s, i) => (
            <div key={i} className={`ab-stat${statsVisible ? " visible" : ""}`}>
              <div className="ab-stat-num">{s.num}<sup>{s.suffix}</sup></div>
              <div className="ab-stat-label">{s.label}</div>
              <div className="ab-stat-bar" style={{ transitionDelay: `${i * 0.15}s` }} />
            </div>
          ))}
        </div>

        {/* ── STORY ── */}
        <div className="ab-section">
          <div className="ab-section-label">Our Story</div>
          <div className="ab-story-grid">
            <div className="ab-story-text">
              <h2 className="ab-section-title">Built in a<br />Garage.</h2>
              <p>
                <strong>It started with a problem we lived every day.</strong> Rentals that ghost you
                at midnight. Hidden charges that show up at checkout. Cars that look nothing like their
                photos. We were customers first — and we built CarRental because we were tired of getting burned.
              </p>
              <p>
                Today, we operate the most trusted rental platform in India — connecting{" "}
                <strong>verified vendors, professional drivers, and real customers</strong> through a system
                built on radical transparency.
              </p>
              <p>
                Our trust score engine, real-time fleet tracking, and digital damage reporting are industry firsts.
                But the real technology is in the culture — a relentless commitment to doing the unsexy,
                operational work that makes mobility actually reliable.
              </p>
            </div>
            <div className="ab-story-visual">
              <img
                src="https://i.pinimg.com/1200x/ce/07/5d/ce075def7699a258007f2088a8bfa116.jpg"
                alt="Our Story"
              />
              <div className="ab-story-visual-badge">
                <span>Since 2017</span>
                <small>Pune → Pan-India</small>
              </div>
              <div className="ab-story-accent">
                <TrophyIcon />
              </div>
            </div>
          </div>
        </div>

        {/* ── VALUES ── */}
        <div className="ab-values-bg">
          <div className="ab-section" style={{ paddingBottom: 0 }}>
            <div className="ab-section-label">What We Stand For</div>
            <h2 className="ab-section-title">Our Principles</h2>
          </div>
          <div className="ab-values-grid">
            {VALUES.map((v, i) => (
              <div key={i} className="ab-value-card">
                <div className="ab-value-num">0{i + 1}</div>
                <div className="ab-value-icon">{v.icon}</div>
                <div className="ab-value-title">{v.title}</div>
                <p className="ab-value-desc">{v.desc}</p>
              </div>
            ))}
          </div>
        </div>

        {/* ── TIMELINE ── */}
        <div className="ab-section">
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 72 }}>
            <div>
              <div className="ab-section-label">Milestones</div>
              <h2 className="ab-section-title">How We<br />Got Here</h2>
              <p style={{ color: "var(--muted)", fontWeight: 500, lineHeight: 1.8, maxWidth: 360, fontSize: 15 }}>
                Seven years of grinding, pivoting, and doubling down on what works.
                Here's the honest version of our journey.
              </p>
            </div>
            <div className="ab-timeline" ref={timelineRef}>
              {TIMELINE.map((t, i) => (
                <div
                  key={i}
                  className={`ab-timeline-item${timelineVisible ? " visible" : ""}`}
                  style={{ transitionDelay: `${i * 0.12}s` }}
                >
                  <div className="ab-timeline-dot" />
                  <div className="ab-timeline-year">{t.year}</div>
                  <div className="ab-timeline-event">{t.event}</div>
                  <p className="ab-timeline-desc">{t.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* ── TEAM ── */}
        <div className="ab-section" style={{ paddingTop: 0 }}>
          <div className="ab-section-label">The People</div>
          <h2 className="ab-section-title">Meet the Team</h2>
          <div className="ab-team-grid">
            {TEAM.map((m, i) => (
              <div key={i} className="ab-team-card">
                <div className="ab-team-photo">
                  <div className="ab-team-photo-inner">
                    <UserIcon />
                  </div>
                  <div className="ab-team-overlay">
                    <p>{m.bio}</p>
                  </div>
                </div>
                <div className="ab-team-info">
                  <div className="ab-team-name">{m.name}</div>
                  <div className="ab-team-role">{m.role}</div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* ── CTA ── */}
        <div className="ab-cta-section">
          <h2 className="ab-cta-title">
            Ready to<br /><em>Drive?</em>
          </h2>
          <div className="ab-cta-btns">
            <button className="ab-btn-primary" onClick={() => onNavigate?.("browse-cars")}>
              Browse Cars <ArrowRightIcon />
            </button>
            <button className="ab-btn-outline" onClick={() => onNavigate?.("contact")}>
              Contact Us
            </button>
          </div>
        </div>

      </div>
    </>
  );
}