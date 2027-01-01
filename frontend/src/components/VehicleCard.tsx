import { Link } from "react-router-dom";
import { RankedVehicle } from "../types";
import { resolvePhotoUrl } from "./VehicleGallery";

const DEFAULT_IMAGES: Record<string, string> = {
  SCOOTER: "/images/vehicle-scooter.jpg",
  MOTORCYCLE: "/images/vehicle-motorcycle.jpg",
  BICYCLE: "/images/vehicle-bicycle.jpg",
  EBIKE: "/images/vehicle-ebike.jpg",
};

function getVehicleImage(vehicle: RankedVehicle): string {
  const first = vehicle.photoUrls?.[0];
  if (first && !first.includes("images.unsplash.com")) {
    return resolvePhotoUrl(first);
  }
  if (vehicle.model?.toLowerCase().includes("activa")) {
    return DEFAULT_IMAGES.SCOOTER;
  }
  return DEFAULT_IMAGES[vehicle.vehicleType] || DEFAULT_IMAGES.MOTORCYCLE;
}

export function VehicleCard({ vehicle }: { vehicle: RankedVehicle }) {
  const photoUrl = getVehicleImage(vehicle);

  return (
    <Link
      to={`/vehicles/${vehicle.id}`}
      style={{
        display: "flex",
        flexDirection: "column",
        height: "100%",
        border: "1px solid rgba(249, 211, 205, 0.22)",
        backgroundColor: "rgba(78, 5, 14, 0.55)",
        textDecoration: "none",
        color: "inherit",
        transition: "border-color 180ms ease, transform 180ms ease",
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.borderColor = "rgba(249, 211, 205, 0.55)";
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.borderColor = "rgba(249, 211, 205, 0.22)";
      }}
    >
      {/* Photo frame — consistent 4:3 ratio matching generated studio photos */}
      <div
        style={{
          overflow: "hidden",
          width: "100%",
          aspectRatio: "4 / 3",
          backgroundColor: "#4E050E",
          borderBottom: "1px solid rgba(249, 211, 205, 0.2)",
          position: "relative",
        }}
      >
        <img
          src={photoUrl}
          alt={`${vehicle.brand} ${vehicle.model}`}
          loading="lazy"
          style={{
            width: "100%",
            height: "100%",
            objectFit: "cover",
            objectPosition: "center",
            display: "block",
            transition: "transform 320ms ease",
          }}
          onMouseEnter={(e) => (e.currentTarget.style.transform = "scale(1.03)")}
          onMouseLeave={(e) => (e.currentTarget.style.transform = "scale(1)")}
        />
        {/* Hub / City Tag */}
        <div
          style={{
            position: "absolute",
            bottom: 0,
            left: 0,
            backgroundColor: "rgba(54, 2, 8, 0.88)",
            padding: "5px 10px",
            fontSize: "0.6875rem",
            fontWeight: 700,
            letterSpacing: "0.1em",
            textTransform: "uppercase",
            color: "#F9D3CD",
            borderTop: "1px solid rgba(249, 211, 205, 0.22)",
            borderRight: "1px solid rgba(249, 211, 205, 0.22)",
          }}
        >
          {vehicle.city} · {vehicle.vehicleType}
        </div>
      </div>

      {/* Info Row — flex-1 pushes price/CTA cleanly to bottom for aligned card grid */}
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          flex: 1,
          justifyContent: "space-between",
          padding: "16px 18px 18px",
          gap: "14px",
        }}
      >
        <div>
          <h3
            style={{
              fontFamily: "'Barlow Condensed', 'Bebas Neue', sans-serif",
              fontWeight: 700,
              fontSize: "1.45rem",
              color: "#FFFFFF",
              textTransform: "uppercase",
              letterSpacing: "0.02em",
              margin: 0,
              lineHeight: 1.1,
            }}
          >
            {vehicle.brand} {vehicle.model}
          </h3>
          <p style={{ fontSize: "0.8125rem", color: "#F0C4BC", margin: "5px 0 0", fontWeight: 500 }}>
            Jaipur Hub{vehicle.distanceKm !== null ? ` · ${vehicle.distanceKm} km away` : ""}
          </p>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "baseline",
            borderTop: "1px solid rgba(249, 211, 205, 0.14)",
            paddingTop: "12px",
          }}
        >
          <p style={{ margin: 0 }}>
            <span
              style={{
                fontFamily: "'Bebas Neue', sans-serif",
                fontSize: "1.75rem",
                color: "#F9D3CD",
                letterSpacing: "0.02em",
                lineHeight: 1,
              }}
            >
              ₹{vehicle.pricePerDay}
            </span>
            <span style={{ fontSize: "0.75rem", color: "#F0C4BC", textTransform: "uppercase", marginLeft: "4px", fontWeight: 600 }}>
              / day
            </span>
          </p>
          <span
            style={{
              fontSize: "0.75rem",
              fontWeight: 700,
              color: "#FFFFFF",
              textTransform: "uppercase",
              letterSpacing: "0.08em",
              borderBottom: "1px solid rgba(255,255,255,0.6)",
              paddingBottom: "1px",
            }}
          >
            Reserve →
          </span>
        </div>
      </div>
    </Link>
  );
}
