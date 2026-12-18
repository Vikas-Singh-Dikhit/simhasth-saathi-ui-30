# Simhasth Saathi

> **Civic Navigation, Emergency SOS, QR Identity & Helpdesk Platform** built with **React 18**, **TypeScript**, **Vite**, **Leaflet**, **Zustand**, and **Capacitor 7**.

Live Reference URL: `https://simhasthasaathi.ewayitsolutions.com/`

---

## Overview

Simhasth Saathi is a cross-platform mobile and web companion designed to assist pilgrims and event attendees with real-time map navigation, emergency SOS alerts, QR-based group/profile identification, multilingual support, helpdesk assistance, and an administrative operations portal.

---

## Key Features

- **Interactive Map & Routing (`MapScreen.tsx`):** Built with `leaflet`, `react-leaflet`, and `leaflet-routing-machine` for turn-by-turn venue and point-of-interest navigation.
- **Emergency SOS (`SOSScreen.tsx`):** Dedicated emergency alert interface for rapid assistance.
- **QR Code & Group Management:** QR generation (`qrcode.react`, `react-qr-code`) and group context (`GroupContext`) for pilgrim group coordination.
- **Helpdesk & Notifications (`EnhancedHelpdeskScreen.tsx`, `NotificationsScreen.tsx`):** Support workflows and real-time notifications.
- **Multilingual Support (`TranslationContext`):** Localized UI experience across screens.
- **Admin Portal (`/admin/login`, `/admin/dashboard`):** Protected administrative dashboard (`AdminProtectedRoute`) for monitoring and management.
- **Mobile Packaging:** Capacitor 7 Android integration (`@capacitor/android`, `@capacitor/cli`).

---

## Architecture

```mermaid
flowchart TB
    User["Attendee / Admin"] --> App["React 18 + Vite + Ionic Layout"]
    App --> Guards["ProtectedRoute / AdminProtectedRoute"]
    Guards --> UserViews["Dashboard / Map / SOS / Helpdesk / Profile / Notifications"]
    Guards --> AdminViews["AdminLogin / AdminDashboard"]
    UserViews --> Map["Leaflet + Routing Machine"]
    UserViews --> QR["QR Code Modules"]
    App --> State["Zustand Store + TanStack Query + Contexts"]
    App --> Cap["Capacitor 7 (Android)"]
```

---

## Technology Stack

- **Frontend:** React 18, TypeScript 5.8, Vite 5 (SWC), React Router DOM 6
- **UI & Motion:** shadcn/ui (Radix UI), Tailwind CSS 3, Framer Motion 12, Recharts 3
- **Maps & QR:** `leaflet`, `react-leaflet`, `leaflet-routing-machine`, `qrcode.react`, `react-qr-code`
- **State Management:** Zustand 5, TanStack React Query 5
- **Mobile:** Capacitor 7 (`@capacitor/core`, `@capacitor/android`)

---

## Installation & Running Locally

```bash
npm install
npm run dev
```

### Build & Lint

```bash
npm run build      # Production Vite build
npm run lint       # ESLint check
npm run preview    # Preview production bundle
```

### Android Sync (Capacitor)

```bash
npm run build
npx cap sync android
```

---

## Security Considerations

- Never commit `.env` files, API keys, or Android signing keystores.
- See [SECURITY.md](SECURITY.md) for reporting guidelines.
