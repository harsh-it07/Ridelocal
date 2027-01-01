import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export function Navbar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [mobileOpen, setMobileOpen] = useState(false);

  async function handleLogout() {
    await logout();
    setMobileOpen(false);
    navigate("/");
  }

  const navLinks = [
    { to: "/search", label: "Explore" },
    { to: "/#how-it-works", label: "Home" },
    { to: "/get-started?role=OWNER", label: "Get Started" },
  ];

  return (
    <header
      className="navbar-wrap"
      style={{
        background: "rgba(104, 10, 22, 0.96)",
        backdropFilter: "blur(8px)",
        WebkitBackdropFilter: "blur(8px)",
        borderBottom: "1px solid rgba(249, 211, 205, 0.2)",
        position: "sticky",
        top: 0,
        zIndex: 40,
      }}
    >
      <div className="site-container">
        <div className="flex h-16 items-center justify-between gap-4">
          {/* Logo — Tall Condensed Bebas Neue in Blush Pink */}
          <Link
            to="/"
            style={{
              fontFamily: "'Bebas Neue', 'Barlow Condensed', sans-serif",
              fontSize: "1.625rem",
              letterSpacing: "0.04em",
              color: "#F9D3CD",
              textDecoration: "none",
              display: "inline-flex",
              alignItems: "center",
              gap: "4px",
              lineHeight: 1,
              whiteSpace: "nowrap",
              flexShrink: 0,
            }}
          >
            RIDE <span style={{ opacity: 0.72, fontWeight: 400 }}>LOCAL</span>
          </Link>

          {/* Desktop nav — no inline display override so hidden md:flex works cleanly */}
          <nav className="hidden items-center gap-1 md:flex" aria-label="Main navigation">
            {navLinks.map((l) => (
              <Link
                key={l.label}
                to={l.to}
                style={{
                  fontSize: "0.8125rem",
                  fontWeight: 700,
                  color: "#F0C4BC",
                  textTransform: "uppercase",
                  letterSpacing: "0.09em",
                  padding: "8px 12px",
                  textDecoration: "none",
                  whiteSpace: "nowrap",
                  transition: "color 150ms ease",
                }}
                onMouseEnter={(e) => (e.currentTarget.style.color = "#FFFFFF")}
                onMouseLeave={(e) => (e.currentTarget.style.color = "#F0C4BC")}
              >
                {l.label}
              </Link>
            ))}
            {user?.role === "OWNER" && (
              <Link
                to="/owner"
                style={{ fontSize: "0.8125rem", fontWeight: 700, color: "#F0C4BC", textTransform: "uppercase", letterSpacing: "0.09em", padding: "8px 12px", textDecoration: "none", whiteSpace: "nowrap" }}
                onMouseEnter={(e) => (e.currentTarget.style.color = "#FFFFFF")}
                onMouseLeave={(e) => (e.currentTarget.style.color = "#F0C4BC")}
              >
                Dashboard
              </Link>
            )}
            {user?.role === "ADMIN" && (
              <Link
                to="/admin"
                style={{ fontSize: "0.8125rem", fontWeight: 700, color: "#F0C4BC", textTransform: "uppercase", letterSpacing: "0.09em", padding: "8px 12px", textDecoration: "none", whiteSpace: "nowrap" }}
                onMouseEnter={(e) => (e.currentTarget.style.color = "#FFFFFF")}
                onMouseLeave={(e) => (e.currentTarget.style.color = "#F0C4BC")}
              >
                Admin
              </Link>
            )}
            {user?.role === "CUSTOMER" && (
              <Link
                to="/bookings"
                style={{ fontSize: "0.8125rem", fontWeight: 700, color: "#F0C4BC", textTransform: "uppercase", letterSpacing: "0.09em", padding: "8px 12px", textDecoration: "none", whiteSpace: "nowrap" }}
                onMouseEnter={(e) => (e.currentTarget.style.color = "#FFFFFF")}
                onMouseLeave={(e) => (e.currentTarget.style.color = "#F0C4BC")}
              >
                My Rides
              </Link>
            )}
          </nav>

          {/* Desktop right */}
          <div className="hidden items-center gap-4 md:flex" style={{ flexShrink: 0 }}>
            {user ? (
              <>
                <Link
                  to="/profile"
                  style={{
                    fontSize: "0.8125rem",
                    fontWeight: 700,
                    color: "#F9D3CD",
                    textTransform: "uppercase",
                    letterSpacing: "0.07em",
                    textDecoration: "none",
                    whiteSpace: "nowrap",
                  }}
                >
                  {user.name.split(" ")[0]}
                </Link>
                <button
                  onClick={handleLogout}
                  style={{
                    fontSize: "0.8125rem",
                    fontWeight: 700,
                    color: "#F0C4BC",
                    background: "none",
                    border: "none",
                    cursor: "pointer",
                    textTransform: "uppercase",
                    letterSpacing: "0.07em",
                    whiteSpace: "nowrap",
                  }}
                  onMouseEnter={(e) => (e.currentTarget.style.color = "#FFFFFF")}
                  onMouseLeave={(e) => (e.currentTarget.style.color = "#F0C4BC")}
                >
                  Log out
                </button>
              </>
            ) : (
              <>
                <Link
                  to="/login"
                  style={{
                    fontSize: "0.8125rem",
                    fontWeight: 700,
                    color: "#F0C4BC",
                    textTransform: "uppercase",
                    letterSpacing: "0.08em",
                    textDecoration: "none",
                    padding: "8px 10px",
                    whiteSpace: "nowrap",
                  }}
                  onMouseEnter={(e) => (e.currentTarget.style.color = "#FFFFFF")}
                  onMouseLeave={(e) => (e.currentTarget.style.color = "#F0C4BC")}
                >
                  Login
                </Link>
                <Link
                  to="/get-started"
                  className="btn-primary"
                  style={{ padding: "9px 18px", fontSize: "0.75rem" }}
                >
                  Sign Up
                </Link>
              </>
            )}
          </div>

          {/* Mobile hamburger */}
          <button
            onClick={() => setMobileOpen((v) => !v)}
            className="md:hidden"
            style={{
              background: "none",
              border: "1px solid rgba(249, 211, 205, 0.35)",
              cursor: "pointer",
              fontSize: "0.75rem",
              fontWeight: 700,
              color: "#F9D3CD",
              textTransform: "uppercase",
              letterSpacing: "0.09em",
              padding: "6px 10px",
            }}
            aria-label="Toggle menu"
          >
            {mobileOpen ? "CLOSE" : "MENU"}
          </button>
        </div>
      </div>

      {/* Mobile drawer */}
      {mobileOpen && (
        <div
          style={{
            borderTop: "1px solid rgba(249, 211, 205, 0.2)",
            padding: "20px 16px",
            background: "#5B0713",
          }}
          className="md:hidden"
        >
          <div style={{ display: "flex", flexDirection: "column", gap: "14px" }}>
            {navLinks.map((l) => (
              <Link
                key={l.label}
                to={l.to}
                onClick={() => setMobileOpen(false)}
                style={{
                  fontSize: "0.9375rem",
                  fontWeight: 700,
                  color: "#F9D3CD",
                  textTransform: "uppercase",
                  letterSpacing: "0.06em",
                  textDecoration: "none",
                }}
              >
                {l.label}
              </Link>
            ))}
            {user?.role === "OWNER" && (
              <Link to="/owner" onClick={() => setMobileOpen(false)} style={{ fontSize: "0.9375rem", fontWeight: 700, color: "#F9D3CD", textTransform: "uppercase", textDecoration: "none" }}>
                Dashboard
              </Link>
            )}
            {user?.role === "ADMIN" && (
              <Link to="/admin" onClick={() => setMobileOpen(false)} style={{ fontSize: "0.9375rem", fontWeight: 700, color: "#F9D3CD", textTransform: "uppercase", textDecoration: "none" }}>
                Admin
              </Link>
            )}
            {user?.role === "CUSTOMER" && (
              <Link to="/bookings" onClick={() => setMobileOpen(false)} style={{ fontSize: "0.9375rem", fontWeight: 700, color: "#F9D3CD", textTransform: "uppercase", textDecoration: "none" }}>
                My Rides
              </Link>
            )}

            <div style={{ borderTop: "1px solid rgba(249, 211, 205, 0.2)", paddingTop: "14px", marginTop: "4px", display: "flex", gap: "16px", alignItems: "center" }}>
              {user ? (
                <>
                  <Link to="/profile" onClick={() => setMobileOpen(false)} style={{ fontSize: "0.875rem", fontWeight: 700, color: "#F9D3CD", textTransform: "uppercase", textDecoration: "none" }}>
                    Profile
                  </Link>
                  <button onClick={handleLogout} style={{ fontSize: "0.875rem", fontWeight: 700, color: "#F0C4BC", background: "none", border: "none", cursor: "pointer", textTransform: "uppercase" }}>
                    Log out
                  </button>
                </>
              ) : (
                <>
                  <Link to="/login" onClick={() => setMobileOpen(false)} style={{ fontSize: "0.875rem", fontWeight: 700, color: "#F0C4BC", textTransform: "uppercase", textDecoration: "none" }}>
                    Login
                  </Link>
                  <Link to="/get-started" onClick={() => setMobileOpen(false)} className="btn-primary" style={{ padding: "9px 18px", fontSize: "0.75rem" }}>
                    Sign Up
                  </Link>
                </>
              )}
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
