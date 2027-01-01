import { Link } from "react-router-dom";

export function LandingPage() {
  return (
    <div style={{ backgroundColor: "#680A16", color: "#F9D3CD", minHeight: "calc(100vh - 64px)" }}>
      {/* ═══ HERO — Clean Editorial Grid, Zero Clutter, Flush Alignment ═══ */}
      <section
        className="hero-section"
        style={{
          position: "relative",
          borderBottom: "1px solid rgba(249, 211, 205, 0.2)",
          padding: "28px 0 36px",
          backgroundColor: "#680A16",
        }}
      >
        <div className="site-container">
          {/* Top Metadata Strip — Consistent uppercase, flush left & right */}
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              borderBottom: "1px solid rgba(249, 211, 205, 0.2)",
              paddingBottom: "16px",
              gap: "16px",
              flexWrap: "wrap",
            }}
          >
            <p
              style={{
                fontFamily: "'Barlow Condensed', sans-serif",
                fontSize: "0.875rem",
                fontWeight: 700,
                letterSpacing: "0.14em",
                textTransform: "uppercase",
                color: "#F0C4BC",
                margin: 0,
              }}
            >
              <span style={{ color: "#FFFFFF" }}>Making Jaipur Mobility Easy</span>
              <span style={{ margin: "0 10px", opacity: 0.45 }}>·</span>
              <span>Rental System Portal</span>
            </p>

            <p
              style={{
                fontFamily: "'Barlow Condensed', sans-serif",
                fontSize: "0.875rem",
                fontWeight: 700,
                letterSpacing: "0.14em",
                textTransform: "uppercase",
                color: "#F0C4BC",
                margin: 0,
              }}
            >
              <span style={{ color: "#FFFFFF" }}>EST. 2026</span>
              <span style={{ margin: "0 10px", opacity: 0.45 }}>·</span>
              <span>Jaipur, Rajasthan, India</span>
            </p>
          </div>

          {/* Main 2-Column Hero — Equal-height top & bottom alignment */}
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "minmax(0, 1.08fr) minmax(0, 1fr)",
              gap: "48px",
              alignItems: "stretch",
              padding: "56px 0",
            }}
            className="hero-main-grid"
          >
            {/* Left Column: Headline, Description, Actions */}
            <div
              style={{
                display: "flex",
                flexDirection: "column",
                justifyContent: "space-between",
                gap: "28px",
              }}
            >
              <div>
                <p
                  className="kicker"
                  style={{ marginBottom: "14px", color: "#F0C4BC" }}
                >
                  Peer-to-Peer Two-Wheeler Rentals
                </p>

                <h1
                  style={{
                    fontFamily: "'Bebas Neue', 'Barlow Condensed', sans-serif",
                    fontSize: "clamp(4.5rem, 8.8vw, 7.25rem)",
                    lineHeight: 0.86,
                    letterSpacing: "0.015em",
                    color: "#F9D3CD",
                    margin: 0,
                    textTransform: "uppercase",
                  }}
                >
                  RIDE<br />LOCAL.
                </h1>

                <p
                  style={{
                    fontFamily: "'DM Sans', sans-serif",
                    fontSize: "1rem",
                    lineHeight: 1.6,
                    color: "#F0C4BC",
                    maxWidth: "28rem",
                    margin: "20px 0 0",
                  }}
                >
                  Explore the Pink City at your own speed. Rent verified motorcycles, scooters, and e-bikes directly from vetted locals.
                </p>
              </div>

              <div style={{ display: "flex", gap: "12px", alignItems: "center", flexWrap: "wrap" }}>
                <Link
                  to="/search"
                  className="btn-primary"
                  style={{ height: "44px", padding: "0 24px", fontSize: "0.8125rem" }}
                >
                  Explore Available Bikes →
                </Link>
                <Link
                  to="/get-started?role=OWNER"
                  className="btn-secondary"
                  style={{ height: "44px", padding: "0 22px", fontSize: "0.8125rem" }}
                >
                  List Your Bike
                </Link>
              </div>
            </div>

            {/* Right Column: Clean Structured Spec Card */}
            <div
              className="hero-spec-frame"
              style={{
                border: "1px solid rgba(249, 211, 205, 0.28)",
                backgroundColor: "#4E050E",
                display: "flex",
                flexDirection: "column",
                justifyContent: "space-between",
              }}
            >
              {/* Card Top Metadata Row */}
              <div
                style={{
                  display: "grid",
                  gridTemplateColumns: "1fr 1fr",
                  borderBottom: "1px solid rgba(249, 211, 205, 0.2)",
                }}
              >
                <div style={{ padding: "20px 28px", borderRight: "1px solid rgba(249, 211, 205, 0.16)" }}>
                  <p style={{ fontSize: "0.6875rem", fontWeight: 700, letterSpacing: "0.14em", textTransform: "uppercase", color: "#F0C4BC", margin: 0 }}>
                    Service Model
                  </p>
                  <p style={{ fontSize: "0.9375rem", color: "#FFFFFF", margin: "6px 0 0", fontWeight: 700 }}>
                    P2P Verified Rental
                  </p>
                </div>

                <div style={{ padding: "20px 28px" }}>
                  <p style={{ fontSize: "0.6875rem", fontWeight: 700, letterSpacing: "0.14em", textTransform: "uppercase", color: "#F0C4BC", margin: 0 }}>
                    Location Base
                  </p>
                  <p style={{ fontSize: "0.9375rem", color: "#FFFFFF", margin: "6px 0 0", fontWeight: 700 }}>
                    Jaipur, Rajasthan
                  </p>
                </div>
              </div>

              {/* Card Main Value Statement */}
              <div style={{ padding: "28px", flex: 1, display: "flex", flexDirection: "column", justifyContent: "center" }}>
                <p
                  style={{
                    fontFamily: "'Bebas Neue', sans-serif",
                    fontSize: "2.125rem",
                    letterSpacing: "0.025em",
                    color: "#FFFFFF",
                    lineHeight: 1.02,
                    margin: 0,
                  }}
                >
                  UNCOMPROMISED TRANSPARENCY
                </p>
                <p style={{ fontSize: "0.9375rem", color: "#F0C4BC", margin: "12px 0 0", lineHeight: 1.6, maxWidth: "30rem" }}>
                  Every vehicle is verified with original RC papers. Fixed daily rates, zero surge pricing, and 100% refundable deposits.
                </p>
              </div>

              {/* Card Footer Row — Matches CTA height (44px) for baseline harmony */}
              <div
                style={{
                  borderTop: "1px solid rgba(249, 211, 205, 0.2)",
                  padding: "0 28px",
                  height: "44px",
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  backgroundColor: "rgba(54, 2, 8, 0.45)",
                }}
              >
                <span style={{ fontSize: "0.75rem", fontWeight: 700, letterSpacing: "0.12em", textTransform: "uppercase", color: "#F0C4BC" }}>
                  RC & ID Screened
                </span>
                <Link
                  to="/search"
                  style={{
                    fontSize: "0.75rem",
                    fontWeight: 700,
                    color: "#FFFFFF",
                    textDecoration: "none",
                    borderBottom: "1px solid rgba(255, 255, 255, 0.65)",
                    paddingBottom: "1px",
                    letterSpacing: "0.1em",
                    textTransform: "uppercase",
                  }}
                >
                  Browse Catalog →
                </Link>
              </div>
            </div>
          </div>

          {/* Bottom Hero Metadata Strip */}
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              borderTop: "1px solid rgba(249, 211, 205, 0.2)",
              paddingTop: "16px",
              flexWrap: "wrap",
              gap: "12px",
            }}
          >
            <span style={{ fontFamily: "'Barlow Condensed', sans-serif", fontSize: "0.875rem", fontWeight: 700, letterSpacing: "0.14em", color: "#F9D3CD", textTransform: "uppercase" }}>
              By Harshit Sharma
            </span>
            <span style={{ fontFamily: "'Barlow Condensed', sans-serif", fontSize: "0.875rem", fontWeight: 700, letterSpacing: "0.14em", color: "#FFFFFF", textTransform: "uppercase" }}>
              Tourist Mobility & Independent Travel Facility
            </span>
          </div>
        </div>
      </section>

      {/* ═══ SEARCH QUICK BAR — Crimson Strip ═══ */}
      <section style={{ backgroundColor: "#4E050E", borderBottom: "1px solid rgba(249, 211, 205, 0.2)" }}>
        <div className="site-container">
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr auto", alignItems: "center" }} className="search-strip">
            <div className="search-strip-cell" style={{ padding: "22px 24px 22px 0", borderRight: "1px solid rgba(249, 211, 205, 0.2)" }}>
              <p className="kicker" style={{ fontSize: "0.75rem" }}>LOCATION</p>
              <p style={{ fontFamily: "'Barlow Condensed', sans-serif", fontSize: "1.25rem", fontWeight: 700, color: "#FFFFFF", margin: "4px 0 0", letterSpacing: "0.04em" }}>
                JAIPUR ALL HUBS
              </p>
            </div>
            <div className="search-strip-cell" style={{ padding: "22px 24px", borderRight: "1px solid rgba(249, 211, 205, 0.2)" }}>
              <p className="kicker" style={{ fontSize: "0.75rem" }}>DURATION</p>
              <p style={{ fontFamily: "'Barlow Condensed', sans-serif", fontSize: "1.25rem", fontWeight: 700, color: "#F9D3CD", margin: "4px 0 0", letterSpacing: "0.04em" }}>
                DAILY / MULTI-DAY
              </p>
            </div>
            <div className="search-strip-cell" style={{ padding: "22px 24px", borderRight: "1px solid rgba(249, 211, 205, 0.2)" }}>
              <p className="kicker" style={{ fontSize: "0.75rem" }}>VEHICLE</p>
              <p style={{ fontFamily: "'Barlow Condensed', sans-serif", fontSize: "1.25rem", fontWeight: 700, color: "#F9D3CD", margin: "4px 0 0", letterSpacing: "0.04em" }}>
                MOTORCYCLE / SCOOTER
              </p>
            </div>
            <div className="search-strip-cta" style={{ padding: "22px 0 22px 24px", textAlign: "right" }}>
              <Link to="/search" className="btn-primary">
                Search Fleet →
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ═══ HOW IT WORKS — Numbered Editorial ═══ */}
      <section id="how-it-works" style={{ padding: "72px 0", borderBottom: "1px solid rgba(249, 211, 205, 0.2)" }}>
        <div className="site-container">
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", marginBottom: "48px", flexWrap: "wrap", gap: "20px" }}>
            <div>
              <p className="kicker">THE PROCESS</p>
              <h2 className="section-title">HOW IT WORKS.</h2>
            </div>
            <p style={{ fontSize: "0.9375rem", color: "#F0C4BC", maxWidth: "26rem", margin: 0, lineHeight: 1.6 }}>
              Three direct steps from searching verified listings to exploring the historic roads of Rajasthan.
            </p>
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "repeat(3, minmax(0, 1fr))" }} className="steps-grid">
            {[
              {
                num: "01",
                title: "SELECT YOUR BIKE",
                desc: "Choose from Royal Enfield tourers, city scooters, or electric rides. Filter by pick-up hubs across Jaipur.",
              },
              {
                num: "02",
                title: "CONFIRM & VERIFY",
                desc: "Upload your driving licence once. Transparent daily rates, no hidden surcharges, fully refundable security deposit.",
              },
              {
                num: "03",
                title: "PICK UP & RIDE",
                desc: "Meet the verified local owner at your selected hub. Inspect the two-wheeler, receive two ISI helmets, and head out.",
              },
            ].map((s, i, arr) => (
              <div
                key={s.num}
                style={{
                  padding: i === 0 ? "0 36px 0 0" : i === arr.length - 1 ? "0 0 0 36px" : "0 36px",
                  borderLeft: i > 0 ? "1px solid rgba(249, 211, 205, 0.2)" : "none",
                }}
              >
                <span
                  style={{
                    fontFamily: "'Bebas Neue', sans-serif",
                    fontSize: "3.5rem",
                    fontWeight: 700,
                    color: "#F9D3CD",
                    lineHeight: 1,
                  }}
                >
                  {s.num}
                </span>
                <h3
                  style={{
                    fontFamily: "'Barlow Condensed', sans-serif",
                    fontSize: "1.375rem",
                    fontWeight: 700,
                    color: "#FFFFFF",
                    textTransform: "uppercase",
                    letterSpacing: "0.04em",
                    margin: "14px 0 0",
                  }}
                >
                  {s.title}
                </h3>
                <p style={{ fontSize: "0.9375rem", color: "#F0C4BC", lineHeight: 1.6, margin: "8px 0 0" }}>
                  {s.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══ OWNER SECTION — Deep Wine Contrast ═══ */}
      <section style={{ backgroundColor: "#4E050E", padding: "72px 0", borderBottom: "1px solid rgba(249, 211, 205, 0.2)" }}>
        <div className="site-container">
          <div style={{ display: "grid", gridTemplateColumns: "1.05fr 1fr", gap: "56px", alignItems: "center" }} className="owner-grid">
            <div>
              <p className="kicker">FOR LOCAL BIKE OWNERS</p>
              <h2 className="section-title" style={{ fontSize: "clamp(2.5rem, 5vw, 4rem)", lineHeight: 0.92 }}>
                YOUR BIKE.<br />EARNING DAILY.
              </h2>
              <p style={{ fontSize: "0.9375rem", color: "#F0C4BC", lineHeight: 1.65, margin: "18px 0 0", maxWidth: "30rem" }}>
                Turn your idle two-wheeler into steady income. We verify tourist identities, manage payment escrow, and handle booking agreements for you.
              </p>
              <div style={{ marginTop: "28px", display: "flex", gap: "12px", flexWrap: "wrap" }}>
                <Link to="/get-started?role=OWNER" className="btn-primary" style={{ padding: "12px 26px", fontSize: "0.875rem" }}>
                  List Your Bike Now →
                </Link>
                <Link to="/login" className="btn-secondary" style={{ padding: "12px 22px", fontSize: "0.875rem" }}>
                  Owner Portal
                </Link>
              </div>
            </div>

            <div style={{ border: "1px solid rgba(249, 211, 205, 0.25)", overflow: "hidden", position: "relative", aspectRatio: "4 / 3", backgroundColor: "#360208" }}>
              <img
                src="/images/hero-jaipur-motorcycle.jpg"
                alt="Classic heritage motorcycle parked beside a Jaipur sandstone arch"
                style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "center", display: "block" }}
              />
              <div
                style={{
                  position: "absolute",
                  bottom: 0,
                  left: 0,
                  right: 0,
                  backgroundColor: "rgba(54, 2, 8, 0.88)",
                  padding: "12px 18px",
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  gap: "12px",
                  borderTop: "1px solid rgba(249, 211, 205, 0.2)",
                }}
              >
                <span style={{ fontFamily: "'Barlow Condensed', sans-serif", fontSize: "0.875rem", fontWeight: 700, letterSpacing: "0.1em", color: "#FFFFFF" }}>
                  VERIFIED OWNERS ACROSS JAIPUR
                </span>
                <span style={{ fontSize: "0.75rem", color: "#F9D3CD", fontWeight: 700, letterSpacing: "0.08em" }}>100% ID SCREENED</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ═══ TRUST & IDENTITY ═══ */}
      <section style={{ padding: "64px 0", borderBottom: "1px solid rgba(249, 211, 205, 0.2)" }}>
        <div className="site-container">
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "48px", alignItems: "center" }} className="trust-grid">
            <div>
              <p className="kicker">SAFETY & VERIFICATION</p>
              <h2 className="section-title" style={{ color: "#FFFFFF" }}>
                NO ANONYMOUS RENTALS.
              </h2>
            </div>
            <div>
              <p style={{ fontSize: "0.9375rem", color: "#F0C4BC", lineHeight: 1.65, margin: 0 }}>
                Every rider undergoes driving licence validation before a booking can be confirmed. Vehicle registration papers (RC) and owner IDs are audited by human administrators.
              </p>
              <div style={{ display: "grid", gridTemplateColumns: "repeat(3, minmax(0, 1fr))", gap: "20px", marginTop: "24px" }}>
                <div>
                  <p style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: "2.125rem", color: "#F9D3CD", margin: 0, lineHeight: 1 }}>100%</p>
                  <p style={{ fontSize: "0.75rem", color: "#F0C4BC", margin: "6px 0 0", textTransform: "uppercase", fontWeight: 700, letterSpacing: "0.08em" }}>Verified Licences</p>
                </div>
                <div>
                  <p style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: "2.125rem", color: "#F9D3CD", margin: 0, lineHeight: 1 }}>₹0</p>
                  <p style={{ fontSize: "0.75rem", color: "#F0C4BC", margin: "6px 0 0", textTransform: "uppercase", fontWeight: 700, letterSpacing: "0.08em" }}>Surge Multipliers</p>
                </div>
                <div>
                  <p style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: "2.125rem", color: "#F9D3CD", margin: 0, lineHeight: 1 }}>24/7</p>
                  <p style={{ fontSize: "0.75rem", color: "#F0C4BC", margin: "6px 0 0", textTransform: "uppercase", fontWeight: 700, letterSpacing: "0.08em" }}>Jaipur Support</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ═══ FOOTER ═══ */}
      <footer style={{ padding: "48px 0 32px", backgroundColor: "#4E050E" }}>
        <div className="site-container">
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", flexWrap: "wrap", gap: "32px" }}>
            <div>
              <p
                style={{
                  fontFamily: "'Bebas Neue', sans-serif",
                  fontSize: "2.125rem",
                  color: "#F9D3CD",
                  letterSpacing: "0.03em",
                  margin: 0,
                  lineHeight: 1,
                }}
              >
                RIDE <span style={{ opacity: 0.65 }}>LOCAL</span>
              </p>
              <p style={{ fontSize: "0.9375rem", color: "#F0C4BC", margin: "10px 0 0", maxWidth: "22rem", lineHeight: 1.6 }}>
                Jaipur tourist two-wheeler rental marketplace. Connecting travelers directly with local verified bike owners.
              </p>
            </div>

            <div style={{ display: "flex", gap: "56px", flexWrap: "wrap" }}>
              <div>
                <p style={{ fontSize: "0.75rem", fontWeight: 700, letterSpacing: "0.14em", textTransform: "uppercase", color: "#FFFFFF", margin: 0 }}>
                  EXPLORE
                </p>
                <div style={{ display: "flex", flexDirection: "column", gap: "10px", marginTop: "14px" }}>
                  <Link to="/search" style={{ fontSize: "0.875rem", color: "#F0C4BC", textDecoration: "none", fontWeight: 600 }}>All Bikes</Link>
                  <Link to="/#how-it-works" style={{ fontSize: "0.875rem", color: "#F0C4BC", textDecoration: "none", fontWeight: 600 }}>How It Works</Link>
                  <Link to="/get-started?role=OWNER" style={{ fontSize: "0.875rem", color: "#F0C4BC", textDecoration: "none", fontWeight: 600 }}>List a Bike</Link>
                </div>
              </div>

              <div>
                <p style={{ fontSize: "0.75rem", fontWeight: 700, letterSpacing: "0.14em", textTransform: "uppercase", color: "#FFFFFF", margin: 0 }}>
                  ACCOUNT
                </p>
                <div style={{ display: "flex", flexDirection: "column", gap: "10px", marginTop: "14px" }}>
                  <Link to="/login" style={{ fontSize: "0.875rem", color: "#F0C4BC", textDecoration: "none", fontWeight: 600 }}>Login</Link>
                  <Link to="/register" style={{ fontSize: "0.875rem", color: "#F0C4BC", textDecoration: "none", fontWeight: 600 }}>Sign Up</Link>
                  <Link to="/verification" style={{ fontSize: "0.875rem", color: "#F0C4BC", textDecoration: "none", fontWeight: 600 }}>Verification</Link>
                </div>
              </div>
            </div>
          </div>

          <div style={{ marginTop: "36px", borderTop: "1px solid rgba(249, 211, 205, 0.15)", paddingTop: "20px", display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: "12px" }}>
            <p style={{ fontSize: "0.8125rem", color: "#F0C4BC", margin: 0, fontWeight: 500 }}>
              © 2026 RIDELOCAL. JAIPUR, RAJASTHAN. ALL RIGHTS RESERVED.
            </p>
            <p style={{ fontSize: "0.8125rem", color: "#F0C4BC", margin: 0, fontWeight: 500 }}>
              DESIGNED IN JAIPUR · PURE EDITORIAL
            </p>
          </div>
        </div>
      </footer>

      {/* Responsive Styles */}
      <style>{`
        @media (max-width: 900px) {
          .hero-section { padding: 20px 0 28px !important; }
          .hero-main-grid { grid-template-columns: 1fr !important; gap: 28px !important; padding: 32px 0 !important; }
          .search-strip { grid-template-columns: 1fr 1fr !important; }
          .search-strip-cell { padding: 16px 12px !important; border-right: none !important; border-bottom: 1px solid rgba(249, 211, 205, 0.15); }
          .search-strip-cta { grid-column: 1 / -1; padding: 16px 0 !important; text-align: left !important; }
          .steps-grid { grid-template-columns: 1fr !important; gap: 28px !important; }
          .steps-grid > div { border-left: none !important; padding: 0 0 24px !important; border-bottom: 1px solid rgba(249, 211, 205, 0.2); }
          .steps-grid > div:last-child { border-bottom: none; padding-bottom: 0 !important; }
          .owner-grid { grid-template-columns: 1fr !important; gap: 28px !important; }
          .trust-grid { grid-template-columns: 1fr !important; gap: 24px !important; }
        }
        @media (max-width: 520px) {
          .search-strip { grid-template-columns: 1fr !important; }
          .search-strip-cell { padding-left: 0 !important; padding-right: 0 !important; }
        }
      `}</style>
    </div>
  );
}
