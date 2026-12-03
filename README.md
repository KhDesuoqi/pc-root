# PC Root — Electronics & PC Hardware Store

A modern, responsive multi-page e-commerce web application built with **React**, **Vite**, **React Router v6**, and **Context API**. Designed with a clean **60-30-10 color system** and modular architecture suitable for showcasing front-end engineering skills.

## Features

- **Multi-Page Navigation (`react-router-dom`)**:
  - **Home (`/`)**: Hero banner, category explorer, featured products, and brand highlights.
  - **Products Hub (`/products`)**: Browse all products with live search, brand/category filtering, and price/rating sorting.
  - **Dedicated Category Pages (`/products/:categorySlug`)**: Separate, tailored views for **Laptops**, **Accessories**, **Monitors**, and **PC Components** using dynamic URL routing (`useParams`).
  - **Product Details (`/product/:id`)**: Detailed specifications, stock status, quantity selector, wishlist toggle, and related items.
  - **Shopping Cart & Checkout (`/cart`)**: Quantity controls, item removal, promo code support (`PCROOT10` for 10% off), live tax/shipping calculations, and simulated checkout.
  - **User Account Dashboard (`/account`)**: Editable profile details, saved wishlist, and real-time order history synced with Cart checkouts.
  - **About (`/about`)**: Store mission, values, and contact overview.
- **Persistent State (`Context API` + `localStorage`)**: Cart items, wishlist, user profile, and placed orders 
persist across page reloads.
- **60-30-10 Eye-Friendly Color System**:
  - **60% Dominant**: Soft Alabaster (`#F8FAFC`) & Crisp White (`#FFFFFF`) surfaces.
  - **30% Secondary**: Deep Slate Navy (`#1E293B`) for navigation, typography, and structural depth.
  - **10% Accent**: Calm Teal (`#0D9488`) for CTAs, active indicators, and highlights.

## Project Structure

```text
pc-root/
├── index.html
├── package.json
├── vite.config.js
└── src/
    ├── main.jsx                 # App entry point (BrowserRouter + StoreProvider)
    ├── App.jsx                  # Route definitions & shared layout
    ├── styles/
    │   └── global.css           # 60-30-10 design tokens & responsive styles
    ├── data/
    │   ├── categories.js        # Store categories metadata
    │   └── products.js          # Curated electronics catalog
    ├── context/
    │   └── StoreContext.jsx     # Global Cart, Wishlist, Account & Toast state
    ├── components/
    │   ├── Navbar.jsx
    │   ├── Footer.jsx
    │   ├── ProductCard.jsx
    │   ├── CategoryCard.jsx
    │   ├── ProductVisual.jsx    # Custom crisp SVG product illustrations
    │   └── Toast.jsx
    └── pages/
        ├── HomePage.jsx
        ├── AboutPage.jsx
        ├── ProductsPage.jsx
        ├── CategoryPage.jsx
        ├── ProductDetailPage.jsx
        ├── CartPage.jsx
        ├── AccountPage.jsx
        └── NotFoundPage.jsx
```

## Getting Started

1. **Install dependencies**:
   ```bash
   npm install
   ```
2. **Start the development server**:
   ```bash
   npm run dev
   ```
3. **Build for production**:
   ```bash
   npm run build
   ```

## Demo Promo Code
Use **`PCROOT10`** in the Shopping Cart page to apply a **10% discount**.
