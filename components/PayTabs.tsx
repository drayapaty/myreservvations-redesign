"use client";

import { useState } from "react";

export function PayTabs() {
  const [active, setActive] = useState("cc");
  return (
    <>
      <div className="pay-tabs">
        <button
          className={`pay-tab ${active === "cc" ? "active" : ""}`}
          onClick={() => setActive("cc")}
        >
          <div className="pay-logo cc">💳 Card</div>
          <div className="pay-tab-label">Credit / Debit</div>
          <div className="pay-tab-sub">Visa, MC, Amex</div>
        </button>
        <button
          className={`pay-tab ${active === "klarna" ? "active" : ""}`}
          onClick={() => setActive("klarna")}
        >
          <div className="pay-logo klarna">Klarna</div>
          <div className="pay-tab-label">Pay in 4</div>
          <div className="pay-tab-sub">0% interest</div>
        </button>
        <button
          className={`pay-tab ${active === "affirm" ? "active" : ""}`}
          onClick={() => setActive("affirm")}
        >
          <div className="pay-logo affirm">affirm</div>
          <div className="pay-tab-label">Monthly plan</div>
          <div className="pay-tab-sub">3, 6, or 12 months</div>
        </button>
        <button
          className={`pay-tab ${active === "paypal" ? "active" : ""}`}
          onClick={() => setActive("paypal")}
        >
          <div className="pay-logo paypal">PayPal</div>
          <div className="pay-tab-label">PayPal</div>
          <div className="pay-tab-sub">Fast checkout</div>
        </button>
      </div>

      <div className="pay-note-financing">
        <svg
          width="16"
          height="16"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          viewBox="0 0 24 24"
          style={{ flexShrink: 0, marginTop: 1 }}
        >
          <circle cx="12" cy="12" r="10" />
          <line x1="12" y1="8" x2="12" y2="12" />
          <line x1="12" y1="16" x2="12.01" y2="16" />
        </svg>
        <span>
          <strong>Flexible financing available.</strong> With Klarna pay in 4 interest-free
          installments of <strong>$112.44</strong>. With Affirm, split over up to 12 months
          starting at <strong>$38/mo</strong>. Your cashback reward is unaffected.
        </span>
      </div>
    </>
  );
}
