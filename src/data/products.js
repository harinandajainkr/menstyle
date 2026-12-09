export const CATEGORIES = [
  {
    slug: 'shirts',
    name: 'Shirts',
    image:
      'https://images.unsplash.com/photo-1603252110481-7ba873bf42ab?auto=format&fit=crop&w=900&q=80',
  },
  {
    slug: 't-shirts',
    name: 'T-Shirts',
    image:
      'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=900&q=80',
  },
  {
    slug: 'knitwear',
    name: 'Knitwear',
    image:
      'https://images.unsplash.com/photo-1620799140408-edc6dcb6d633?auto=format&fit=crop&w=900&q=80',
  },
  {
    slug: 'trousers',
    name: 'Trousers',
    image:
      'https://images.unsplash.com/photo-1542272604-787c3835535d?auto=format&fit=crop&w=900&q=80',
  },
  {
    slug: 'outerwear',
    name: 'Outerwear',
    image:
      'https://images.unsplash.com/photo-1520975916090-3105956dac38?auto=format&fit=crop&w=900&q=80',
  },
  {
    slug: 'footwear',
    name: 'Footwear',
    image:
      'https://images.unsplash.com/photo-1549298916-b41d501d3772?auto=format&fit=crop&w=900&q=80',
  },
  {
    slug: 'accessories',
    name: 'Accessories',
    image:
      'https://images.unsplash.com/photo-1524805444758-089113d48a6d?auto=format&fit=crop&w=900&q=80',
  },
]

const image = (id) => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=900&q=80`

export const PRODUCTS = [
  {
    id: 'classic-oxford-shirt',
    name: 'Classic Oxford Shirt',
    category: 'shirts',
    price: 89,
    tag: 'New in',
    featured: true,
    image: image('photo-1596755094514-f87e34085b2c'),
    description:
      'Cut from breathable cotton oxford with a softly structured collar, this shirt moves easily from desk to dinner. A quiet staple that only gets better with wear.',
    details: ['100% long-staple cotton oxford', 'Regular fit with a curved hem', 'Mother-of-pearl buttons', 'Machine wash cold, hang dry'],
  },
  {
    id: 'cotton-poplin-shirt',
    name: 'Cotton Poplin Shirt',
    category: 'shirts',
    price: 79,
    tag: null,
    featured: false,
    image: image('photo-1598033129183-c4f50c736f10'),
    description:
      'A crisp, clean poplin shirt with a semi-cutaway collar and a smooth hand feel. Sharp enough for the office, simple enough for the weekend.',
    details: ['100% two-ply cotton poplin', 'Regular fit, semi-cutaway collar', 'Single-button barrel cuffs', 'Machine wash cold, hang dry'],
  },
  {
    id: 'heavyweight-cotton-tee',
    name: 'Heavyweight Cotton Tee',
    category: 't-shirts',
    price: 39,
    tag: 'Best seller',
    featured: true,
    image: image('photo-1521572163474-6864f9cf17ab'),
    description:
      'A substantial everyday tee in compact cotton jersey. The boxy shape holds its line, the collar keeps its shape, and the fabric only softens with time.',
    details: ['100% compact cotton jersey, 220gsm', 'Boxy fit with dropped shoulder', 'Reinforced ribbed collar', 'Machine wash cold'],
  },
  {
    id: 'boxy-pocket-tee',
    name: 'Boxy Pocket Tee',
    category: 't-shirts',
    price: 45,
    tag: null,
    featured: false,
    image: image('photo-1583743814966-8936f5b7be1a'),
    description:
      'Our signature tee with a single patch pocket and a slightly cropped, boxy silhouette. An uncomplicated layer that works under everything.',
    details: ['100% organic cotton, 200gsm', 'Boxy, slightly cropped fit', 'Patch chest pocket', 'Machine wash cold'],
  },
  {
    id: 'loopback-crewneck',
    name: 'Loopback Crewneck',
    category: 'knitwear',
    price: 95,
    tag: 'New in',
    featured: false,
    image: image('photo-1620799140408-edc6dcb6d633'),
    description:
      'A clean, heavyweight crewneck in loopback cotton. The kind of layer you reach for without thinking — worn alone, or under a coat when the temperature drops.',
    details: ['100% loopback cotton, 380gsm', 'Relaxed fit, ribbed trims', 'Set-in sleeves', 'Machine wash cold, dry flat'],
  },
  {
    id: 'lambswool-crewneck',
    name: 'Lambswool Crewneck',
    category: 'knitwear',
    price: 120,
    tag: 'Limited',
    featured: false,
    image: image('photo-1516762689617-e1cffcef479d'),
    description:
      'A soft lambswool crewneck with a natural, undyed finish. Lightweight enough for layering, warm enough for the cooler months.',
    details: ['100% lambswool', 'Regular fit, ribbed neck and cuffs', 'Fully fashioned shoulders', 'Hand wash cold or dry clean'],
  },
  {
    id: 'utility-cargo-trousers',
    name: 'Utility Cargo Trousers',
    category: 'trousers',
    price: 110,
    tag: null,
    featured: false,
    image: image('photo-1548883354-7622d03aca27'),
    description:
      'A modern take on the cargo trouser in a sturdy cotton twill. Clean lines, considered pockets, and a straight leg that wears well with everything.',
    details: ['100% cotton twill', 'Straight fit, mid rise', 'Bellowed side pockets', 'Machine wash cold, hang dry'],
  },
  {
    id: 'selvedge-denim',
    name: 'Selvedge Denim',
    category: 'trousers',
    price: 130,
    tag: 'Best seller',
    featured: false,
    image: image('photo-1542272604-787c3835535d'),
    description:
      'A straight-leg jean in raw selvedge denim from a family-run mill. Rigid at first, personal after a few months — exactly as denim should be.',
    details: ['100% cotton selvedge denim, 13.5oz', 'Straight fit, mid rise', 'Button fly with copper hardware', 'Wash sparingly, cold'],
  },
  {
    id: 'wool-overcoat',
    name: 'Wool Overcoat',
    category: 'outerwear',
    price: 260,
    tag: 'New in',
    featured: true,
    image: image('photo-1610384104075-e05c8cf200c3'),
    description:
      'A long, clean overcoat in a brushed wool blend. Structured enough for the city, simple enough to wear over anything, every day of the season.',
    details: ['78% wool, 22% polyamide', 'Regular fit, below-knee length', 'Two-button closure, welt pockets', 'Dry clean only'],
  },
  {
    id: 'suede-bomber',
    name: 'Suede Bomber',
    category: 'outerwear',
    price: 220,
    tag: 'Limited',
    featured: false,
    image: image('photo-1617114919297-3c8ddb01f599'),
    description:
      'A minimal bomber in soft suede with a ribbed collar and cuffs. A considered take on a classic that layers cleanly over knitwear.',
    details: ['100% goat suede', 'Regular fit, ribbed trims', 'Two-way zip, interior pocket', 'Professional leather clean only'],
  },
  {
    id: 'minimal-leather-sneakers',
    name: 'Minimal Leather Sneakers',
    category: 'footwear',
    price: 150,
    tag: 'Best seller',
    featured: true,
    image: image('photo-1549298916-b41d501d3772'),
    description:
      'A pared-back leather sneaker with a low profile and a clean toe. Made in Portugal on a cupsole that is comfortable from the first wear.',
    details: ['Full-grain Italian leather upper', 'Natural rubber cupsole', 'Leather lining and insole', 'Wipe clean with a soft cloth'],
  },
  {
    id: 'chelsea-boots',
    name: 'Chelsea Boots',
    category: 'footwear',
    price: 190,
    tag: null,
    featured: false,
    image: image('photo-1531310197839-ccf54634509e'),
    description:
      'A refined Chelsea boot in polished leather with elastic side panels and a stacked leather sole. Dependable in every season.',
    details: ['Full-grain leather upper', 'Elastic side gussets', 'Stacked leather sole', 'Resole by a specialist'],
  },
  {
    id: 'chronograph-watch',
    name: 'Chronograph Watch',
    category: 'accessories',
    price: 210,
    tag: 'New in',
    featured: false,
    image: image('photo-1524805444758-089113d48a6d'),
    description:
      'A restrained chronograph with a brushed steel case and a clean, high-contrast dial. Precision without the noise.',
    details: ['Stainless steel case, 40mm', 'Japanese quartz movement', 'Sapphire crystal', '5 ATM water resistance'],
  },
  {
    id: 'wool-baseball-cap',
    name: 'Wool Baseball Cap',
    category: 'accessories',
    price: 45,
    tag: null,
    featured: false,
    image: image('photo-1588850561407-ed78c282e89b'),
    description:
      'A six-panel cap in brushed wool with a soft, unstructured crown. An understated finish to any everyday look.',
    details: ['100% brushed wool', 'Adjustable leather strap', 'Unstructured crown', 'Spot clean only'],
  },
  {
    id: 'classic-sunglasses',
    name: 'Classic Sunglasses',
    category: 'accessories',
    price: 115,
    tag: null,
    featured: false,
    image: image('photo-1511499767150-a48a237f0083'),
    description:
      'Timeless acetate frames with polarised lenses. Light on the face, serious about glare, and easy to wear with everything.',
    details: ['Italian acetate frame', 'Polarised CR-39 lenses', '100% UVA/UVB protection', 'Includes hard case and cloth'],
  },
]

export const PRODUCT_MAP = Object.fromEntries(PRODUCTS.map((product) => [product.id, product]))

export function getCategory(slug) {
  return CATEGORIES.find((category) => category.slug === slug)
}

export function countByCategory(slug) {
  return PRODUCTS.filter((product) => product.category === slug).length
}
