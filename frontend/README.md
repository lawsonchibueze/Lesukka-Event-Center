# Lesukaa frontend demo

Frontend-only Next.js prototype for the Lesukaa Lounge & Event Centre. It uses sample content and a browser-local demo store; it does not connect to an API, database, payment provider, or authentication service.

## Run locally

```bash
npm install
npm run dev
```

The demo is designed to deploy as a standard Next.js app on Vercel. `npm run build` and `npm run lint` check the production build and code style.

## Folder structure

- `app/` contains the App Router routes and root providers.
- `src/components/` contains shared public layout and staff portal UI.
- `src/hooks/` contains TanStack Query hooks. Components use these hooks to read and change app data.
- `src/mocks/` contains sample spaces, menu, bookings, payments, messages, events, staff and gallery items.
- `src/services/` contains the browser demo store and small domain services. Business rules belong here rather than in UI components.
- `src/types/` contains shared TypeScript types.
- `public/images/` contains the supplied prototype photos used by `next/image`.

## Demo behaviour

The store starts from `src/mocks/` and keeps its current state in memory and `localStorage`, so booking, payment, message and menu changes remain after refresh in the same browser. Use the staff login with any four-digit PIN. Manager can access all staff sections; Front desk can access Dashboard, Calendar, Bookings and Messages; Accountant can access Dashboard and Payments.

Public bookings create a Tentative sample booking and a recorded 30% sample deposit. Staff phone or walk-in bookings begin as Inquiry. Staff can record a deposit to move an Inquiry to Tentative, then confirm it. The service rejects confirmation if another Confirmed booking already uses the same space and date. A contact form message is stored as unread. No real payment is taken.

## Swapping a service for an API

Keep the hook names and component calls stable. Replace the implementation inside the matching service in `src/services/store.ts` with `fetch` calls to the future API, map responses to the shared types, and keep validation and booking rules in the service/API layer. The TanStack hooks in `src/hooks/useData.ts` already define query keys and invalidate affected data after mutations. When the API is ready, move service URLs and credentials to server-side environment variables as appropriate; never put private keys in client code.
