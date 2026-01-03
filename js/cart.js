/**
 * Pawsome — Shopping Cart
 * Handles cart functionality including add, remove, and update
 */

const Cart = {
    items: [],

    // Initialize cart from localStorage
    init() {
        const savedCart = localStorage.getItem('pawsome_cart');
        if (savedCart) {
            this.items = JSON.parse(savedCart);
        }
        this.updateUI();
    },

    // Save cart to localStorage
    save() {
        localStorage.setItem('pawsome_cart', JSON.stringify(this.items));
    },

    // Add item to cart
    addItem(product, color, size, quantity = 1) {
        const existingIndex = this.items.findIndex(
            item => item.id === product.id && item.color === color && item.size === size
        );

        if (existingIndex > -1) {
            this.items[existingIndex].quantity += quantity;
        } else {
            this.items.push({
                id: product.id,
                name: product.name,
                price: product.price,
                color: color,
                size: size,
                quantity: quantity,
                image: product.images[0]
            });
        }

        this.save();
        this.updateUI();
        this.showNotification(`${product.name} added to cart`);
    },

    // Remove item from cart
    removeItem(index) {
        this.items.splice(index, 1);
        this.save();
        this.updateUI();
    },

    // Update item quantity
    updateQuantity(index, quantity) {
        if (quantity < 1) {
            this.removeItem(index);
            return;
        }
        this.items[index].quantity = quantity;
        this.save();
        this.updateUI();
    },

    // Calculate subtotal
    getSubtotal() {
        return this.items.reduce((total, item) => total + (item.price * item.quantity), 0);
    },

    // Get total item count
    getItemCount() {
        return this.items.reduce((count, item) => count + item.quantity, 0);
    },

    // Update all cart UI elements
    updateUI() {
        this.updateCartCount();
        this.renderCartItems();
        this.updateCartFooter();
    },

    // Update cart count badge
    updateCartCount() {
        const countElements = document.querySelectorAll('#cartCount');
        const count = this.getItemCount();

        countElements.forEach(el => {
            el.textContent = count;
            if (count > 0) {
                el.classList.add('visible');
            } else {
                el.classList.remove('visible');
            }
        });
    },

    // Render cart items in drawer
    renderCartItems() {
        const cartItemsContainer = document.getElementById('cartItems');
        const cartEmpty = document.getElementById('cartEmpty');
        const cartFooter = document.getElementById('cartFooter');

        if (!cartItemsContainer) return;

        if (this.items.length === 0) {
            cartItemsContainer.innerHTML = '';
            if (cartEmpty) cartEmpty.style.display = 'flex';
            if (cartFooter) cartFooter.classList.remove('visible');
            return;
        }

        if (cartEmpty) cartEmpty.style.display = 'none';
        if (cartFooter) cartFooter.classList.add('visible');

        cartItemsContainer.innerHTML = this.items.map((item, index) => `
            <div class="cart-item">
                <div class="cart-item-image">
                    <img src="${item.image}" alt="${item.name}">
                </div>
                <div class="cart-item-details">
                    <h4>${item.name}</h4>
                    <p>${item.color} / ${item.size}</p>
                    <div class="cart-item-qty">
                        <button onclick="Cart.updateQuantity(${index}, ${item.quantity - 1})">−</button>
                        <span>${item.quantity}</span>
                        <button onclick="Cart.updateQuantity(${index}, ${item.quantity + 1})">+</button>
                    </div>
                    <button class="cart-item-remove" onclick="Cart.removeItem(${index})">Remove</button>
                </div>
                <div class="cart-item-price">$${(item.price * item.quantity).toFixed(2)}</div>
            </div>
        `).join('');
    },

    // Update cart footer with subtotal
    updateCartFooter() {
        const subtotalElement = document.getElementById('cartSubtotal');
        if (subtotalElement) {
            subtotalElement.textContent = `$${this.getSubtotal().toFixed(2)}`;
        }
    },

    // Show notification
    showNotification(message) {
        // Remove existing notification
        const existing = document.querySelector('.cart-notification');
        if (existing) existing.remove();

        // Create notification
        const notification = document.createElement('div');
        notification.className = 'cart-notification';
        notification.innerHTML = `
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <polyline points="20 6 9 17 4 12"></polyline>
            </svg>
            <span>${message}</span>
        `;

        // Add styles
        notification.style.cssText = `
            position: fixed;
            bottom: 24px;
            left: 50%;
            transform: translateX(-50%) translateY(100px);
            background: var(--color-charcoal, #2C2C2C);
            color: white;
            padding: 12px 24px;
            border-radius: 50px;
            display: flex;
            align-items: center;
            gap: 8px;
            font-size: 14px;
            font-weight: 500;
            z-index: 9999;
            transition: transform 0.3s ease;
            box-shadow: 0 10px 40px rgba(0,0,0,0.2);
        `;

        document.body.appendChild(notification);

        // Animate in
        requestAnimationFrame(() => {
            notification.style.transform = 'translateX(-50%) translateY(0)';
        });

        // Animate out
        setTimeout(() => {
            notification.style.transform = 'translateX(-50%) translateY(100px)';
            setTimeout(() => notification.remove(), 300);
        }, 2500);
    },

    // Open cart drawer
    open() {
        const overlay = document.getElementById('cartOverlay');
        const drawer = document.getElementById('cartDrawer');

        if (overlay) overlay.classList.add('active');
        if (drawer) drawer.classList.add('active');
        document.body.style.overflow = 'hidden';
    },

    // Close cart drawer
    close() {
        const overlay = document.getElementById('cartOverlay');
        const drawer = document.getElementById('cartDrawer');

        if (overlay) overlay.classList.remove('active');
        if (drawer) drawer.classList.remove('active');
        document.body.style.overflow = '';
    }
};

// Initialize cart when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
    Cart.init();

    // Cart button click
    const cartBtn = document.getElementById('cartBtn');
    if (cartBtn) {
        cartBtn.addEventListener('click', () => Cart.open());
    }

    // Cart close button
    const cartClose = document.getElementById('cartClose');
    if (cartClose) {
        cartClose.addEventListener('click', () => Cart.close());
    }

    // Cart overlay click
    const cartOverlay = document.getElementById('cartOverlay');
    if (cartOverlay) {
        cartOverlay.addEventListener('click', () => Cart.close());
    }

    // Close cart on escape key
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
            Cart.close();
        }
    });
});
