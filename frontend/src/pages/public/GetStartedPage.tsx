import { Link, useSearchParams } from "react-router-dom";

const OPTIONS = [
  {
    role: "CUSTOMER" as const,
    title: "RENT A BIKE",
    description: "Browse verified local motorcycles, scooters & e-bikes. Explore Jaipur at your own speed with transparent daily rates.",
    cta: "Continue as tourist →",
    to: "/register?role=CUSTOMER",
  },
  {
    role: "OWNER" as const,
    title: "LIST YOUR BIKE",
    description: "Turn your idle two-wheeler into steady income. We verify tourist identities and manage escrow payments for your peace of mind.",
    cta: "Continue as owner →",
    to: "/register?role=OWNER",
  },
  {
    role: "ADMIN" as const,
    title: "ADMIN ACCESS",
    description: "Secure moderation portal for verification queues, vehicle approvals, and transaction audit logs.",
    cta: "Admin sign in →",
    to: "/login?admin=1",
  },
];

export function GetStartedPage() {
  const [params] = useSearchParams();
  const highlight = params.get("role");

  return (
    <div className="page-shell-md">
      <p className="kicker">ONBOARDING</p>
      <h1 className="page-title">SELECT YOUR PATH.</h1>
      <p style={{ fontSize: "0.9375rem", color: "#F0C4BC", marginTop: "10px" }}>
        Choose how you would like to participate in RideLocal.
      </p>

      <div style={{ marginTop: "36px" }}>
        {OPTIONS.map((opt, i) => (
          <div
            key={opt.role}
            style={{
              padding: "28px 0",
              borderTop: i === 0 ? "1px solid rgba(249, 211, 205, 0.35)" : "1px solid rgba(249, 211, 205, 0.18)",
              borderBottom: i === OPTIONS.length - 1 ? "1px solid rgba(249, 211, 205, 0.18)" : "none",
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              gap: "24px",
              flexWrap: "wrap",
            }}
          >
            <div style={{ flex: 1, minWidth: "240px" }}>
              <h2
                style={{
                  fontFamily: "'Bebas Neue', sans-serif",
                  fontSize: "1.75rem",
                  color: "#FFFFFF",
                  letterSpacing: "0.025em",
                  margin: 0,
                  lineHeight: 1.05,
                }}
              >
                {opt.title}
              </h2>
              <p style={{ fontSize: "0.9375rem", color: "#F0C4BC", marginTop: "6px", maxWidth: "34rem", lineHeight: 1.55, marginBottom: 0 }}>
                {opt.description}
              </p>
            </div>
            <Link
              to={opt.to}
              className={highlight === opt.role ? "btn-primary" : "btn-secondary"}
            >
              {opt.cta}
            </Link>
          </div>
        ))}
      </div>

      <p style={{ fontSize: "0.9375rem", color: "#F0C4BC", marginTop: "32px" }}>
        Already have an account?{" "}
        <Link to="/login" style={{ fontWeight: 700, color: "#FFFFFF", borderBottom: "1px solid #FFFFFF", paddingBottom: "1px", textDecoration: "none" }}>
          Sign In →
        </Link>
      </p>
    </div>
  );
}
