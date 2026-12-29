# Epic Local Pass — Ski Trip Planner

A single-page web app to plan ski trips to every resort on the **2026/27 Epic Local Pass** (42 resorts across the US, Canada, Switzerland, and Japan).

## How to open

**Just double-click `index.html`** — it runs entirely in your browser, offline, with no server or install needed.

(Optional: to run it on a local server instead, from this folder run `python3 -m http.server` and open http://localhost:8000)

## What's inside

For every resort you get:

1. **Getting there & trip costs** — toggle the header between **Chicago** and **Milwaukee** to switch all travel data:
   - Estimated **SUV round-trip cost for 5 passengers** (fuel + tolls, total and per person)
   - Estimated **flight cost per person** and nearest airport
   - A recommended mode (drive vs fly) with a note
2. **Opening hours**: daily hours and night skiing
3. **Season dates** — typical opening and closing
4. **Pistes** — run counts and estimated length **by color** (green / blue / black / double-black), plus base, summit, vertical drop, and skiable acres, with an altitude visual
5. **Google Maps reviews** — approximate rating and a synthesis of recent (last ~12 months) review themes
6. **Accommodation** — nearest base town with a **Hotel vs Airbnb** price comparison and a recommendation for a group of 5

Use the search box, region filters, and sort menu (by cost, rating, vertical, distance, etc.) to compare resorts.

## Files

- `index.html` — page structure
- `style.css` — styling
- `app.js` — all interactivity
- `data/hours.js`: opening hours (edit this when resorts post new schedules)
- `photos/` and `data/photos.js`: one freely licensed photo per resort, with author and license. To add one, save `photos/<resort-id>.jpg` and add its entry.
- `data/resorts.js` — the 42-resort dataset (edit this to update any numbers)

## Data caveats

This is a **static planning snapshot**, not live data:

- **Costs, fares, dates, and Google ratings are estimates** for the 2026/27 season and should be verified before booking. Live prices need paid APIs (flights, Google Places) and Airbnb has no public API, so those figures are curated estimates.
- SUV costs assume a 5-passenger SUV at ~19 mpg and ~$3.80/gal.
- Vail, Beaver Creek, Okemo and the NH/NY resorts use researched 2025/26 season data; the rest use knowledge-based estimates (marked "est." where relevant).
- European resorts (Switzerland) use green/blue/red/black grading — here "black" ≈ red runs and "double-black" ≈ true black/off-piste.

To correct or refresh any value, edit `data/resorts.js` — each resort is one clearly-labeled object.
