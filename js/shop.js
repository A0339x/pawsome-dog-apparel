/**
 * Pawsome — Shop Page
 * Handles product filtering, sorting, and display
 */

document.addEventListener('DOMContentLoaded', () => {
    initShopPage();
});

function initShopPage() {
    const container = document.getElementById('shopProducts');
    if (!container || typeof PRODUCTS === 'undefined') return;

    // Get initial filter from URL
    const params = new URLSearchParams(window.location.search);
    const initialCategory = params.get('category') || 'all';

    // State
    let currentFilter = initialCategory;
    let currentSort = 'featured';

    // Render initial products
    renderProducts();

    // Set initial active filter button
    setActiveFilter(currentFilter);

    // Filter buttons
    const filterBtns = document.querySelectorAll('.filter-btn');
    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            currentFilter = btn.dataset.filter;
            setActiveFilter(currentFilter);
            renderProducts();

            // Update URL
            const url = new URL(window.location);
            if (currentFilter === 'all') {
                url.searchParams.delete('category');
            } else {
                url.searchParams.set('category', currentFilter);
            }
            window.history.replaceState({}, '', url);
        });
    });

    // Sort select
    const sortSelect = document.getElementById('sortSelect');
    if (sortSelect) {
        sortSelect.addEventListener('change', () => {
            currentSort = sortSelect.value;
            renderProducts();
        });
    }

    function setActiveFilter(filter) {
        filterBtns.forEach(btn => {
            btn.classList.toggle('active', btn.dataset.filter === filter);
        });
    }

    function renderProducts() {
        // Filter products
        let filtered = PRODUCTS;
        if (currentFilter !== 'all') {
            filtered = PRODUCTS.filter(p => p.category === currentFilter);
        }

        // Sort products
        filtered = sortProducts(filtered, currentSort);

        // Render
        container.innerHTML = filtered.map(product => createProductCard(product)).join('');

        // Add quick add event listeners
        container.querySelectorAll('.quick-add').forEach(btn => {
            btn.addEventListener('click', (e) => {
                e.preventDefault();
                e.stopPropagation();

                const productId = btn.dataset.productId;
                const product = PRODUCTS.find(p => p.id === productId);

                if (product) {
                    Cart.addItem(product, product.colors[0].name, product.sizes[0]);
                }
            });
        });

        // Animate in
        requestAnimationFrame(() => {
            container.querySelectorAll('.product-card').forEach((card, i) => {
                card.style.opacity = '0';
                card.style.transform = 'translateY(20px)';
                setTimeout(() => {
                    card.style.transition = 'opacity 0.4s ease, transform 0.4s ease';
                    card.style.opacity = '1';
                    card.style.transform = 'translateY(0)';
                }, i * 50);
            });
        });
    }
}

function sortProducts(products, sortBy) {
    const sorted = [...products];

    switch (sortBy) {
        case 'price-low':
            sorted.sort((a, b) => a.price - b.price);
            break;
        case 'price-high':
            sorted.sort((a, b) => b.price - a.price);
            break;
        case 'name':
            sorted.sort((a, b) => a.name.localeCompare(b.name));
            break;
        case 'featured':
        default:
            sorted.sort((a, b) => (b.featured ? 1 : 0) - (a.featured ? 1 : 0));
            break;
    }

    return sorted;
}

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
