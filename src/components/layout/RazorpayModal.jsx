// ─── RazorpayModal.jsx ───────────────────────────────────────────────────────
// Drop this file in: src/components/layout/RazorpayModal.jsx
//
// Usage:
//   import RazorpayModal from '../components/layout/RazorpayModal';
//   <RazorpayModal
//       booking={booking}          // booking object (must have .id, .bookingNumber, .totalAmount)
//       onClose={() => ...}        // called when modal closes
//       onSuccess={(payment) => ...}  // called after successful payment
//   />

import { useState } from "react";
import { razorpayAPI } from "../../services/api";

export default function RazorpayModal({ booking, onClose, onSuccess }) {
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    const handlePayNow = async () => {
        setLoading(true);
        setError("");

        try {
            // STEP 1: Ask backend to create a Razorpay order
            const orderData = await razorpayAPI.createOrder(booking.id);
            // orderData = { razorpayOrderId, amountInPaise, currency, keyId, bookingId, bookingNumber }

            // STEP 2: Open Razorpay checkout popup
            const options = {
                key: orderData.keyId,                      // Your test key_id
                amount: orderData.amountInPaise,           // in paise
                currency: orderData.currency || "INR",
                name: "CarGoRent",
                description: `Booking #${orderData.bookingNumber}`,
                order_id: orderData.razorpayOrderId,

                // STEP 3: On payment success — verify with backend
                handler: async function (response) {
                    try {
                        setLoading(true);
                        const payment = await razorpayAPI.verify({
                            razorpayOrderId: response.razorpay_order_id,
                            razorpayPaymentId: response.razorpay_payment_id,
                            razorpaySignature: response.razorpay_signature,
                            bookingId: booking.id,
                        });
                        onSuccess(payment);
                    } catch (verifyErr) {
                        setError("Payment verification failed: " + verifyErr.message);
                        setLoading(false);
                    }
                },

                prefill: {
                    name: "",    // Razorpay will prefill from user's Razorpay account
                    email: "",
                    contact: "",
                },
                theme: {
                    color: "#6C63FF",
                },
                modal: {
                    ondismiss: () => {
                        setLoading(false);
                        setError("Payment cancelled by user.");
                    },
                },
            };

            const razorpay = new window.Razorpay(options);
            razorpay.open();

        } catch (e) {
            setError(e.message || "Failed to initiate payment");
            setLoading(false);
        }
    };

    return (
        <div style={styles.overlay} onClick={e => e.target === e.currentTarget && onClose()}>
            <div style={styles.modal}>
                <button style={styles.closeBtn} onClick={onClose}>✕</button>

                <div style={styles.icon}>💳</div>
                <h2 style={styles.title}>Complete Payment</h2>
                <p style={styles.sub}>Booking #{booking?.bookingNumber}</p>

                <div style={styles.amountBox}>
                    <span style={styles.amountLabel}>Total Amount</span>
                    <span style={styles.amount}>
                        ₹{Number(booking?.totalAmount || 0).toLocaleString("en-IN")}
                    </span>
                </div>

                {error && (
                    <div style={styles.error}>{error}</div>
                )}

                <button
                    style={{ ...styles.payBtn, opacity: loading ? 0.7 : 1 }}
                    onClick={handlePayNow}
                    disabled={loading}
                >
                    {loading ? "Processing..." : "🔐 Pay with Razorpay"}
                </button>

                <p style={styles.note}>
                    🔒 Secured by Razorpay · Test Mode
                </p>

                {/* TEST MODE HELPER */}
                <div style={styles.testBox}>
                    <strong>Test Card Details:</strong><br />
                    Card: <code>4111 1111 1111 1111</code><br />
                    Expiry: Any future date &nbsp; CVV: Any 3 digits<br />
                    OTP: <code>1234</code>
                </div>
            </div>
        </div>
    );
}

const styles = {
    overlay: {
        position: "fixed", inset: 0, background: "rgba(0,0,0,0.6)",
        display: "flex", alignItems: "center", justifyContent: "center",
        zIndex: 9999,
    },
    modal: {
        background: "#fff", borderRadius: 16, padding: "36px 32px",
        width: "100%", maxWidth: 420, position: "relative",
        boxShadow: "0 20px 60px rgba(0,0,0,0.25)", textAlign: "center",
        fontFamily: "Inter, sans-serif",
    },
    closeBtn: {
        position: "absolute", top: 14, right: 16, background: "none",
        border: "none", fontSize: 18, cursor: "pointer", color: "#888",
    },
    icon: { fontSize: 48, marginBottom: 8 },
    title: { fontSize: 22, fontWeight: 700, color: "#1a1a2e", margin: "0 0 4px" },
    sub: { fontSize: 13, color: "#888", margin: "0 0 24px" },
    amountBox: {
        background: "#f5f5ff", borderRadius: 12, padding: "16px 20px",
        marginBottom: 20, display: "flex", justifyContent: "space-between",
        alignItems: "center",
    },
    amountLabel: { fontSize: 14, color: "#555", fontWeight: 500 },
    amount: { fontSize: 24, fontWeight: 800, color: "#6C63FF" },
    error: {
        background: "#fff0f0", color: "#d32f2f", borderRadius: 8,
        padding: "10px 14px", fontSize: 13, marginBottom: 16,
        border: "1px solid #ffcdd2",
    },
    payBtn: {
        width: "100%", padding: "14px 0", background: "#6C63FF",
        color: "#fff", border: "none", borderRadius: 10, fontSize: 16,
        fontWeight: 700, cursor: "pointer", transition: "opacity 0.2s",
        marginBottom: 12,
    },
    note: { fontSize: 12, color: "#aaa", margin: "0 0 16px" },
    testBox: {
        background: "#fffde7", border: "1px solid #ffe082", borderRadius: 10,
        padding: "12px 16px", fontSize: 12, color: "#555", textAlign: "left",
        lineHeight: 1.8,
    },
};