import Link from "next/link";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { SearchBar } from "@/components/SearchBar";

const THEMED_NAV = [
  { emoji: "✨", label: "For You", active: true },
  { emoji: "🏖️", label: "Beach" },
  { emoji: "🏙️", label: "City Breaks" },
  { emoji: "⛰️", label: "Mountains" },
  { emoji: "👨‍👩‍👧", label: "Family" },
  { emoji: "🌴", label: "All Inclusive" },
  { emoji: "💎", label: "Luxury" },
  { emoji: "🎉", label: "Nightlife" },
  { emoji: "🧘", label: "Wellness" },
];

const WHERE_NEXT = [
  {
    city: "Miami Beach",
    region: "Florida · 142 hotels available",
    price: 189,
    cashback: 42,
    img: "https://images.unsplash.com/photo-1533106497176-45ae19e68ba2?w=900&h=900&fit=crop",
    eyebrow: "Trending",
    lead: true,
  },
  {
    city: "Las Vegas",
    region: "Nevada",
    price: 99,
    cashback: 21,
    img: "https://images.unsplash.com/photo-1605833556294-ea5c7a74f57d?w=500&h=500&fit=crop",
  },
  {
    city: "Lake Tahoe",
    region: "California",
    price: 159,
    cashback: 31,
    img: "https://images.unsplash.com/photo-1501785888041-af3ef285b470?w=500&h=500&fit=crop",
  },
  {
    city: "New York City",
    region: "New York",
    price: 149,
    cashback: 30,
    img: "https://images.unsplash.com/photo-1496442226666-8d4d0e62e6e9?w=500&h=500&fit=crop",
  },
];

const BEACH = [
  { city: "Key West", region: "Florida Keys", price: 219, cashback: 31, pct: 9, img: "https://images.unsplash.com/photo-1540541338287-41700207dee6?w=500&h=310&fit=crop" },
  { city: "Miami Beach", region: "Florida", price: 189, cashback: 42, pct: 11, img: "https://images.unsplash.com/photo-1582719508461-905c673771fd?w=500&h=310&fit=crop" },
  { city: "San Diego", region: "California", price: 139, cashback: 23, pct: 8, img: "https://images.unsplash.com/photo-1538097304804-2a1b932466a9?w=500&h=310&fit=crop" },
  { city: "Myrtle Beach", region: "South Carolina", price: 119, cashback: 18, pct: 7, img: "https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?w=500&h=310&fit=crop" },
];

const CITIES = [
  { city: "New York", region: "New York", price: 149, cashback: 30, pct: 9, img: "https://images.unsplash.com/photo-1496442226666-8d4d0e62e6e9?w=500&h=310&fit=crop" },
  { city: "Las Vegas", region: "Nevada", price: 99, cashback: 21, pct: 10, img: "https://images.unsplash.com/photo-1605833556294-ea5c7a74f57d?w=500&h=310&fit=crop" },
  { city: "Chicago", region: "Illinois", price: 129, cashback: 26, pct: 10, img: "https://images.unsplash.com/photo-1477959858617-67f85cf4f1df?w=500&h=310&fit=crop" },
  { city: "New Orleans", region: "Louisiana", price: 139, cashback: 24, pct: 8, img: "https://images.unsplash.com/photo-1502602898657-3e91760cbb34?w=500&h=310&fit=crop" },
];

export default function HomePage() {
  return (
    <>
      <Header withHero>
        <SearchBar />
      </Header>

      {/* Themed nav (per PPT: "We like the themed navigation") */}
      <div className="themed-nav">
        {THEMED_NAV.map((t) => (
          <button key={t.label} className={`themed-pill ${t.active ? "active" : ""}`}>
            <span className="themed-pill-emoji">{t.emoji}</span>
            {t.label}
          </button>
        ))}
      </div>

      {/* Where to next? — lead-image swipe tray */}
      <section className="where-next">
        <div className="section-head">
          <div>
            <div className="section-title">Where to next?</div>
            <div className="section-sub">Hand-picked escapes · Sep 4 – 7, 2026</div>
          </div>
          <Link href="/hotels" className="section-link">View all →</Link>
        </div>
        <div className="tray-grid">
          {WHERE_NEXT.map((d, i) => (
            <Link key={d.city} href="/hotels" className={`tray-card ${d.lead ? "lead" : ""}`}>
              <img src={d.img} alt={d.city} />
              {d.eyebrow && <div className="tray-eyebrow">{d.eyebrow}</div>}
              <div className="tray-overlay">
                <div className="tray-city">{d.city}</div>
                <div className="tray-meta">{d.region}</div>
                <div className="tray-bottom">
                  <div className="tray-price">
                    {i === 0 ? `From $${d.price} ` : `$${d.price}`}
                    <span>{i === 0 ? "/ night" : "/nt"}</span>
                  </div>
                  <span className="cashback-pill solid">
                    <svg fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                      <line x1="12" y1="1" x2="12" y2="23" />
                      <path d="M17 5H9.5a3.5 3.5 0 000 7h5a3.5 3.5 0 010 7H6" />
                    </svg>
                    ${d.cashback}/nt
                  </span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Half-size cashback block — under Where to next (per PPT slide 3) */}
      <section className="cashback-block">
        <div className="cashback-block-inner">
          <div className="cashback-icon">💸</div>
          <div className="cashback-block-text">
            <div className="cashback-block-title">
              Every booking earns cashback <span className="tag">Auto-applied</span>
            </div>
            <div className="cashback-block-desc">
              Get up to $56 back per night at thousands of hotels worldwide. Cashback posts to your
              card after your stay — no points, no hoops.
            </div>
          </div>
          <Link href="/cashback" className="cashback-block-cta">
            How it works →
          </Link>
        </div>
      </section>

      {/* Themed tray — Beach (cashback on every card per PPT slide 4) */}
      <section className="themed-tray-section">
        <div className="section-head">
          <div>
            <div className="section-title">Beach escapes</div>
            <div className="section-sub">Sun, sand, and serious cashback</div>
          </div>
          <Link href="/hotels" className="section-link">See all beach →</Link>
        </div>
        <div className="theme-row">
          {BEACH.map((d) => (
            <Link key={d.city} href="/hotels" className="theme-card">
              <div className="theme-card-img">
                <img src={d.img} alt={d.city} />
                <div className="theme-card-cashback">${d.cashback} avg/cashback</div>
              </div>
              <div className="theme-card-body">
                <div className="theme-card-city">{d.city}</div>
                <div className="theme-card-region">{d.region}</div>
                <div className="theme-card-bottom">
                  <div className="theme-card-price">${d.price}<span>/nt</span></div>
                  <span className="cashback-pill">{d.pct}% back</span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Themed tray — Cities */}
      <section className="themed-tray-section">
        <div className="section-head">
          <div>
            <div className="section-title">City breaks</div>
            <div className="section-sub">Big cities, bigger savings</div>
          </div>
          <Link href="/hotels" className="section-link">See all cities →</Link>
        </div>
        <div className="theme-row">
          {CITIES.map((d) => (
            <Link key={d.city} href="/hotels" className="theme-card">
              <div className="theme-card-img">
                <img src={d.img} alt={d.city} />
                <div className="theme-card-cashback">${d.cashback} avg/cashback</div>
              </div>
              <div className="theme-card-body">
                <div className="theme-card-city">{d.city}</div>
                <div className="theme-card-region">{d.region}</div>
                <div className="theme-card-bottom">
                  <div className="theme-card-price">${d.price}<span>/nt</span></div>
                  <span className="cashback-pill">{d.pct}% back</span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>

      <Footer />
    </>
  );
}
