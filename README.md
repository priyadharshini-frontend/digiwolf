# AI Landing Page Workshop — React + Vite

A responsive Tamil + English workshop sales landing page built with React, Vite, and CSS variables.

## Run locally

1. Install Node.js (LTS).
2. Extract this project.
3. Open a terminal in the project folder.
4. Run:

```bash
npm install
npm run dev
```

5. Open the local URL printed by Vite (usually http://localhost:5173).

## Build for production

```bash
npm run build
npm run preview
```

## Before publishing

### 1. Set your real brand
In `src/App.jsx`, update:

```js
const brandName = "LearnSpace";
```

### 2. Connect payment checkout
In `src/App.jsx`, set:

```js
const paymentUrl = "YOUR_REAL_CHECKOUT_URL";
```

All registration buttons will then link to that checkout page. Do not use a placeholder URL in production. Verify payment success and registration delivery with your payment provider.

### 3. Replace contact details
Update `hello@example.com` in the Footer with your real support email or WhatsApp link.

### 4. Verify workshop details
Add the actual date, time, platform/meeting link, instructor details, refund policy, and registration terms before taking payments.

## Included

- Split hero with CSS-built AI landing page preview
- Tamil + English content
- Dark theme by default and working light/dark toggle
- Theme preference saved in localStorage
- Responsive mobile navigation
- Sticky mobile registration CTA
- Workshop agenda, audience, bonuses and FAQ accordion
- Reusable React components
- Pricing and income claim disclaimer
- Keyboard focus styling and reduced-motion support

## Important
The payment button currently scrolls to the registration CTA area because no real checkout URL was supplied. Connect a real payment link before launch. The page does not claim that a payment has been processed.
