import Link from "next/link";
import { notFound } from "next/navigation";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { RoomOption } from "@/components/RoomOption";
import { getHotel, HOTELS } from "@/lib/hotels";

export function generateStaticParams() {
  return HOTELS.map((h) => ({ id: h.id }));
}

export default async function HotelDetailsPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const hotel = getHotel(id);
  if (!hotel) notFound();

  const rooms =
    hotel.rooms.length > 0
      ? hotel.rooms
      : [
          {
            id: "standard",
            name: "Standard Room",
            beds: "1 King Bed",
            size: "350 sq ft",
            view: "City View",
            sleeps: 2,
            best: true,
            rates: [
              {
                id: "flex",
                name: "Flexible rate · Breakfast included",
                sub: "Fully refundable until Sep 2",
                refundable: true,
                pricePerNight: hotel.pricePerNight,
                cashbackPerNight: hotel.cashbackPerNight,
              },
            ],
          },
        ];

  const gallery =
    hotel.gallery.length > 0
      ? hotel.gallery
      : [
          hotel.image,
          "https://images.unsplash.com/photo-1618773928121-c32242e63f39?w=500&h=350&fit=crop",
          "https://images.unsplash.com/photo-1445019980597-93fa8acb246c?w=500&h=350&fit=crop",
          "https://images.unsplash.com/photo-1571896349842-33c89424de2d?w=500&h=350&fit=crop",
          "https://images.unsplash.com/photo-1568084680786-a84f91d1153c?w=500&h=350&fit=crop",
        ];

  // Property summary calculations mirror PPT slide 8: $350 × 2 nights = $700, taxes $91, cashback -$61 → $730
  const nights = 2;
  const summaryPerNight = 350;
  const subtotal = summaryPerNight * nights;
  const taxes = 91;
  const gross = subtotal + taxes;
  const cashback = 61;
  const youPay = gross - cashback;

  return (
    <>
      <Header />

      <div className="details-breadcrumb">
        <Link href="/">Home</Link> / <Link href="/hotels">Florida</Link> /{" "}
        <Link href="/hotels">Miami Beach</Link> / <Link href="/hotels">Hotels</Link> /{" "}
        {hotel.name}
      </div>

      <div className="hotel-header">
        <div className="hotel-header-left">
          <div className="hotel-header-stars">{"★".repeat(hotel.stars)}</div>
          <div className="hotel-header-name">{hotel.name}</div>
          <div className="hotel-header-addr">
            <svg width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
              <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z" />
              <circle cx="12" cy="10" r="3" />
            </svg>
            {hotel.address}
          </div>
          <div className="hotel-header-chips">
            {hotel.tags.map((t) => (
              <span key={t} className="hotel-header-chip">{t}</span>
            ))}
          </div>
        </div>
        <div className="hotel-header-right">
          <div className="hotel-score-block">
            <div>
              <div className="hotel-score-num">{hotel.reviewScore}</div>
              <div className="hotel-score-label">{hotel.reviewLabel}</div>
            </div>
            <div className="hotel-score-count">
              {hotel.reviewCount.toLocaleString()}
              <br />
              reviews
            </div>
          </div>
        </div>
      </div>

      {/* Image gallery — mosaic (per PPT slide 9) */}
      <div className="hotel-gallery">
        <img className="g1" src={gallery[0]} alt={hotel.name} />
        <img src={gallery[1]} alt="" />
        <img src={gallery[2]} alt="" />
        <img src={gallery[3]} alt="" />
        <img className="hotel-gallery-more" src={gallery[4]} alt="" />
      </div>

      <div className="details-body">
        <div>
          {/* Modify search (per PPT slide 10) */}
          <div className="modify-search">
            <div className="modify-search-info">
              <span>
                <svg width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                  <rect x="3" y="4" width="18" height="18" rx="2" />
                  <line x1="3" y1="10" x2="21" y2="10" />
                </svg>
                <strong>Fri, Sep 4</strong> → <strong>Mon, Sep 7</strong>
              </span>
              <span>
                <svg width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                  <circle cx="12" cy="12" r="10" />
                  <path d="M12 6v6l4 2" />
                </svg>
                <strong>3 nights</strong>
              </span>
              <span>
                <svg width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                  <circle cx="9" cy="7" r="4" />
                </svg>
                <strong>2 Adults</strong> · 1 Room
              </span>
            </div>
            <button className="modify-search-btn">
              <svg width="12" height="12" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                <path d="M11 4H4a2 2 0 00-2 2v14a2 2 0 002 2h14a2 2 0 002-2v-7" />
                <path d="M18.5 2.5a2.121 2.121 0 013 3L12 15l-4 1 1-4 9.5-9.5z" />
              </svg>
              Modify search
            </button>
          </div>

          <div className="details-main">
            <h3>About this property</h3>
            <p>
              Perched oceanfront in the heart of {hotel.area}, {hotel.name} is a stunning
              property with easy access to the beach, award-winning amenities, and world-class
              dining — all steps from the vibrant local scene.
            </p>
            <div className="amenities-grid">
              <div className="amenity">
                <svg fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                  <path d="M2 12s2-7 10-7 10 7 10 7-2 7-10 7-10-7-10-7z" />
                  <circle cx="12" cy="12" r="3" />
                </svg>
                Private beach access
              </div>
              <div className="amenity">
                <svg fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                  <path d="M3 12h18M3 18h18M3 6h18" />
                </svg>
                Infinity pool
              </div>
              <div className="amenity">
                <svg fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                  <path d="M5 8h14M5 12h14M5 16h14" />
                </svg>
                Full-service spa
              </div>
              <div className="amenity">
                <svg fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                  <circle cx="12" cy="12" r="10" />
                </svg>
                3 restaurants
              </div>
              <div className="amenity">
                <svg fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                  <rect x="3" y="6" width="18" height="12" rx="2" />
                </svg>
                Fitness center
              </div>
              <div className="amenity">
                <svg fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                  <circle cx="12" cy="12" r="10" />
                </svg>
                Valet parking
              </div>
              <div className="amenity">
                <svg fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                  <circle cx="12" cy="12" r="3" />
                </svg>
                Free WiFi
              </div>
              <div className="amenity">
                <svg fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                  <path d="M4 8h16M4 16h16" />
                </svg>
                Business center
              </div>
              <div className="amenity">
                <svg fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                  <circle cx="12" cy="12" r="10" />
                </svg>
                24/7 concierge
              </div>
            </div>
          </div>

          {/* Room options — drop-down approach (per PPT slide 7 + 10) */}
          <div className="details-main" style={{ marginTop: 16 }}>
            <h3>Available rooms</h3>
            <p style={{ marginBottom: 4 }}>Sep 4 – 7, 2026 · 3 nights · 2 Adults, 1 Room</p>
            <div className="room-options">
              {rooms.map((r, i) => (
                <RoomOption key={r.id} room={r} defaultOpen={i === 0} nights={3} />
              ))}
            </div>
          </div>
        </div>

        {/* Property Summary Card — slide 7 + 8 */}
        <aside>
          <div className="prop-summary-card">
            <div className="prop-summary-head">
              <div>
                <div className="prop-summary-price-from">From</div>
                <div className="prop-summary-price-main">
                  <div className="prop-summary-price">${summaryPerNight}</div>
                  <div className="prop-summary-night">/ night</div>
                </div>
              </div>
              <div className="prop-summary-cashback">${cashback} cashback</div>
            </div>

            <div className="prop-summary-meta">
              <div className="prop-summary-meta-row">
                <svg fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                  <rect x="3" y="4" width="18" height="18" rx="2" />
                </svg>
                <strong>Fri, Sep 4 → Mon, Sep 7</strong> · 3 nights
              </div>
              <div className="prop-summary-meta-row">
                <svg fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                  <circle cx="9" cy="7" r="4" />
                </svg>
                2 Adults · 1 Room
              </div>
              <div className="prop-summary-meta-row">
                <svg fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                  <circle cx="12" cy="12" r="10" />
                  <polyline points="12 6 12 12 16 14" />
                </svg>
                3 rooms left at this price
              </div>
              <div className="prop-summary-meta-row">
                <svg fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                  <polyline points="20 6 9 17 4 12" />
                </svg>
                Free cancellation until 24 hrs before check-in
              </div>
            </div>

            {/* Breakdown per PPT slide 8 */}
            <div className="prop-summary-breakdown">
              <div className="row">
                <span>
                  ${summaryPerNight} × {nights} nights × 1 room
                </span>
                <span>${subtotal.toFixed(2)}</span>
              </div>
              <div className="row">
                <span>Taxes & fees</span>
                <span>${taxes.toFixed(2)}</span>
              </div>
              <hr />
              <div className="row bold">
                <span>Total</span>
                <span>${gross.toFixed(2)}</span>
              </div>
              <div className="row cashback">
                <span>Cashback at checkout</span>
                <span>−${cashback.toFixed(2)}</span>
              </div>
            </div>

            <div className="prop-summary-total">
              <div>
                <div className="prop-summary-total-label">You pay</div>
                <div className="prop-summary-note">Cashback automatically applied at checkout.</div>
              </div>
              <div className="prop-summary-total-val">${youPay.toFixed(2)}</div>
            </div>

            <Link href={`/checkout?hotel=${hotel.id}`} className="prop-summary-cta">
              Continue to checkout
              <svg width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                <line x1="5" y1="12" x2="19" y2="12" />
                <polyline points="12 5 19 12 12 19" />
              </svg>
            </Link>
            <div className="prop-summary-trust">
              <svg width="12" height="12" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                <polyline points="20 6 9 17 4 12" />
              </svg>
              No charge until Sep 3 · Free cancellation
            </div>
          </div>
        </aside>
      </div>

      <Footer />
    </>
  );
}
