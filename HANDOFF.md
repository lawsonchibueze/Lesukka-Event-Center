# Lesukaa Lounge & Event Centre: website + event management system

> CURRENT SCOPE: Build the frontend only, as a clickable prototype with mock data and no real backend.
> The data model, database rules and stack sections below describe the FUTURE backend. Use them to shape
> the mock data and service layer, but do not build Prisma, NestJS, auth or payments yet.

Handoff for the coding agent. `prototype-reference.html` is a single-file, clickable UI prototype.
Open it in a browser and treat it as the visual and behavioural reference. Rebuild it properly; do not ship it as is.
Photos referenced in the prototype are in `assets/images/<key>.jpg` (compressed copies; swap in the originals).

## Business
Lesukaa is a sports bar, lounge, club, event centre and restaurant on Plot 337, Peter Odili Road, Trans Amadi, Port Harcourt.
Open every day from 12 PM. Phones: 0818 859 1010, 0916 109 1171. Instagram @lesukaaphc. Domain: lesukaa.com.
Goal: a public website that turns visitors into bookings, plus a staff portal that stops double-bookings and tracks money.

## Design tokens
- Fonts: Playfair Display 600/800 (headings), Inter 400/500/600 (body).
- Radius 18px. Brand green is taken from their logo (neon green on black).
- Dark: bg #040706, card #0a100c, line #1a271d, text #f2f7f1, muted #8fa396, green #2bd63a, on-green #03150a.
- Light: bg #f4f3ec, card #ffffff, line #dcdfd3, text #0c1a10, muted #586a5d, green #0d8f25, on-green #ffffff.
- Theme follows the device setting, with a manual toggle remembered in localStorage.
- The hero, photo captions and event banner stay dark in both themes.
- Status colours: Confirmed = green, Tentative = amber, Inquiry = blue.

## Public pages
Home (hero with hall photo, ticker, stats, 4 spaces, this week's gigs, gallery mosaic, menu tiles, CTA),
Spaces, Menu (category tabs, dish cards, "Sold out" state), Live & Events (weekly schedule + upcoming),
Gallery (filters All/Events/Venue/Food, lightbox), Contact (call, WhatsApp, directions, message form),
Book (3 steps: event details, your details, review and 30% deposit, then confirmation reference).

## Staff portal
Login with role and PIN. Roles and access:
- Manager: Dashboard, Calendar, Bookings, Payments, Messages, Clients, Menu, Team
- Front desk: Dashboard, Calendar, Bookings, Messages
- Accountant: Dashboard, Payments
Screens: stats and upcoming events; month calendar with status chips; bookings (search, status filter, add phone/walk-in
booking, confirm); payments (paid vs balance, record payment); messages inbox (from the contact form); clients (derived
from bookings); menu availability (sold-out toggle updates the public menu); team (roles, reset PIN).

## Business rules
- Booking status flow: Inquiry, then Tentative (deposit paid), then Confirmed (staff confirms).
- Deposit is 30% of the estimated total. The balance is due before the event.
- A space cannot have two Confirmed bookings on the same date. Enforce this in the database, not only in the UI.
- Public booking creates a Tentative booking and a reference like LSK-1008.
- Contact form creates an unread message for staff.
- Payments are confirmed by the payment provider's webhook, not by the browser.

## Data model (suggested)
Space(id, name, description, basePrice, features[], imageUrl)
Booking(id, ref, spaceId, clientId, eventType, date, guests, total, status, notes, createdBy)
Payment(id, bookingId, amount, method[card|transfer|cash], providerRef, paidAt)
Client(id, name, phone, email)  Message(id, name, phone, text, readAt, createdAt)
MenuCategory(id, name)  MenuItem(id, categoryId, name, description, price, imageUrl, soldOut)
StaffUser(id, name, role[MANAGER|FRONT_DESK|ACCOUNTANT], pinHash, active)
GalleryItem(id, imageUrl, category[EVENTS|VENUE|FOOD], caption)  Event(id, title, schedule, description)

## Placeholders to replace with real data
All prices, space descriptions, band names, staff names, client names, menu items and prices, the Friday/Saturday/Sunday
schedule. The "Chef's Special" dish name is unconfirmed. The map on the Contact page is an illustration; use a real embed.

## Suggested stack and plan
Next.js (App Router) + TypeScript + Tailwind for the public site and portal; NestJS + Prisma + PostgreSQL for the API;
Better Auth for staff login with roles; Paystack or Flutterwave for deposits (webhooks); Resend for email;
WhatsApp click-to-chat links; Vercel (frontend) and Railway (API and database).
Phases: (1) public site with real content, (2) booking API with availability and double-booking constraint,
(3) payments and webhooks, (4) staff portal, (5) notifications, reporting, calendar for any month.


