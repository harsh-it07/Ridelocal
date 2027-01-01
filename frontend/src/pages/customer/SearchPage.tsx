import { useEffect, useState } from "react";
import { api, getErrorMessage } from "../../api/client";
import { VehicleCard } from "../../components/VehicleCard";
import { Loader } from "../../components/Loader";
import { RankedVehicle, VehicleType } from "../../types";

const VEHICLE_TYPES: { value: VehicleType | ""; label: string }[] = [
  { value: "", label: "All types" },
  { value: "SCOOTER", label: "Scooter" },
  { value: "MOTORCYCLE", label: "Motorcycle" },
  { value: "EBIKE", label: "E-Bike" },
  { value: "BICYCLE", label: "Bicycle" },
];

export function SearchPage() {
  const [coords, setCoords] = useState<{ lat: number; lng: number } | null>(null);
  const [locationError, setLocationError] = useState<string | null>(null);
  const [city, setCity] = useState("Jaipur");
  const [vehicleType, setVehicleType] = useState<VehicleType | "">("");
  const [maxPrice, setMaxPrice] = useState("");
  const [sortBy, setSortBy] = useState<"match" | "distance" | "price" | "rating">("match");
  const [results, setResults] = useState<RankedVehicle[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  function detectLocation() {
    if (!navigator.geolocation) {
      setLocationError("Geolocation is not supported in this browser.");
      return;
    }
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        setCoords({ lat: pos.coords.latitude, lng: pos.coords.longitude });
        setLocationError(null);
      },
      () => setLocationError("Location access denied. You can still search by city.")
    );
  }

  async function runSearch() {
    setLoading(true);
    setError(null);
    try {
      const { data } = await api.get("/search/vehicles", {
        params: {
          lat: coords?.lat,
          lng: coords?.lng,
          radiusKm: 15,
          city: coords ? undefined : city || undefined,
          vehicleType: vehicleType || undefined,
          maxPrice: maxPrice || undefined,
          sortBy,
        },
      });
      setResults(data.results);
    } catch (err) {
      setError(getErrorMessage(err));
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    runSearch();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [coords, sortBy]);

  return (
    <div className="page-shell">
      {/* Editorial Header */}
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", flexWrap: "wrap", gap: "16px" }}>
        <div>
          <p className="kicker">JAIPUR FLEET CATALOGUE</p>
          <h1 className="page-title">FIND YOUR RIDE.</h1>
          <p style={{ fontSize: "0.9375rem", color: "#F0C4BC", margin: "8px 0 0", fontWeight: 500 }}>
            Two wheels. One city. Direct peer-to-peer verified bookings.
          </p>
        </div>
        {!loading && !error && (
          <p style={{ fontSize: "0.8125rem", fontWeight: 700, color: "#F0C4BC", textTransform: "uppercase", letterSpacing: "0.12em", margin: 0 }}>
            {results.length} {results.length === 1 ? "vehicle" : "vehicles"} available
          </p>
        )}
      </div>

      {/* Filter Toolbar — Styled in Dark Wine / Crimson Panel */}
      <div
        style={{
          marginTop: "28px",
          border: "1px solid rgba(249, 211, 205, 0.25)",
          backgroundColor: "#4E050E",
          padding: "20px",
        }}
      >
        <div
          className="search-filter-grid"
          style={{
            display: "grid",
            gridTemplateColumns: "1.2fr 1fr 0.9fr 1fr auto",
            gap: "12px",
            alignItems: "flex-end",
          }}
        >
          <div>
            <label className="label">City Hub</label>
            <input
              className="input"
              placeholder="City"
              value={city}
              disabled={!!coords}
              onChange={(e) => setCity(e.target.value)}
            />
          </div>
          <div>
            <label className="label">Vehicle Type</label>
            <select
              className="input"
              value={vehicleType}
              onChange={(e) => setVehicleType(e.target.value as VehicleType | "")}
            >
              {VEHICLE_TYPES.map((t) => (
                <option key={t.value} value={t.value}>{t.label}</option>
              ))}
            </select>
          </div>
          <div>
            <label className="label">Max / Day</label>
            <input
              className="input"
              placeholder="₹ Amount"
              type="number"
              value={maxPrice}
              onChange={(e) => setMaxPrice(e.target.value)}
            />
          </div>
          <div>
            <label className="label">Sort Order</label>
            <select
              className="input"
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as any)}
            >
              <option value="match">Best match</option>
              <option value="distance">Nearest</option>
              <option value="price">Lowest price</option>
              <option value="rating">Top rated</option>
            </select>
          </div>
          <div style={{ display: "flex", gap: "8px" }}>
            <button onClick={runSearch} className="btn-primary" style={{ height: "43px" }}>
              Filter →
            </button>
            <button onClick={detectLocation} className="btn-secondary" style={{ height: "43px", paddingInline: "14px" }}>
              GPS
            </button>
          </div>
        </div>
      </div>

      {locationError && <p style={{ marginTop: "10px", fontSize: "0.875rem", color: "#F9D3CD" }}>{locationError}</p>}

      {/* Results Grid — 3-col desktop, 2-col tablet, 1-col mobile with crisp 4:3 cards */}
      <div style={{ marginTop: "36px" }}>
        {loading && <Loader message="Searching nearby verified fleet..." />}
        {error && <p style={{ color: "#FF9B9B", fontSize: "0.9375rem" }}>{error}</p>}
        {!loading && results.length === 0 && !error && (
          <div style={{ padding: "40px 24px", border: "1px solid rgba(249, 211, 205, 0.2)", backgroundColor: "rgba(0,0,0,0.16)" }}>
            <p style={{ color: "#F0C4BC", fontSize: "1rem", margin: 0 }}>
              No vehicles matched your search filters. Try widening the price or selecting all vehicle types.
            </p>
          </div>
        )}
        {!loading && results.length > 0 && (
          <div className="vehicle-grid">
            {results.map((v) => (
              <VehicleCard key={v.id} vehicle={v} />
            ))}
          </div>
        )}
      </div>

      <style>{`
        @media (max-width: 960px) {
          .search-filter-grid {
            grid-template-columns: repeat(2, minmax(0, 1fr)) !important;
          }
          .search-filter-grid > div:last-child {
            grid-column: 1 / -1;
          }
          .search-filter-grid > div:last-child > button:first-child {
            flex: 1;
          }
        }
        @media (max-width: 520px) {
          .search-filter-grid {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </div>
  );
}
