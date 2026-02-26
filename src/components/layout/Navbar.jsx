import React, { useState, useEffect } from "react";

const Navbar = ({ currentPage, onNavigate, onLogin }) => {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleNavigate = (page) => {
    if (onNavigate) onNavigate(page);
    setMenuOpen(false);
  };

  return (
    <>
      <style>{`
        .navbar-desktop { display: flex; }
        .navbar-mobile-btn { display: none; }
        @media (max-width: 768px) {
          .navbar-desktop { display: none !important; }
          .navbar-mobile-btn { display: block !important; }
        }
      `}</style>

      <nav
        style={{
          position: "fixed",
          top: 0,
          width: "100%",
          zIndex: 1000,
          padding: "15px 40px",
          transition: "all 0.3s ease",
          background: scrolled
            ? "rgba(15,23,42,0.90)"
            : "rgba(15,23,42,0.55)",
          backdropFilter: "blur(16px)",
          WebkitBackdropFilter: "blur(16px)",
          borderBottom: "1px solid rgba(255,255,255,0.08)",
          boxSizing: "border-box",
        }}
      >
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
          }}
        >
          {/* Logo */}
          <span
            onClick={() => handleNavigate("home")}
            style={{
              color: "#fff",
              fontSize: "22px",
              fontWeight: "bold",
              cursor: "pointer",
              letterSpacing: "-0.5px",
              userSelect: "none",
            }}
          >
            CarRental
          </span>

          {/* Desktop Menu */}
          <div
            className="navbar-desktop"
            style={{
              gap: "30px",
              alignItems: "center",
            }}
          >
            <NavButton label="Browse Cars" page="cars" current={currentPage} onNavigate={handleNavigate} />
            <NavButton label="About" page="about" current={currentPage} onNavigate={handleNavigate} />
            <NavButton label="Contact" page="contact" current={currentPage} onNavigate={handleNavigate} />

            <span
              onClick={() => handleNavigate("login")}
              style={{
                color: "#fff",
                fontWeight: "500",
                cursor: "pointer",
                fontSize: "15px",
                transition: "opacity 0.2s",
              }}
              onMouseEnter={e => e.target.style.opacity = "0.7"}
              onMouseLeave={e => e.target.style.opacity = "1"}
            >
              Sign In
            </span>

            <span
              onClick={() => handleNavigate("register")}
              style={{
                background: "linear-gradient(90deg, #6366f1, #8b5cf6)",
                padding: "8px 20px",
                borderRadius: "20px",
                color: "#fff",
                fontWeight: "600",
                cursor: "pointer",
                fontSize: "14px",
                transition: "opacity 0.2s, transform 0.2s",
                userSelect: "none",
              }}
              onMouseEnter={e => { e.target.style.opacity = "0.88"; e.target.style.transform = "translateY(-1px)"; }}
              onMouseLeave={e => { e.target.style.opacity = "1"; e.target.style.transform = "translateY(0)"; }}
            >
              Sign Up
            </span>
          </div>

          {/* Mobile Hamburger */}
          <div
            className="navbar-mobile-btn"
            style={{
              cursor: "pointer",
              color: "#fff",
              fontSize: "24px",
              lineHeight: 1,
              userSelect: "none",
              padding: "4px",
            }}
            onClick={() => setMenuOpen(!menuOpen)}
          >
            {menuOpen ? "✕" : "☰"}
          </div>
        </div>

        {/* Mobile Menu */}
        {menuOpen && (
          <div
            style={{
              marginTop: "16px",
              paddingTop: "16px",
              borderTop: "1px solid rgba(255,255,255,0.1)",
              display: "flex",
              flexDirection: "column",
              gap: "18px",
            }}
          >
            <NavButton label="Browse Cars" page="cars" current={currentPage} onNavigate={handleNavigate} mobile />
            <NavButton label="About" page="about" current={currentPage} onNavigate={handleNavigate} mobile />
            <NavButton label="Contact" page="contact" current={currentPage} onNavigate={handleNavigate} mobile />

            <span
              onClick={() => handleNavigate("login")}
              style={{ color: "#fff", fontWeight: "500", cursor: "pointer", fontSize: "15px" }}
            >
              Sign In
            </span>

            <span
              onClick={() => handleNavigate("register")}
              style={{
                background: "linear-gradient(90deg, #6366f1, #8b5cf6)",
                padding: "10px 20px",
                borderRadius: "20px",
                color: "#fff",
                fontWeight: "600",
                cursor: "pointer",
                fontSize: "14px",
                width: "fit-content",
                userSelect: "none",
              }}
            >
              Sign Up
            </span>
          </div>
        )}
      </nav>
    </>
  );
};

const NavButton = ({ page, label, current, onNavigate, mobile }) => (
  <span
    onClick={() => onNavigate(page)}
    style={{
      color: current === page ? "#8b5cf6" : "#fff",
      fontWeight: "500",
      cursor: "pointer",
      fontSize: mobile ? "16px" : "15px",
      transition: "color 0.2s",
      userSelect: "none",
      borderBottom: current === page ? "1px solid #8b5cf6" : "1px solid transparent",
      paddingBottom: "2px",
    }}
    onMouseEnter={e => { if (current !== page) e.target.style.color = "#a5b4fc"; }}
    onMouseLeave={e => { if (current !== page) e.target.style.color = "#fff"; }}
  >
    {label}
  </span>
);

export default Navbar;