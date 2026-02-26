import { useState } from "react";
import { API } from "../api/index.js";
import { Alert, StatusBadge } from "../components/UI.jsx";

const STEPS = ["PENDING", "CONFIRMED", "ACTIVE", "COMPLETED"];

export default function TrackPage() {
    const [bn, setBn] = useState("");
    const [booking, setBooking] = useState(null);
    const [payment, setPayment] = useState(null);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    const stepIdx = booking ? STEPS.indexOf(booking.status) : -1;

    const track = async (e) => {
        e.preventDefault();
        setError(""); setBooking(null); setPayment(null); setLoading(true);
        try {
            const r = await API.trackBooking(bn.trim());
            if (r.success) {
                setBooking(r.data);
                API.paymentByBooking(r.data.id).then(pr => pr.success && setPayment(pr.data)).catch(() => { });
            } else setError(r.message);
        } catch (e) { setError(e.message); }
        finally { setLoading(false); }
    };

    const fmt = (d) => d ? new Date(d).toLocaleDateString("en-IN", { day: "2-digit", month: "long", year: "numeric" }) : "—";

    return (
        <div style={{ paddingTop: 72 }}>
            <div className="section" style={{ maxWidth: 800 }}>
                <div className="section-label">Booking Tracker</div>
                <h2 className="section-title">TRACK <span style={{ color: "var(--accent)" }}>BOOKING</span></h2>
                <p className="section-sub">Enter your booking number to get real-time status</p>

                <form onSubmit={track} className="track-form">
                    <input
                        className="form-input"
                        style={{ flex: 1, fontFamily: "var(--font-mono)", letterSpacing: 2, fontSize: 16 }}
                        placeholder="BK-A1B2C3D4"
                        value={bn}
                        onChange={e => setBn(e.target.value)}
                        required
                    />
                    <button className="btn-primary" type="submit" style={{ padding: "11px 28px" }} disabled={loading}>
                        {loading ? "…" : "🔍 Track"}
                    </button>
                </form>

                {error && <Alert type="error">{error}</Alert>}

                {booking && (
                    <div className="fade-up">
                        {/* Progress */}
                        <div className="progress-track">
                            {STEPS.map((s, i) => (
                                <>
                                    <div className="progress-step" key={s}>
                                        <div className={`progress-circle${i < stepIdx ? " done" : i === stepIdx ? " current" : ""}`}>
                                            {i < stepIdx ? "✓" : i + 1}
                                        </div>
                                        <div className="progress-label">{s}</div>
                                    </div>
                                    {i < STEPS.length - 1 && (
                                        <div className={`progress-line${i < stepIdx ? " done" : ""}`} key={`line-${i}`} />
                                    )}
                                </>
                            ))}
                        </div>

                        {/* Booking Details */}
                        <div className="book-panel">
                            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 24 }}>
                                <div>
                                    <div style={{ fontFamily: "var(--font-mono)", fontSize: 20, color: "var(--accent)" }}>{booking.bookingNumber}</div>
                                    <div style={{ color: "var(--text3)", fontSize: 12, marginTop: 4 }}>Booking ID #{booking.id}</div>
                                </div>
                                <StatusBadge status={booking.status} />
                            </div>

                            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
                                {[
                                    ["Car ID", `#${booking.carId}`],
                                    ["Pickup", `${booking.pickupLocation} — ${fmt(booking.pickupDate)}`],
                                    ["Drop-off", `${booking.dropoffLocation} — ${fmt(booking.returnDate)}`],
                                    ["Duration", `${booking.totalDays} days`],
                                    ["Daily Rate", `₹${Number(booking.dailyRate).toLocaleString("en-IN")}`],
                                    ["Driver", booking.withDriver ? "✅ With Driver" : "—"],
                                    ["Total Amount", `₹${Number(booking.totalAmount).toLocaleString("en-IN")}`],
                                ].map(([k, v]) => (
                                    <div key={k}>
                                        <div style={{ fontSize: 11, color: "var(--text3)", textTransform: "uppercase", letterSpacing: 1, marginBottom: 4, fontFamily: "var(--font-mono)" }}>{k}</div>
                                        <div style={{ fontSize: 14, fontWeight: 600 }}>{v}</div>
                                    </div>
                                ))}
                            </div>

                            {payment && (
                                <div style={{ marginTop: 24, padding: "16px 20px", background: "rgba(0,214,143,0.08)", border: "1px solid rgba(0,214,143,0.2)", borderRadius: 10 }}>
                                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                                        <div>
                                            <div style={{ fontWeight: 700, marginBottom: 4 }}>💳 Payment {payment.paymentStatus}</div>
                                            <div style={{ fontFamily: "var(--font-mono)", fontSize: 12, color: "var(--text3)" }}>{payment.transactionId}</div>
                                        </div>
                                        <div style={{ fontFamily: "var(--font-display)", fontSize: 28, color: "var(--success)" }}>
                                            ₹{Number(payment.amount).toLocaleString("en-IN")}
                                        </div>
                                    </div>
                                </div>
                            )}
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
}