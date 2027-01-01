import { FormEvent, useState } from "react";
import { Link, useNavigate, useSearchParams } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";

export function LoginPage() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [params] = useSearchParams();
  const isAdminEntry = params.get("admin") === "1";
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setError(null);
    setSubmitting(true);
    try {
      const user = await login(email, password);
      if (user.role === "OWNER") navigate("/owner");
      else if (user.role === "ADMIN") navigate("/admin");
      else navigate("/search");
    } catch (err: any) {
      setError(err.message);
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", minHeight: "calc(100vh - 64px)", backgroundColor: "#680A16" }} className="login-grid">
      {/* Left Column: Minimal Jaipur Architecture */}
      <div style={{ position: "relative", overflow: "hidden", borderRight: "1px solid rgba(249, 211, 205, 0.2)", minHeight: "calc(100vh - 64px)", backgroundColor: "#4E050E" }} className="login-photo">
        <img
          src="/images/auth-jaipur-arch.jpg"
          alt="Minimal Jaipur sandstone archway at dusk"
          style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover", objectPosition: "center", display: "block" }}
        />
        <div
          style={{
            position: "absolute",
            bottom: 0,
            left: 0,
            right: 0,
            backgroundColor: "rgba(54, 2, 8, 0.86)",
            padding: "20px 28px",
            borderTop: "1px solid rgba(249, 211, 205, 0.2)",
          }}
        >
          <p style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: "1.625rem", color: "#F9D3CD", margin: 0, letterSpacing: "0.03em", lineHeight: 1.05 }}>
            AUTHENTIC JAIPUR ROADS
          </p>
          <p style={{ fontSize: "0.875rem", color: "#F0C4BC", margin: "4px 0 0" }}>
            Verified peer-to-peer bike rentals across the Pink City.
          </p>
        </div>
      </div>

      {/* Right Column: Editorial Form */}
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          padding: "40px 48px",
          maxWidth: "460px",
          width: "100%",
          margin: "0 auto",
        }}
        className="login-form-area"
      >
        <p
          style={{
            fontFamily: "'Bebas Neue', sans-serif",
            fontSize: "1.375rem",
            letterSpacing: "0.05em",
            color: "#F9D3CD",
            textTransform: "uppercase",
            margin: "0 0 24px",
          }}
        >
          RIDE <span style={{ opacity: 0.7 }}>LOCAL</span>
        </p>

        {isAdminEntry && (
          <div style={{ marginBottom: "18px", padding: "10px 14px", backgroundColor: "rgba(255, 200, 100, 0.1)", border: "1px solid rgba(255, 200, 100, 0.3)", color: "#FFD285", fontSize: "0.8125rem" }}>
            Admin authentication portal.
          </div>
        )}

        <h1 className="page-title" style={{ marginTop: 0 }}>
          WELCOME<br />BACK.
        </h1>
        <p style={{ fontSize: "0.9375rem", color: "#F0C4BC", margin: "10px 0 0" }}>
          Sign in to access your bookings, saved rides, or owner dashboard.
        </p>

        <form onSubmit={handleSubmit} style={{ marginTop: "28px" }}>
          <div style={{ marginBottom: "14px" }}>
            <label className="label">Email Address</label>
            <input
              type="email"
              className="input"
              placeholder="you@example.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>
          <div style={{ marginBottom: "18px" }}>
            <label className="label">Password</label>
            <input
              type="password"
              className="input"
              placeholder="••••••••"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>

          {error && (
            <p style={{ fontSize: "0.875rem", color: "#FFAAAA", marginBottom: "14px" }}>{error}</p>
          )}

          <button
            type="submit"
            disabled={submitting}
            className="btn-primary"
            style={{ width: "100%", padding: "13px" }}
          >
            {submitting ? "Signing in..." : "Sign In →"}
          </button>
        </form>

        <div style={{ marginTop: "28px", borderTop: "1px solid rgba(249, 211, 205, 0.2)", paddingTop: "16px" }}>
          <p style={{ fontSize: "0.875rem", color: "#F0C4BC", margin: 0 }}>
            Need an account?{" "}
            <Link to="/register" style={{ fontWeight: 700, color: "#FFFFFF", borderBottom: "1px solid #FFFFFF", paddingBottom: "1px", textDecoration: "none" }}>
              Create Account →
            </Link>
          </p>
        </div>
      </div>

      <style>{`
        @media (max-width: 860px) {
          .login-grid { grid-template-columns: 1fr !important; min-height: auto !important; }
          .login-photo { min-height: 0 !important; aspect-ratio: 16 / 10; border-right: none !important; border-bottom: 1px solid rgba(249, 211, 205, 0.2); }
          .login-form-area { padding: 32px 20px 48px !important; }
        }
      `}</style>
    </div>
  );
}
