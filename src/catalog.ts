export type Product = {
  id: string
  name: string
  category: string
  color: string
  price: number
  original?: number
  description: string
}

export const looks: Product[] = [
  {
    id: 'look-1',
    name: 'Chaotic Star Cargo Set',
    color: 'Navy / Sand',
    category: 'Sets',
    price: 3299,
    description:
      'An oversized navy tee paired with relaxed star-print cargos in soft cotton twill.',
  },
  {
    id: 'look-2',
    name: 'Unbroken Relaxed Tee',
    color: 'Forest',
    category: 'T-Shirts',
    price: 1399,
    description:
      'A loose cotton jersey tee with a wide neckline, dropped shoulders and a faded varsity print.',
  },
  {
    id: 'look-3',
    name: 'Ink Linen Shirt',
    color: 'Ink',
    category: 'Shirts',
    price: 1999,
    description:
      'A breathable linen blend with a soft collar and an easy, straight cut through the body.',
  },
  {
    id: 'look-4',
    name: 'Unbroken Stripe Tee',
    color: 'Berry / Pink',
    category: 'T-Shirts',
    price: 1499,
    description:
      'A boxy striped tee in substantial cotton jersey with a vintage crest across the chest.',
  },
  {
    id: 'look-5',
    name: 'Midnight Cami Set',
    color: 'Black',
    category: 'Sets',
    price: 3499,
    description:
      'A ribbed cami, fluid overshirt and belted wide-leg trousers in tonal black.',
  },
  {
    id: 'look-6',
    name: 'Chaotic Zip Hoodie',
    color: 'Burgundy',
    category: 'Jackets',
    price: 2499,
    description:
      'A brushed fleece zip-up with a deep hood, graphic sleeves and a relaxed fit.',
  },
]
const latest: Product[] = [
  {
    id: 'fresh-0',
    name: 'Boxy Washed Tee',
    color: 'Charcoal',
    category: 'T-Shirts',
    price: 1199,
    description:
      'Soft washed jersey with a broad shoulder and a roomy box cut.',
  },
  {
    id: 'fresh-1',
    name: 'Cropped Field Jacket',
    color: 'Olive',
    category: 'Jackets',
    price: 2899,
    description: 'A cropped cotton twill layer with large flap pockets.',
  },
  {
    id: 'fresh-2',
    name: 'Wide Leg Jeans',
    color: 'Black',
    category: 'Bottoms',
    price: 2399,
    description: 'Washed denim with a generous leg and relaxed hem.',
  },
  {
    id: 'fresh-3',
    name: 'Cable Knit Polo',
    color: 'Ivory',
    category: 'T-Shirts',
    price: 1799,
    description: 'Textured knit with an open collar and ribbed edges.',
  },
  {
    id: 'fresh-4',
    name: 'Oversized Poplin Shirt',
    color: 'Sky Blue',
    category: 'Shirts',
    price: 1599,
    description: 'Light cotton poplin with dropped shoulders and a long hem.',
  },
  {
    id: 'fresh-5',
    name: 'Faded Pullover Hoodie',
    color: 'Sage',
    category: 'Jackets',
    price: 2099,
    description:
      'A soft fleece pullover with ribbed cuffs and a roomy front pocket.',
  },
  {
    id: 'fresh-6',
    name: 'Court 02 Low',
    color: 'Cobalt / Ivory',
    category: 'Sneakers',
    price: 3999,
    description:
      'A padded court sneaker with bold blue overlays and a perforated toe.',
  },
  {
    id: 'fresh-7',
    name: 'Grind Skate Low',
    color: 'Black / Gum',
    category: 'Sneakers',
    price: 3799,
    description: 'Low suede upper on a flexible gum outsole.',
  },
  {
    id: 'fresh-8',
    name: 'Cloud Runner',
    color: 'Rose / Cream',
    category: 'Sneakers',
    price: 4499,
    description: 'Layered mesh panels and a lightweight sculpted sole.',
  },
  {
    id: 'fresh-9',
    name: 'Studio Quarter Zip',
    color: 'Burgundy',
    category: 'Jackets',
    price: 1999,
    description: 'Brushed cotton with a stand collar and metal zip.',
  },
  {
    id: 'fresh-10',
    name: 'Relaxed Blazer',
    color: 'Sand',
    category: 'Jackets',
    price: 3599,
    description:
      'An easy tailored layer with soft shoulders and roomy pockets.',
  },
  {
    id: 'fresh-11',
    name: 'Utility Cargo Pants',
    color: 'Stone',
    category: 'Bottoms',
    price: 2499,
    description: 'A wide leg with deep side pockets and articulated knees.',
  },
  {
    id: 'portrait-0',
    name: 'Apex Racing Jacket',
    color: 'Vintage Red',
    category: 'Jackets',
    price: 3899,
    description:
      'A weathered racing jacket with contrast stripes and a gathered hem.',
  },
  {
    id: 'portrait-1',
    name: 'Campus Varsity Jacket',
    color: 'Navy / Ivory',
    category: 'Jackets',
    price: 3299,
    description:
      'A two-tone varsity jacket with snap buttons and striped ribbing.',
  },
]
export const products: Product[] = [
  {
    id: 'studio-0',
    name: 'Garage Utility Jacket',
    category: 'Jackets',
    color: 'Tobacco',
    price: 3299,
    description:
      'Heavy cotton canvas with a washed finish, a boxy cut and two oversized patch pockets. Layer it over a tee.',
  },
  {
    id: 'studio-1',
    name: 'Club Stripe Polo',
    category: 'T-Shirts',
    color: 'Navy / Ecru',
    price: 1599,
    description:
      'A relaxed rugby silhouette in heavyweight cotton jersey, finished with a contrasting collar and broad stripes.',
  },
  {
    id: 'studio-2',
    name: 'Orbit 01 Low',
    category: 'Sneakers',
    color: 'Cherry / Cream',
    price: 4299,
    description:
      'A court-inspired low-top with contrast panels, cushioned lining and a grippy gum sole.',
  },
  {
    id: 'studio-3',
    name: 'Field Cargo Pants',
    category: 'Bottoms',
    color: 'Olive',
    price: 2299,
    original: 2899,
    description:
      'Roomy cotton ripstop trousers with utility pockets, articulated knees and adjustable hems.',
  },
  {
    id: 'studio-4',
    name: 'Coast Linen Shirt',
    category: 'Shirts',
    color: 'Sky Blue',
    price: 1799,
    description:
      'An airy linen blend with an open camp collar, single pocket and an easy straight hem.',
  },
  {
    id: 'studio-5',
    name: 'Varsity Oversized Tee',
    category: 'T-Shirts',
    color: 'Pine',
    price: 999,
    original: 1299,
    description:
      'A garment-washed cotton jersey crew neck with a dropped shoulder and varsity chest emblem.',
  },
  {
    id: 'edit-0',
    name: 'Riviera Stripe Shirt',
    category: 'Shirts',
    color: 'Sand / Cocoa',
    price: 1899,
    description:
      'An open collar and wide-cut sleeves give this striped cotton shirt an easy drape.',
  },
  {
    id: 'edit-1',
    name: 'Circuit Graphic Tee',
    category: 'T-Shirts',
    color: 'Washed Black',
    price: 1399,
    description:
      'A vintage motorsport back print on an oversized, pigment-washed cotton tee.',
  },
  {
    id: 'edit-2',
    name: 'Loose Fit Jeans',
    category: 'Bottoms',
    color: 'Vintage Blue',
    price: 2199,
    original: 2699,
    description:
      'Mid-rise cotton denim with a loose leg, classic five-pocket construction and a faded blue wash.',
  },
  {
    id: 'edit-3',
    name: 'Orbit 01 Low',
    category: 'Sneakers',
    color: 'Forest / Cream',
    price: 4299,
    description:
      'A low-profile court sneaker with suede detailing, a cushioned footbed and a gum rubber outsole.',
  },
  {
    id: 'core-0',
    name: 'Open Knit Shirt',
    category: 'Shirts',
    color: 'Cocoa',
    price: 2199,
    description:
      'An open cotton knit, short sleeves and a camp collar. Wear it buttoned or layered over a tank.',
  },
  {
    id: 'core-1',
    name: 'Pleated Wide Trousers',
    category: 'Bottoms',
    color: 'Ecru',
    price: 2399,
    description:
      'A high waist and crisp front pleats open into wide legs in soft cotton twill.',
  },
  {
    id: 'core-2',
    name: 'Halo Box Tee',
    category: 'T-Shirts',
    color: 'Brick',
    price: 1199,
    original: 1499,
    description:
      'Washed cotton jersey with a soft ribbed neckline and a clean screen print at the chest.',
  },
  {
    id: 'core-3',
    name: 'Relay Runner',
    category: 'Sneakers',
    color: 'Ink / Silver',
    price: 4699,
    description:
      'A layered mesh upper, sculpted suede panels and a cushioned midsole in a retro running silhouette.',
  },
  {
    id: 'core-4',
    name: 'Transit Zip Jacket',
    category: 'Jackets',
    color: 'Black',
    price: 3499,
    description:
      'A cropped cotton jacket with a point collar, two-way zip, elastic hem and roomy side pockets.',
  },
  {
    id: 'core-5',
    name: 'Check Overshirt',
    category: 'Shirts',
    color: 'Cream / Charcoal',
    price: 1799,
    original: 2199,
    description:
      'Soft brushed cotton checks with two chest pockets and room through the shoulders for layering.',
  },
  ...latest,
  ...looks,
]

export const categories = ['Shirts', 'T-Shirts', 'Bottoms', 'Sneakers']
export const clothing = [...categories.slice(0, 3), 'Jackets', 'Sets']
export const collections = [
  'Streetwear',
  'Off Duty',
  'Coastline',
  'Best Sellers',
]
export const sections = [
  'Shop All',
  'New Arrivals',
  'Clothing',
  ...clothing,
  'Sneakers',
  ...collections,
  'Sale',
]
export const campaigns = [
  {
    title: 'Off Duty',
    image: 'hero',
    label: 'New Drop',
    issue: 'Vol. 01',
    action: 'Shop the drop',
    section: 'Off Duty',
    item: 'studio-0',
  },
  {
    title: 'Orbit 01',
    image: 'low',
    label: 'Footwear',
    issue: 'Series 01',
    action: 'Shop sneakers',
    section: 'Sneakers',
    item: 'edit-3',
  },
  {
    title: 'Coastline',
    image: 'coast',
    label: 'Resort Edit',
    issue: 'Vol. 02',
    action: 'Shop the edit',
    section: 'Coastline',
    item: 'studio-4',
  },
]
const edits: Record<string, string[]> = {
  Streetwear: looks.map((p) => p.id),
  'New Arrivals': [
    'portrait-0',
    'fresh-1',
    'fresh-6',
    'portrait-1',
    ...latest
      .slice(0, 12)
      .filter((p) => !['fresh-1', 'fresh-6'].includes(p.id))
      .map((p) => p.id),
    ...products.slice(0, 6).map((p) => p.id),
  ],
  'Off Duty': [
    'studio-0',
    'edit-2',
    'edit-3',
    'edit-1',
    'studio-3',
    'studio-1',
    'core-4',
    'core-5',
  ],
  Coastline: ['studio-4', 'edit-0', 'core-1', 'edit-3', 'core-0'],
  'Best Sellers': [
    'core-0',
    'core-1',
    'core-2',
    'core-3',
    'edit-1',
    'edit-3',
    'edit-0',
    'edit-2',
  ],
}
export const findProduct = (id: string) => products.find((p) => p.id === id)!
// Standalone downloads supply their own embedded media.
declare global {
  interface Window {
    vyraMedia?: Record<string, string>
  }
}
export const media = (path: string) => window.vyraMedia?.[path] ?? path
export const photo = (id: string) => media('/images/' + id + '.webp')
export const price = (amount: number) => '₹' + amount.toLocaleString('en-IN')
export function catalog(section: string) {
  if (section === 'Shop All') return products
  if (section === 'Sale') return products.filter((p) => p.original)
  if (section === 'Clothing')
    return products.filter((p) => p.category !== 'Sneakers')
  if (edits[section]) return edits[section].map(findProduct)
  return products.filter((p) => p.category === section)
}
export function sizing(p: Product) {
  if (p.category === 'Sneakers')
    return {
      sizes: ['6', '7', '8', '9', '10', '11'],
      label: 'UK size',
      measure: 'Foot length (cm)',
      values: [25, 26, 27, 28, 29, 30],
    }
  if (p.category === 'Bottoms')
    return {
      sizes: ['28', '30', '32', '34', '36', '38'],
      label: 'Waist (in)',
      measure: 'Waist (cm)',
      values: [71, 76, 81, 86, 91, 97],
    }
  return {
    sizes: ['XS', 'S', 'M', 'L', 'XL', 'XXL'],
    label: 'Size',
    measure: 'Chest (in)',
    values: [34, 36, 38, 40, 42, 44],
  }
}
