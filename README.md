# NovaStore — Next.js practice project

A multi-page storefront built with Next.js App Router, TypeScript and client-side localStorage.

## Pages (12)
- `/` Home
- `/shop` Product catalogue, category filters and sorting
- `/product/[id]` Product details
- `/cart` Cart quantity controls and removal
- `/checkout` Validated demo checkout
- `/wishlist` Saved products
- `/orders` Demo order history
- `/account` Profile form
- `/about` About
- `/contact` Contact form
- `/faq` FAQ accordion
- `/dashboard` Store analytics demo

## Run on Windows PowerShell
```powershell
cd path	o
ovastore-nextjs
npm install
npm run dev
```
Open http://localhost:3000

## Production build
```powershell
npm run build
npm start
```

## Features
- Responsive layout and navigation
- Search, category filters and sorting
- Product detail pages
- Persistent cart and wishlist (localStorage)
- Quantity updates, remove and subtotal calculations
- Checkout form validation and demo order placement
- Account profile editing
- Contact form validation
- FAQ accordion
- Dashboard charts made with CSS
- No API keys, paid services or external database required

This is a frontend learning/demo project. Checkout does not process real payments and user data stays in the browser.
