import Link from "next/link";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { SearchBar } from "@/components/SearchBar";
import { HOTELS } from "@/lib/hotels";

export default function HotelsListPage() {
  return (
    <>
      <Header>
        <SearchBar />
      </Header>

      <div className="listings-header">
        <div className="listings-header-inner">
          <div className="listings-title-block">
            <h2>Miami Beach, FL</h2>
            <p>142 properties · Sep 4 – 7, 2026 · 2 Adults, 1 Room</p>
          </div>
          <div className="view-toggle">
            <button className="active">
              <svg fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                <line x1="8" y1="6" x2="21" y2="6" />
                <line x1="8" y1="12" x2="21" y2="12" />
                <line x1="8" y1="18" x2="21" y2="18" />
                <line x1="3" y1="6" x2="3.01" y2="6" />
                <line x1="3" y1="12" x2="3.01" y2="12" />
                <line x1="3" y1="18" x2="3.01" y2="18" />
              </svg>
              List
            </button>
            <Link href="/hotels/map">
              <svg fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                <polygon points="1 6 1 22 8 18 16 22 23 18 23 2 16 6 8 2 1 6" />
              </svg>
              Map
            </Link>
          </div>
        </div>
      </div>

      <div className="filter-strip">
        <div className="filter-strip-inner">
          <button className="filter-chip active">
            <svg fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
              <line x1="4" y1="21" x2="4" y2="14" />
              <line x1="4" y1="10" x2="4" y2="3" />
              <line x1="12" y1="21" x2="12" y2="12" />
              <line x1="12" y1="8" x2="12" y2="3" />
              <line x1="20" y1="21" x2="20" y2="16" />
              <line x1="20" y1="12" x2="20" y2="3" />
              <line x1="1" y1="14" x2="7" y2="14" />
              <line x1="9" y1="8" x2="15" y2="8" />
              <line x1="17" y1="16" x2="23" y2="16" />
            </svg>
            All filters
          </button>
          <button className="filter-chip">Price ▾</button>
          <button className="filter-chip">Cashback amount ▾</button>
          <button className="filter-chip">Star rating ▾</button>
          <button className="filter-chip">Guest rating ▾</button>
          <button className="filter-chip">Beachfront</button>
          <button className="filter-chip">Pool</button>
          <button className="filter-chip">Free cancellation</button>
          <button className="filter-chip">Sort: Recommended ▾</button>
        </div>
      </div>

      <div className="listings-body">
        <aside className="filters-panel">
          <h3>Filters</h3>
          <div className="filter-group">
            <h4>Price per night</h4>
            <label className="filter-row"><input type="checkbox" defaultChecked /> Under $150 <span className="count">34</span></label>
            <label className="filter-row"><input type="checkbox" defaultChecked /> $150 – $300 <span className="count">58</span></label>
            <label className="filter-row"><input type="checkbox" /> $300 – $500 <span className="count">32</span></label>
            <label className="filter-row"><input type="checkbox" /> $500+ <span className="count">18</span></label>
          </div>
          <div className="filter-group">
            <h4>Cashback</h4>
            <label className="filter-row"><input type="checkbox" /> Any cashback <span className="count">142</span></label>
            <label className="filter-row"><input type="checkbox" /> $30+/night <span className="count">48</span></label>
            <label className="filter-row"><input type="checkbox" /> $50+/night <span className="count">22</span></label>
          </div>
          <div className="filter-group">
            <h4>Star rating</h4>
            <label className="filter-row"><input type="checkbox" /> 5 stars <span className="count">12</span></label>
            <label className="filter-row"><input type="checkbox" defaultChecked /> 4 stars <span className="count">41</span></label>
            <label className="filter-row"><input type="checkbox" defaultChecked /> 3 stars <span className="count">67</span></label>
          </div>
          <div className="filter-group">
            <h4>Amenities</h4>
            <label className="filter-row"><input type="checkbox" /> Beachfront <span className="count">42</span></label>
            <label className="filter-row"><input type="checkbox" /> Pool <span className="count">98</span></label>
            <label className="filter-row"><input type="checkbox" /> Spa <span className="count">31</span></label>
            <label className="filter-row"><input type="checkbox" /> Free breakfast <span className="count">46</span></label>
            <label className="filter-row"><input type="checkbox" /> Pet friendly <span className="count">19</span></label>
          </div>
        </aside>

        <div className="list-results">
          {HOTELS.map((h) => {
            const nightlyTotal = h.pricePerNight * h.nights;
            const total = nightlyTotal + h.taxes;
            return (
              <Link key={h.id} href={`/hotels/${h.id}`} className="list-card">
                <div className="list-card-img">
                  <img src={h.image} alt={h.name} />
                  <div className="list-card-cashback-badge">💸 ${h.cashbackPerNight} cashback/night</div>
                </div>
                <div className="list-card-body">
                  <div className="list-card-top">
                    <span className="list-card-stars">{"★".repeat(h.stars)}</span>
                    <span className="list-card-area">· {h.area}</span>
                  </div>
                  <div className="list-card-name">{h.name}</div>
                  <div className="list-card-addr">{h.address}</div>
                  <div className="list-card-tags">
                    {h.tags.map((t) => (
                      <span key={t} className="list-card-tag">{t}</span>
                    ))}
                  </div>
                  <div className="list-card-review">
                    <span className="review-score-chip">{h.reviewScore}</span>
                    <span className="review-label">{h.reviewLabel}</span>
                    <span className="review-count">· {h.reviewCount.toLocaleString()} reviews</span>
                  </div>
                </div>
                <div className="list-card-right">
                  <div className="list-card-price-block">
                    <div className="list-card-price">${h.pricePerNight}</div>
                    <div className="list-card-night">per night</div>
                    <div className="list-card-total">${total.toLocaleString()} total incl. taxes</div>
                    <div className="list-card-cashback-line">
                      <svg fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                        <line x1="12" y1="1" x2="12" y2="23" />
                        <path d="M17 5H9.5a3.5 3.5 0 000 7h5a3.5 3.5 0 010 7H6" />
                      </svg>
                      ${h.cashbackPerNight}.00 cashback/night
                    </div>
                  </div>
                  <span className="list-card-cta">View details →</span>
                </div>
              </Link>
            );
          })}
        </div>
      </div>

      <Footer />
    </>
  );
}
