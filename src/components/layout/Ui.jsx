export function Spinner() {
    return <div className="spinner" />;
}

export function Alert({ type = "error", children }) {
    return (
        <div className={`alert ${type}`}>
            {type === "error" ? "⚠️" : "✅"} {children}
        </div>
    );
}

export function StatusBadge({ status }) {
    return <span className={`status-badge status-${status}`}>{status}</span>;
}

export function StarRating({ rating, max = 5 }) {
    return (
        <div className="review-stars">
            {Array.from({ length: max }, (_, i) => (i < Math.round(rating) ? "★" : "☆")).join("")}
        </div>
    );
}