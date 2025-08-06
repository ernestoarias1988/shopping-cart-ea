# ShopEA - Shopping Cart Application

A modern, responsive e-commerce shopping cart application built with Next.js 15, React 19, TypeScript, and Tailwind CSS.

## 🚀 Features

### Core Shopping Cart Features

- **Product Catalog**: Browse a variety of products with detailed information
- **Product Details**: Individual product pages with full descriptions and images
- **Advanced Filtering**: Search products by name, filter by category, and sort by price/rating/name
- **Shopping Cart**: Add, remove, and update quantities of products
- **Persistent Cart**: Cart contents are saved in localStorage
- **Real-time Updates**: Cart counter updates instantly across all pages
- **Stock Management**: Prevents adding more items than available stock with visual indicators
- **Responsive Design**: Works perfectly on desktop, tablet, and mobile devices

### User Experience Features

- **Modern UI**: Clean, intuitive interface with smooth animations and transitions
- **Icon Library**: Beautiful icons powered by Lucide React
- **Loading States**: Intelligent skeleton loading with visual feedback
- **Error Handling**: Graceful handling of edge cases and network errors
- **Accessibility**: Keyboard navigation and screen reader support
- **Performance**: Optimized with Next.js 15 features and efficient state management
- **Smooth Navigation**: Client-side routing without page flickers

### Technical Features

- **Type Safety**: Full TypeScript implementation with strict typing
- **State Management**: Context API with useReducer for cart state
- **Component Architecture**: Reusable, modular components with separation of concerns
- **SEO Optimized**: Server-side rendering with Next.js App Router
- **Modern CSS**: Tailwind CSS for styling with custom animations

## 🛠️ Tech Stack

- **Framework**: Next.js 15.4.6
- **React**: 19.1.0
- **TypeScript**: ^5
- **Styling**: Tailwind CSS ^4
- **Icons**: Lucide React ^0.469.0
- **State Management**: React Context + useReducer
- **Persistence**: localStorage
- **Build Tool**: Turbopack (Next.js)

## 📁 Project Structure

```
src/
├── app/                     # Next.js App Router
│   ├── cart/               # Cart page and components
│   │   ├── page.tsx        # Main cart page
│   │   └── page_backup.tsx # Backup cart implementation
│   ├── product/            # Product detail pages
│   │   └── [id]/          # Dynamic product routes
│   │       └── page.tsx    # Individual product page
│   ├── globals.css         # Global styles and animations
│   ├── layout.tsx          # Root layout with metadata
│   └── page.tsx            # Home page with featured products
├── components/             # Reusable UI components
│   ├── CartItem.tsx        # Individual cart item with controls
│   ├── Header.tsx          # Navigation header with search
│   ├── ProductCard.tsx     # Product display card with ratings
│   └── ProductDetailSkeleton.tsx # Loading skeleton for product pages
├── contexts/               # React Context providers
│   └── CartContext.tsx     # Cart state management and actions
├── services/               # API and data services
│   └── productService.ts   # Product data fetching and management
└── types/                  # TypeScript definitions
    └── index.ts            # Interface definitions for all entities
```

## 🚦 Getting Started

### Prerequisites

- Node.js 18+
- npm, yarn, or pnpm

### Installation

1. **Clone the repository**

   ```bash
   git clone <repository-url>
   cd shopping-cart-ea
   ```

2. **Install dependencies**

   ```bash
   npm install
   # or
   yarn install
   # or
   pnpm install
   ```

3. **Run the development server**

   ```bash
   npm run dev
   # or
   yarn dev
   # or
   pnpm dev
   ```

4. **Open your browser**
   Navigate to [http://localhost:3000](http://localhost:3000)

## 🎯 Usage Guide

### Shopping Flow

1. **Browse Products**: Visit the home page to see featured products with search and filtering
2. **Product Details**: Click on any product to view detailed information, ratings, and descriptions
3. **Search & Filter**: Use the search bar and category/sorting filters to find specific products
4. **Add to Cart**: Select quantity and click "Add to Cart" on any product
5. **Manage Cart**: View cart by clicking the cart icon in the header
6. **Update Quantities**: Use +/- buttons to adjust quantities in the cart
7. **Checkout**: Review your order summary with tax calculation

### Key Pages

- **Home (`/`)**: Featured products with search, filtering, and sorting capabilities
- **Product Detail (`/product/[id]`)**: Individual product pages with full details
- **Cart (`/cart`)**: Shopping cart management and order summary

### Cart Features

- **Persistent Storage**: Cart contents are saved between browser sessions
- **Real-time Updates**: Cart badge shows current item count instantly
- **Quantity Management**: Easy quantity adjustment with visual feedback
- **Price Calculation**: Automatic subtotal, tax (8%), and total calculation
- **Stock Validation**: Prevents overselling with real-time stock checking
- **Free Shipping**: Orders over $50 qualify for free shipping

## 🎨 Design Features

### Modern UI Components

- **Icons**: Lucide React icons for consistent, beautiful interface elements
- **Animations**: Custom CSS animations for smooth transitions
- **Loading States**: Intelligent skeleton loading that matches actual content layout
- **Interactive Elements**: Hover effects, focus states, and smooth transitions

### Responsive Design

- **Mobile First**: Optimized for mobile devices with touch interactions
- **Tablet Support**: Adaptive layout for tablet screens
- **Desktop Enhanced**: Full-featured desktop experience with advanced layouts

### Visual Elements

- **Product Images**: Responsive images with proper aspect ratios
- **Star Ratings**: Visual product rating display with Lucide icons
- **Stock Indicators**: Low stock warnings and out-of-stock states
- **Loading Skeletons**: Content-aware loading placeholders
- **Interactive Feedback**: Visual feedback for all user actions

## 🔧 Customization

### Adding New Products

The application uses the FakeStore API for product data. To customize products, modify the `productService.ts`:

```typescript
// Example of extending product data
export const getProductById = async (id: number): Promise<Product> => {
  const response = await fetch(`https://fakestoreapi.com/products/${id}`);
  const product = await response.json();

  return {
    ...product,
    stock: getSimulatedStock(id), // Add custom stock management
    maxStock: 50, // Add maximum stock limits
  };
};
```

### Icon Customization

Replace or add new icons using Lucide React:

```typescript
import { ShoppingCart, Heart, Star, Search } from "lucide-react";

// Use in components
<ShoppingCart className="w-6 h-6 text-blue-600" />;
```

### Styling Customization

- **Colors**: Modify the color scheme in Tailwind CSS classes
- **Layout**: Adjust component layouts in respective component files
- **Typography**: Update font settings in `layout.tsx`
- **Animations**: Modify animations in `globals.css`

### Functionality Extensions

- **Payment Integration**: Add payment processing in the cart page
- **User Authentication**: Implement user accounts and order history
- **Product Reviews**: Add review system to products
- **Wishlist**: Implement product wishlist functionality
- **Order History**: Track previous purchases
- **Product Recommendations**: Add suggestion engine

## 🔄 State Management

The application uses React Context with useReducer for efficient state management:

```typescript
// Cart actions available
- ADD_TO_CART: Add new items or increase quantity
- REMOVE_FROM_CART: Remove items completely
- UPDATE_QUANTITY: Change item quantities
- CLEAR_CART: Empty the entire cart
- LOAD_CART: Restore from localStorage
```

## 📱 Browser Support

- **Modern Browsers**: Chrome, Firefox, Safari, Edge (latest versions)
- **Mobile Browsers**: iOS Safari, Chrome Mobile, Samsung Internet
- **Features Used**: ES2020+, CSS Grid, Flexbox, Local Storage, Intersection Observer

## 🛡️ Error Handling

- **Network Errors**: Graceful handling of API failures
- **Invalid Routes**: 404 pages for non-existent products
- **Cart Persistence**: Automatic recovery from localStorage
- **Stock Validation**: Prevention of invalid quantities
- **Loading States**: Skeleton loading for better user experience

## 🚀 Performance Optimizations

- **Image Optimization**: Next.js Image component with lazy loading
- **Code Splitting**: Automatic code splitting with Next.js
- **Caching**: Browser caching for static assets
- **Skeleton Loading**: Prevents layout shift during loading
- **Efficient Rendering**: Optimized React components with proper dependencies

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 🙏 Acknowledgments

- **Next.js Team**: For the amazing React framework
- **Tailwind CSS**: For the utility-first CSS framework
- **Lucide**: For the beautiful icon library
- **FakeStore API**: For providing product data
- **Vercel**: For hosting and deployment platform
- **React Team**: For the powerful UI library

---

**Built with ❤️ using Next.js, React, TypeScript, and modern web technologies**
