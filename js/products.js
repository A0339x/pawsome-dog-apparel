/**
 * Pawsome — Product Data
 * Contains all product information for the store
 */

const PRODUCTS = [
    // Dog Coats
    {
        id: 'coat-alpine',
        name: 'Alpine Puffer Coat',
        category: 'coats',
        price: 129,
        description: 'Our flagship winter coat combines premium insulation with a sleek, modern design. Perfect for cold morning walks and snowy adventures.',
        colors: [
            { name: 'Forest Green', value: '#3D5A47' },
            { name: 'Charcoal', value: '#2C2C2C' },
            { name: 'Sand', value: '#C4B7A6' }
        ],
        sizes: ['XS', 'S', 'M', 'L', 'XL', 'XXL'],
        images: [
            'https://images.unsplash.com/photo-1583511655857-d19b40a7a54e?w=600&q=80',
            'https://images.unsplash.com/photo-1587300003388-59208cc962cb?w=600&q=80',
            'https://images.unsplash.com/photo-1517849845537-4d257902454a?w=600&q=80'
        ],
        materials: [
            'Outer: Water-resistant recycled polyester',
            'Insulation: Synthetic down alternative',
            'Lining: Soft fleece interior',
            'Hardware: Brushed nickel zippers and snaps'
        ],
        features: [
            'Water and wind resistant outer shell',
            'Adjustable chest and belly straps',
            'Reflective trim for visibility',
            'Leash hole on back',
            'Machine washable'
        ],
        badge: 'Best Seller',
        featured: true
    },
    {
        id: 'coat-raincoat',
        name: 'City Slicker Raincoat',
        category: 'coats',
        price: 89,
        description: 'A lightweight, fully waterproof raincoat that keeps your pup dry without overheating. Features a detachable hood and belly coverage.',
        colors: [
            { name: 'Navy', value: '#1B365D' },
            { name: 'Yellow', value: '#E8B84A' },
            { name: 'Olive', value: '#5C6B4A' }
        ],
        sizes: ['XS', 'S', 'M', 'L', 'XL'],
        images: [
            'https://images.unsplash.com/photo-1530281700549-e82e7bf110d6?w=600&q=80',
            'https://images.unsplash.com/photo-1548199973-03cce0bbc87b?w=600&q=80',
            'https://images.unsplash.com/photo-1587300003388-59208cc962cb?w=600&q=80'
        ],
        materials: [
            'Outer: 100% waterproof nylon with sealed seams',
            'Lining: Breathable mesh',
            'Hood: Detachable with adjustable fit'
        ],
        features: [
            'Fully waterproof construction',
            'Detachable hood',
            'Extended belly coverage',
            'Quick-dry material',
            'Packable design'
        ],
        badge: null,
        featured: true
    },
    {
        id: 'coat-fleece',
        name: 'Nordic Fleece Jacket',
        category: 'coats',
        price: 79,
        description: 'A cozy fleece jacket perfect for chilly autumn days. Features a high collar and stretchy material for unrestricted movement.',
        colors: [
            { name: 'Heather Gray', value: '#9A9590' },
            { name: 'Rust', value: '#B87951' },
            { name: 'Cream', value: '#E8E2D9' }
        ],
        sizes: ['XS', 'S', 'M', 'L', 'XL', 'XXL'],
        images: [
            'https://images.unsplash.com/photo-1517849845537-4d257902454a?w=600&q=80',
            'https://images.unsplash.com/photo-1583511655857-d19b40a7a54e?w=600&q=80',
            'https://images.unsplash.com/photo-1587300003388-59208cc962cb?w=600&q=80'
        ],
        materials: [
            'Outer: Premium polar fleece',
            'Interior: Brushed fleece lining',
            'Trim: Faux suede accents'
        ],
        features: [
            'Four-way stretch for comfort',
            'High collar for warmth',
            'Easy on/off velcro closure',
            'Machine washable',
            'Pill-resistant fabric'
        ],
        badge: 'New',
        featured: true
    },
    {
        id: 'coat-quilted',
        name: 'Heritage Quilted Vest',
        category: 'coats',
        price: 99,
        description: 'A classic quilted vest inspired by traditional countryside style. Lightweight insulation for transitional weather.',
        colors: [
            { name: 'British Green', value: '#2D4A3E' },
            { name: 'Burgundy', value: '#6B2C3F' },
            { name: 'Navy', value: '#1B365D' }
        ],
        sizes: ['S', 'M', 'L', 'XL'],
        images: [
            'https://images.unsplash.com/photo-1548199973-03cce0bbc87b?w=600&q=80',
            'https://images.unsplash.com/photo-1530281700549-e82e7bf110d6?w=600&q=80',
            'https://images.unsplash.com/photo-1517849845537-4d257902454a?w=600&q=80'
        ],
        materials: [
            'Outer: Waxed cotton shell',
            'Insulation: Recycled polyester fill',
            'Lining: Cotton twill'
        ],
        features: [
            'Classic diamond quilting',
            'Corduroy collar',
            'Brass snap closures',
            'Water-resistant finish',
            'Leash attachment point'
        ],
        badge: null,
        featured: false
    },
    {
        id: 'coat-parka',
        name: 'Expedition Parka',
        category: 'coats',
        price: 149,
        description: 'Our warmest coat for extreme conditions. Features a faux fur-lined hood and extended coverage for maximum protection.',
        colors: [
            { name: 'Black', value: '#1A1A1A' },
            { name: 'Slate', value: '#4A5568' },
            { name: 'Forest', value: '#3D5A47' }
        ],
        sizes: ['M', 'L', 'XL', 'XXL'],
        images: [
            'https://images.unsplash.com/photo-1583511655857-d19b40a7a54e?w=600&q=80',
            'https://images.unsplash.com/photo-1587300003388-59208cc962cb?w=600&q=80',
            'https://images.unsplash.com/photo-1548199973-03cce0bbc87b?w=600&q=80'
        ],
        materials: [
            'Outer: Heavy-duty water-resistant canvas',
            'Insulation: ThermaTech synthetic down',
            'Lining: Sherpa fleece',
            'Trim: Faux fur hood lining'
        ],
        features: [
            'Maximum warmth rating',
            'Faux fur-lined hood',
            'Extended belly and chest coverage',
            'Reinforced snow gaiters',
            'Storm flap over zipper'
        ],
        badge: 'Premium',
        featured: false
    },

    // Dog Collars
    {
        id: 'collar-classic',
        name: 'Classic Leather Collar',
        category: 'collars',
        price: 65,
        description: 'Handcrafted from premium full-grain leather that develops a beautiful patina over time. A timeless essential.',
        colors: [
            { name: 'Tan', value: '#C4956A' },
            { name: 'Black', value: '#1A1A1A' },
            { name: 'Chestnut', value: '#6B3E26' }
        ],
        sizes: ['XS', 'S', 'M', 'L', 'XL'],
        images: [
            'https://images.unsplash.com/photo-1599839575945-a9e5af0c3fa5?w=600&q=80',
            'https://images.unsplash.com/photo-1587300003388-59208cc962cb?w=600&q=80',
            'https://images.unsplash.com/photo-1517849845537-4d257902454a?w=600&q=80'
        ],
        materials: [
            'Full-grain Italian leather',
            'Solid brass hardware',
            'Stitched with waxed thread'
        ],
        features: [
            'Hand-finished edges',
            'Solid brass buckle and D-ring',
            'Develops unique patina',
            'Personalizable with engraving',
            '2-year warranty'
        ],
        badge: 'Best Seller',
        featured: true
    },
    {
        id: 'collar-adventure',
        name: 'Adventure Webbing Collar',
        category: 'collars',
        price: 45,
        description: 'Built for active dogs. Features a quick-release buckle and durable webbing that dries quickly after water adventures.',
        colors: [
            { name: 'Sunset Orange', value: '#E86A33' },
            { name: 'Ocean Blue', value: '#2E6B8A' },
            { name: 'Moss Green', value: '#5C6B4A' }
        ],
        sizes: ['XS', 'S', 'M', 'L', 'XL'],
        images: [
            'https://images.unsplash.com/photo-1530281700549-e82e7bf110d6?w=600&q=80',
            'https://images.unsplash.com/photo-1599839575945-a9e5af0c3fa5?w=600&q=80',
            'https://images.unsplash.com/photo-1548199973-03cce0bbc87b?w=600&q=80'
        ],
        materials: [
            'Recycled nylon webbing',
            'Anodized aluminum hardware',
            'Neoprene padding'
        ],
        features: [
            'Quick-release buckle',
            'Reflective stitching',
            'Waterproof and quick-dry',
            'Padded interior',
            'Odor resistant'
        ],
        badge: null,
        featured: true
    },
    {
        id: 'collar-biothane',
        name: 'Biothane Everyday Collar',
        category: 'collars',
        price: 55,
        description: 'The perfect low-maintenance collar. Biothane has the look of leather but is completely waterproof and easy to clean.',
        colors: [
            { name: 'Copper', value: '#B87951' },
            { name: 'Sage', value: '#9CAF88' },
            { name: 'Slate', value: '#4A5568' }
        ],
        sizes: ['XS', 'S', 'M', 'L', 'XL'],
        images: [
            'https://images.unsplash.com/photo-1517849845537-4d257902454a?w=600&q=80',
            'https://images.unsplash.com/photo-1599839575945-a9e5af0c3fa5?w=600&q=80',
            'https://images.unsplash.com/photo-1587300003388-59208cc962cb?w=600&q=80'
        ],
        materials: [
            'Premium Biothane material',
            'Stainless steel hardware',
            'Rounded edges'
        ],
        features: [
            '100% waterproof',
            'Easy to clean with soap and water',
            'Does not absorb odors',
            'Stain resistant',
            'Vegan-friendly'
        ],
        badge: 'New',
        featured: true
    },
    {
        id: 'collar-hemp',
        name: 'Organic Hemp Collar',
        category: 'collars',
        price: 42,
        description: 'An eco-conscious choice. Made from organic hemp that softens with wear and naturally resists bacteria and odors.',
        colors: [
            { name: 'Natural', value: '#D4C4B0' },
            { name: 'Indigo', value: '#3D4F7C' },
            { name: 'Terracotta', value: '#C66B3D' }
        ],
        sizes: ['S', 'M', 'L'],
        images: [
            'https://images.unsplash.com/photo-1548199973-03cce0bbc87b?w=600&q=80',
            'https://images.unsplash.com/photo-1517849845537-4d257902454a?w=600&q=80',
            'https://images.unsplash.com/photo-1599839575945-a9e5af0c3fa5?w=600&q=80'
        ],
        materials: [
            'Organic hemp fabric',
            'Recycled brass hardware',
            'Natural dyes'
        ],
        features: [
            'Naturally antibacterial',
            'Hypoallergenic',
            'Biodegradable',
            'Softens with each wash',
            'Plastic-free packaging'
        ],
        badge: 'Eco',
        featured: false
    },
    {
        id: 'collar-martingale',
        name: 'Training Martingale Collar',
        category: 'collars',
        price: 58,
        description: 'A gentle training collar that provides control without choking. Ideal for dogs that tend to slip out of regular collars.',
        colors: [
            { name: 'Charcoal', value: '#2C2C2C' },
            { name: 'Burgundy', value: '#6B2C3F' },
            { name: 'Forest', value: '#3D5A47' }
        ],
        sizes: ['S', 'M', 'L', 'XL'],
        images: [
            'https://images.unsplash.com/photo-1583511655857-d19b40a7a54e?w=600&q=80',
            'https://images.unsplash.com/photo-1599839575945-a9e5af0c3fa5?w=600&q=80',
            'https://images.unsplash.com/photo-1530281700549-e82e7bf110d6?w=600&q=80'
        ],
        materials: [
            'Heavy-duty nylon webbing',
            'Welded steel D-rings',
            'Chain martingale loop'
        ],
        features: [
            'No-slip design',
            'Gentle correction',
            'Ideal for sighthounds',
            'Adjustable fit',
            'Quick-release buckle option'
        ],
        badge: null,
        featured: false
    }
];

// Export for use in other files
if (typeof module !== 'undefined' && module.exports) {
    module.exports = PRODUCTS;
}
