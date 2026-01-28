# Burger Nation

Conversion-focused landing page for a premium smash burger restaurant. One goal: **get the customer to reserve a table**.

## Features

- Cinematic hero with slow-zoom background and staggered text reveals
- Scroll-triggered animations across all sections (Framer Motion)
- Reservation modal with form validation (date, time, phone, email)
- Glassmorphism navbar (transparent → frosted glass on scroll)
- Fully responsive (mobile → ultrawide)
- Custom scrollbar styling

## Stack

- **Next.js 16** — App Router, SSR, image optimization
- **React 19** — Functional components, hooks
- **TypeScript 5** — Strict typing
- **Tailwind CSS 4** — `@theme inline`, CSS custom properties, zero config files
- **Framer Motion 12** — AnimatePresence, viewport detection, stagger effects
- **Lucide React** — Icon system

## Architecture

- **Server Components by default** — `"use client"` only where needed
- **Portal-based modal** — `createPortal` to `document.body`, avoids z-index/stacking issues
- **Zero form libraries** — native HTML constraints + custom validation
- **Component composition** — `ReservationButton` = trigger + modal in one component

## Design System

- **Colors:** Dark (#423e37), Light (#edebd7), Accent gold (#e3b23c)
- **Fonts:** Playfair Display (headings), Dancing Script (logo), system sans-serif (body)

## Run

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

Deploy: [restaurant-landing-fawn.vercel.app](https://restaurant-landing-fawn.vercel.app/)
