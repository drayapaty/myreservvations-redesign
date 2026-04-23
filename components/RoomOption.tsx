"use client";

import { useState } from "react";
import Link from "next/link";
import type { Room } from "@/lib/hotels";

export function RoomOption({
  room,
  defaultOpen = false,
  nights = 3,
}: {
  room: Room;
  defaultOpen?: boolean;
  nights?: number;
}) {
  const [open, setOpen] = useState(defaultOpen);
  const topRate = room.rates[0];

  return (
    <div className={`room-opt ${room.best ? "best" : ""}`} data-open={open}>
      <button className="room-opt-head" onClick={() => setOpen((v) => !v)}>
        <div>
          <div className="room-opt-title">
            {room.name}
            {room.best && <span className="cashback-pill solid">Best deal</span>}
          </div>
          <div className="room-opt-sub">
            {room.beds} · {room.size} · {room.view} · Sleeps {room.sleeps}
          </div>
        </div>
        <div className="room-opt-right">
          <div>
            <div className="room-opt-price">from ${topRate?.pricePerNight}</div>
            <div className="room-opt-price-night">
              per night · ${topRate?.cashbackPerNight} cashback/nt
            </div>
          </div>
          <div className="room-opt-arrow">
            <svg width="12" height="12" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
              <polyline points="6 9 12 15 18 9" />
            </svg>
          </div>
        </div>
      </button>
      <div className="room-opt-body">
        {room.rates.map((rate) => {
          const total = rate.pricePerNight * nights + 91;
          return (
            <div key={rate.id} className="room-rate-row">
              <div>
                <div className="room-rate-name">{rate.name}</div>
                <div className="room-rate-sub">{rate.sub}</div>
              </div>
              <div className={`room-rate-policy ${rate.refundable ? "" : "nonref"}`}>
                {rate.refundable ? "Free cancellation" : "Non-refundable"}
              </div>
              <div className="room-rate-price-col">
                <div className="room-rate-price">
                  ${rate.pricePerNight}
                  <span> /nt</span>
                </div>
                <div className="room-rate-cashback">${rate.cashbackPerNight} cashback/night</div>
                <div className="room-rate-night">${total.toLocaleString()} total incl. taxes</div>
              </div>
              <Link href={`/checkout?hotel=faena&rate=${rate.id}`} className="room-rate-btn">
                Book
              </Link>
            </div>
          );
        })}
      </div>
    </div>
  );
}
