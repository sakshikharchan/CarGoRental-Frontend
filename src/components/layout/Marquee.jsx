export default function Marquee() {
    const items = ["Mercedes-Benz", "★", "BMW", "★", "Audi", "★", "Toyota", "★", "Honda", "★", "Hyundai", "★", "Mahindra", "★", "Tata", "★"];

    return (
        <div className="marquee-wrap">
            <div className="marquee-track">
                {[...items, ...items].map((t, i) => (
                    <span key={i} className="marquee-item">
                        {t === "★" ? <span className="marquee-sep">★</span> : t}
                    </span>
                ))}
            </div>
        </div>
    );
}