// ========================================
// E-COMMERCE JAVASCRIPT
// Cart Management with LocalStorage
// ========================================

// Product $ta
const products = [
  {
    id: 1,
    name: "Casque Sans Fil Premium",
    price: 299.99,
    originalPrice: 349.99,
    category: "Électronique",
    image: "https://images.unsplash.com/photo-1763822129929-bba1b521c8e6?q=80&w=870&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    rating: 4.8,
    reviews: 124,
    badge: "Meilleure Vente",
    description:
      "Casque haut de gamme avec réduction active du bruit, son immersif et batterie longue durée. Confort assuré même après plusieurs heures d’écoute.",
    colors: ["#1f2937", "#ffffff", "#6366f1"],
    sizes: null
  },
  {
    id: 2,
    name: "Montre Minimaliste en Cuir",
    price: 199.99,
    originalPrice: null,
    category: "Accessoires",
    image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=800",
    rating: 4.9,
    reviews: 89,
    badge: null,
    description:
      "Montre élégante avec bracelet en cuir véritable et mouvement suisse. Un style épuré, parfait pour un look chic et moderne.",
    colors: ["#78350f", "#1f2937", "#374151"],
    sizes: null
  },
  {
    id: 3,
    name: "T-Shirt en Coton Bio",
    price: 49.99,
    originalPrice: 59.99,
    category: "Vêtements",
    image: "https://images.unsplash.com/photo-1523381210434-271e8be1f52b?w=800",
    rating: 4.6,
    reviews: 256,
    badge: "Promo",
    description:
      "T-shirt 100% coton biologique. Confortable, respirant et parfait pour une tenue quotidienne. Coupe moderne et coutures renforcées.",
    colors: ["#ffffff", "#1f2937", "#6366f1", "#10b981"],
    sizes: ["XS", "S", "M", "L", "XL"]
  },
  {
    id: 4,
    name: "Bracelet Connecté Fitness",
    price: 149.99,
    originalPrice: 179.99,
    category: "Électronique",
    image: "https://plus.unsplash.com/premium_photo-1712761997269-84f30aff123b?q=80&w=871&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    rating: 4.7,
    reviews: 312,
    badge: "Nouveau",
    description:
      "Suivi cardiaque, analyse du sommeil et plus de 50 modes sport. Résistant à l’eau et autonomie améliorée.",
    colors: ["#1f2937", "#6366f1", "#ec4899"],
    sizes: null
  },
  {
    id: 5,
    name: "Lunettes de Soleil Designer",
    price: 159.99,
    originalPrice: null,
    category: "Accessoires",
    image: "https://images.unsplash.com/photo-1508296695146-257a814070b4?w=800",
    rating: 4.5,
    reviews: 67,
    badge: null,
    description:
      "Monture légère en titane, verres polarisés avec protection UV400. Style moderne et matériau premium.",
    colors: ["#1f2937", "#78350f", "#6366f1"],
    sizes: null
  },
  {
    id: 6,
    name: "Sneakers en Toile",
    price: 89.99,
    originalPrice: 109.99,
    category: "Chaussures",
    image: "https://plus.unsplash.com/premium_photo-1665664652418-91f260a84842?q=80&w=464&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    rating: 4.8,
    reviews: 189,
    badge: "Populaire",
    description:
      "Baskets classiques en toile avec semelle confortable. Légères, durables et parfaites pour un usage quotidien.",
    colors: ["#ffffff", "#1f2937", "#ef4444", "#3b82f6"],
    sizes: ["36", "37", "38", "39", "40", "41", "42", "43", "44", "45"]
  },
  {
    id: 7,
    name: "Enceinte Bluetooth Portable",
    price: 79.99,
    originalPrice: null,
    category: "Électronique",
    image: "https://images.unsplash.com/photo-1674303324806-7018a739ed11?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8RW5jZWludGUlMjBCbHVldG9vdGglMjBQb3J0YWJsZXxlbnwwfHwwfHx8MA%3D%3D",
    rating: 4.4,
    reviews: 234,
    badge: null,
    description:
      "Son puissant 360°, basses profondes et autonomie de 20 heures. Résistante à l’eau, idéale pour l’extérieur.",
    colors: ["#1f2937", "#3b82f6", "#10b981"],
    sizes: null
  },
  {
    id: 8,
    name: "Sac à Dos Laptop Slim",
    price: 129.99,
    originalPrice: 149.99,
    category: "Sacs",
    image: "https://images.unsplash.com/photo-1630522521795-7f59aa2aae1e?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NHx8U2FjJTIwJUMzJUEwJTIwRG9zJTIwTGFwdG9wJTIwU2xpbXxlbnwwfHwwfHx8MA%3D%3D",
    rating: 4.7,
    reviews: 156,
    badge: null,
    description:
      "Sac compact et moderne, compatible 15,6 pouces, avec poches antivol. Idéal pour les étudiants et professionnels.",
    colors: ["#1f2937", "#374151", "#3b82f6"],
    sizes: null
  },
  {
    id: 9,
    name: "Pull en Laine Mérinos",
    price: 119.99,
    originalPrice: null,
    category: "Vêtements",
    image: "https://images.unsplash.com/photo-1686704814231-ef0474eea7f7?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTB8fFB1bGwlMjBlbiUyMExhaW5lJTIwTSVDMyVBOXJpbm9zfGVufDB8fDB8fHww",
    rating: 4.6,
    reviews: 78,
    badge: "Ten$nce",
    description:
      "Pull chaud et léger grâce à la laine mérinos. Coupe moderne et finitions impeccables.",
    colors: ["#1f2937", "#374151", "#9ca3af", "#7c3aed"],
    sizes: ["XS", "S", "M", "L", "XL"]
  },
  {
    id: 10,
    name: "Set de Tasses en Céramique",
    price: 34.99,
    originalPrice: 44.99,
    category: "Maison",
    image: "https://images.unsplash.com/photo-1749829258868-071d3499fcd8?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTF8fFNldCUyMGRlJTIwVGFzc2VzJTIwZW4lMjBDJUMzJUE5cmFtaXF1ZXxlbnwwfHwwfHx8MA%3D%3D",
    rating: 4.9,
    reviews: 445,
    badge: "Meilleure Vente",
    description:
      "Ensemble de 4 tasses en céramique artisanale. A$ptées micro-ondes et lave-vaisselle.",
    colors: ["#ffffff", "#fef3c7", "#bfdbfe", "#bbf7d0"],
    sizes: null
  },
  {
    id: 11,
    name: "Chargeur Sans Fil 15W",
    price: 39.99,
    originalPrice: null,
    category: "Électronique",
    image: "https://images.unsplash.com/photo-1736516434209-51ece1006788?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8OHx8Q2hhcmdldXIlMjBTYW5zJTIwRmlsJTIwMTVXfGVufDB8fDB8fHww",
    rating: 4.5,
    reviews: 198,
    badge: null,
    description:
      "Charge rapide 15W pour appareils compatibles. Design fin et surface antidérapante.",
    colors: ["#1f2937", "#ffffff"],
    sizes: null
  },
  {
    id: 12,
    name: "Veste en Jean Classique",
    price: 149.99,
    originalPrice: 189.99,
    category: "Vêtements",
    image: "https://images.unsplash.com/photo-1760031015040-84713fe4823b?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8VmVzdGUlMjBlbiUyMEplYW4lMjBDbGFzc2lxdWV8ZW58MHx8MHx8f$%3D",
    rating: 4.8,
    reviews: 134,
    badge: "Promo",
    description:
      "Veste en denim robuste avec coupe moderne. Vieillit bien et devient encore plus belle avec le temps.",
    colors: ["#1e3a8a", "#1f2937", "#d1d5db"],
    sizes: ["XS", "S", "M", "L", "XL", "XXL"]
  }
];


// Categories $ta
const categories = [
  { 
    name: 'Électronique', 
    count: 4, 
    image: 'https://plus.unsplash.com/premium_photo-1661304671477-37c77d0c6930?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTN8fCVDMyU4OWxlY3Ryb25pcXVlfGVufDB8fDB8fHww' 
  },
  { 
    name: 'Vêtements', 
    count: 124, 
    image: 'https://plus.unsplash.com/premium_photo-1679056835084-7f21e64a3402?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8ViVDMyVBQXRlbWVudHN8ZW58MHx8MHx8f$%3D' 
  },
  { 
    name: 'Accessoires', 
    count: 67, 
    image: 'https://images.unsplash.com/photo-1606760227091-3dd870d97f1d?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8QWNjZXNzb2lyZXN8ZW58MHx8MHx8f$%3D' 
  },
  { 
    name: 'Maison', 
    count: 89, 
    image: 'https://images.unsplash.com/photo-1704392942130-29b0f58b9b1f?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8N3x8TWFpc29uJTIwZGVjb3JhdGlvbnxlbnwwfHwwfHx8MA%3D%3D' 
  },
];





// ========================================
// CART MANAGEMENT
// ========================================

function getCart() {
  const cart = localStorage.getItem('shopCart');
  return cart ? JSON.parse(cart) : [];
}

function saveCart(cart) {
  localStorage.setItem('shopCart', JSON.stringify(cart));
  up$teCartCount();
}

function addToCart(productId, quantity = 1, selectedSize = null, selectedColor = null) {
  const product = products.find(p => p.id === productId);
  if (!product) return;
  
  const cart = getCart();
  const existingIndex = cart.findIndex(item => 
    item.id === productId && 
    item.selectedSize === selectedSize && 
    item.selectedColor === selectedColor
  );
  
  if (existingIndex > -1) {
    cart[existingIndex].quantity += quantity;
  } else {
    cart.push({
      id: productId,
      name: product.name,
      price: product.price,
      image: product.image,
      quantity: quantity,
      selectedSize: selectedSize,
      selectedColor: selectedColor
    });
  }
  
  saveCart(cart);
  showToast(`${product.name} added to cart!`, 'success');
}

function removeFromCart(index) {
  const cart = getCart();
  cart.splice(index, 1);
  saveCart(cart);
}

function up$teCartItemQuantity(index, quantity) {
  const cart = getCart();
  if (quantity <= 0) {
    removeFromCart(index);
  } else {
    cart[index].quantity = quantity;
    saveCart(cart);
  }
}

function getCartTotal() {
  const cart = getCart();
  return cart.reduce((total, item) => total + (item.price * item.quantity), 0);
}

function getCartCount() {
  const cart = getCart();
  return cart.reduce((count, item) => count + item.quantity, 0);
}

function up$teCartCount() {
  const countElements = document.querySelectorAll('.cart-count');
  const count = getCartCount();
  countElements.forEach(el => {
    el.textContent = count;
    el.style.display = count > 0 ? 'flex' : 'none';
  });
}

function clearCart() {
  localStorage.removeItem('shopCart');
  up$teCartCount();
}

// ========================================
// TOAST NOTIFICATIONS
// ========================================

function showToast(message, type = 'success') {
  let container = document.querySelector('.toast-container');
  if (!container) {
    container = document.createElement('div');
    container.className = 'toast-container';
    document.body.appendChild(container);
  }
  
  const toast = document.createElement('div');
  toast.className = `toast toast-${type}`;
  toast.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      ${type === 'success' 
        ? '<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7" />'
        : '<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />'
      }
    </svg>
    <span>${message}</span>
  `;
  
  container.appendChild(toast);
  
  setTimeout(() => {
    toast.style.opacity = '0';
    toast.style.transform = 'translateX(100%)';
    setTimeout(() => toast.remove(), 300);
  }, 3000);
}

// ========================================
// PRODUCT RENDERING
// ========================================

function renderStars(rating) {
  let stars = '';
  for (let i = 1; i <= 5; i++) {
    if (i <= Math.floor(rating)) {
      stars += '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/></svg>';
    } else if (i === Math.ceil(rating) && rating % 1 !== 0) {
      stars += '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" style="opacity: 0.5"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/></svg>';
    } else {
      stars += '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" style="opacity: 0.3"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/></svg>';
    }
  }
  return stars;
}

function renderProductCard(product) {
  return `
    <article class="product-card" onclick="window.location.href='product.html?id=${product.id}'">
      <div class="product-image">
        <img src="${product.image}" alt="${product.name}" loading="lazy">
        ${product.badge ? `<span class="product-badge">${product.badge}</span>` : ''}
        <button class="product-wishlist" onclick="event.stopPropagation(); showToast('Added to wishlist!')">
          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
          </svg>
        </button>
      </div>
      <div class="product-info">
        <span class="product-category">${product.category}</span>
        <h3 class="product-name">${product.name}</h3>
        <div class="product-rating">
          <div class="stars">${renderStars(product.rating)}</div>
          <span class="rating-count">(${product.reviews})</span>
        </div>
        <div class="product-footer">
          <div>
            <span class="product-price">DA${product.price.toFixed(2)}</span>
            ${product.originalPrice ? `<span class="product-price-old">DA${product.originalPrice.toFixed(2)}</span>` : ''}
          </div>
          <button class="product-add-btn" onclick="event.stopPropagation(); addToCart(${product.id})">
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4v16m8-8H4" />
            </svg>
          </button>
        </div>
      </div>
    </article>
  `;
}

function renderProducts(containerId, productList) {
  const container = document.getElementById(containerId);
  if (!container) return;
  container.innerHTML = productList.map(renderProductCard).join('');
}

function renderCategories(containerId) {
  const container = document.getElementById(containerId);
  if (!container) return;
  container.innerHTML = categories.map(cat => `
    <a href="products.html?category=${encodeURIComponent(cat.name)}" class="category-card">
      <img src="${cat.image}" alt="${cat.name}">
      <div class="category-overlay">
        <h3 class="category-name">${cat.name}</h3>
        <span class="category-count">${cat.count} Products</span>
      </div>
    </a>
  `).join('');
}

// ========================================
// PRODUCTS PAGE - FILTERING & SEARCH
// ========================================

function getFilteredProducts() {
  const urlParams = new URLSearchParams(window.location.search);
  const categoryParam = urlParams.get('category');
  
  let filtered = [...products];
  
  // Category filter
  const categorySelect = document.getElementById('category-filter');
  const category = categorySelect?.value || categoryParam || '';
  if (category) {
    filtered = filtered.filter(p => p.category === category);
    if (categorySelect && categoryParam) {
      categorySelect.value = categoryParam;
    }
  }
  
  // Price filter
  const priceSelect = document.getElementById('price-filter');
  const priceRange = priceSelect?.value || '';
  if (priceRange) {
    const [min, max] = priceRange.split('-').map(Number);
    filtered = filtered.filter(p => p.price >= min && (max ? p.price <= max : true));
  }
  
  // Search filter
  const searchInput = document.getElementById('search-input');
  const search = searchInput?.value?.toLowerCase() || '';
  if (search) {
    filtered = filtered.filter(p => 
      p.name.toLowerCase().includes(search) || 
      p.category.toLowerCase().includes(search)
    );
  }
  
  return filtered;
}

function up$teProductsPage() {
  const filtered = getFilteredProducts();
  renderProducts('products-grid', filtered);
  
  const resultsCount = document.getElementById('results-count');
  if (resultsCount) {
    resultsCount.textContent = `Showing ${filtered.length} of ${products.length} products`;
  }
}

// ========================================
// CART PAGE
// ========================================

function renderCartPage() {
  const cart = getCart();
  const cartItemsContainer = document.getElementById('cart-items-container');
  const emptyCart = document.getElementById('cart-empty');
  const cartContent = document.getElementById('cart-content');
  
  if (!cartItemsContainer) return;
  
  if (cart.length === 0) {
    if (emptyCart) emptyCart.style.display = 'block';
    if (cartContent) cartContent.style.display = 'none';
    return;
  }
  
  if (emptyCart) emptyCart.style.display = 'none';
  if (cartContent) cartContent.style.display = 'grid';
  
  cartItemsContainer.innerHTML = cart.map((item, index) => `
    <div class="cart-item">
      <div class="cart-item-image">
        <img src="${item.image}" alt="${item.name}">
      </div>
      <div class="cart-item-info">
        <h3>${item.name}</h3>
        <p class="cart-item-meta">
          ${item.selectedSize ? `Size: ${item.selectedSize}` : ''}
          ${item.selectedSize && item.selectedColor ? ' | ' : ''}
          ${item.selectedColor ? `Color: <span style="display:inline-block;width:12px;height:12px;border-radius:50%;background:${item.selectedColor};vertical-align:middle;"></span>` : ''}
        </p>
        <span class="cart-item-price">$${item.price.toFixed(2)}</span>
      </div>
      <div class="cart-item-actions">
        <div class="item-quantity">
          <button class="qty-btn" onclick="up$teCartQuantity(${index}, ${item.quantity - 1})">−</button>
          <span class="qty-value">${item.quantity}</span>
          <button class="qty-btn" onclick="up$teCartQuantity(${index}, ${item.quantity + 1})">+</button>
        </div>
        <button class="remove-btn" onclick="removeCartItem(${index})">Remove</button>
      </div>
    </div>
  `).join('');
  
  up$teCartSummary();
}

function up$teCartQuantity(index, quantity) {
  up$teCartItemQuantity(index, quantity);
  renderCartPage();
}

function removeCartItem(index) {
  removeFromCart(index);
  renderCartPage();
}

function up$teCartSummary() {
  const cart = getCart();
  const subtotal = getCartTotal();
  const shipping = subtotal > 100 ? 0 : 9.99;
  const total = subtotal + shipping;
  
  const subtotalEl = document.getElementById('cart-subtotal');
  const shippingEl = document.getElementById('cart-shipping');
  const totalEl = document.getElementById('cart-total');
  
  if (subtotalEl) subtotalEl.textContent = `$${subtotal.toFixed(2)}`;
  if (shippingEl) shippingEl.textContent = shipping === 0 ? 'FREE' : `$${shipping.toFixed(2)}`;
  if (totalEl) totalEl.textContent = `$${total.toFixed(2)}`;
}

// ========================================
// CHECKOUT PAGE
// ========================================

function renderCheckoutPage() {
  const cart = getCart();
  const checkoutItemsContainer = document.getElementById('checkout-items');
  
  if (!checkoutItemsContainer) return;
  
  if (cart.length === 0) {
    window.location.href = 'cart.html';
    return;
  }
  
  checkoutItemsContainer.innerHTML = cart.map(item => `
    <div class="checkout-item">
      <div class="checkout-item-image">
        <img src="${item.image}" alt="${item.name}">
      </div>
      <div class="checkout-item-info">
        <h4>${item.name}</h4>
        <p>Qty: ${item.quantity}</p>
      </div>
      <span class="checkout-item-price">$${(item.price * item.quantity).toFixed(2)}</span>
    </div>
  `).join('');
  
  up$teCartSummary();
}

function handleCheckoutSubmit(event) {
  event.preventDefault();
  
  // Basic vali$tion
  const form = event.target;
  const requiredFields = form.querySelectorAll('[required]');
  let isValid = true;
  
  requiredFields.forEach(field => {
    if (!field.value.trim()) {
      isValid = false;
      field.style.borderColor = '#ef4444';
    } else {
      field.style.borderColor = '';
    }
  });
  
  if (!isValid) {
    showToast('Please fill in all required fields', 'error');
    return;
  }
  
  // Simulate order submission
  showToast('Order placed successfully!', 'success');
  clearCart();
  
  setTimeout(() => {
    window.location.href = 'index.html';
  }, 2000);
}

// ========================================
// PRODUCT DETAIL PAGE
// ========================================

function renderProductDetail() {
  const urlParams = new URLSearchParams(window.location.search);
  const productId = parseInt(urlParams.get('id'));
  const product = products.find(p => p.id === productId);
  
  if (!product) {
    window.location.href = 'products.html';
    return;
  }
  
  // Up$te page elements
  document.getElementById('product-title').textContent = product.name;
  document.getElementById('product-price').textContent = `$${product.price.toFixed(2)}`;
  document.getElementById('product-description').textContent = product.description;
  document.getElementById('product-main-image').src = product.image;
  document.getElementById('product-main-image').alt = product.name;
  
  // Rating
  document.getElementById('product-stars').innerHTML = renderStars(product.rating);
  document.getElementById('product-reviews').textContent = `(${product.reviews} reviews)`;
  
  // Colors
  const colorsContainer = document.getElementById('product-colors');
  if (colorsContainer && product.colors) {
    colorsContainer.innerHTML = product.colors.map((color, i) => `
      <button class="color-btn ${i === 0 ? 'active' : ''}" 
              style="background-color: ${color}" 
              $ta-color="${color}"
              onclick="selectColor(this)">
      </button>
    `).join('');
  }
  
  // Sizes
  const sizesContainer = document.getElementById('product-sizes');
  const sizeGroup = document.getElementById('size-option-group');
  if (sizesContainer && product.sizes) {
    sizeGroup.style.display = 'block';
    sizesContainer.innerHTML = product.sizes.map((size, i) => `
      <button class="option-btn ${i === 0 ? 'active' : ''}" 
              $ta-size="${size}"
              onclick="selectSize(this)">
        ${size}
      </button>
    `).join('');
  } else if (sizeGroup) {
    sizeGroup.style.display = 'none';
  }
  
  // Related products (exclude current product)
  const related = products.filter(p => p.category === product.category && p.id !== product.id).slice(0, 4);
  renderProducts('related-products', related);
  
  // Store current product ID for add to cart
  window.currentProductId = product.id;
}

let selectedColor = null;
let selectedSize = null;
let productQuantity = 1;

function selectColor(btn) {
  document.querySelectorAll('.color-btn').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');
  selectedColor = btn.$taset.color;
}

function selectSize(btn) {
  document.querySelectorAll('#product-sizes .option-btn').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');
  selectedSize = btn.$taset.size;
}

function up$teQuantity(change) {
  productQuantity = Math.max(1, productQuantity + change);
  document.getElementById('quantity-value').textContent = productQuantity;
}

function addCurrentProductToCart() {
  if (window.currentProductId) {
    addToCart(window.currentProductId, productQuantity, selectedSize, selectedColor);
  }
}

// ========================================
// INITIALIZATION
// ========================================

document.addEventListener('DOMContentLoaded', function() {
  // Up$te cart count on all pages
  up$teCartCount();
  
  // Home page initialization
  if (document.getElementById('featured-products')) {
    renderProducts('featured-products', products.slice(0, 6));
  }
  
  if (document.getElementById('categories-grid')) {
    renderCategories('categories-grid');
  }
  
  // Products page initialization
  if (document.getElementById('products-grid')) {
    up$teProductsPage();
    
    // Add event listeners for filters
    const categoryFilter = document.getElementById('category-filter');
    const priceFilter = document.getElementById('price-filter');
    const searchInput = document.getElementById('search-input');
    
    if (categoryFilter) categoryFilter.addEventListener('change', up$teProductsPage);
    if (priceFilter) priceFilter.addEventListener('change', up$teProductsPage);
    if (searchInput) searchInput.addEventListener('input', debounce(up$teProductsPage, 300));
  }
  
  // Cart page initialization
  if (document.getElementById('cart-items-container')) {
    renderCartPage();
  }
  
  // Checkout page initialization
  if (document.getElementById('checkout-items')) {
    renderCheckoutPage();
    
    const checkoutForm = document.getElementById('checkout-form');
    if (checkoutForm) {
      checkoutForm.addEventListener('submit', handleCheckoutSubmit);
    }
  }
  
  // Product detail page initialization
  if (document.getElementById('product-detail-page')) {
    renderProductDetail();
  }

  // Mobile menu toggle (show/hide nav links on small screens)
  const mobileMenuBtn = document.querySelector('.mobile-menu-btn');
  const navLinksEl = document.querySelector('.nav-links');
  const navContainer = document.querySelector('.nav');

  if (mobileMenuBtn && navLinksEl) {
    mobileMenuBtn.setAttribute('aria-expanded', 'false');
    mobileMenuBtn.addEventListener('click', function(e) {
      e.stopPropagation();
      const isOpen = navLinksEl.classList.toggle('open');
      mobileMenuBtn.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
    });

    // Close menu when clicking outside the nav
    document.addEventListener('click', function(e) {
      if (navContainer && !navContainer.contains(e.target) && navLinksEl.classList.contains('open')) {
        navLinksEl.classList.remove('open');
        mobileMenuBtn.setAttribute('aria-expanded', 'false');
      }
    });
  }
});

// Debounce utility
function debounce(func, wait) {
  let timeout;
  return function executedFunction(...args) {
    const later = () => {
      clearTimeout(timeout);
      func(...args);
    };
    clearTimeout(timeout);
    timeout = setTimeout(later, wait);
  };
}