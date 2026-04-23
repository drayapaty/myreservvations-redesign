import Link from "next/link";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { PayTabs } from "@/components/PayTabs";

export default function CheckoutPage() {
  return (
    <>
      <Header />

      <div className="details-breadcrumb">
        <Link href="/hotels/faena-miami-beach">← Back to room selection</Link> · Checkout · Secure
      </div>

      <div className="checkout-body">
        <div className="checkout-main">
          {/* Step 1 — Guest details */}
          <div className="co-card">
            <div className="co-step">
              <div className="co-step-num">1</div>
              <h3>Guest details</h3>
            </div>
            <div className="co-grid-2">
              <div className="co-field">
                <label>First name</label>
                <input type="text" defaultValue="Divakar" />
              </div>
              <div className="co-field">
                <label>Last name</label>
                <input type="text" defaultValue="Rayapaty" />
              </div>
              <div className="co-field">
                <label>Email</label>
                <input type="email" defaultValue="divakar.rayapaty@gmail.com" />
              </div>
              <div className="co-field">
                <label>Phone</label>
                <input type="tel" defaultValue="+1 (415) 555-0100" />
              </div>
            </div>
            <div className="co-field" style={{ marginTop: 12 }}>
              <label>Special requests (optional)</label>
              <input type="text" placeholder="Late check-in, crib, early check-in..." />
            </div>
          </div>

          {/* Step 2 — Payment (CC + Klarna + Affirm + PayPal per PPT slide 11) */}
          <div className="co-card">
            <div className="co-step">
              <div className="co-step-num">2</div>
              <h3>Payment method</h3>
            </div>
            <PayTabs />

            <div className="co-grid-2" style={{ marginTop: 14 }}>
              <div className="co-field" style={{ gridColumn: "span 2" }}>
                <label>Card number</label>
                <input type="text" placeholder="•••• •••• •••• ••••" defaultValue="4242 4242 4242 4242" />
              </div>
              <div className="co-field">
                <label>Expiry</label>
                <input type="text" placeholder="MM / YY" defaultValue="12 / 28" />
              </div>
              <div className="co-field">
                <label>CVV</label>
                <input type="text" placeholder="3 digits" defaultValue="•••" />
              </div>
              <div className="co-field" style={{ gridColumn: "span 2" }}>
                <label>Billing ZIP</label>
                <input type="text" defaultValue="94103" />
              </div>
            </div>
          </div>

          {/* Step 3 — Review */}
          <div className="co-card">
            <div className="co-step">
              <div className="co-step-num">3</div>
              <h3>Review & book</h3>
            </div>
            <p style={{ fontSize: 12, color: "#64748b", lineHeight: 1.6 }}>
              By booking you agree to MyReservations'{" "}
              <a href="#" style={{ color: "#008000", fontWeight: 600 }}>Terms of Service</a>, the
              hotel's cancellation policy (free until Sep 2), and our{" "}
              <a href="#" style={{ color: "#008000", fontWeight: 600 }}>Privacy Policy</a>.
              Cashback rewards post to your card 7–14 days after checkout.
            </p>
          </div>
        </div>

        {/* Summary (right) per PPT slide 12 */}
        <aside className="co-summary">
          <div className="co-summary-hotel">
            <img
              src="https://images.unsplash.com/photo-1582719508461-905c673771fd?w=200&h=200&fit=crop"
              alt="Faena Hotel"
            />
            <div>
              <div className="co-summary-hotel-stars">★★★★★</div>
              <div className="co-summary-hotel-name">Faena Hotel Miami Beach</div>
              <div className="co-summary-hotel-addr">Mid-Beach, Miami Beach, FL</div>
              <div className="co-summary-hotel-review">★ 9.4 Exceptional · 1,842 reviews</div>
            </div>
          </div>

          <div className="co-summary-dates">
            <div className="d-row">
              <span>Check-in</span>
              <strong>Fri, Sep 4 · 3:00 PM</strong>
            </div>
            <div className="d-row">
              <span>Check-out</span>
              <strong>Mon, Sep 7 · 11:00 AM</strong>
            </div>
            <div className="d-row" style={{ marginTop: 4 }}>
              <span>Room</span>
              <strong>Ocean View King</strong>
            </div>
            <div className="d-row">
              <span>Guests</span>
              <strong>2 Adults · 1 Room</strong>
            </div>
          </div>

          <div className="co-summary-charges">
            <div className="co-summary-charges-title">Summary of charges</div>
            <div className="co-charge-row">
              <span>Price per night</span>
              <span>$199.00</span>
            </div>
            <div className="co-charge-row">
              <span>1 Room · 2 Nights</span>
              <span />
            </div>
            <div className="co-charge-row bold">
              <span>Sub total</span>
              <span>$398.00</span>
            </div>
            <div className="co-charge-row">
              <span>Taxes & fees</span>
              <span>$51.74</span>
            </div>
            <div className="co-charge-row bold">
              <span>Due now</span>
              <span>$449.74</span>
            </div>
          </div>

          {/* Cashback opt-in box per PPT slide 12 */}
          <div className="co-cashback-box">
            <label className="co-cashback-check">
              <input type="checkbox" defaultChecked />
              <span className="co-cashback-label">
                <span className="amt">$120.00 cashback</span>
                Automatically posted to your credit card on completion of your stay. Earn cashback
                on this booking and thousands of restaurants + retailers.
                <a className="learn" href="#">Learn more →</a>
              </span>
            </label>
          </div>

          <div className="co-summary-final">
            <div className="co-final-row">
              <span>Due now</span>
              <span>$449.74</span>
            </div>
            <div className="co-final-row">
              <span>Posted back as cashback</span>
              <span style={{ color: "#15803d" }}>−$120.00</span>
            </div>
            <div className="co-final-row final">
              <span>Final booking cost</span>
              <span>$329.74</span>
            </div>
            <div className="co-summary-final-note">
              $120.00 will automatically be posted back to your credit card on completion of your
              stay.{" "}
              <a href="#" style={{ color: "#008000", fontWeight: 600 }}>
                Important info about taxes & fees
              </a>
            </div>
          </div>

          <button className="co-complete-btn">
            <svg width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
              <rect x="3" y="11" width="18" height="11" rx="2" />
              <path d="M7 11V7a5 5 0 0110 0v4" />
            </svg>
            Complete secure booking · $449.74
          </button>
        </aside>
      </div>

      <Footer />
    </>
  );
}
