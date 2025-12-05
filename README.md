# ShopHub - E-Commerce Website

A complete multi-page e-commerce website built with vanilla HTML, CSS, and JavaScript. Perfect for portfolio projects and learning web development fundamentals.

## 🌟 Features

- **Fully Responsive** - Works on all screen sizes (mobile, tablet, desktop)
- **Modern Design** - Purple/blue gradient theme with soft shadows and rounded corners
- **Cart Management** - Full shopping cart functionality using localStorage
- **Product Filtering** - Filter by category, price range, and search
- **Clean Code** - Well-organized and commented code

## 📁 Project Structure

```
shop/
├── index.html          # Home page with hero, featured products, categories
├── products.html       # Product listing with filters and search
├── product.html        # Single product detail page
├── cart.html           # Shopping cart page
├── checkout.html       # Checkout form page
├── css/
│   └── style.css       # Main stylesheet with design system
├── js/
│   └── main.js         # JavaScript for cart, filtering, rendering
└── README.md           # This file
```

## 🎨 Design System

The CSS uses CSS Custom Properties (variables) for consistent theming:

### Colors
- `--primary`: #6366f1 (Indigo)
- `--secondary`: #3b82f6 (Blue)
- `--gradient`: Linear gradient from purple to blue

### Typography
- Font: Inter (Google Fonts)
- Responsive font sizes from xs (0.75rem) to 5xl (3rem)

### Spacing
- 8-point grid system (4px, 8px, 12px, 16px, etc.)

### Shadows
- Multiple shadow levels for depth (sm, md, lg, xl)

## 🛒 Cart Functionality

The cart uses `localStorage` for persistence:

```javascript
// Add item to cart
addToCart(productId, quantity, size, color);

// Get cart contents
getCart();

// Update quantity
updateCartItemQuantity(index, quantity);

// Remove item
removeFromCart(index);

// Get total
getCartTotal();
```

## 📱 Pages

### Home Page (index.html)
- Hero section with gradient background
- Featured products grid (6 items)
- Categories section (4 categories)
- Promotional banner
- Footer with links

### Products Page (products.html)
- Product grid (12 items)
- Category filter dropdown
- Price range filter
- Search functionality
- Results count

### Product Detail (product.html)
- Large product image gallery
- Product information
- Size/color selection (where applicable)
- Quantity selector
- Add to cart button
- Related products

### Cart Page (cart.html)
- List of cart items
- Quantity controls
- Remove item option
- Order summary
- Promo code input
- Checkout button

### Checkout Page (checkout.html)
- Contact information form
- Shipping address form
- Payment information form
- Order summary sidebar
- Place order button

## 🚀 How to Use

1. **Download** the `shop` folder
2. **Open** `index.html` in any web browser
3. **No server required** - it's all static files!

### For Development
If you want to use a local server:

```bash
# Using Python
python -m http.server 8000

# Using Node.js (npx)
npx serve .

# Using PHP
php -S localhost:8000
```

## 🎯 Learning Goals

This project demonstrates:
- Semantic HTML structure
- CSS Grid and Flexbox layouts
- CSS Custom Properties for theming
- Responsive design with media queries
- JavaScript DOM manipulation
- localStorage for data persistence
- Event handling and delegation
- Array methods (map, filter, reduce)

## 🔧 Customization

### Change Colors
Edit the CSS variables in `css/style.css`:

```css
:root {
  --primary: #your-color;
  --secondary: #your-color;
  --gradient: linear-gradient(135deg, #color1, #color2);
}
```

### Add Products
Edit the `products` array in `js/main.js`:

```javascript
const products = [
  {
    id: 13,
    name: 'New Product',
    price: 99.99,
    category: 'Electronics',
    image: 'https://via.placeholder.com/400x400',
    // ... more properties
  }
];
```

### Add Categories
Edit the `categories` array in `js/main.js`:

```javascript
const categories = [
  { name: 'New Category', count: 25, image: '...' }
];
```

## 📄 License

Free to use for personal and commercial projects. No attribution required.

## 🤝 Contributing

Feel free to fork and improve! Some ideas:
- Add user authentication
- Implement real payment processing
- Add product reviews
- Create an admin dashboard
- Add wishlist functionality

---

Built with ❤️ for learning and portfolio purposes.