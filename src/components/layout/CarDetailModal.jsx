// import { useState, useEffect } from "react";
// import {
//     reviewsAPI,
//     driversAPI,
//     bookingsAPI,
//     paymentsAPI,
//     couponsAPI
// } from "../../services/api.js";
// import { FUEL_ICONS } from "./Constants.js";
// import { Alert } from "./Ui.jsx";

// export default function CarDetailModal({ car, user, onClose, onLogin }) {

//     const [tab, setTab] = useState("specs");
//     const [reviews, setReviews] = useState([]);
//     const [avgRating, setAvgRating] = useState(null);
//     const [drivers, setDrivers] = useState([]);
//     const [bookForm, setBookForm] = useState({
//         pickupLocation: "",
//         dropoffLocation: "",
//         pickupDate: "",
//         returnDate: "",
//         withDriver: false,
//         driverId: "",
//         notes: "",
//         couponCode: ""
//     });

//     const [couponResult, setCouponResult] = useState(null);
//     const [couponLoading, setCouponLoading] = useState(false);
//     const [booking, setBooking] = useState(null);
//     const [payModal, setPayModal] = useState(false);
//     const [payMethod, setPayMethod] = useState("CASH");
//     const [loading, setLoading] = useState(false);
//     const [error, setError] = useState("");
//     const [success, setSuccess] = useState("");

//     /* ================= FETCH DATA ================= */

//     useEffect(() => {

//         reviewsAPI.getByCar(car.id)
//             .then(data => setReviews(data.content || []))
//             .catch(() => { });

//         reviewsAPI.getAvgRating(car.id)
//             .then(data => setAvgRating(data))
//             .catch(() => { });

//         if (user) {
//             driversAPI.getAvailable()
//                 .then(data => setDrivers(data.content || []))
//                 .catch(() => { });
//         }

//     }, [car.id, user]);

//     /* ================= COST CALCULATION ================= */

//     const days = () => {
//         if (!bookForm.pickupDate || !bookForm.returnDate) return 0;
//         return Math.max(
//             0,
//             Math.floor(
//                 (new Date(bookForm.returnDate) - new Date(bookForm.pickupDate)) /
//                 86400000
//             )
//         );
//     };

//     const carCost = () => days() * Number(car.dailyRate || 0);
//     const driverCost = () => (bookForm.withDriver ? days() * 500 : 0);
//     const discount = () => couponResult?.discountAmount || 0;
//     const total = () => Math.max(0, carCost() + driverCost() - discount());

//     /* ================= COUPON ================= */

//     const validateCoupon = async () => {
//         if (!bookForm.couponCode.trim()) return;

//         setCouponLoading(true);
//         setError("");

//         try {
//             const data = await couponsAPI.validate(
//                 bookForm.couponCode,
//                 carCost() + driverCost()
//             );
//             setCouponResult(data);
//         } catch (e) {
//             setError(e.message);
//         } finally {
//             setCouponLoading(false);
//         }
//     };

//     /* ================= BOOKING ================= */

//     const handleBook = async (e) => {
//         e.preventDefault();

//         if (!user) {
//             onLogin("login");
//             return;
//         }

//         setLoading(true);
//         setError("");

//         try {
//             const data = await bookingsAPI.create({
//                 carId: car.id,
//                 pickupLocation: bookForm.pickupLocation,
//                 dropoffLocation: bookForm.dropoffLocation,
//                 pickupDate: bookForm.pickupDate,
//                 returnDate: bookForm.returnDate,
//                 withDriver: bookForm.withDriver,
//                 driverId: bookForm.withDriver && bookForm.driverId
//                     ? Number(bookForm.driverId)
//                     : null,
//                 notes: bookForm.notes,
//                 couponCode: bookForm.couponCode || null,
//             });

//             setBooking(data);
//             setPayModal(true);

//         } catch (e) {
//             setError(e.message);
//         } finally {
//             setLoading(false);
//         }
//     };

//     /* ================= PAYMENT ================= */

//     const handlePay = async () => {
//         setLoading(true);
//         setError("");

//         try {
//             const data = await paymentsAPI.process(
//                 booking.id,
//                 payMethod
//             );

//             setPayModal(false);
//             setSuccess(
//                 `🎉 Booking Confirmed! Booking# ${booking.bookingNumber} — Payment ₹${Number(data.amount).toLocaleString("en-IN")} via ${payMethod}`
//             );

//         } catch (e) {
//             setError(e.message);
//         } finally {
//             setLoading(false);
//         }
//     };

//     const fuelEmoji = FUEL_ICONS[car.fuelType] || "🚗";
//     const today = new Date().toISOString().split("T")[0];

//     /* ================= UI ================= */

//     return (
//         <div className="modal-overlay" onClick={e => e.target === e.currentTarget && onClose()}>
//             <button className="modal-close" onClick={onClose}>✕</button>

//             {success && <Alert type="success">{success}</Alert>}
//             {error && <Alert type="error">{error}</Alert>}

//             <div className="car-detail">

//                 <div className="car-detail-hero">
//                     <div className="car-detail-emoji">{fuelEmoji}</div>
//                     <div>
//                         <div className="car-detail-brand">{car.brand}</div>
//                         <div className="car-detail-name">{car.model}</div>
//                         <div className="car-detail-reg">{car.year} · {car.registrationNo}</div>
//                         <div className="car-detail-price">
//                             ₹{Number(car.dailyRate).toLocaleString("en-IN")}
//                             <span>/day</span>
//                         </div>
//                     </div>
//                 </div>

//                 <div className="car-detail-tabs">
//                     {["specs", "book", "reviews"].map(t => (
//                         <button
//                             key={t}
//                             className={`detail-tab ${tab === t ? "active" : ""}`}
//                             onClick={() => setTab(t)}
//                         >
//                             {t.toUpperCase()}
//                         </button>
//                     ))}
//                 </div>

//                 {tab === "specs" && (
//                     <div className="book-panel">
//                         <p><strong>Fuel:</strong> {car.fuelType}</p>
//                         <p><strong>Transmission:</strong> {car.transmission}</p>
//                         <p><strong>Seats:</strong> {car.seats}</p>
//                         <p><strong>Status:</strong> {car.available ? "Available" : "Not Available"}</p>
//                     </div>
//                 )}

//                 {tab === "book" && (
//                     <div className="book-panel">
//                         <form onSubmit={handleBook}>
//                             <input
//                                 type="text"
//                                 placeholder="Pickup Location"
//                                 required
//                                 value={bookForm.pickupLocation}
//                                 onChange={e => setBookForm({ ...bookForm, pickupLocation: e.target.value })}
//                             />

//                             <input
//                                 type="date"
//                                 min={today}
//                                 required
//                                 value={bookForm.pickupDate}
//                                 onChange={e => setBookForm({ ...bookForm, pickupDate: e.target.value })}
//                             />

//                             <input
//                                 type="date"
//                                 min={bookForm.pickupDate || today}
//                                 required
//                                 value={bookForm.returnDate}
//                                 onChange={e => setBookForm({ ...bookForm, returnDate: e.target.value })}
//                             />

//                             <button type="submit" disabled={loading}>
//                                 {loading ? "Creating Booking..." : "Confirm Booking"}
//                             </button>
//                         </form>
//                     </div>
//                 )}

//                 {tab === "reviews" && (
//                     <div className="book-panel">
//                         {reviews.length === 0 ? (
//                             <p>No reviews yet</p>
//                         ) : (
//                             reviews.map(r => (
//                                 <div key={r.id}>
//                                     ⭐ {r.rating} - {r.comment}
//                                 </div>
//                             ))
//                         )}
//                     </div>
//                 )}

//             </div>
//         </div>
//     );
// }

import { useState, useEffect } from "react";
import {
    reviewsAPI,
    driversAPI,
    bookingsAPI,
    paymentsAPI,
    couponsAPI
} from "../../services/api.js";
import { FUEL_ICONS } from "./Constants.js";
import { Alert } from "./Ui.jsx";
// ─── ADD THIS IMPORT ───
import RazorpayModal from "./RazorpayModal.jsx";

export default function CarDetailModal({ car, user, onClose, onLogin }) {

    const [tab, setTab] = useState("specs");
    const [reviews, setReviews] = useState([]);
    const [avgRating, setAvgRating] = useState(null);
    const [drivers, setDrivers] = useState([]);
    const [bookForm, setBookForm] = useState({
        pickupLocation: "",
        dropoffLocation: "",
        pickupDate: "",
        returnDate: "",
        withDriver: false,
        driverId: "",
        notes: "",
        couponCode: ""
    });

    const [couponResult, setCouponResult] = useState(null);
    const [couponLoading, setCouponLoading] = useState(false);
    const [booking, setBooking] = useState(null);
    const [payModal, setPayModal] = useState(false);
    // ─── REMOVED: payMethod state (Razorpay handles this) ───

    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");
    const [success, setSuccess] = useState("");

    useEffect(() => {
        reviewsAPI.getByCar(car.id).then(d => {
            setReviews(d || []);
            if (d?.length > 0) {
                const avg = d.reduce((sum, r) => sum + r.rating, 0) / d.length;
                setAvgRating(avg.toFixed(1));
            }
        }).catch(() => { });

        driversAPI.getAvailable().then(d => setDrivers(d || [])).catch(() => { });
    }, [car.id]);

    const days = () => {
        if (!bookForm.pickupDate || !bookForm.returnDate) return 0;
        return Math.max(
            0,
            Math.floor(
                (new Date(bookForm.returnDate) - new Date(bookForm.pickupDate)) /
                86400000
            )
        );
    };

    const driverCost = () => (bookForm.withDriver ? days() * 500 : 0);

    const handleCoupon = async () => {
        if (!bookForm.couponCode.trim()) return;
        setCouponLoading(true);
        try {
            const result = await couponsAPI.validate(
                bookForm.couponCode,
                car.dailyRate * days()
            );
            setCouponResult(result);
        } catch (e) {
            setCouponResult({ error: e.message });
        } finally {
            setCouponLoading(false);
        }
    };

    /* ================= BOOKING ================= */

    const handleBook = async (e) => {
        e.preventDefault();
        if (!user) return onLogin?.();
        setLoading(true);
        setError("");

        try {
            const data = await bookingsAPI.create({
                carId: car.id,
                pickupLocation: bookForm.pickupLocation,
                dropoffLocation: bookForm.dropoffLocation,
                pickupDate: bookForm.pickupDate,
                returnDate: bookForm.returnDate,
                withDriver: bookForm.withDriver,
                driverId: bookForm.withDriver && bookForm.driverId
                    ? Number(bookForm.driverId)
                    : null,
                notes: bookForm.notes,
                couponCode: bookForm.couponCode || null,
            });
            setBooking(data);
            setPayModal(true);   // ← open Razorpay modal after booking created
        } catch (e) {
            setError(e.message);
        } finally {
            setLoading(false);
        }
    };

    /* ================= RAZORPAY SUCCESS ================= */
    const handlePaymentSuccess = (payment) => {
        setPayModal(false);
        setSuccess(
            `🎉 Booking Confirmed! Booking# ${booking.bookingNumber} — ` +
            `Payment ₹${Number(payment.amount).toLocaleString("en-IN")} via Razorpay`
        );
    };

    const fuelEmoji = FUEL_ICONS[car.fuelType] || "🚗";
    const today = new Date().toISOString().split("T")[0];

    /* ================= UI ================= */

    return (
        <>
            {/* ─── Razorpay Payment Modal ─── */}
            {payModal && booking && (
                <RazorpayModal
                    booking={booking}
                    onClose={() => setPayModal(false)}
                    onSuccess={handlePaymentSuccess}
                />
            )}

            <div className="modal-overlay" onClick={e => e.target === e.currentTarget && onClose()}>
                <button className="modal-close" onClick={onClose}>✕</button>

                {success && <Alert type="success">{success}</Alert>}
                {error && <Alert type="error">{error}</Alert>}

                <div className="car-detail">

                    <div className="car-detail-hero">
                        <div className="car-detail-emoji">{fuelEmoji}</div>
                        <div>
                            <div className="car-detail-brand">{car.brand}</div>
                            <div className="car-detail-name">{car.model}</div>
                            <div className="car-detail-reg">{car.year} · {car.registrationNo}</div>
                            <div className="car-detail-price">
                                ₹{Number(car.dailyRate).toLocaleString("en-IN")}
                                <span>/day</span>
                            </div>
                        </div>
                    </div>

                    <div className="car-detail-tabs">
                        {["specs", "book", "reviews"].map(t => (
                            <button
                                key={t}
                                className={`detail-tab ${tab === t ? "active" : ""}`}
                                onClick={() => setTab(t)}
                            >
                                {t.toUpperCase()}
                            </button>
                        ))}
                    </div>

                    {tab === "specs" && (
                        <div className="book-panel">
                            <p><strong>Fuel:</strong> {car.fuelType}</p>
                            <p><strong>Transmission:</strong> {car.transmission}</p>
                            <p><strong>Seats:</strong> {car.seats}</p>
                            <p><strong>Status:</strong> {car.available ? "Available" : "Not Available"}</p>
                        </div>
                    )}

                    {tab === "book" && (
                        <div className="book-panel">
                            <form onSubmit={handleBook}>
                                <input
                                    type="text"
                                    placeholder="Pickup Location"
                                    required
                                    value={bookForm.pickupLocation}
                                    onChange={e => setBookForm({ ...bookForm, pickupLocation: e.target.value })}
                                />

                                <input
                                    type="date"
                                    min={today}
                                    required
                                    value={bookForm.pickupDate}
                                    onChange={e => setBookForm({ ...bookForm, pickupDate: e.target.value })}
                                />

                                <input
                                    type="date"
                                    min={bookForm.pickupDate || today}
                                    required
                                    value={bookForm.returnDate}
                                    onChange={e => setBookForm({ ...bookForm, returnDate: e.target.value })}
                                />

                                <button type="submit" disabled={loading}>
                                    {loading ? "Creating Booking..." : "Confirm Booking"}
                                </button>
                            </form>
                        </div>
                    )}

                    {tab === "reviews" && (
                        <div className="book-panel">
                            {reviews.length === 0 ? (
                                <p>No reviews yet</p>
                            ) : (
                                reviews.map(r => (
                                    <div key={r.id}>
                                        ⭐ {r.rating} - {r.comment}
                                    </div>
                                ))
                            )}
                        </div>
                    )}

                </div>
            </div>
        </>
    );
}