# Bookish — Calendly-style Scheduling App

A Calendly-inspired meeting scheduling web app built with Next.js and Tailwind CSS.

## Features

- **Landing page** — hero, feature grid, integrations, CTA
- **Public booking page** — `/book/brandon` to pick an event type
- **Booking flow** — calendar picker, time slots, guest form, confirmation
- **Dashboard** — manage event types and copy booking links

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

## Key Routes

| Route | Description |
|-------|-------------|
| `/` | Marketing landing page |
| `/book/brandon` | Public profile — pick event type |
| `/book/brandon/30min` | Book a 30-minute meeting |
| `/dashboard` | Host dashboard |

## Note

This is a **Calendly-inspired** demo, not a full clone. It does not include real calendar sync, email notifications, payments, or authentication.
