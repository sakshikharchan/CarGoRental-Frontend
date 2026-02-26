import React, { useEffect, useRef, useState } from "react";

/* ─── INLINE STYLES ─────────────────────────────────────────── */
const css = `
  @import url('https://fonts.googleapis.com/css2?family=Bebas+Neue&family=DM+Sans:wght@300;400;500;600&display=swap');

  :root {
    --black:   #0d0f1a;
    --carbon:  #111827;
    --steel:   #1a1f35;
    --chrome:  #232a45;
    --muted:   #6b7280;
    --light:   #e2e8f0;
    --white:   #f8fafc;
    --accent:  #8b5cf6;
    --accent2: #6366f1;
    --gold:    #a78bfa;
  }

  .about-root {
    background: var(--black);
    color: var(--white);
    font-family: 'DM Sans', sans-serif;
    min-height: 100vh;
    overflow-x: hidden;
  }

  /* ─── HERO ─── */
  .ab-hero {
    position: relative;
    min-height: 100vh;
    display: flex;
    align-items: center;
    justify-content: center;
    overflow: hidden;
    background: var(--black);
  }
  .ab-hero-bg {
    position: absolute;
    inset: 0;
    background:
      radial-gradient(ellipse 80% 60% at 50% 110%, rgba(139,92,246,0.22) 0%, transparent 70%),
      radial-gradient(ellipse 50% 40% at 85% 20%, rgba(99,102,241,0.12) 0%, transparent 60%),
      repeating-linear-gradient(
        0deg,
        transparent,
        transparent 79px,
        rgba(255,255,255,0.025) 80px
      ),
      repeating-linear-gradient(
        90deg,
        transparent,
        transparent 79px,
        rgba(255,255,255,0.025) 80px
      );
  }
  .ab-hero-content {
    position: relative;
    z-index: 2;
    text-align: center;
    padding: 0 24px;
    max-width: 900px;
  }
  .ab-eyebrow {
    font-size: 11px;
    font-weight: 600;
    letter-spacing: 0.35em;
    text-transform: uppercase;
    color: var(--accent);
    margin-bottom: 24px;
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 12px;
  }
  .ab-eyebrow::before, .ab-eyebrow::after {
    content: '';
    width: 40px;
    height: 1px;
    background: var(--accent);
    opacity: 0.6;
  }
  .ab-hero-title {
    font-family: 'Bebas Neue', sans-serif;
    font-size: clamp(72px, 14vw, 160px);
    line-height: 0.88;
    letter-spacing: -0.01em;
    margin: 0 0 32px;
    color: var(--white);
  }
  .ab-hero-title span {
    display: block;
    color: transparent;
    -webkit-text-stroke: 1.5px rgba(255,255,255,0.35);
  }
  .ab-hero-sub {
    font-size: 16px;
    font-weight: 300;
    color: var(--muted);
    max-width: 520px;
    margin: 0 auto 48px;
    line-height: 1.7;
    letter-spacing: 0.01em;
  }
  .ab-hero-cta {
    display: inline-flex;
    align-items: center;
    gap: 12px;
    background: linear-gradient(90deg, #6366f1, #8b5cf6);
    color: var(--white);
    font-family: 'DM Sans', sans-serif;
    font-size: 13px;
    font-weight: 600;
    letter-spacing: 0.1em;
    text-transform: uppercase;
    padding: 16px 36px;
    border: none;
    cursor: pointer;
    transition: all 0.3s ease;
    clip-path: polygon(0 0, calc(100% - 12px) 0, 100% 12px, 100% 100%, 12px 100%, 0 calc(100% - 12px));
  }
  .ab-hero-cta:hover {
    background: linear-gradient(90deg, #4f46e5, #7c3aed);
    transform: translateY(-2px);
    box-shadow: 0 12px 40px rgba(139,92,246,0.4);
  }

  /* ─── MANIFESTO STRIP ─── */
  .ab-ticker {
    border-top: 1px solid rgba(255,255,255,0.08);
    border-bottom: 1px solid rgba(255,255,255,0.08);
    background: var(--carbon);
    padding: 14px 0;
    overflow: hidden;
    white-space: nowrap;
  }
  .ab-ticker-inner {
    display: inline-flex;
    gap: 0;
    animation: ticker 28s linear infinite;
  }
  .ab-ticker-item {
    display: inline-flex;
    align-items: center;
    gap: 24px;
    font-family: 'Bebas Neue', sans-serif;
    font-size: 15px;
    letter-spacing: 0.15em;
    color: var(--muted);
    padding: 0 40px;
  }
  .ab-ticker-dot {
    width: 5px;
    height: 5px;
    border-radius: 50%;
    background: var(--accent);
    flex-shrink: 0;
  }
  @keyframes ticker {
    0% { transform: translateX(0); }
    100% { transform: translateX(-50%); }
  }

  /* ─── STATS ─── */
  .ab-stats {
    display: grid;
    grid-template-columns: repeat(4, 1fr);
    border-bottom: 1px solid rgba(255,255,255,0.06);
  }
  .ab-stat {
    padding: 64px 48px;
    border-right: 1px solid rgba(255,255,255,0.06);
    position: relative;
    overflow: hidden;
    transition: background 0.3s;
  }
  .ab-stat:last-child { border-right: none; }
  .ab-stat:hover { background: rgba(255,255,255,0.02); }
  .ab-stat-num {
    font-family: 'Bebas Neue', sans-serif;
    font-size: 64px;
    line-height: 1;
    color: var(--white);
    letter-spacing: -0.02em;
  }
  .ab-stat-num sup {
    font-size: 28px;
    color: var(--accent);
    vertical-align: super;
  }
  .ab-stat-label {
    font-size: 11px;
    font-weight: 500;
    letter-spacing: 0.2em;
    text-transform: uppercase;
    color: var(--muted);
    margin-top: 8px;
  }
  .ab-stat-bar {
    position: absolute;
    bottom: 0; left: 0;
    height: 2px;
    background: linear-gradient(90deg, var(--accent), transparent);
    width: 0;
    transition: width 1.2s cubic-bezier(0.16, 1, 0.3, 1);
  }
  .ab-stat.visible .ab-stat-bar { width: 100%; }

  /* ─── SECTION WRAPPER ─── */
  .ab-section {
    max-width: 1200px;
    margin: 0 auto;
    padding: 120px 40px;
  }
  .ab-section-label {
    font-size: 10px;
    font-weight: 700;
    letter-spacing: 0.4em;
    text-transform: uppercase;
    color: var(--accent);
    margin-bottom: 16px;
  }
  .ab-section-title {
    font-family: 'Bebas Neue', sans-serif;
    font-size: clamp(40px, 6vw, 72px);
    line-height: 1;
    letter-spacing: 0.02em;
    color: var(--white);
    margin: 0 0 56px;
  }

  /* ─── STORY ─── */
  .ab-story-grid {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 80px;
    align-items: center;
  }
  .ab-story-text p {
    font-size: 16px;
    font-weight: 300;
    line-height: 1.85;
    color: rgba(255,255,255,0.65);
    margin-bottom: 20px;
  }
  .ab-story-text p strong {
    color: var(--white);
    font-weight: 600;
  }
  .ab-story-visual {
    position: relative;
    aspect-ratio: 4/5;
    background: var(--steel);
    overflow: hidden;
  }
  .ab-story-visual-inner {
    position: absolute;
    inset: 0;
    overflow: hidden;
  }
  .ab-story-visual-icon {
    font-size: 120px;
    opacity: 0.12;
  }
  .ab-story-visual-badge {
    position: absolute;
    bottom: 24px;
    left: 24px;
    background: linear-gradient(90deg, #6366f1, #8b5cf6);
    padding: 12px 20px;
    clip-path: polygon(0 0, calc(100% - 8px) 0, 100% 8px, 100% 100%, 8px 100%, 0 calc(100% - 8px));
  }
  .ab-story-visual-badge span {
    font-family: 'Bebas Neue', sans-serif;
    font-size: 20px;
    letter-spacing: 0.1em;
    color: var(--white);
  }
  .ab-story-visual-badge small {
    display: block;
    font-size: 10px;
    font-weight: 600;
    letter-spacing: 0.2em;
    text-transform: uppercase;
    color: rgba(255,255,255,0.7);
  }
  .ab-story-accent {
    position: absolute;
    top: 24px;
    right: 24px;
    width: 60px;
    height: 60px;
    border: 1px solid rgba(255,255,255,0.15);
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 24px;
  }

  /* ─── VALUES ─── */
  .ab-values-bg {
    background: var(--carbon);
    border-top: 1px solid rgba(255,255,255,0.05);
    border-bottom: 1px solid rgba(255,255,255,0.05);
  }
  .ab-values-grid {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 2px;
    background: rgba(255,255,255,0.04);
  }
  .ab-value-card {
    background: var(--carbon);
    padding: 52px 44px;
    position: relative;
    overflow: hidden;
    transition: background 0.3s;
  }
  .ab-value-card:hover { background: var(--steel); }
  .ab-value-card:hover .ab-value-accent { opacity: 1; transform: scale(1); }
  .ab-value-accent {
    position: absolute;
    top: 0; right: 0;
    width: 80px;
    height: 80px;
    background: linear-gradient(135deg, var(--accent), transparent);
    opacity: 0;
    transform: scale(0.5);
    transition: all 0.4s cubic-bezier(0.34, 1.56, 0.64, 1);
    clip-path: polygon(100% 0, 100% 100%, 0 0);
  }
  .ab-value-num {
    font-family: 'Bebas Neue', sans-serif;
    font-size: 11px;
    letter-spacing: 0.3em;
    color: var(--accent);
    margin-bottom: 24px;
  }
  .ab-value-icon {
    font-size: 36px;
    margin-bottom: 20px;
    display: block;
  }
  .ab-value-title {
    font-family: 'Bebas Neue', sans-serif;
    font-size: 28px;
    letter-spacing: 0.05em;
    color: var(--white);
    margin-bottom: 16px;
  }
  .ab-value-desc {
    font-size: 14px;
    font-weight: 300;
    line-height: 1.75;
    color: var(--muted);
  }

  /* ─── TEAM ─── */
  .ab-team-grid {
    display: grid;
    grid-template-columns: repeat(4, 1fr);
    gap: 24px;
    margin-top: 56px;
  }
  .ab-team-card {
    position: relative;
    overflow: hidden;
    cursor: pointer;
  }
  .ab-team-photo {
    aspect-ratio: 3/4;
    background: var(--steel);
    position: relative;
    overflow: hidden;
  }
  .ab-team-photo-inner {
    position: absolute;
    inset: 0;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 64px;
    background: linear-gradient(160deg, var(--steel) 0%, var(--chrome) 100%);
    transition: transform 0.5s cubic-bezier(0.16, 1, 0.3, 1);
  }
  .ab-team-card:hover .ab-team-photo-inner { transform: scale(1.06); }
  .ab-team-overlay {
    position: absolute;
    bottom: 0; left: 0; right: 0;
    background: linear-gradient(transparent, rgba(10,10,10,0.92));
    padding: 40px 20px 20px;
    transform: translateY(100%);
    transition: transform 0.4s cubic-bezier(0.16, 1, 0.3, 1);
  }
  .ab-team-card:hover .ab-team-overlay { transform: translateY(0); }
  .ab-team-overlay p {
    font-size: 12px;
    font-weight: 300;
    color: rgba(255,255,255,0.7);
    line-height: 1.6;
    margin: 0;
  }
  .ab-team-info {
    padding: 16px 0 4px;
  }
  .ab-team-name {
    font-family: 'Bebas Neue', sans-serif;
    font-size: 22px;
    letter-spacing: 0.05em;
    color: var(--white);
  }
  .ab-team-role {
    font-size: 11px;
    font-weight: 500;
    letter-spacing: 0.2em;
    text-transform: uppercase;
    color: var(--accent);
    margin-top: 4px;
  }

  /* ─── TIMELINE ─── */
  .ab-timeline {
    position: relative;
    padding-left: 60px;
    max-width: 700px;
  }
  .ab-timeline::before {
    content: '';
    position: absolute;
    left: 20px;
    top: 8px;
    bottom: 0;
    width: 1px;
    background: linear-gradient(to bottom, var(--accent), transparent);
  }
  .ab-timeline-item {
    position: relative;
    margin-bottom: 52px;
    opacity: 0;
    transform: translateX(-20px);
    transition: all 0.6s cubic-bezier(0.16, 1, 0.3, 1);
  }
  .ab-timeline-item.visible {
    opacity: 1;
    transform: translateX(0);
  }
  .ab-timeline-dot {
    position: absolute;
    left: -48px;
    top: 6px;
    width: 12px;
    height: 12px;
    background: var(--accent);
    clip-path: polygon(50% 0%, 100% 50%, 50% 100%, 0% 50%);
  }
  .ab-timeline-year {
    font-family: 'Bebas Neue', sans-serif;
    font-size: 13px;
    letter-spacing: 0.3em;
    color: var(--accent);
    margin-bottom: 8px;
  }
  .ab-timeline-event {
    font-family: 'Bebas Neue', sans-serif;
    font-size: 28px;
    letter-spacing: 0.03em;
    color: var(--white);
    margin-bottom: 10px;
  }
  .ab-timeline-desc {
    font-size: 14px;
    font-weight: 300;
    color: var(--muted);
    line-height: 1.7;
  }

  /* ─── CTA BANNER ─── */
  .ab-cta-section {
    background: var(--carbon);
    border-top: 1px solid rgba(255,255,255,0.05);
    padding: 120px 40px;
    text-align: center;
    position: relative;
    overflow: hidden;
  }
  .ab-cta-section::before {
    content: '';
    position: absolute;
    inset: 0;
    background: radial-gradient(ellipse 70% 70% at 50% 100%, rgba(139,92,246,0.15), transparent);
  }
  .ab-cta-title {
    font-family: 'Bebas Neue', sans-serif;
    font-size: clamp(52px, 9vw, 108px);
    line-height: 0.92;
    color: var(--white);
    position: relative;
    z-index: 1;
    margin-bottom: 32px;
  }
  .ab-cta-title em {
    font-style: normal;
    color: var(--accent);
  }
  .ab-cta-btns {
    display: flex;
    gap: 16px;
    justify-content: center;
    position: relative;
    z-index: 1;
  }
  .ab-btn-primary {
    background: linear-gradient(90deg, #6366f1, #8b5cf6);
    color: var(--white);
    font-family: 'DM Sans', sans-serif;
    font-size: 13px;
    font-weight: 600;
    letter-spacing: 0.1em;
    text-transform: uppercase;
    padding: 16px 40px;
    border: none;
    cursor: pointer;
    clip-path: polygon(0 0, calc(100% - 10px) 0, 100% 10px, 100% 100%, 10px 100%, 0 calc(100% - 10px));
    transition: all 0.3s;
  }
  .ab-btn-primary:hover {
    background: linear-gradient(90deg, #4f46e5, #7c3aed);
    transform: translateY(-2px);
    box-shadow: 0 16px 48px rgba(139,92,246,0.4);
  }
  .ab-btn-outline {
    background: transparent;
    color: var(--white);
    font-family: 'DM Sans', sans-serif;
    font-size: 13px;
    font-weight: 600;
    letter-spacing: 0.1em;
    text-transform: uppercase;
    padding: 15px 40px;
    border: 1px solid rgba(139,92,246,0.4);
    cursor: pointer;
    clip-path: polygon(0 0, calc(100% - 10px) 0, 100% 10px, 100% 100%, 10px 100%, 0 calc(100% - 10px));
    transition: all 0.3s;
  }
  .ab-btn-outline:hover {
    border-color: var(--accent);
    background: rgba(139,92,246,0.1);
  }

  /* ─── RESPONSIVE ─── */
  @media (max-width: 1024px) {
    .ab-stats { grid-template-columns: repeat(2, 1fr); }
    .ab-team-grid { grid-template-columns: repeat(2, 1fr); }
    .ab-values-grid { grid-template-columns: 1fr 1fr; }
    .ab-story-grid { grid-template-columns: 1fr; gap: 48px; }
  }
  @media (max-width: 640px) {
    .ab-stats { grid-template-columns: 1fr 1fr; }
    .ab-stat { padding: 40px 24px; }
    .ab-stat-num { font-size: 44px; }
    .ab-values-grid { grid-template-columns: 1fr; }
    .ab-team-grid { grid-template-columns: 1fr 1fr; }
    .ab-section { padding: 80px 20px; }
    .ab-cta-btns { flex-direction: column; align-items: center; }
  }
`;

/* ─── DATA ──────────────────────────────────────────────────── */
const STATS = [
    { num: "12", suffix: "K+", label: "Vehicles Available" },
    { num: "98", suffix: "%", label: "Customer Satisfaction" },
    { num: "50", suffix: "+", label: "Cities Covered" },
    { num: "8", suffix: "Yrs", label: "Industry Experience" },
];

const VALUES = [
    {
        icon: "🔧",
        title: "Zero Compromise",
        desc: "Every vehicle in our fleet undergoes rigorous 80-point inspection. We don't cut corners — not on safety, not on cleanliness, not on performance.",
    },
    {
        icon: "⚡",
        title: "Instant Mobility",
        desc: "Book in under 60 seconds. Our real-time availability system eliminates the back-and-forth. Your time is the most valuable thing you own.",
    },
    {
        icon: "🛡️",
        title: "Full Transparency",
        desc: "No hidden charges, no fine print traps. The price you see is the price you pay. Our trust score system holds every party accountable.",
    },
    {
        icon: "🌍",
        title: "Sustainable Fleet",
        desc: "30% of our fleet is electric or hybrid. We're investing aggressively in green mobility because the road ahead should be worth driving on.",
    },
    {
        icon: "🤝",
        title: "Vendor Partnership",
        desc: "We don't just list cars — we build businesses. Our vendor ecosystem gives local fleet owners the tools, tech, and reach to scale.",
    },
    {
        icon: "📊",
        title: "Data-Driven Trust",
        desc: "Our proprietary trust score engine evaluates drivers, vendors, and customers. Better actors get better deals. That's how markets should work.",
    },
];

const TEAM = [
    { name: "Arjun Mehta", role: "CEO & Founder", emoji: "👨‍💼", bio: "Former McKinsey consultant. Built two mobility startups before CarRental. Obsessed with operational excellence." },
    { name: "Priya Sharma", role: "CTO", emoji: "👩‍💻", bio: "Ex-Ola engineering lead. Architected systems serving 10M+ transactions monthly. Coffee-powered problem solver." },
    { name: "Rohan Das", role: "Head of Fleet", emoji: "🚗", bio: "15 years in automotive operations. Managed fleets across 3 countries. If it has wheels, he knows it." },
    { name: "Ananya Rao", role: "Head of Partnerships", emoji: "🤝", bio: "Scaled vendor networks from 12 to 400+ partners in 18 months. She turns relationships into revenue." },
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

/* ─── HOOKS ─────────────────────────────────────────────────── */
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
                        <button
                            className="ab-hero-cta"
                            onClick={() => onNavigate && onNavigate("browse-cars")}
                        >
                            Explore Our Fleet <span>→</span>
                        </button>
                    </div>
                </section>

                {/* ── TICKER ── */}
                <div className="ab-ticker">
                    <div className="ab-ticker-inner">
                        {[...TICKER_ITEMS, ...TICKER_ITEMS].map((item, i) => (
                            <span key={i} className="ab-ticker-item">
                                <span className="ab-ticker-dot" />
                                {item}
                            </span>
                        ))}
                    </div>
                </div>

                {/* ── STATS ── */}
                <div className="ab-stats" ref={statsRef}>
                    {STATS.map((s, i) => (
                        <div key={i} className={`ab-stat${statsVisible ? " visible" : ""}`}>
                            <div className="ab-stat-num">
                                {s.num}<sup>{s.suffix}</sup>
                            </div>
                            <div className="ab-stat-label">{s.label}</div>
                            <div
                                className="ab-stat-bar"
                                style={{ transitionDelay: `${i * 0.15}s` }}
                            />
                        </div>
                    ))}
                </div>

                {/* ── STORY ── */}
                <div className="ab-section">
                    <div className="ab-section-label">Our Story</div>
                    <div className="ab-story-grid">
                        <div className="ab-story-text">
                            <h2 className="ab-section-title">
                                BUILT IN A<br />GARAGE.
                            </h2>
                            <p>
                                <strong>It started with a problem we lived every day.</strong> Rentals
                                that ghost you at midnight. Hidden charges that show up on checkout.
                                Cars that look nothing like their photos. We were customers first — and
                                we built CarRental because we were tired of getting burned.
                            </p>
                            <p>
                                Today, we operate the most trusted rental platform in India — connecting
                                <strong> verified vendors, professional drivers, and real customers</strong> through
                                a system built on radical transparency.
                            </p>
                            <p>
                                Our trust score engine, real-time fleet tracking, and digital damage
                                reporting are industry firsts. But the real technology is in the culture —
                                a relentless commitment to doing the unsexy, operational work that
                                makes mobility actually reliable.
                            </p>
                        </div>
                        <div className="ab-story-visual">
                            <div className="ab-story-visual-inner" style={{ padding: 0 }}>
                                <img
                                    src="https://i.pinimg.com/1200x/ce/07/5d/ce075def7699a258007f2088a8bfa116.jpg"
                                    alt="Our Story"
                                    style={{
                                        width: "100%",
                                        height: "100%",
                                        objectFit: "cover",
                                        objectPosition: "center",
                                        display: "block",
                                    }}
                                />
                            </div>
                            <div className="ab-story-visual-badge">
                                <span>Since 2017</span>
                                <small>Pune → Pan-India</small>
                            </div>
                            <div className="ab-story-accent">🏆</div>
                        </div>
                    </div>
                </div>

                {/* ── VALUES ── */}
                <div className="ab-values-bg">
                    <div className="ab-section" style={{ paddingBottom: 0 }}>
                        <div className="ab-section-label">What We Stand For</div>
                        <h2 className="ab-section-title">OUR PRINCIPLES</h2>
                    </div>
                    <div className="ab-values-grid">
                        {VALUES.map((v, i) => (
                            <div key={i} className="ab-value-card">
                                <div className="ab-value-accent" />
                                <div className="ab-value-num">0{i + 1}</div>
                                <span className="ab-value-icon">{v.icon}</span>
                                <div className="ab-value-title">{v.title}</div>
                                <p className="ab-value-desc">{v.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>

                {/* ── TIMELINE ── */}
                <div className="ab-section">
                    <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 80 }}>
                        <div>
                            <div className="ab-section-label">Milestones</div>
                            <h2 className="ab-section-title">HOW WE<br />GOT HERE</h2>
                            <p style={{ color: "var(--muted)", fontWeight: 300, lineHeight: 1.8, maxWidth: 360, fontSize: 15 }}>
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
                    <h2 className="ab-section-title">MEET THE TEAM</h2>
                    <div className="ab-team-grid">
                        {TEAM.map((m, i) => (
                            <div key={i} className="ab-team-card">
                                <div className="ab-team-photo">
                                    <div className="ab-team-photo-inner">{m.emoji}</div>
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
                        <button
                            className="ab-btn-primary"
                            onClick={() => onNavigate && onNavigate("browse-cars")}
                        >
                            Browse Cars
                        </button>
                        <button
                            className="ab-btn-outline"
                            onClick={() => onNavigate && onNavigate("contact")}
                        >
                            Contact Us
                        </button>
                    </div>
                </div>

            </div>
        </>
    );
}