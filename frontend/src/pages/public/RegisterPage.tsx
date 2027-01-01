import { FormEvent, useState } from "react";
import { Link, useNavigate, useSearchParams } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";

export function RegisterPage() {
  const { register } = useAuth();
  const navigate = useNavigate();
  const [params] = useSearchParams();
  const initialRole = params.get("role") === "OWNER" ? "OWNER" : "CUSTOMER";

  const [role, setRole] = useState<"CUSTOMER" | "OWNER">(initialRole);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setError(null);
    setSubmitting(true);
    try {
      const user = await register({ name, email, phone: phone || undefined, password, role });
      if (user.role === "OWNER") navigate("/owner");
      else navigate("/search");
    } catch (err: any) {
      setError(err.message);
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", minHeight: "calc(100vh - 64px)", backgroundColor: "#680A16" }} className="register-grid">
      {/* Left Column: Minimal Studio Motorcycle Detail */}
      <div style={{ position: "relative", overflow: "hidden", borderRight: "1px solid rgba(249, 211, 205, 0.2)", minHeight: "calc(100vh - 64px)", backgroundColor: "#4E050E" }} className="register-photo">
        <img
          src="/images/auth-rider-minimal.jpg"
          alt="Minimal studio detail of a classic motorcycle"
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
            JOIN THE COMMUNITY
          </p>
          <p style={{ fontSize: "0.875rem", color: "#F0C4BC", margin: "4px 0 0" }}>
            Tourist rentals and local bike owner earnings in Jaipur.
          </p>
        </div>
      </div>

      {/* Right Column: Form Area */}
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
        className="register-form-area"
      >
        <h1 className="page-title" style={{ marginTop: 0 }}>
          START YOUR<br />JOURNEY.
        </h1>
        <p style={{ fontSize: "0.9375rem", color: "#F0C4BC", margin: "10px 0 0" }}>
          {role === "CUSTOMER"
            ? "Rent verified motorcycles and explore Jaipur at your own speed."
            : "List your two-wheeler and earn daily from vetted travelers."}
        </p>

        {/* Role Toggle Tabs */}
        <div style={{ display: "flex", gap: "24px", marginTop: "20px", borderBottom: "1px solid rgba(249, 211, 205, 0.25)", paddingBottom: "10px" }}>
          {(["CUSTOMER", "OWNER"] as const).map((r) => (
            <button
              key={r}
              type="button"
              onClick={() => setRole(r)}
              style={{
                fontFamily: "'Barlow Condensed', sans-serif",
                fontSize: "1rem",
                fontWeight: 700,
                color: role === r ? "#FFFFFF" : "#F0C4BC",
                textTransform: "uppercase",
                letterSpacing: "0.07em",
                background: "none",
                border: "none",
                cursor: "pointer",
                borderBottom: role === r ? "2px solid #F9D3CD" : "2px solid transparent",
                padding: "0 0 4px",
              }}
            >
              {r === "CUSTOMER" ? "I WANT TO RENT" : "I WANT TO LIST"}
            </button>
          ))}
        </div>

        <form onSubmit={handleSubmit} style={{ marginTop: "20px" }}>
          <div style={{ marginBottom: "12px" }}>
            <label className="label">Full Legal Name</label>
            <input className="input" placeholder="Your full name" value={name} onChange={(e) => setName(e.target.value)} required />
          </div>
          <div style={{ marginBottom: "12px" }}>
            <label className="label">Email Address</label>
            <input type="email" className="input" placeholder="you@example.com" value={email} onChange={(e) => setEmail(e.target.value)} required />
          </div>
          <div style={{ marginBottom: "12px" }}>
            <label className="label">Phone Number (Optional)</label>
            <input className="input" placeholder="+91 ..." value={phone} onChange={(e) => setPhone(e.target.value)} />
          </div>
          <div style={{ marginBottom: "18px" }}>
            <label className="label">Password</label>
            <input type="password" className="input" placeholder="Min. 8 characters" value={password} minLength={8} onChange={(e) => setPassword(e.target.value)} required />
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
            {submitting ? "Creating Account..." : "Create Account →"}
          </button>
        </form>

        <div style={{ marginTop: "24px", borderTop: "1px solid rgba(249, 211, 205, 0.2)", paddingTop: "14px" }}>
          <p style={{ fontSize: "0.875rem", color: "#F0C4BC", margin: 0 }}>
            Already have an account?{" "}
            <Link to="/login" style={{ fontWeight: 700, color: "#FFFFFF", borderBottom: "1px solid #FFFFFF", paddingBottom: "1px", textDecoration: "none" }}>
              Sign In →
            </Link>
          </p>
        </div>
      </div>

      <style>{`
        @media (max-width: 860px) {
          .register-grid { grid-template-columns: 1fr !important; min-height: auto !important; }
          .register-photo { min-height: 0 !important; aspect-ratio: 16 / 10; border-right: none !important; border-bottom: 1px solid rgba(249, 211, 205, 0.2); }
          .register-form-area { padding: 32px 20px 48px !important; }
        }
      `}</style>
    </div>
  );
}
