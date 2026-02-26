export default function WhyUs() {
    return (
        <div style={{ background: "var(--bg2)", borderTop: "1px solid var(--border)", borderBottom: "1px solid var(--border)" }}>
            <div className="section">
                <div className="section-label">Why CargoRent</div>
                <h2 className="section-title">BUILT FOR <span style={{ color: "var(--accent)" }}>EXPERIENCE</span></h2>
                <div className="why-grid">
                    {[
                        ["🛡️", "01", "Fully Insured", "Every vehicle in our fleet comes with comprehensive insurance coverage for complete peace of mind."],
                        ["⚡", "02", "Instant Booking", "Book your dream car in minutes. No paperwork, no waiting — just seamless digital booking."],
                        ["🧑‍✈️", "03", "Expert Drivers", "Our certified professional drivers know every road. Sit back and enjoy the ride."],
                        ["🔧", "04", "Zero Breakdown", "24/7 roadside assistance and regular maintenance ensure you're never stranded."],
                        ["💳", "05", "Flexible Payment", "Pay via Cash, Card, UPI, or Online. Split payments available for long rentals."],
                        ["⭐", "06", "5-Star Service", "Thousands of verified reviews from satisfied customers across India."],
                    ].map(([icon, num, title, desc]) => (
                        <div className="why-card" key={title}>
                            <div className="why-num">{num}</div>
                            <div className="why-icon">{icon}</div>
                            <div className="why-title">{title}</div>
                            <div className="why-desc">{desc}</div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}