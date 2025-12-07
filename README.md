# UNICART - Mini E-Commerce Catalog System

A modern, responsive e-commerce catalog application built with React, TailwindCSS, and React Router DOM. Browse products, search, filter by category and price, and manage your shopping cart with persistent storage.

# Features

- **Product Catalog**: Browse products in a responsive grid layout with hover animations
- **Product Details**: View detailed product information with images and descriptions
- **Search Functionality**: Real-time search to find products by name
- **Category Filtering**: Filter products by category (All, Electronics, Clothing, Books, etc.)
- **Price Filtering**: Filter products by price range (Under ₱500, ₱500-₱2,000, Over ₱2,000)
- **Shopping Cart**: Add, remove, and update quantities with persistent localStorage
- **Cart Badge**: Visual indicator showing the number of items in your cart
- **Responsive Design**: Mobile-friendly UI that works on all devices
- **Clean UI**: Modern design with TailwindCSS styling

# Tech Stack

- **React 18** - UI library
- **React Router DOM v6** - Client-side routing
- **TailwindCSS 3** - Utility-first CSS framework
- **Vite** - Fast build tool and dev server
- **Context API** - State management for cart

# Project Structure

src/
├── components/         # Reusable UI components
│   ├── Button.jsx      # Button component with variants
│   ├── Footer.jsx      # Footer component
│   ├── Modal.jsx       # Modal dialog component
│   ├── Navbar.jsx      # Navigation bar with cart icon
│   ├── ProductCard.jsx # Product card display component
│   └── SearchBar.jsx   # Search input component
├── context/            # React context providers
│   └── CartContext.jsx # Shopping cart state management
├── data/               # Sample product data
│   └── products.js     # Product data and categories
├── layouts/            # Layout components
│   └── Layout.jsx      # Main layout wrapper
├── pages/              # Page components
│   ├── CartPage.jsx    # Shopping cart page
│   ├── HomePage.jsx    # Product listing page
│   └── ProductDetailsPage.jsx # Product detail view
├── App.jsx             # Main app component with routes
├── main.jsx            # Application entry point
└── index.css           # Global styles and Tailwind imports

# CartContext
Manages shopping cart state with the following features:
- Add products to cart
- Remove products from cart
- Update product quantities
- Calculate total price
- Persist cart data to localStorage

# Navbar
- Sticky navigation bar
- Brand logo linking to homepage
- Cart icon with item count badge
- Home link

# HomePage
- Product grid display
- Search bar for product names
- Category filter buttons
- Price range dropdown filter
- Results count display

# Usage

1. **Browse Products**: View all available products on the homepage
2. **Search**: Type in the search bar to filter products by name
3. **Filter by Category**: Click category buttons to filter products
4. **Filter by Price**: Select a price range from the dropdown
5. **View Details**: Click on any product card to see detailed information
6. **Add to Cart**: Click "Add to Cart" on product details page
7. **Manage Cart**: View cart, update quantities, or remove items from the cart page

# Development

The project uses Vite for fast development with Hot Module Replacement. Any changes you make will be reflected immediately in the browser.

# Notes

- Cart data is stored in browser localStorage and persists across sessions
- Product data is currently stored in `src/data/products.js` (can be replaced with API calls)
- The application uses React Context API for state management
- All styling is done with TailwindCSS utility classes

# Features Implemented

✅ Responsive product grid layout  
✅ Product search functionality  
✅ Category filtering  
✅ Price range filtering  
✅ Product details page  
✅ Shopping cart with localStorage persistence  
✅ Cart icon with item count badge  
✅ Quantity management in cart  
✅ Total price calculation  
✅ Mobile-responsive design  
✅ Smooth hover animations  
✅ Clean component architecture  

Built with using React and TailwindCSS
