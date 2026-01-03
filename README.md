# Pawsome — Premium Dog Coats & Collars

A modern, luxury-feeling e-commerce website for premium dog apparel.

## How to Open Locally

Simply open `index.html` in your web browser:

1. **Windows**: Double-click on `index.html` or right-click → Open with → Your browser
2. **Mac**: Double-click on `index.html` or right-click → Open With → Your browser
3. **VS Code**: Install "Live Server" extension, then right-click `index.html` → "Open with Live Server"

No build step or server required — this is a static website.

## Deployment

This site is ready to deploy on any static hosting platform:

- **Cloudflare Pages**: Connect your GitHub repo or drag-and-drop the folder
- **Vercel**: Connect your GitHub repo or use `vercel` CLI
- **Netlify**: Connect your GitHub repo or drag-and-drop the folder
- **GitHub Pages**: Push to repo and enable Pages in settings

## Project Structure

```
Dog Website/
├── index.html          # Home page
├── shop.html           # Shop/catalog page
├── product.html        # Product detail page (dynamic)
├── about.html          # About page
├── size-guide.html     # Size guide page
├── contact.html        # Contact page
├── css/
│   └── styles.css      # All styles (design system + components)
└── js/
    ├── products.js     # Product data
    ├── cart.js         # Shopping cart functionality
    ├── main.js         # Global functionality
    ├── shop.js         # Shop page logic
    └── product-detail.js # Product detail page logic
```

## Features

- Modern, minimal, premium design (Apple/Shopify-tier polish)
- Fully responsive (mobile-first)
- Dark mode support
- Smooth animations and micro-interactions
- Shopping cart with localStorage persistence
- Product filtering and sorting
- Image gallery with thumbnails
- Size and color selection
- No dependencies — pure HTML, CSS, JavaScript

## Design System

**Colors:**
- Warm neutrals: Cream (#FAF7F2), Sand (#E8E2D9)
- Accents: Forest Green (#3D5A47), Charcoal (#2C2C2C), Copper (#B87951)

**Typography:**
- Headings: Cormorant Garamond (elegant serif)
- Body: Inter (clean sans-serif)

**Interactions:**
- Subtle hover animations on product cards
- Smooth page transitions
- Cart drawer slide-in animation
- Button press feedback
