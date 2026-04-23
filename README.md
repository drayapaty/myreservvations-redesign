# MyReservations — UIUX Rework (Next.js)

Next.js 15 App Router prototype implementing the feedback from *Myreservations UIUX draft.pptx* (4-16-26).

## Pages

| Route | Purpose |
|---|---|
| `/` | Home — black MyRes header, themed nav, "Where to next?" tray, cashback block, themed trays with cashback on every card |
| `/hotels` | Listings (list view) — left filters, cashback/night on every row |
| `/hotels/map` | Listings (map view) — left: filters → "Map recommended" → 6 properties L-to-R; right: map pins |
| `/hotels/[id]` | Details — hotel header, mosaic gallery, modify-search bar, drop-down room options, sticky property summary card with cashback breakdown |
| `/checkout` | Single-page checkout — Card + Klarna + Affirm + PayPal, $120 cashback opt-in, final cost line |

## Run locally

```bash
npm install
npm run dev
```

Opens on http://localhost:3000.

## Deploy to Vercel

```bash
npx vercel
```

Or push to a GitHub repo and import at [vercel.com/new](https://vercel.com/new). The project needs no environment variables.

## Stack

- Next.js 15 (App Router, TypeScript)
- React 19
- No CSS framework — styles live in `app/globals.css`
- Static data in `lib/hotels.ts` (swap for API calls when wiring real data)

## What maps to the deck

- **Header** — black bg, MyRes SVG logo, Support / My Bookings / USD / 1-888# per slide 2
- **Trays** — themed nav, "Where to next?", lead-image swipe, half-size cashback block under it per slide 3
- **Cashback on tray cards** — slide 4
- **List view with cashback/night** — slide 5
- **Map view** — left pane: filters list → "Map recommended" → 6 properties L-to-R; right pane: map — slide 6
- **Clean property card + summary card + drop-down room options** — slide 7
- **Property card cashback breakdown** ($350 × 2 = $700 + $91 tax − $61 cashback = $730) — slide 8
- **Mosaic image gallery** — slide 9
- **Modify-search + room drop-down** — slide 10
- **Single-page checkout with Klarna + Affirm** — slide 11
- **Cashback opt-in + final cost line** ($449.74 due → $120 back → $329.74 final) — slide 12
