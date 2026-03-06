import React, { useState, useRef } from "react";

/* ─── SVG ICONS ─────────────────────────────────────────────── */
const PhoneIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07A19.5 19.5 0 013.07 10.8 19.79 19.79 0 01.22 2.18 2 2 0 012.18 0h3a2 2 0 012 1.72c.127.96.361 1.903.7 2.81a2 2 0 01-.45 2.11L6.91 7.91a16 16 0 006.18 6.18l1.28-1.28a2 2 0 012.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0122 16.92z" />
  </svg>
);
const MailIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
    <polyline points="22,6 12,13 2,6" />
  </svg>
);
const MapPinIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M21 10c0 7-9 13-9 13S3 17 3 10a9 9 0 0118 0z" />
    <circle cx="12" cy="10" r="3" />
  </svg>
);
const MessageIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M21 15a2 2 0 01-2 2H7l-4 4V5a2 2 0 012-2h14a2 2 0 012 2z" />
  </svg>
);
const CheckIcon = () => (
  <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
    <polyline points="20 6 9 17 4 12" />
  </svg>
);
const ArrowRightIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
    <line x1="5" y1="12" x2="19" y2="12" /><polyline points="12 5 19 12 12 19" />
  </svg>
);
const ExternalIcon = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M18 13v6a2 2 0 01-2 2H5a2 2 0 01-2-2V8a2 2 0 012-2h6" />
    <polyline points="15 3 21 3 21 9" /><line x1="10" y1="14" x2="21" y2="3" />
  </svg>
);

/* ─── STYLES ─────────────────────────────────────────────────── */
const css = `
  @import url('https://fonts.googleapis.com/css2?family=Nunito:wght@400;500;600;700;800&family=Sora:wght@400;600;700;800&display=swap');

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

    --success:       #166534;
    --success-light: #dcfce7;
    --danger:        #991b1b;
    --danger-light:  #fee2e2;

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

  .ct-root {
    background: var(--bg);
    color: var(--text);
    font-family: var(--font);
    min-height: 100vh;
    overflow-x: hidden;
    -webkit-font-smoothing: antialiased;
  }

  /* ── HERO ── */
  .ct-hero {
    position: relative;
    padding: 130px 40px 80px;
    overflow: hidden;
    background: var(--primary-dark);
  }

  .ct-hero-mesh {
    position: absolute; inset: 0; pointer-events: none;
    background:
      radial-gradient(ellipse 60% 70% at 80% 30%, rgba(201,150,10,0.18) 0%, transparent 65%),
      radial-gradient(ellipse 50% 50% at 15% 80%, rgba(26,53,102,0.4) 0%, transparent 60%);
  }

  .ct-hero-dots {
    position: absolute; inset: 0; pointer-events: none;
    background-image: radial-gradient(circle, rgba(255,255,255,0.06) 1px, transparent 1px);
    background-size: 36px 36px;
    mask-image: radial-gradient(ellipse 80% 80% at 50% 0%, black 0%, transparent 75%);
  }

  .ct-hero-inner {
    position: relative; z-index: 2;
    max-width: 1200px;
    margin: 0 auto;
  }

  .ct-eyebrow {
    display: inline-flex;
    align-items: center;
    gap: 10px;
    font-size: 11px;
    font-weight: 800;
    letter-spacing: 0.3em;
    text-transform: uppercase;
    color: var(--gold-bright);
    margin-bottom: 24px;
  }
  .ct-eyebrow-line {
    width: 28px; height: 2px;
    background: var(--gold-bright);
    border-radius: 2px;
  }

  .ct-hero-title {
    font-family: var(--font-display);
    font-size: clamp(60px, 11vw, 130px);
    line-height: 0.92;
    font-weight: 800;
    letter-spacing: -3px;
    margin: 0 0 28px;
    color: #fff;
  }
  .ct-hero-title .outline {
    color: transparent;
    -webkit-text-stroke: 2px rgba(240,180,41,0.5);
  }

  .ct-hero-sub {
    font-size: 16px;
    font-weight: 500;
    color: rgba(255,255,255,0.6);
    max-width: 480px;
    line-height: 1.75;
  }

  /* ── DIVIDER ── */
  .ct-divider {
    width: 100%;
    height: 1px;
    background: linear-gradient(90deg, transparent, rgba(201,150,10,0.3), transparent);
  }

  /* ── MAIN GRID ── */
  .ct-main {
    max-width: 1200px;
    margin: 0 auto;
    padding: 80px 40px 120px;
    display: grid;
    grid-template-columns: 1fr 1.2fr;
    gap: 80px;
    align-items: start;
  }

  /* ── LEFT PANEL ── */
  .ct-panel-label {
    font-size: 10px;
    font-weight: 800;
    letter-spacing: 0.35em;
    text-transform: uppercase;
    color: var(--gold);
    margin-bottom: 14px;
  }

  .ct-panel-heading {
    font-family: var(--font-display);
    font-size: 38px;
    font-weight: 800;
    letter-spacing: -1px;
    color: var(--text);
    margin-bottom: 14px;
    line-height: 1.1;
  }

  .ct-panel-desc {
    font-size: 14px;
    font-weight: 500;
    color: var(--muted);
    line-height: 1.8;
    margin-bottom: 40px;
    max-width: 380px;
  }

  /* Contact Info Cards */
  .ct-info-stack {
    display: flex;
    flex-direction: column;
    gap: 3px;
  }

  .ct-info-card {
    display: flex;
    align-items: center;
    gap: 18px;
    padding: 20px 22px;
    background: var(--card);
    border: 1px solid var(--border);
    border-radius: 12px;
    cursor: pointer;
    transition: all var(--transition);
    position: relative;
    overflow: hidden;
    box-shadow: var(--shadow-sm);
  }
  .ct-info-card::before {
    content: '';
    position: absolute;
    left: 0; top: 0; bottom: 0;
    width: 3px;
    background: linear-gradient(to bottom, var(--primary), var(--gold-bright));
    transform: scaleY(0);
    transition: transform var(--transition);
    transform-origin: bottom;
    border-radius: 0 2px 2px 0;
  }
  .ct-info-card:hover {
    background: var(--surface);
    border-color: rgba(26,53,102,0.2);
    transform: translateX(5px);
    box-shadow: var(--shadow);
  }
  .ct-info-card:hover::before { transform: scaleY(1); }

  .ct-info-icon {
    width: 46px; height: 46px;
    background: var(--primary-light);
    border: 1px solid rgba(26,53,102,0.15);
    border-radius: 12px;
    display: flex;
    align-items: center;
    justify-content: center;
    color: var(--primary);
    flex-shrink: 0;
    transition: background var(--transition);
  }
  .ct-info-card:hover .ct-info-icon {
    background: var(--gold-light);
    border-color: rgba(201,150,10,0.25);
    color: var(--gold);
  }

  .ct-info-label {
    font-size: 10px;
    font-weight: 800;
    letter-spacing: 0.25em;
    text-transform: uppercase;
    color: var(--softer);
    margin-bottom: 3px;
  }
  .ct-info-value {
    font-size: 14px;
    font-weight: 700;
    color: var(--text);
  }
  .ct-info-sub {
    font-size: 12px;
    color: var(--muted);
    margin-top: 2px;
    font-weight: 500;
  }

  /* Hours */
  .ct-hours {
    margin-top: 28px;
    padding: 26px;
    background: var(--card);
    border: 1px solid var(--border);
    border-radius: 14px;
    position: relative;
    box-shadow: var(--shadow-sm);
  }
  .ct-hours::before {
    content: '';
    position: absolute; top: 0; left: 0; right: 0;
    height: 3px;
    background: linear-gradient(90deg, var(--primary), var(--gold-bright));
    border-radius: 14px 14px 0 0;
  }

  .ct-hours-title {
    font-family: var(--font-display);
    font-size: 16px;
    font-weight: 700;
    color: var(--text);
    margin-bottom: 16px;
    letter-spacing: -0.3px;
  }
  .ct-hours-row {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 9px 0;
    border-bottom: 1px solid var(--border);
    font-size: 13px;
  }
  .ct-hours-row:last-child { border-bottom: none; }
  .ct-hours-day { color: var(--muted); font-weight: 600; }
  .ct-hours-time { color: var(--text); font-weight: 700; }
  .ct-hours-time.closed { color: var(--softer); font-style: italic; }

  .ct-live-badge {
    display: inline-flex;
    align-items: center;
    gap: 6px;
    font-size: 11px;
    font-weight: 800;
    letter-spacing: 0.12em;
    text-transform: uppercase;
    position: absolute;
    top: 26px; right: 26px;
    padding: 4px 10px;
    border-radius: 999px;
  }
  .ct-live-badge.open {
    background: #dcfce7;
    color: #166534;
    border: 1px solid rgba(22,101,52,0.2);
  }
  .ct-live-badge.closed-badge {
    background: #fee2e2;
    color: #991b1b;
    border: 1px solid rgba(153,27,27,0.2);
  }
  .ct-live-dot-anim {
    width: 7px; height: 7px;
    border-radius: 50%;
    flex-shrink: 0;
  }
  .ct-live-badge.open .ct-live-dot-anim {
    background: #16a34a;
    animation: pulse-green 2s infinite;
  }
  .ct-live-badge.closed-badge .ct-live-dot-anim {
    background: #dc2626;
  }
  @keyframes pulse-green {
    0%,100% { opacity:1; box-shadow: 0 0 0 0 rgba(22,163,74,0.4); }
    50%      { opacity:0.8; box-shadow: 0 0 0 5px rgba(22,163,74,0); }
  }

  /* ── FORM PANEL ── */
  .ct-form-wrap {
    background: var(--card);
    border: 1px solid var(--border);
    border-radius: 20px;
    padding: 44px;
    position: relative;
    overflow: hidden;
    box-shadow: var(--shadow-lg);
  }
  .ct-form-wrap::before {
    content: '';
    position: absolute; top: 0; left: 0; right: 0;
    height: 4px;
    background: linear-gradient(90deg, var(--primary), var(--primary-dark), var(--gold-bright));
    border-radius: 20px 20px 0 0;
  }
  .ct-form-wrap::after {
    content: '';
    position: absolute; top: 0; right: 0;
    width: 140px; height: 140px;
    background: linear-gradient(225deg, var(--gold-light), transparent);
    pointer-events: none;
    border-radius: 0 20px 0 0;
    opacity: 0.5;
  }

  .ct-form-title {
    font-family: var(--font-display);
    font-size: 26px;
    font-weight: 800;
    letter-spacing: -0.5px;
    color: var(--text);
    margin-bottom: 6px;
  }
  .ct-form-desc {
    font-size: 13px;
    color: var(--muted);
    margin-bottom: 32px;
    line-height: 1.6;
    font-weight: 500;
  }

  /* Chips */
  .ct-chips {
    display: flex;
    flex-wrap: wrap;
    gap: 8px;
    margin-bottom: 24px;
  }
  .ct-chip {
    font-family: var(--font);
    font-size: 11.5px;
    font-weight: 700;
    letter-spacing: 0.05em;
    padding: 6px 14px;
    border: 1.5px solid var(--border2);
    color: var(--muted);
    background: var(--bg2);
    border-radius: 999px;
    cursor: pointer;
    transition: all var(--transition);
  }
  .ct-chip:hover { border-color: rgba(26,53,102,0.4); color: var(--primary); background: var(--primary-light); }
  .ct-chip.active {
    background: var(--primary);
    border-color: var(--primary);
    color: #fff;
    box-shadow: 0 4px 12px rgba(26,53,102,0.3);
  }

  /* Fields */
  .ct-field-row {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 14px;
    margin-bottom: 14px;
  }
  .ct-field {
    display: flex;
    flex-direction: column;
    gap: 7px;
    margin-bottom: 14px;
  }
  .ct-field-row .ct-field { margin-bottom: 0; }

  .ct-label {
    font-size: 10.5px;
    font-weight: 800;
    letter-spacing: 0.2em;
    text-transform: uppercase;
    color: var(--muted);
  }
  .ct-input {
    background: var(--bg);
    border: 1.5px solid var(--border2);
    border-radius: 10px;
    color: var(--text);
    font-family: var(--font);
    font-size: 14px;
    font-weight: 600;
    padding: 12px 14px;
    outline: none;
    transition: border-color var(--transition), box-shadow var(--transition), background var(--transition);
    width: 100%;
    box-sizing: border-box;
  }
  .ct-input::placeholder { color: var(--softer); font-weight: 400; }
  .ct-input:focus {
    border-color: var(--primary);
    box-shadow: 0 0 0 3px var(--primary-glow);
    background: var(--card);
  }
  .ct-textarea { resize: vertical; min-height: 120px; line-height: 1.6; }

  /* Submit */
  .ct-submit {
    width: 100%;
    padding: 16px;
    background: linear-gradient(135deg, var(--primary) 0%, var(--primary-dark) 100%);
    border: none;
    border-radius: 12px;
    color: #fff;
    font-family: var(--font-display);
    font-size: 14px;
    font-weight: 700;
    letter-spacing: 0.08em;
    text-transform: uppercase;
    cursor: pointer;
    transition: all var(--transition);
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 10px;
    margin-top: 8px;
    box-shadow: 0 6px 24px rgba(26,53,102,0.35);
  }
  .ct-submit:hover:not(:disabled) {
    transform: translateY(-2px);
    box-shadow: 0 12px 36px rgba(26,53,102,0.45), 0 0 0 2px rgba(240,180,41,0.3);
    background: linear-gradient(135deg, var(--primary-dark) 0%, #08122e 100%);
  }
  .ct-submit:disabled {
    opacity: 0.6; cursor: not-allowed; transform: none; box-shadow: none;
  }

  /* Success overlay */
  .ct-success-overlay {
    position: absolute; inset: 0;
    background: var(--card);
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    gap: 14px;
    z-index: 10;
    animation: fadeInScale 0.35s ease;
    border-radius: 20px;
  }
  @keyframes fadeInScale {
    from { opacity: 0; transform: scale(0.96); }
    to   { opacity: 1; transform: scale(1); }
  }
  .ct-success-icon {
    width: 72px; height: 72px;
    background: var(--success-light);
    border: 1px solid rgba(22,101,52,0.25);
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
    color: var(--success);
  }
  .ct-success-title {
    font-family: var(--font-display);
    font-size: 26px;
    font-weight: 800;
    letter-spacing: -0.5px;
    color: var(--text);
  }
  .ct-success-msg {
    font-size: 14px;
    color: var(--muted);
    text-align: center;
    max-width: 280px;
    line-height: 1.7;
    font-weight: 500;
  }
  .ct-success-reset {
    margin-top: 6px;
    font-size: 12px;
    font-weight: 800;
    letter-spacing: 0.15em;
    text-transform: uppercase;
    color: var(--gold);
    cursor: pointer;
    background: none;
    border: none;
    font-family: var(--font);
    display: inline-flex; align-items: center; gap: 6px;
  }
  .ct-success-reset:hover { color: var(--primary); }

  /* ── FAQ ── */
  .ct-faq-section {
    background: var(--surface);
    border-top: 1px solid var(--border);
    padding: 100px 40px;
  }
  .ct-faq-inner {
    max-width: 1200px;
    margin: 0 auto;
    display: grid;
    grid-template-columns: 1fr 2fr;
    gap: 80px;
    align-items: start;
  }
  .ct-faq-title {
    font-family: var(--font-display);
    font-size: 48px;
    font-weight: 800;
    letter-spacing: -2px;
    line-height: 1.05;
    color: var(--text);
    margin-bottom: 14px;
  }
  .ct-faq-title span {
    background: linear-gradient(135deg, var(--primary), var(--gold-bright));
    -webkit-background-clip: text; -webkit-text-fill-color: transparent;
    background-clip: text;
  }
  .ct-faq-sub {
    font-size: 14px;
    color: var(--muted);
    line-height: 1.72;
    max-width: 260px;
    font-weight: 500;
  }

  .ct-faq-list { display: flex; flex-direction: column; gap: 4px; }
  .ct-faq-item {
    border: 1px solid var(--border);
    border-radius: 12px;
    overflow: hidden;
    background: var(--card);
    transition: border-color var(--transition), box-shadow var(--transition);
    box-shadow: var(--shadow-sm);
  }
  .ct-faq-item.open {
    border-color: rgba(26,53,102,0.25);
    box-shadow: var(--shadow);
  }
  .ct-faq-q {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 18px 22px;
    cursor: pointer;
    user-select: none;
    gap: 16px;
    transition: background var(--transition);
  }
  .ct-faq-q:hover { background: var(--bg2); }
  .ct-faq-q-text {
    font-size: 14px;
    font-weight: 700;
    color: var(--text);
    line-height: 1.4;
  }
  .ct-faq-arrow {
    width: 28px; height: 28px;
    background: var(--bg2);
    border: 1px solid var(--border2);
    border-radius: 50%;
    display: flex; align-items: center; justify-content: center;
    flex-shrink: 0;
    transition: all 0.3s cubic-bezier(0.34,1.56,0.64,1);
    color: var(--primary);
    font-size: 16px; font-weight: 700;
  }
  .ct-faq-item.open .ct-faq-arrow {
    transform: rotate(45deg);
    background: var(--primary-light);
    border-color: rgba(26,53,102,0.2);
  }
  .ct-faq-a {
    max-height: 0;
    overflow: hidden;
    transition: max-height 0.35s cubic-bezier(0.16,1,0.3,1);
  }
  .ct-faq-item.open .ct-faq-a { max-height: 220px; }
  .ct-faq-a-inner {
    padding: 0 22px 18px;
    padding-top: 14px;
    font-size: 13.5px;
    font-weight: 500;
    color: var(--muted);
    line-height: 1.8;
    border-top: 1px solid var(--border);
  }

  /* ── MAP STRIP ── */
  .ct-map-strip {
    background: var(--primary-dark);
    border-top: 1px solid rgba(255,255,255,0.06);
    padding: 60px 40px;
  }
  .ct-map-inner {
    max-width: 1200px;
    margin: 0 auto;
    display: flex;
    justify-content: space-between;
    align-items: center;
    gap: 40px;
    flex-wrap: wrap;
  }
  .ct-map-label {
    font-size: 10px;
    font-weight: 800;
    letter-spacing: 0.35em;
    text-transform: uppercase;
    color: var(--gold-bright);
    margin-bottom: 8px;
  }
  .ct-map-heading {
    font-family: var(--font-display);
    font-size: 30px;
    font-weight: 800;
    letter-spacing: -0.5px;
    color: #fff;
    margin-bottom: 8px;
  }
  .ct-map-addr {
    font-size: 14px;
    color: rgba(255,255,255,0.55);
    line-height: 1.65;
    font-weight: 500;
  }
  .ct-map-btn {
    display: inline-flex;
    align-items: center;
    gap: 10px;
    background: var(--gold);
    border: none;
    border-radius: 12px;
    color: #fff;
    font-family: var(--font-display);
    font-size: 13px;
    font-weight: 700;
    letter-spacing: 0.06em;
    text-transform: uppercase;
    padding: 14px 28px;
    cursor: pointer;
    transition: all var(--transition);
    text-decoration: none;
    box-shadow: 0 6px 24px rgba(201,150,10,0.35);
  }
  .ct-map-btn:hover {
    background: var(--gold-bright);
    transform: translateY(-2px);
    box-shadow: 0 12px 36px rgba(201,150,10,0.45);
  }

  /* ── RESPONSIVE ── */
  @media (max-width: 1024px) {
    .ct-main { grid-template-columns: 1fr; gap: 48px; }
    .ct-faq-inner { grid-template-columns: 1fr; gap: 40px; }
    .ct-faq-title { font-size: 38px; }
  }
  @media (max-width: 640px) {
    .ct-hero { padding: 110px 20px 60px; }
    .ct-main { padding: 56px 20px 80px; }
    .ct-form-wrap { padding: 28px 20px; }
    .ct-field-row { grid-template-columns: 1fr; }
    .ct-faq-section { padding: 60px 20px; }
    .ct-map-strip { padding: 40px 20px; }
    .ct-hero-title { font-size: 64px; }
  }

  @keyframes spin { to { transform: rotate(360deg); } }
`;

/* ─── DATA ─────────────────────────────────────────────────── */
const CONTACT_INFO = [
  { icon: <PhoneIcon />, label: "Phone", value: "+91 98765 43210", sub: "Mon–Sat, 8AM–9PM IST" },
  { icon: <MailIcon />, label: "Email", value: "support@carrental.in", sub: "We reply within 2 hours" },
  { icon: <MapPinIcon />, label: "Head Office", value: "Pimpri-Chinchwad, Pune", sub: "Maharashtra, India — 411018" },
  { icon: <MessageIcon />, label: "WhatsApp", value: "+91 98765 43210", sub: "Quick support & booking help" },
];

const HOURS = [
  { day: "Monday – Friday", time: "8:00 AM – 9:00 PM" },
  { day: "Saturday", time: "9:00 AM – 7:00 PM" },
  { day: "Sunday", time: "10:00 AM – 4:00 PM" },
  { day: "Public Holidays", time: "Closed", closed: true },
];

const SUBJECTS = ["Booking Help", "Payment Issue", "Vendor Enquiry", "Driver Support", "Damage Report", "General"];

const FAQS = [
  {
    q: "How do I cancel or modify my booking?",
    a: "Log into your dashboard → My Bookings → select the booking → Cancel or Modify. Cancellations made 24+ hours before pickup are fully refunded. Within 24 hours, a 10% fee applies.",
  },
  {
    q: "What documents do I need to rent a car?",
    a: "A valid driving licence, a government-issued photo ID (Aadhaar/Passport), and a selfie for verification. Everything is done digitally — no paperwork at pickup.",
  },
  {
    q: "Is fuel included in the rental price?",
    a: "No. The vehicle is provided with a full tank and must be returned full. If returned below the agreed level, a fuel surcharge is applied based on current rates.",
  },
  {
    q: "How does the trust score system work?",
    a: "Every user — customer, vendor, and driver — has a live trust score. It factors in cancellations, damage history, payment behaviour, and reviews. Higher scores unlock priority bookings and lower deposits.",
  },
  {
    q: "Can I become a vendor on CarRental?",
    a: "Yes. Register as a vendor, submit your fleet details and documents, and our team reviews your application within 48 hours. Approved vendors get a full management dashboard.",
  },
];

/* ─── COMPONENT ─────────────────────────────────────────────── */
export default function ContactPage({ onNavigate }) {
  const [subject, setSubject] = useState("General");
  const [form, setForm] = useState({ name: "", email: "", phone: "", message: "" });
  const [errors, setErrors] = useState({});
  const [sending, setSending] = useState(false);
  const [sent, setSent] = useState(false);
  const [openFaq, setOpenFaq] = useState(null);
  const formRef = useRef(null);

  const validate = () => {
    const e = {};
    if (!form.name.trim()) e.name = "Name is required";
    if (!form.email.match(/^[^\s@]+@[^\s@]+\.[^\s@]+$/)) e.email = "Valid email required";
    if (!form.message.trim()) e.message = "Message is required";
    return e;
  };

  const handleSubmit = async () => {
    const e = validate();
    if (Object.keys(e).length) { setErrors(e); return; }
    setErrors({});
    setSending(true);
    await new Promise(r => setTimeout(r, 1600));
    setSending(false);
    setSent(true);
  };

  const handleReset = () => {
    setSent(false);
    setForm({ name: "", email: "", phone: "", message: "" });
    setSubject("General");
  };

  const handleChange = (field, val) => {
    setForm(f => ({ ...f, [field]: val }));
    if (errors[field]) setErrors(e => ({ ...e, [field]: undefined }));
  };

  const isOpen = (() => {
    const now = new Date();
    const ist = new Date(now.toLocaleString("en-US", { timeZone: "Asia/Kolkata" }));
    const day = ist.getDay();
    const hour = ist.getHours();
    if (day === 0) return hour >= 10 && hour < 16;
    if (day === 6) return hour >= 9 && hour < 19;
    return hour >= 8 && hour < 21;
  })();

  return (
    <>
      <style>{css}</style>
      <div className="ct-root">

        {/* ── HERO ── */}
        <section className="ct-hero">
          <div className="ct-hero-mesh" />
          <div className="ct-hero-dots" />
          <div className="ct-hero-inner">
            <div className="ct-eyebrow">
              <span className="ct-eyebrow-line" />
              Get In Touch
            </div>
            <h1 className="ct-hero-title">
              Let's<br />
              <span className="outline">Talk.</span>
            </h1>
            <p className="ct-hero-sub">
              Questions about your booking, vendor partnerships, or just want to say
              hello — we're a real team and we actually reply.
            </p>
          </div>
        </section>

        <div className="ct-divider" />

        {/* ── MAIN ── */}
        <div className="ct-main">

          {/* LEFT */}
          <div className="ct-left">
            <div className="ct-panel-label">Contact Details</div>
            <h2 className="ct-panel-heading">Reach Us<br />Directly</h2>
            <p className="ct-panel-desc">
              Our support team handles everything from booking tweaks to damage disputes.
              We're not a chatbot — we're a crew that cares.
            </p>

            <div className="ct-info-stack">
              {CONTACT_INFO.map((c, i) => (
                <div key={i} className="ct-info-card">
                  <div className="ct-info-icon">{c.icon}</div>
                  <div>
                    <div className="ct-info-label">{c.label}</div>
                    <div className="ct-info-value">{c.value}</div>
                    <div className="ct-info-sub">{c.sub}</div>
                  </div>
                </div>
              ))}
            </div>

            {/* Hours */}
            <div className="ct-hours">
              <span className={`ct-live-badge ${isOpen ? "open" : "closed-badge"}`}>
                <span className="ct-live-dot-anim" />
                {isOpen ? "Open Now" : "Closed"}
              </span>
              <div className="ct-hours-title">Support Hours</div>
              {HOURS.map((h, i) => (
                <div key={i} className="ct-hours-row">
                  <span className="ct-hours-day">{h.day}</span>
                  <span className={`ct-hours-time${h.closed ? " closed" : ""}`}>{h.time}</span>
                </div>
              ))}
            </div>
          </div>

          {/* RIGHT — FORM */}
          <div className="ct-right">
            <div className="ct-form-wrap" ref={formRef}>
              {sent && (
                <div className="ct-success-overlay">
                  <div className="ct-success-icon"><CheckIcon /></div>
                  <div className="ct-success-title">Message Sent!</div>
                  <p className="ct-success-msg">
                    We've received your message and will get back to you within 2 business hours.
                  </p>
                  <button className="ct-success-reset" onClick={handleReset}>
                    Send Another <ArrowRightIcon />
                  </button>
                </div>
              )}

              <div className="ct-form-title">Send a Message</div>
              <p className="ct-form-desc">Fill in the form and our team will respond promptly.</p>

              <div className="ct-panel-label" style={{ marginBottom: 10 }}>Subject</div>
              <div className="ct-chips">
                {SUBJECTS.map(s => (
                  <button
                    key={s}
                    className={`ct-chip${subject === s ? " active" : ""}`}
                    onClick={() => setSubject(s)}
                  >{s}</button>
                ))}
              </div>

              <div className="ct-field-row">
                <div className="ct-field">
                  <label className="ct-label">Full Name *</label>
                  <input
                    className="ct-input"
                    placeholder="Rahul Sharma"
                    value={form.name}
                    onChange={e => handleChange("name", e.target.value)}
                    style={errors.name ? { borderColor: "#dc2626" } : {}}
                  />
                  {errors.name && <span style={{ fontSize: 11, color: "#dc2626", fontWeight: 600 }}>{errors.name}</span>}
                </div>
                <div className="ct-field">
                  <label className="ct-label">Email Address *</label>
                  <input
                    className="ct-input"
                    placeholder="rahul@email.com"
                    type="email"
                    value={form.email}
                    onChange={e => handleChange("email", e.target.value)}
                    style={errors.email ? { borderColor: "#dc2626" } : {}}
                  />
                  {errors.email && <span style={{ fontSize: 11, color: "#dc2626", fontWeight: 600 }}>{errors.email}</span>}
                </div>
              </div>

              <div className="ct-field">
                <label className="ct-label">Phone Number</label>
                <input
                  className="ct-input"
                  placeholder="+91 98765 43210"
                  value={form.phone}
                  onChange={e => handleChange("phone", e.target.value)}
                />
              </div>

              <div className="ct-field">
                <label className="ct-label">Message *</label>
                <textarea
                  className="ct-input ct-textarea"
                  placeholder="Describe your issue or question in detail…"
                  value={form.message}
                  onChange={e => handleChange("message", e.target.value)}
                  style={errors.message ? { borderColor: "#dc2626" } : {}}
                />
                {errors.message && <span style={{ fontSize: 11, color: "#dc2626", fontWeight: 600 }}>{errors.message}</span>}
              </div>

              <button
                className="ct-submit"
                onClick={handleSubmit}
                disabled={sending || sent}
              >
                {sending ? (
                  <>
                    <span style={{
                      width: 16, height: 16,
                      border: "2px solid rgba(255,255,255,0.3)",
                      borderTopColor: "#fff",
                      borderRadius: "50%",
                      animation: "spin 0.7s linear infinite",
                      display: "inline-block",
                    }} />
                    Sending…
                  </>
                ) : (
                  <>Send Message <ArrowRightIcon /></>
                )}
              </button>
            </div>
          </div>
        </div>

        {/* ── FAQ ── */}
        <section className="ct-faq-section">
          <div className="ct-faq-inner">
            <div>
              <div className="ct-panel-label">FAQ</div>
              <h2 className="ct-faq-title">Quick<br /><span>Answers</span></h2>
              <p className="ct-faq-sub">
                The questions our support team answers most. Probably saves you writing to us at all.
              </p>
            </div>
            <div className="ct-faq-list">
              {FAQS.map((f, i) => (
                <div key={i} className={`ct-faq-item${openFaq === i ? " open" : ""}`}>
                  <div className="ct-faq-q" onClick={() => setOpenFaq(openFaq === i ? null : i)}>
                    <span className="ct-faq-q-text">{f.q}</span>
                    <span className="ct-faq-arrow">+</span>
                  </div>
                  <div className="ct-faq-a">
                    <div className="ct-faq-a-inner">{f.a}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── MAP STRIP ── */}
        <div className="ct-map-strip">
          <div className="ct-map-inner">
            <div>
              <div className="ct-map-label">Find Us</div>
              <div className="ct-map-heading">Pune Head Office</div>
              <p className="ct-map-addr">
                Plot 14, Phase II, MIDC Industrial Area<br />
                Pimpri-Chinchwad, Pune — 411018<br />
                Maharashtra, India
              </p>
            </div>
            <a
              href="https://maps.google.com/?q=Pimpri+Chinchwad+Pune"
              target="_blank"
              rel="noopener noreferrer"
              className="ct-map-btn"
            >
              Open in Maps <ExternalIcon />
            </a>
          </div>
        </div>

      </div>
    </>
  );
}