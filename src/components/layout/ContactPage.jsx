import React, { useState, useRef, useEffect } from "react";

/* ─── STYLES ──────────────────────────────────────────────── */
const css = `
  @import url('https://fonts.googleapis.com/css2?family=Bebas+Neue&family=Syne:wght@400;500;600;700&display=swap');

  :root {
    --bg:      #0d0f1a;
    --surface: #111827;
    --card:    #1a1f35;
    --border:  rgba(139,92,246,0.15);
    --muted:   #6b7280;
    --subtle:  #9ca3af;
    --white:   #f8fafc;
    --accent:  #8b5cf6;
    --accent2: #6366f1;
    --glow:    rgba(139,92,246,0.2);
  }

  .ct-root {
    background: var(--bg);
    color: var(--white);
    font-family: 'Syne', sans-serif;
    min-height: 100vh;
    overflow-x: hidden;
  }

  /* ── HERO ── */
  .ct-hero {
    position: relative;
    padding: 140px 40px 80px;
    overflow: hidden;
  }
  .ct-hero-noise {
    position: absolute;
    inset: 0;
    background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)' opacity='0.04'/%3E%3C/svg%3E");
    pointer-events: none;
  }
  .ct-hero-glow {
    position: absolute;
    width: 600px;
    height: 600px;
    border-radius: 50%;
    background: radial-gradient(circle, rgba(139,92,246,0.18) 0%, transparent 70%);
    top: -100px;
    right: -100px;
    pointer-events: none;
  }
  .ct-hero-glow2 {
    position: absolute;
    width: 400px;
    height: 400px;
    border-radius: 50%;
    background: radial-gradient(circle, rgba(99,102,241,0.1) 0%, transparent 70%);
    bottom: -80px;
    left: 10%;
    pointer-events: none;
  }
  .ct-hero-inner {
    position: relative;
    z-index: 2;
    max-width: 1200px;
    margin: 0 auto;
  }
  .ct-eyebrow {
    display: inline-flex;
    align-items: center;
    gap: 10px;
    font-size: 11px;
    font-weight: 700;
    letter-spacing: 0.35em;
    text-transform: uppercase;
    color: var(--accent);
    margin-bottom: 28px;
  }
  .ct-eyebrow-line {
    width: 32px;
    height: 1px;
    background: var(--accent);
  }
  .ct-hero-title {
    font-family: 'Bebas Neue', sans-serif;
    font-size: clamp(80px, 13vw, 150px);
    line-height: 0.88;
    letter-spacing: 0.01em;
    margin: 0 0 28px;
    color: var(--white);
  }
  .ct-hero-title .outline {
    color: transparent;
    -webkit-text-stroke: 1.5px rgba(255,255,255,0.2);
  }
  .ct-hero-sub {
    font-size: 16px;
    font-weight: 400;
    color: var(--subtle);
    max-width: 480px;
    line-height: 1.75;
  }

  /* ── DIVIDER ── */
  .ct-divider {
    width: 100%;
    height: 1px;
    background: linear-gradient(90deg, transparent, var(--border), transparent);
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
  .ct-left {}
  .ct-panel-label {
    font-size: 10px;
    font-weight: 700;
    letter-spacing: 0.4em;
    text-transform: uppercase;
    color: var(--accent);
    margin-bottom: 20px;
  }
  .ct-panel-heading {
    font-family: 'Bebas Neue', sans-serif;
    font-size: 42px;
    letter-spacing: 0.04em;
    color: var(--white);
    margin-bottom: 16px;
    line-height: 1.05;
  }
  .ct-panel-desc {
    font-size: 14px;
    font-weight: 400;
    color: var(--subtle);
    line-height: 1.8;
    margin-bottom: 52px;
    max-width: 380px;
  }

  /* Contact Info Cards */
  .ct-info-stack {
    display: flex;
    flex-direction: column;
    gap: 2px;
  }
  .ct-info-card {
    display: flex;
    align-items: center;
    gap: 20px;
    padding: 22px 24px;
    background: var(--surface);
    border: 1px solid var(--border);
    cursor: pointer;
    transition: all 0.25s ease;
    position: relative;
    overflow: hidden;
  }
  .ct-info-card::before {
    content: '';
    position: absolute;
    left: 0; top: 0; bottom: 0;
    width: 3px;
    background: linear-gradient(to bottom, var(--accent), var(--accent2));
    transform: scaleY(0);
    transition: transform 0.25s ease;
    transform-origin: bottom;
  }
  .ct-info-card:hover {
    background: var(--card);
    border-color: rgba(139,92,246,0.3);
    transform: translateX(4px);
  }
  .ct-info-card:hover::before { transform: scaleY(1); }
  .ct-info-icon {
    width: 44px;
    height: 44px;
    background: rgba(139,92,246,0.12);
    border: 1px solid rgba(139,92,246,0.25);
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 18px;
    flex-shrink: 0;
    clip-path: polygon(0 0, calc(100% - 8px) 0, 100% 8px, 100% 100%, 8px 100%, 0 calc(100% - 8px));
  }
  .ct-info-text {}
  .ct-info-label {
    font-size: 10px;
    font-weight: 700;
    letter-spacing: 0.25em;
    text-transform: uppercase;
    color: var(--muted);
    margin-bottom: 4px;
  }
  .ct-info-value {
    font-size: 14px;
    font-weight: 600;
    color: var(--white);
  }
  .ct-info-sub {
    font-size: 12px;
    color: var(--muted);
    margin-top: 2px;
  }

  /* Hours */
  .ct-hours {
    margin-top: 40px;
    padding: 28px;
    background: var(--surface);
    border: 1px solid var(--border);
    position: relative;
  }
  .ct-hours-title {
    font-family: 'Bebas Neue', sans-serif;
    font-size: 18px;
    letter-spacing: 0.1em;
    color: var(--white);
    margin-bottom: 16px;
  }
  .ct-hours-row {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 8px 0;
    border-bottom: 1px solid var(--border);
    font-size: 13px;
  }
  .ct-hours-row:last-child { border-bottom: none; }
  .ct-hours-day { color: var(--subtle); font-weight: 500; }
  .ct-hours-time { color: var(--white); font-weight: 600; }
  .ct-hours-time.closed { color: var(--muted); }
  .ct-live-dot {
    display: inline-flex;
    align-items: center;
    gap: 6px;
    font-size: 11px;
    font-weight: 600;
    letter-spacing: 0.1em;
    color: #22c55e;
    text-transform: uppercase;
    position: absolute;
    top: 28px;
    right: 28px;
  }
  .ct-live-dot::before {
    content: '';
    width: 7px;
    height: 7px;
    border-radius: 50%;
    background: #22c55e;
    animation: pulse-green 2s infinite;
  }
  @keyframes pulse-green {
    0%, 100% { opacity: 1; box-shadow: 0 0 0 0 rgba(34,197,94,0.4); }
    50% { opacity: 0.8; box-shadow: 0 0 0 5px rgba(34,197,94,0); }
  }

  /* ── RIGHT PANEL — FORM ── */
  .ct-right {}
  .ct-form-wrap {
    background: var(--surface);
    border: 1px solid var(--border);
    padding: 48px;
    position: relative;
    overflow: hidden;
  }
  .ct-form-wrap::after {
    content: '';
    position: absolute;
    top: 0; right: 0;
    width: 120px; height: 120px;
    background: linear-gradient(225deg, rgba(139,92,246,0.1), transparent);
    pointer-events: none;
  }
  .ct-form-title {
    font-family: 'Bebas Neue', sans-serif;
    font-size: 32px;
    letter-spacing: 0.06em;
    color: var(--white);
    margin-bottom: 8px;
  }
  .ct-form-desc {
    font-size: 13px;
    color: var(--muted);
    margin-bottom: 36px;
    line-height: 1.6;
  }

  /* Form Fields */
  .ct-field-row {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 16px;
    margin-bottom: 16px;
  }
  .ct-field {
    display: flex;
    flex-direction: column;
    gap: 8px;
    margin-bottom: 16px;
  }
  .ct-field-row .ct-field { margin-bottom: 0; }
  .ct-label {
    font-size: 10px;
    font-weight: 700;
    letter-spacing: 0.25em;
    text-transform: uppercase;
    color: var(--muted);
  }
  .ct-input {
    background: var(--bg);
    border: 1px solid var(--border);
    color: var(--white);
    font-family: 'Syne', sans-serif;
    font-size: 14px;
    font-weight: 500;
    padding: 14px 16px;
    outline: none;
    transition: border-color 0.2s, box-shadow 0.2s;
    width: 100%;
    box-sizing: border-box;
    -webkit-appearance: none;
  }
  .ct-input::placeholder { color: var(--muted); }
  .ct-input:focus {
    border-color: var(--accent);
    box-shadow: 0 0 0 3px rgba(139,92,246,0.15);
  }
  .ct-textarea {
    resize: vertical;
    min-height: 120px;
    line-height: 1.6;
  }

  /* Subject chips */
  .ct-chips {
    display: flex;
    flex-wrap: wrap;
    gap: 8px;
    margin-bottom: 24px;
  }
  .ct-chip {
    font-family: 'Syne', sans-serif;
    font-size: 11px;
    font-weight: 600;
    letter-spacing: 0.1em;
    text-transform: uppercase;
    padding: 7px 14px;
    border: 1px solid var(--border);
    color: var(--muted);
    background: transparent;
    cursor: pointer;
    transition: all 0.2s;
    clip-path: polygon(0 0, calc(100% - 6px) 0, 100% 6px, 100% 100%, 6px 100%, 0 calc(100% - 6px));
  }
  .ct-chip:hover { border-color: rgba(139,92,246,0.5); color: var(--white); }
  .ct-chip.active {
    background: linear-gradient(90deg, #6366f1, #8b5cf6);
    border-color: var(--accent);
    color: var(--white);
  }

  /* Submit */
  .ct-submit {
    width: 100%;
    padding: 18px;
    background: var(--accent);
    border: none;
    color: var(--white);
    font-family: 'Syne', sans-serif;
    font-size: 13px;
    font-weight: 700;
    letter-spacing: 0.15em;
    text-transform: uppercase;
    cursor: pointer;
    transition: all 0.3s;
    clip-path: polygon(0 0, calc(100% - 12px) 0, 100% 12px, 100% 100%, 12px 100%, 0 calc(100% - 12px));
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 10px;
    margin-top: 8px;
    position: relative;
    overflow: hidden;
  }
  .ct-submit::before {
    content: '';
    position: absolute;
    inset: 0;
    background: linear-gradient(90deg, transparent, rgba(255,255,255,0.12), transparent);
    transform: translateX(-100%);
    transition: transform 0.5s ease;
  }
  .ct-submit:hover::before { transform: translateX(100%); }
  .ct-submit:hover {
    background: #c62d39;
    box-shadow: 0 12px 40px rgba(230,57,70,0.35);
    transform: translateY(-2px);
  }
  .ct-submit:disabled {
    opacity: 0.6;
    cursor: not-allowed;
    transform: none;
    box-shadow: none;
  }
  .ct-submit.success {
    background: #16a34a;
  }

  /* ── SUCCESS STATE ── */
  .ct-success-overlay {
    position: absolute;
    inset: 0;
    background: var(--surface);
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    gap: 16px;
    z-index: 10;
    animation: fadeIn 0.4s ease;
  }
  @keyframes fadeIn {
    from { opacity: 0; transform: scale(0.97); }
    to   { opacity: 1; transform: scale(1); }
  }
  .ct-success-icon {
    width: 72px;
    height: 72px;
    background: rgba(22,163,74,0.15);
    border: 1px solid rgba(22,163,74,0.3);
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 32px;
  }
  .ct-success-title {
    font-family: 'Bebas Neue', sans-serif;
    font-size: 32px;
    letter-spacing: 0.08em;
    color: var(--white);
  }
  .ct-success-msg {
    font-size: 14px;
    color: var(--subtle);
    text-align: center;
    max-width: 280px;
    line-height: 1.7;
  }
  .ct-success-reset {
    margin-top: 8px;
    font-size: 12px;
    font-weight: 700;
    letter-spacing: 0.2em;
    text-transform: uppercase;
    color: var(--accent);
    cursor: pointer;
    background: none;
    border: none;
    font-family: 'Syne', sans-serif;
  }
  .ct-success-reset:hover { text-decoration: underline; }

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
  .ct-faq-left {}
  .ct-faq-title {
    font-family: 'Bebas Neue', sans-serif;
    font-size: 52px;
    letter-spacing: 0.03em;
    line-height: 1;
    color: var(--white);
    margin-bottom: 16px;
  }
  .ct-faq-sub {
    font-size: 14px;
    color: var(--subtle);
    line-height: 1.7;
    max-width: 260px;
  }
  .ct-faq-list { display: flex; flex-direction: column; gap: 2px; }
  .ct-faq-item {
    border: 1px solid var(--border);
    overflow: hidden;
    transition: border-color 0.2s;
  }
  .ct-faq-item.open { border-color: rgba(230,57,70,0.3); }
  .ct-faq-q {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 20px 24px;
    cursor: pointer;
    user-select: none;
    transition: background 0.2s;
    gap: 16px;
  }
  .ct-faq-q:hover { background: var(--card); }
  .ct-faq-q-text {
    font-size: 14px;
    font-weight: 600;
    color: var(--white);
    line-height: 1.4;
  }
  .ct-faq-arrow {
    font-size: 18px;
    color: var(--accent);
    transition: transform 0.3s cubic-bezier(0.34, 1.56, 0.64, 1);
    flex-shrink: 0;
  }
  .ct-faq-item.open .ct-faq-arrow { transform: rotate(45deg); }
  .ct-faq-a {
    max-height: 0;
    overflow: hidden;
    transition: max-height 0.35s cubic-bezier(0.16, 1, 0.3, 1);
  }
  .ct-faq-item.open .ct-faq-a { max-height: 200px; }
  .ct-faq-a-inner {
    padding: 0 24px 20px;
    font-size: 13px;
    font-weight: 400;
    color: var(--subtle);
    line-height: 1.8;
    border-top: 1px solid var(--border);
    padding-top: 16px;
  }

  /* ── MAP STRIP ── */
  .ct-map-strip {
    background: var(--card);
    border-top: 1px solid var(--border);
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
  .ct-map-text {}
  .ct-map-label {
    font-size: 10px;
    font-weight: 700;
    letter-spacing: 0.35em;
    text-transform: uppercase;
    color: var(--accent);
    margin-bottom: 8px;
  }
  .ct-map-heading {
    font-family: 'Bebas Neue', sans-serif;
    font-size: 36px;
    letter-spacing: 0.05em;
    color: var(--white);
    margin-bottom: 8px;
  }
  .ct-map-addr {
    font-size: 14px;
    color: var(--subtle);
    line-height: 1.6;
  }
  .ct-map-btn {
    display: inline-flex;
    align-items: center;
    gap: 10px;
    background: transparent;
    border: 1px solid var(--border);
    color: var(--white);
    font-family: 'Syne', sans-serif;
    font-size: 12px;
    font-weight: 700;
    letter-spacing: 0.15em;
    text-transform: uppercase;
    padding: 14px 28px;
    cursor: pointer;
    transition: all 0.25s;
    clip-path: polygon(0 0, calc(100% - 8px) 0, 100% 8px, 100% 100%, 8px 100%, 0 calc(100% - 8px));
    text-decoration: none;
  }
  .ct-map-btn:hover {
    background: var(--accent);
    border-color: var(--accent);
    box-shadow: 0 8px 28px rgba(230,57,70,0.3);
  }

  /* ── RESPONSIVE ── */
  @media (max-width: 1024px) {
    .ct-main { grid-template-columns: 1fr; gap: 60px; }
    .ct-faq-inner { grid-template-columns: 1fr; gap: 40px; }
    .ct-faq-title { font-size: 40px; }
  }
  @media (max-width: 640px) {
    .ct-hero { padding: 120px 20px 60px; }
    .ct-main { padding: 60px 20px 80px; }
    .ct-form-wrap { padding: 32px 24px; }
    .ct-field-row { grid-template-columns: 1fr; }
    .ct-faq-section { padding: 60px 20px; }
    .ct-map-strip { padding: 40px 20px; }
    .ct-hero-title { font-size: 72px; }
  }
`;

/* ─── DATA ──────────────────────────────────────────────────── */
const CONTACT_INFO = [
    {
        icon: "📞",
        label: "Phone",
        value: "+91 98765 43210",
        sub: "Mon–Sat, 8AM–9PM IST",
    },
    {
        icon: "✉️",
        label: "Email",
        value: "support@carrental.in",
        sub: "We reply within 2 hours",
    },
    {
        icon: "📍",
        label: "Head Office",
        value: "Pimpri-Chinchwad, Pune",
        sub: "Maharashtra, India — 411018",
    },
    {
        icon: "💬",
        label: "WhatsApp",
        value: "+91 98765 43210",
        sub: "Quick support & booking help",
    },
];

const HOURS = [
    { day: "Monday – Friday", time: "8:00 AM – 9:00 PM" },
    { day: "Saturday", time: "9:00 AM – 7:00 PM" },
    { day: "Sunday", time: "10:00 AM – 4:00 PM" },
    { day: "Public Holidays", time: "Closed", closed: true },
];

const SUBJECTS = [
    "Booking Help",
    "Payment Issue",
    "Vendor Enquiry",
    "Driver Support",
    "Damage Report",
    "General",
];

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
        // Simulate API call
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

    // Determine if currently "open" based on IST time
    const isOpen = (() => {
        const now = new Date();
        const ist = new Date(now.toLocaleString("en-US", { timeZone: "Asia/Kolkata" }));
        const day = ist.getDay(); // 0=Sun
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
                    <div className="ct-hero-noise" />
                    <div className="ct-hero-glow" />
                    <div className="ct-hero-glow2" />
                    <div className="ct-hero-inner">
                        <div className="ct-eyebrow">
                            <span className="ct-eyebrow-line" />
                            Get In Touch
                        </div>
                        <h1 className="ct-hero-title">
                            Let's
                            <br />
                            <span className="outline">Talk.</span>
                        </h1>
                        <p className="ct-hero-sub">
                            Questions about your booking, vendor partnerships, or just want to say
                            hello — we're a real team and we actually reply.
                        </p>
                    </div>
                </section>

                <div className="ct-divider" />

                {/* ── MAIN CONTENT ── */}
                <div className="ct-main">

                    {/* ── LEFT ── */}
                    <div className="ct-left">
                        <div className="ct-panel-label">Contact Details</div>
                        <h2 className="ct-panel-heading">
                            Reach Us<br />Directly
                        </h2>
                        <p className="ct-panel-desc">
                            Our support team handles everything from booking tweaks to damage
                            disputes. We're not a chatbot — we're a crew that cares.
                        </p>

                        <div className="ct-info-stack">
                            {CONTACT_INFO.map((c, i) => (
                                <div key={i} className="ct-info-card">
                                    <div className="ct-info-icon">{c.icon}</div>
                                    <div className="ct-info-text">
                                        <div className="ct-info-label">{c.label}</div>
                                        <div className="ct-info-value">{c.value}</div>
                                        <div className="ct-info-sub">{c.sub}</div>
                                    </div>
                                </div>
                            ))}
                        </div>

                        {/* Hours */}
                        <div className="ct-hours">
                            {isOpen
                                ? <span className="ct-live-dot">Open Now</span>
                                : <span className="ct-live-dot" style={{ color: "#ef4444" }}>
                                    <span style={{ background: "#ef4444" }} />Closed
                                </span>
                            }
                            <div className="ct-hours-title">Support Hours</div>
                            {HOURS.map((h, i) => (
                                <div key={i} className="ct-hours-row">
                                    <span className="ct-hours-day">{h.day}</span>
                                    <span className={`ct-hours-time${h.closed ? " closed" : ""}`}>
                                        {h.time}
                                    </span>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* ── RIGHT — FORM ── */}
                    <div className="ct-right">
                        <div className="ct-form-wrap" ref={formRef}>
                            {sent && (
                                <div className="ct-success-overlay">
                                    <div className="ct-success-icon">✓</div>
                                    <div className="ct-success-title">Message Sent!</div>
                                    <p className="ct-success-msg">
                                        We've received your message and will get back to you within
                                        2 business hours.
                                    </p>
                                    <button className="ct-success-reset" onClick={handleReset}>
                                        Send Another →
                                    </button>
                                </div>
                            )}

                            <div className="ct-form-title">Send a Message</div>
                            <p className="ct-form-desc">
                                Fill in the form and our team will respond promptly.
                            </p>

                            {/* Subject chips */}
                            <div className="ct-panel-label" style={{ marginBottom: 12 }}>Subject</div>
                            <div className="ct-chips">
                                {SUBJECTS.map(s => (
                                    <button
                                        key={s}
                                        className={`ct-chip${subject === s ? " active" : ""}`}
                                        onClick={() => setSubject(s)}
                                    >
                                        {s}
                                    </button>
                                ))}
                            </div>

                            {/* Name + Email */}
                            <div className="ct-field-row">
                                <div className="ct-field">
                                    <label className="ct-label">Full Name *</label>
                                    <input
                                        className="ct-input"
                                        placeholder="Rahul Sharma"
                                        value={form.name}
                                        onChange={e => handleChange("name", e.target.value)}
                                        style={errors.name ? { borderColor: "#e63946" } : {}}
                                    />
                                    {errors.name && (
                                        <span style={{ fontSize: 11, color: "#e63946" }}>{errors.name}</span>
                                    )}
                                </div>
                                <div className="ct-field">
                                    <label className="ct-label">Email Address *</label>
                                    <input
                                        className="ct-input"
                                        placeholder="rahul@email.com"
                                        type="email"
                                        value={form.email}
                                        onChange={e => handleChange("email", e.target.value)}
                                        style={errors.email ? { borderColor: "#e63946" } : {}}
                                    />
                                    {errors.email && (
                                        <span style={{ fontSize: 11, color: "#e63946" }}>{errors.email}</span>
                                    )}
                                </div>
                            </div>

                            {/* Phone */}
                            <div className="ct-field">
                                <label className="ct-label">Phone Number</label>
                                <input
                                    className="ct-input"
                                    placeholder="+91 98765 43210"
                                    value={form.phone}
                                    onChange={e => handleChange("phone", e.target.value)}
                                />
                            </div>

                            {/* Message */}
                            <div className="ct-field">
                                <label className="ct-label">Message *</label>
                                <textarea
                                    className="ct-input ct-textarea"
                                    placeholder="Describe your issue or question in detail…"
                                    value={form.message}
                                    onChange={e => handleChange("message", e.target.value)}
                                    style={errors.message ? { borderColor: "#e63946" } : {}}
                                />
                                {errors.message && (
                                    <span style={{ fontSize: 11, color: "#e63946" }}>{errors.message}</span>
                                )}
                            </div>

                            {/* Submit */}
                            <button
                                className={`ct-submit${sent ? " success" : ""}`}
                                onClick={handleSubmit}
                                disabled={sending || sent}
                            >
                                {sending ? (
                                    <>
                                        <span style={{
                                            width: 16, height: 16, border: "2px solid rgba(255,255,255,0.3)",
                                            borderTopColor: "#fff", borderRadius: "50%",
                                            animation: "spin 0.7s linear infinite", display: "inline-block",
                                        }} />
                                        Sending…
                                    </>
                                ) : "Send Message →"}
                            </button>

                            <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
                        </div>
                    </div>
                </div>

                {/* ── FAQ ── */}
                <section className="ct-faq-section">
                    <div className="ct-faq-inner">
                        <div className="ct-faq-left">
                            <div className="ct-panel-label">FAQ</div>
                            <h2 className="ct-faq-title">
                                Quick<br />Answers
                            </h2>
                            <p className="ct-faq-sub">
                                The questions our support team answers most. Probably saves you
                                writing to us at all.
                            </p>
                        </div>
                        <div className="ct-faq-list">
                            {FAQS.map((f, i) => (
                                <div
                                    key={i}
                                    className={`ct-faq-item${openFaq === i ? " open" : ""}`}
                                >
                                    <div
                                        className="ct-faq-q"
                                        onClick={() => setOpenFaq(openFaq === i ? null : i)}
                                    >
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
                        <div className="ct-map-text">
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
                            Open in Maps →
                        </a>
                    </div>
                </div>

            </div>
        </>
    );
}