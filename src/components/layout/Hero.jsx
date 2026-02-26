import { useState, useEffect } from "react";
import { HERO_CARS } from "./Constants";

export default function Hero({ onBrowse, onLogin, user }) {
    const [idx, setIdx] = useState(0);

    useEffect(() => {
        const t = setInterval(() => setIdx(i => (i + 1) % HERO_CARS.length), 4000);
        return () => clearInterval(t);
    }, []);

    const car = HERO_CARS[idx];

    return (
        <section className="hero">
            <div className="hero-bg" />
            <div className="hero-grid" />
            <div className="hero-glow" />
            <div className="hero-glow2" />

            <div className="hero-content">
                <div>
                    <div className="hero-label fade-up">Premium Car Rental</div>
                    <h1 className="hero-title fade-up-2">
                        DRIVE YOUR<br />
                        <span className="accent">DREAM</span>
                    </h1>
                    <p className="hero-desc fade-up-3">
                        Experience luxury and performance. Rent from our curated fleet of premium vehicles — from executive sedans to exotic supercars. Available now.
                    </p>
                    <div className="hero-ctas fade-up-4">
                        <button className="btn-hero" onClick={onBrowse}>
                            🚗 Browse Fleet →
                        </button>
                        {!user && (
                            <button className="btn-hero-outline" onClick={() => onLogin("register")}>
                                ✦ Get Started
                            </button>
                        )}
                    </div>

                    <div className="hero-stats fade-up-4">
                        {[["500+", "Premium Cars"], ["50+", "Locations"], ["10K+", "Happy Clients"]].map(([n, l]) => (
                            <div key={l}>
                                <div className="hero-stat-num">{n}</div>
                                <div className="hero-stat-label">{l}</div>
                            </div>
                        ))}
                    </div>
                </div>

                <div className="hero-visual">
                    <div className="hero-car-card">
                        <div className="hero-car-badge">🏆 Featured Vehicle</div>
                        <span className="hero-car-emoji">🚗</span>
                        <div className="hero-car-name">{car.brand}</div>
                        <div className="hero-car-sub">{car.model} · {car.tagline}</div>

                        <div className="hero-car-specs">
                            {[["∞", "Power"], ["5★", "Rated"], ["24h", "Support"]].map(([v, k]) => (
                                <div className="hero-car-spec" key={k}>
                                    <div className="hero-car-spec-val">{v}</div>
                                    <div className="hero-car-spec-key">{k}</div>
                                </div>
                            ))}
                        </div>

                        <div className="hero-dots">
                            {HERO_CARS.map((_, i) => (
                                <div
                                    key={i}
                                    className={`hero-dot${i === idx ? " active" : ""}`}
                                    onClick={() => setIdx(i)}
                                />
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}