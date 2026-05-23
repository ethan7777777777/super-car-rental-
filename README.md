# super-car-rental-

<!-- Old logic preserved: original placeholder repository title only. -->

## Noir Exotics Platform
Production-grade Next.js + Prisma + Stripe luxury supercar rental platform.

### Features
- Fleet homepage with high-end grid layout
- Per-car booking pages with gallery, live availability checks, and Stripe checkout
- Hard double-booking prevention with overlap checks for bookings + admin blocks
- Booking persistence across users, payments, vehicles, and bookings
- Admin dashboard for approvals/rejections, car listing visibility, and date blocking

### Setup
1. Copy `.env.example` to `.env`.
2. `npm install`
3. `npx prisma migrate dev --name init`
4. `npm run db:seed`
5. `npm run dev`
