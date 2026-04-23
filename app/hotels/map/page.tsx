import Link from "next/link";
import { Header } from "@/components/Header";
import { HOTELS } from "@/lib/hotels";

export default function HotelsMapPage() {
  return (
    <>
      <Header />

      <div className="listings-header">
        <div className="listings-header-inner">
          <div className="listings-title-block">
            <h2>Miami Beach, FL · Map view</h2>
            <p>142 properties · Sep 4 – 7, 2026 · 2 Adults, 1 Room</p>
          </div>
          <div className="view-toggle">
            <Link href="/hotels">
              <svg fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                <line x1="8" y1="6" x2="21" y2="6" />
                <line x1="8" y1="12" x2="21" y2="12" />
                <line x1="8" y1="18" x2="21" y2="18" />
                <line x1="3" y1="6" x2="3.01" y2="6" />
                <line x1="3" y1="12" x2="3.01" y2="12" />
                <line x1="3" y1="18" x2="3.01" y2="18" />
              </svg>
              List
            </Link>
            <button className="active">
              <svg fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                <polygon points="1 6 1 22 8 18 16 22 23 18 23 2 16 6 8 2 1 6" />
              </svg>
              Map
            </button>
          </div>
        </div>
      </div>

      {/* LEFT: filters → "Map recommended" heading → 6 properties L-to-R | RIGHT: map */}
      <div className="map-layout">
        <div className="map-left">
          <div className="map-left-header">
            <div className="map-left-title">
              Filters <span>· 142 properties</span>
            </div>
            <button className="map-left-sort">Recommended ▾</button>
          </div>

          <div className="map-filters-row">
            <button className="map-filter-chip active">All</button>
            <button className="map-filter-chip">Under $250</button>
            <button className="map-filter-chip">Beachfront</button>
            <button className="map-filter-chip">$30+ cashback</button>
            <button className="map-filter-chip">4+ stars</button>
            <button className="map-filter-chip">Pool</button>
            <button className="map-filter-chip">Free cancellation</button>
          </div>

          <div className="map-recommended-title">Map recommended · 6 properties found</div>

          <div className="map-property-grid">
            {HOTELS.map((h) => (
              <Link key={h.id} href={`/hotels/${h.id}`} className="map-prop-card">
                <div className="map-prop-card-img">
                  <img src={h.image} alt={h.name} />
                  <div className="map-prop-cashback">${h.cashbackPerNight} cashback</div>
                </div>
                <div className="map-prop-body">
                  <div className="map-prop-name">{h.name}</div>
                  <div className="map-prop-area">
                    {h.area} · {h.tags[0]}
                  </div>
                  <div className="map-prop-bottom">
                    <span className="map-prop-review">
                      <span className="map-prop-review-chip">{h.reviewScore}</span>
                      {h.reviewLabel}
                    </span>
                    <span className="map-prop-price">
                      ${h.pricePerNight}<span>/nt</span>
                    </span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>

        <div className="map-right">
          <div className="map-pane" />
          {HOTELS.map((h, i) => (
            <div
              key={h.id}
              className={`map-pin cashback ${i === 0 ? "active" : ""}`}
              style={{ left: `${h.lng}%`, top: `${h.lat}%` }}
            >
              ${h.pricePerNight}
            </div>
          ))}
          <div className="map-controls">
            <button>+</button>
            <button>−</button>
          </div>
        </div>
      </div>
    </>
  );
}
