/**
 * Pawsome — Product Detail Page
 * Handles product display, color/size selection, and add to cart
 */

document.addEventListener('DOMContentLoaded', () => {
    initProductDetail();
});

function initProductDetail() {
    // Get product ID from URL
    const params = new URLSearchParams(window.location.search);
    const productId = params.get('id');

    if (!productId || typeof PRODUCTS === 'undefined') {
        window.location.href = 'shop.html';
        return;
    }

    // Find product
    const product = PRODUCTS.find(p => p.id === productId);
    if (!product) {
        window.location.href = 'shop.html';
        return;
    }

    // State
    let selectedColor = product.colors[0];
    let selectedSize = null;
    let quantity = 1;

    // Render product
    renderProduct();
    renderRelatedProducts();
    initAccordion();

    function renderProduct() {
        // Update page title
        document.title = `${product.name} — Pawsome`;

        // Breadcrumb
        const breadcrumb = document.getElementById('productBreadcrumb');
        if (breadcrumb) breadcrumb.textContent = product.name;

        // Title and price
        const title = document.getElementById('productTitle');
        const price = document.getElementById('productPrice');
        const description = document.getElementById('productDescription');

        if (title) title.textContent = product.name;
        if (price) price.textContent = `$${product.price}`;
        if (description) description.textContent = product.description;

        // Gallery
        renderGallery();

        // Colors
        renderColors();

        // Sizes
        renderSizes();

        // Materials & Features
        renderDetails();

        // Quantity controls
        initQuantityControls();

        // Add to cart button
        initAddToCart();
    }

    function renderGallery() {
        const mainImage = document.getElementById('mainImage');
        const thumbsContainer = document.getElementById('galleryThumbs');

        if (mainImage) {
            mainImage.src = product.images[0];
            mainImage.alt = product.name;
        }

        if (thumbsContainer) {
            thumbsContainer.innerHTML = product.images.map((img, i) => `
                <div class="gallery-thumb ${i === 0 ? 'active' : ''}" data-index="${i}">
                    <img src="${img}" alt="${product.name} - Image ${i + 1}">
                </div>
            `).join('');

            // Thumbnail click handlers
            thumbsContainer.querySelectorAll('.gallery-thumb').forEach(thumb => {
                thumb.addEventListener('click', () => {
                    const index = parseInt(thumb.dataset.index);
                    mainImage.src = product.images[index];

                    // Update active state
                    thumbsContainer.querySelectorAll('.gallery-thumb').forEach(t => t.classList.remove('active'));
                    thumb.classList.add('active');
                });
            });
        }
    }

    function renderColors() {
        const container = document.getElementById('colorSwatches');
        const colorName = document.getElementById('selectedColorName');

        if (!container) return;

        container.innerHTML = product.colors.map((color, i) => `
            <button
                class="color-swatch ${i === 0 ? 'active' : ''}"
                style="background-color: ${color.value}"
                data-color="${color.name}"
                aria-label="${color.name}"
            ></button>
        `).join('');

        if (colorName) colorName.textContent = selectedColor.name;

        // Color click handlers
        container.querySelectorAll('.color-swatch').forEach(swatch => {
            swatch.addEventListener('click', () => {
                const colorName = swatch.dataset.color;
                selectedColor = product.colors.find(c => c.name === colorName);

                // Update active state
                container.querySelectorAll('.color-swatch').forEach(s => s.classList.remove('active'));
                swatch.classList.add('active');

                // Update color name display
                const nameEl = document.getElementById('selectedColorName');
                if (nameEl) nameEl.textContent = selectedColor.name;
            });
        });
    }

    function renderSizes() {
        const container = document.getElementById('sizeButtons');
        const sizeName = document.getElementById('selectedSizeName');

        if (!container) return;

        container.innerHTML = product.sizes.map(size => `
            <button class="size-btn" data-size="${size}">${size}</button>
        `).join('');

        // Size click handlers
        container.querySelectorAll('.size-btn').forEach(btn => {
            btn.addEventListener('click', () => {
                selectedSize = btn.dataset.size;

                // Update active state
                container.querySelectorAll('.size-btn').forEach(b => b.classList.remove('active'));
                btn.classList.add('active');

                // Update size name display
                if (sizeName) sizeName.textContent = selectedSize;
            });
        });
    }

    function renderDetails() {
        const materialsContainer = document.getElementById('materialsContent');
        const featuresContainer = document.getElementById('featuresContent');

        if (materialsContainer && product.materials) {
            materialsContainer.innerHTML = `<ul>${product.materials.map(m => `<li>${m}</li>`).join('')}</ul>`;
        }

        if (featuresContainer && product.features) {
            featuresContainer.innerHTML = `<ul>${product.features.map(f => `<li>${f}</li>`).join('')}</ul>`;
        }
    }

    function initQuantityControls() {
        const qtyInput = document.getElementById('quantity');
        const minusBtn = document.getElementById('qtyMinus');
        const plusBtn = document.getElementById('qtyPlus');

        if (!qtyInput || !minusBtn || !plusBtn) return;

        minusBtn.addEventListener('click', () => {
            if (quantity > 1) {
                quantity--;
                qtyInput.value = quantity;
            }
        });

        plusBtn.addEventListener('click', () => {
            if (quantity < 10) {
                quantity++;
                qtyInput.value = quantity;
            }
        });

        qtyInput.addEventListener('change', () => {
            let val = parseInt(qtyInput.value);
            if (isNaN(val) || val < 1) val = 1;
            if (val > 10) val = 10;
            quantity = val;
            qtyInput.value = quantity;
        });
    }

    function initAddToCart() {
        const addBtn = document.getElementById('addToCartBtn');
        if (!addBtn) return;

        addBtn.addEventListener('click', () => {
            // Validate size selection
            if (!selectedSize) {
                // Highlight size buttons
                const sizeContainer = document.getElementById('sizeButtons');
                if (sizeContainer) {
                    sizeContainer.style.outline = '2px solid #c0392b';
                    sizeContainer.style.outlineOffset = '4px';
                    sizeContainer.scrollIntoView({ behavior: 'smooth', block: 'center' });

                    setTimeout(() => {
                        sizeContainer.style.outline = '';
                        sizeContainer.style.outlineOffset = '';
                    }, 2000);
                }
                return;
            }

            // Add to cart
            Cart.addItem(product, selectedColor.name, selectedSize, quantity);

            // Button feedback
            const originalText = addBtn.textContent;
            addBtn.textContent = 'Added!';
            addBtn.style.background = 'var(--color-forest, #3D5A47)';
            addBtn.disabled = true;

            setTimeout(() => {
                addBtn.textContent = originalText;
                addBtn.style.background = '';
                addBtn.disabled = false;
            }, 2000);
        });
    }

    function renderRelatedProducts() {
        const container = document.getElementById('relatedProducts');
        if (!container) return;

        // Get related products (same category, different product)
        const related = PRODUCTS
            .filter(p => p.category === product.category && p.id !== product.id)
            .slice(0, 4);

        container.innerHTML = related.map(p => createProductCard(p)).join('');

        // Add quick add event listeners
        container.querySelectorAll('.quick-add').forEach(btn => {
            btn.addEventListener('click', (e) => {
                e.preventDefault();
                e.stopPropagation();

                const productId = btn.dataset.productId;
                const prod = PRODUCTS.find(p => p.id === productId);

                if (prod) {
                    Cart.addItem(prod, prod.colors[0].name, prod.sizes[0]);
                }
            });
        });
    }

    function initAccordion() {
        const headers = document.querySelectorAll('.accordion-header');

        headers.forEach(header => {
            header.addEventListener('click', () => {
                const isActive = header.classList.contains('active');
                const content = header.nextElementSibling;

                // Close all
                headers.forEach(h => {
                    h.classList.remove('active');
                    h.nextElementSibling.classList.remove('open');
                });

                // Open clicked if it wasn't active
                if (!isActive) {
                    header.classList.add('active');
                    content.classList.add('open');
                }
            });
        });
    }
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
