# FluffBrush

Portland's favourite dog grooming spa — a fully-typed React + TypeScript + Vite project.

## Quick start

```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # production build → dist/
npm run type-check # run tsc with no emit
```

## Tech stack

| Tool | Purpose |
|------|---------|
| React 18 | UI |
| TypeScript 5 (strict) | Type safety |
| Vite 5 | Dev server & bundler |
| CSS Modules | Scoped component styles |

## Project structure

```
src/
├── types/
│   └── index.ts          # All domain types (Service, Booking, Pricing…)
│
├── data/
│   ├── services.ts        # SERVICES catalogue + formatDuration / formatPrice
│   ├── pricing.ts         # DOG_SIZES, COAT_CONDITIONS, calculateEstimate()
│   ├── booking.ts         # TIME_PERIODS, buildCalendarGrid(), advanceMonth()
│   └── content.ts         # Gallery dogs, team, timeline, reviews, contact
│
├── hooks/
│   ├── useNavigation.ts   # Page routing state
│   ├── useBooking.ts      # Booking wizard state (service / date / time)
│   └── usePricing.ts      # Pricing configurator state + memoised estimate
│
├── components/
│   ├── layout/
│   │   ├── Navbar.tsx / .module.css
│   │   └── Footer.tsx / .module.css
│   │
│   ├── ui/
│   │   ├── BeforeAfterSlider.tsx  # Self-contained drag slider
│   │   ├── ServiceCard.tsx        # Reusable service card
│   │   ├── StarRating.tsx         # Configurable star display
│   │   ├── CtaBand.tsx            # Shared CTA section
│   │   └── WhatsAppFab.tsx        # Fixed WhatsApp button
│   │
│   └── pages/
│       ├── HomePage.tsx / .module.css
│       ├── ServicesPage.tsx / .module.css
│       ├── BookingPage.tsx / .module.css
│       ├── PricingPage.tsx / .module.css
│       ├── GalleryPage.tsx / .module.css
│       ├── AboutPage.tsx / .module.css
│       └── ContactPage.tsx / .module.css
│
├── styles/
│   └── global.css         # CSS custom properties + shared button classes
│
├── App.tsx                # Root — navigation switch + page render
├── main.tsx               # ReactDOM.createRoot entry
└── vite-env.d.ts
```

## Domain model highlights

### `types/index.ts`
All domain types live here. Key ones:

- **`Service`** — id, name, durationMinutes, basePrice, icon, colorClass
- **`PricingSelection`** — dogSize, `Set<ServiceId>`, coatCondition
- **`PriceEstimate`** — lines[], surchargeLabel, surchargePct, total
- **`BookingSelection`** — serviceId, year, month, day, timeSlot
- **`GalleryDog`** — id, name, breed, service, before/afterGradient
- **`PageId`** — union of all valid page strings

### `data/pricing.ts → calculateEstimate()`
Pure function: takes a `PricingSelection`, looks up the size multiplier and coat surcharge, and returns a fully-typed `PriceEstimate`. No UI concerns.

### `data/booking.ts → buildCalendarGrid()`
Pure function: returns `CalendarDay[]` for a given year/month in Monday-first layout, suitable for a 7-column CSS grid.

### Hooks
Each hook owns a single slice of state and exposes only typed setter functions — pages never call `setState` directly.

## Extending

**Add a service:** append to `SERVICES` in `src/data/services.ts` and add a CSS class to `src/styles/global.css`.

**Add a page:** add the `PageId` to `types/index.ts`, create the component in `components/pages/`, register it in the `pages` map in `App.tsx`, and add a nav entry to `Navbar.tsx`.

**Swap placeholder gradients for real photos:** replace gradient strings in `data/content.ts` and CSS with `background-image: url(...)`.
