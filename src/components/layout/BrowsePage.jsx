import { useState, useEffect } from "react";
import { API } from "../api/index.js";
import { FUEL_ICONS, TRANS_ICONS } from "../constants.js";
import { Spinner, Alert } from "../components/UI.jsx";
import CarDetailModal from "../components/CarDetailModal.jsx";

export default function BrowsePage({ user, onLogin }) {
    const [cars, setCars] = useState([]);
    const [cats, setCats] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [page, setPage] = useState(0);
    const [search, setSearch] = useState({ brand: "", fuelType: "", transmission: "" });
    const [catFilter, setCatFilter] = useState(null);
    const [selectedCar, setSelectedCar] = useState(null);

    const load = async (p = 0, s = search) => {
        setLoading(true); setError("");
        try {
            const hasFilter = s.brand || s.fuelType || s.transmission || catFilter;
            const r = hasFilter
                ? await API.searchCars({ ...s, ...(catFilter ? { categoryId: catFilter } : {}), page: p, size: 12 })
                : await API.cars(p, 12);
            if (r.success) setCars(r.data || []);
            else setError(r.message);
        } catch (e) { setError(e.message); }
        finally { setLoading(false); }
    };

    useEffect(() => {
        load(0);
        API.categories().then(r => r.success && setCats(r.data || [])).catch(() => { });
    }, []);

    return (
        <div style={{ paddingTop: 72 }}>
            <div className="section">
                <div className="section-label">Our Fleet</div>
                <h2 className="section-title">BROWSE <span style={{ color: "var(--accent)" }}>CARS</span></h2>
                <p className="section-sub">Find your perfect rental from our curated selection of premium vehicles</p>

                {/* Search Bar */}
                <div className="search-bar" style={{ marginTop: 32 }}>
                    <div className="search-field">
                        <div className="search-label">Brand</div>
                        <input className="search-input" placeholder="e.g. BMW, Audi…" value={search.brand}
                            onChange={e => setSearch({ ...search, brand: e.target.value })}
                            onKeyDown={e => e.key === "Enter" && load(0)} />
                    </div>
                    <div className="search-field">
                        <div className="search-label">Fuel Type</div>
                        <select className="search-input" value={search.fuelType} onChange={e => setSearch({ ...search, fuelType: e.target.value })}>
                            <option value="">All Types</option>
                            {["PETROL", "DIESEL", "ELECTRIC", "HYBRID"].map(f => <option key={f} value={f}>{f}</option>)}
                        </select>
                    </div>
                    <div className="search-field">
                        <div className="search-label">Transmission</div>
                        <select className="search-input" value={search.transmission} onChange={e => setSearch({ ...search, transmission: e.target.value })}>
                            <option value="">All</option>
                            <option value="MANUAL">Manual</option>
                            <option value="AUTOMATIC">Automatic</option>
                        </select>
                    </div>
                    <button className="btn-search" onClick={() => { setPage(0); load(0); }}>🔍 Search</button>
                    <button className="btn-clear" onClick={() => {
                        setSearch({ brand: "", fuelType: "", transmission: "" });
                        setCatFilter(null); setPage(0);
                        setTimeout(() => load(0, { brand: "", fuelType: "", transmission: "" }), 50);
                    }}>Clear</button>
                </div>

                {/* Categories */}
                {cats.length > 0 && (
                    <div className="cats-grid">
                        <div className={`cat-card${!catFilter ? " active" : ""}`} onClick={() => { setCatFilter(null); load(0); }}>
                            <div className="cat-icon">🚗</div>
                            <div className="cat-name">All Cars</div>
                        </div>
                        {cats.map(c => (
                            <div key={c.id} className={`cat-card${catFilter === c.id ? " active" : ""}`}
                                onClick={() => { setCatFilter(c.id); load(0, search); }}>
                                <div className="cat-icon">🏷️</div>
                                <div className="cat-name">{c.name}</div>
                            </div>
                        ))}
                    </div>
                )}

                {/* Cars Grid */}
                {loading ? (
                    <Spinner />
                ) : error ? (
                    <Alert type="error">{error}</Alert>
                ) : (
                    <>
                        {cars.length === 0 ? (
                            <div className="empty-state">
                                <div className="empty-icon">🔍</div>
                                <div className="empty-title">No cars found</div>
                                <div>Try adjusting your search filters</div>
                            </div>
                        ) : (
                            <div className="cars-grid">
                                {cars.map((car, i) => (
                                    <div className="car-card fade-up" key={car.id} style={{ animationDelay: `${i * 0.05}s` }}>
                                        <div className="car-card-img" onClick={() => setSelectedCar(car)}>
                                            <span className="car-emoji">{FUEL_ICONS[car.fuelType] || "🚗"}</span>
                                            <span className="car-badge">{car.fuelType}</span>
                                            <span className={`car-avail ${car.available ? "yes" : "no"}`}>
                                                {car.available ? "● Available" : "○ Taken"}
                                            </span>
                                        </div>
                                        <div className="car-card-body">
                                            <div className="car-brand">{car.brand}</div>
                                            <div className="car-name">{car.model} <span className="car-year">'{String(car.year).slice(2)}</span></div>
                                            <div className="car-specs-row">
                                                <span className="car-spec-pill">{TRANS_ICONS[car.transmission] || "⚙️"} {car.transmission}</span>
                                                <span className="car-spec-pill">💺 {car.seats} seats</span>
                                                {car.color && <span className="car-spec-pill">🎨 {car.color}</span>}
                                            </div>
                                            <div className="car-footer">
                                                <div className="car-price">
                                                    <div className="car-price-amt">₹{Number(car.dailyRate).toLocaleString("en-IN")}</div>
                                                    <div className="car-price-per">per day</div>
                                                </div>
                                                <div style={{ display: "flex", gap: 8 }}>
                                                    <button className="btn-detail" onClick={() => setSelectedCar(car)}>Details</button>
                                                    {car.available && (
                                                        <button className="btn-book" onClick={() => setSelectedCar(car)}>Book →</button>
                                                    )}
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        )}

                        {/* Pagination */}
                        <div style={{ display: "flex", justifyContent: "center", gap: 12, marginTop: 40, alignItems: "center" }}>
                            <button className="btn-outline" disabled={page === 0} onClick={() => { setPage(page - 1); load(page - 1); }}>← Prev</button>
                            <span style={{ color: "var(--text2)", fontSize: 14 }}>Page {page + 1}</span>
                            <button className="btn-outline" disabled={cars.length < 12} onClick={() => { setPage(page + 1); load(page + 1); }}>Next →</button>
                        </div>
                    </>
                )}
            </div>

            {selectedCar && (
                <CarDetailModal car={selectedCar} user={user} onClose={() => setSelectedCar(null)} onLogin={onLogin} />
            )}
        </div>
    );
}