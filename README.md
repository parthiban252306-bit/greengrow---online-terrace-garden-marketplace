# GreenGrow – Online Terrace Garden Marketplace

> **"Grow at Home. Sell Online. Buy Fresh."**

GreenGrow is a modern, responsive multi-vendor e-commerce web application where passionate home gardeners and terrace growers across India can register as sellers and sell chemical-free vegetables, fruits, and fresh leafy greens directly to nearby consumers.

---

## 🌿 Core Business Rule: 30 KM Local Delivery Radius

1. **Maximum Delivery Radius (30 KM)**: A customer can order fresh produce for doorstep delivery only if the terrace garden is within 30 KM.
2. **Seller-Configured Radius**: Sellers can independently configure their delivery radius between **5 KM and 30 KM** via their dashboard slider based on their local capacity.
3. **Delivery Eligibility UI**: Product cards, search results, and product detail pages display live distance calculation and status ("Delivery Available" or "Delivery Unavailable at your location").
4. **Local Terrace Pickup**: If a customer is beyond a seller's delivery radius or prefers to collect in person, they can choose "Local Terrace Pickup" for ₹0 delivery fee.
5. **Simulated Distance Engine**: The distance engine (`src/services/distanceService.ts`) uses Haversine mathematics with Indian city geo-coordinates (Madurai, Chennai, Coimbatore, Bengaluru, Hyderabad). The service is isolated and ready for direct drop-in replacement with the Google Maps Distance Matrix API in production.

---

## 🛠️ Technology Stack

- **Frontend Framework**: React 19 with Vite & TypeScript
- **Styling**: Tailwind CSS v4 with custom organic color palette (Forest Green `#14422B`, Fresh Leaf Green, Light Cream `#FAF9F5`, Warm Earth)
- **Typography**: Plus Jakarta Sans & Outfit (Google Fonts)
- **Routing**: React Router v7 (`react-router-dom`)
- **State & Storage**: React Context API (`AppContext.tsx`) with automatic `localStorage` persistence
- **Icons**: Lucide React
- **Ready for Backend**: Architectural separation for future Node.js/Express.js backend and Supabase Auth & Database

---

## 🚀 Getting Started

### 1. Install Dependencies
```bash
npm install
```

### 2. Run the Development Server
```bash
npm run dev
```
Open `http://localhost:3000` in your browser.

### 3. Build for Production
```bash
npm run build
```

---

## 🧭 Application Pages & Features

| Route | Page | Purpose |
|---|---|---|
| `/` | **Home Page** | Hero with terrace photography, 30 KM freshness pledge, categories, featured produce, verified sellers, and testimonials |
| `/products` | **Marketplace Catalog** | Search by harvest name, filter by category, price, 5-30 KM radius, doorstep delivery availability, and sorting |
| `/product/:id` | **Product Detail Page** | Contiguous purchase module, live buyer-to-seller distance check, harvest date, terrace size, add to cart & wishlist |
| `/cart` | **Shopping Cart** | Multi-vendor cart with delivery eligibility check per seller item, quantity controls, and breakdown |
| `/checkout` | **Checkout** | Delivery vs Local Pickup fulfillment, delivery address, UPI/Cash on Delivery options |
| `/order-confirmation/:id` | **Order Confirmation** | Receipt with order reference, harvest status, and estimated schedule |
| `/orders` | **My Orders** | Customer tracking timeline: Order Placed → Seller Confirmed → Harvesting & Packing → Out for Delivery → Delivered |
| `/seller-dashboard` | **Seller Dashboard** | Sales overview, Product CRUD (add, edit, delete harvest), order status workflow, and 5–30 KM radius configuration slider |
| `/seller-register` | **Seller Registration** | Onboarding for terrace growers (garden details, terrace sq.ft, delivery radius, organic pledge) |
| `/admin-dashboard` | **Admin Portal** | Platform metrics, seller verification queue, listing moderation, and 30 KM audit reports |
| `/auth` | **Authentication** | Demo customer and seller login/registration with 1-click test credentials |
| `/wishlist` | **Wishlist** | Saved seasonal items |
| `/about` | **About Us & FAQs** | Mission, Indian city coverage, and detailed FAQs |

---

## 🇮🇳 Realistic Indian Cities Included
- **Madurai** (Anna Nagar, KK Nagar, Villapuram)
- **Chennai** (T. Nagar, Velachery, Adyar)
- **Coimbatore** (R.S. Puram, Gandhipuram)
- **Bengaluru** (Indiranagar, Koramangala)
- **Hyderabad** (Jubilee Hills, Gachibowli)
