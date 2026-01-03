/**
 * Pawsome — Main JavaScript
 * Handles global functionality: header, navigation, theme, etc.
 */

document.addEventListener('DOMContentLoaded', () => {
    initHeader();
    initMobileMenu();
    initThemeToggle();
    initNewsletterForm();
    initFeaturedProducts();
    initAnimations();
});

/**
 * Header scroll behavior
 */
function initHeader() {
    const header = document.getElementById('header');
    if (!header) return;

    let lastScroll = 0;

    window.addEventListener('scroll', () => {
        const currentScroll = window.pageYOffset;

        // Add scrolled class for blur effect
        if (currentScroll > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }

        lastScroll = currentScroll;
    });
}

/**
 * Mobile menu toggle
 */
function initMobileMenu() {
    const menuBtn = document.getElementById('mobileMenuBtn');
    const nav = document.getElementById('nav');

    if (!menuBtn || !nav) return;

    menuBtn.addEventListener('click', () => {
        menuBtn.classList.toggle('active');
        nav.classList.toggle('active');
        document.body.style.overflow = nav.classList.contains('active') ? 'hidden' : '';
    });

    // Close menu when clicking a link
    const navLinks = nav.querySelectorAll('.nav-link');
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            menuBtn.classList.remove('active');
            nav.classList.remove('active');
            document.body.style.overflow = '';
        });
    });
}

/**
 * Theme toggle (dark/light mode)
 */
function initThemeToggle() {
    const themeToggle = document.getElementById('themeToggle');
    if (!themeToggle) return;

    // Check for saved preference or system preference
    const savedTheme = localStorage.getItem('pawsome_theme');
    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;

    if (savedTheme === 'dark' || (!savedTheme && prefersDark)) {
        document.documentElement.setAttribute('data-theme', 'dark');
    }

    themeToggle.addEventListener('click', () => {
        const currentTheme = document.documentElement.getAttribute('data-theme');
        const newTheme = currentTheme === 'dark' ? 'light' : 'dark';

        document.documentElement.setAttribute('data-theme', newTheme);
        localStorage.setItem('pawsome_theme', newTheme);
    });
}

/**
 * Newsletter form handling
 */
function initNewsletterForm() {
    const form = document.getElementById('newsletterForm');
    if (!form) return;

    form.addEventListener('submit', (e) => {
        e.preventDefault();

        const btn = form.querySelector('button');
        const input = form.querySelector('input');
        const originalText = btn.textContent;

        btn.textContent = 'Subscribing...';
        btn.disabled = true;

        // Simulate API call
        setTimeout(() => {
            btn.textContent = 'Subscribed!';
            btn.style.background = 'var(--color-forest)';
            input.value = '';

            setTimeout(() => {
                btn.textContent = originalText;
                btn.style.background = '';
                btn.disabled = false;
            }, 3000);
        }, 1500);
    });
}

/**
 * Render featured products on homepage
 */
function initFeaturedProducts() {
    const container = document.getElementById('featuredProducts');
    if (!container || typeof PRODUCTS === 'undefined') return;

    const featuredProducts = PRODUCTS.filter(p => p.featured).slice(0, 4);

    container.innerHTML = featuredProducts.map(product => createProductCard(product)).join('');

    // Add quick add event listeners
    container.querySelectorAll('.quick-add').forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.preventDefault();
            e.stopPropagation();

            const productId = btn.dataset.productId;
            const product = PRODUCTS.find(p => p.id === productId);

            if (product) {
                // Add with default color and size
                Cart.addItem(product, product.colors[0].name, product.sizes[0]);
            }
        });
    });
}

/**
 * Create a product card HTML
 */
function createProductCard(product) {
    const colorsHTML = product.colors.slice(0, 4).map(color =>
        `<span class="color-dot" style="background-color: ${color.value}" title="${color.name}"></span>`
    ).join('');

    const badgeHTML = product.badge
        ? `<span class="product-badge">${product.badge}</span>`
        : '';

    return `
        <a href="product.html?id=${product.id}" class="product-card">
            <div class="product-image">
                <img src="${product.images[0]}" alt="${product.name}" class="main-image">
                ${product.images[1] ? `<img src="${product.images[1]}" alt="${product.name}" class="hover-image">` : ''}
                ${badgeHTML}
                <button class="quick-add" data-product-id="${product.id}">Quick Add</button>
            </div>
            <div class="product-info">
                <h3 class="product-name">${product.name}</h3>
                <p class="product-price">$${product.price}</p>
                <div class="product-colors">${colorsHTML}</div>
            </div>
        </a>
    `;
}

/**
 * Initialize scroll-based animations
 */
function initAnimations() {
    // Intersection Observer for fade-in animations
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animate-in');
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    // Observe elements that should animate
    const animateElements = document.querySelectorAll('.trust-item, .category-card, .product-card, .value-card');
    animateElements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(20px)';
        el.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
        observer.observe(el);
    });

    // Add animation class styles
    const style = document.createElement('style');
    style.textContent = `
        .animate-in {
            opacity: 1 !important;
            transform: translateY(0) !important;
        }
    `;
    document.head.appendChild(style);
}

/**
 * Format price with currency
 */
function formatPrice(price) {
    return new Intl.NumberFormat('en-US', {
        style: 'currency',
        currency: 'USD'
    }).format(price);
}

/**
 * Get URL parameters
 */
function getUrlParams() {
    const params = new URLSearchParams(window.location.search);
    const result = {};
    for (const [key, value] of params) {
        result[key] = value;
    }
    return result;
}
