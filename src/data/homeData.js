import { catalogProducts } from './catalogData'

export const announcements = [
  'The Holiday Shop — Up to 30% OFF Seasonal Favorites',
  '30 Day Happiness Guarantee on Every Live Plant',
  'Free Holiday Tote Bag on Orders $75+',
]

export const navItems = [
  { id: 'holiday', label: 'HOLIDAY', highlight: true, hasMenu: true },
  { id: 'plants', label: 'SHOP PLANTS', highlight: false, hasMenu: true },
  { id: 'gifts', label: 'GIFTS', highlight: false, hasMenu: true },
  { id: 'subscriptions', label: 'SUBSCRIPTIONS', highlight: false, hasMenu: true },
  { id: 'corporate', label: 'CORPORATE GIFTING', highlight: false, hasMenu: false },
  { id: 'garden-club', label: 'GARDEN CLUB', highlight: false, hasMenu: false },
]

export const megaMenuByTab = {
  holiday: {
    columns: [
      {
        heading: 'HOLIDAY FAVORITES',
        links: ['All Holiday Plants', 'Poinsettia Collection', 'Norfolk Island Pines', 'Winter Wreaths'],
      },
      {
        heading: 'SHOP BY BUDGET',
        links: ['Gifts Under $50', 'Gifts Under $75', 'Luxe Statement Trees', 'Stocking Stuffers'],
      },
      {
        heading: 'GIFT READY',
        links: ['Personalized Pots', 'Festive Gift Bundles', 'Holiday Subscriptions'],
      },
    ],
    tiles: [
      { title: 'Holiday Shop', art: 'poinsettia', badge: 'Up to 30% OFF' },
      { title: 'Mini Evergreen Pines', art: 'pine', badge: 'New this year!' },
      { title: 'Personalized Gifts', art: 'gift-box', badge: 'Engraved Pots' },
      { title: 'Shop All Holiday', art: 'orchid', badge: null },
    ],
  },
  plants: {
    columns: [
      {
        heading: 'SHOP BY NEED',
        links: ['Pet Friendly Plants', 'Easy Care Beginners', 'Low Light Tolerant', 'Air Purifying'],
      },
      {
        heading: 'SHOP BY ROOM',
        links: ['Living Room Trees', 'Desk & Tabletop', 'Bedroom Calm', 'Bright Patio & Porch'],
      },
      {
        heading: 'SHOP BY TYPE',
        links: ['Monstera & Philodendron', 'Orchids', 'Snake Plants', 'Ficus & Olive Trees', 'Succulents'],
      },
    ],
    tiles: [
      { title: 'Best Sellers', art: 'monstera', badge: null },
      { title: 'New Arrivals', art: 'bromeliad', badge: null },
      { title: 'Pet Friendly Plants', art: 'orchid', badge: null },
      { title: 'Shop All Plants', art: 'ficus', badge: null },
    ],
  },
  gifts: {
    columns: [
      {
        heading: 'OCCASIONS',
        links: ['Housewarming', 'Birthday', 'Thank You', 'Sympathy & Thinking of You'],
      },
      {
        heading: 'PERSONALIZATION',
        links: ['Custom Engraved Planters', 'Photo Gift Notes', 'Eco-Wrapped Bundles'],
      },
      {
        heading: 'POPULAR PICKS',
        links: ['Gifting Favorites', 'Orchid Keepsakes', 'Easy Care Trio'],
      },
    ],
    tiles: [
      { title: 'Gifting Favorites', art: 'orchid', badge: null },
      { title: 'Personalized Planters', art: 'gift-box', badge: null },
      { title: 'Succulent Sets', art: 'succulent', badge: null },
      { title: 'Gift Subscriptions', art: 'unboxing', badge: null },
    ],
  },
  subscriptions: {
    columns: [
      {
        heading: 'PLANT CLUBS',
        links: ['Easy Care Monthly', 'Pet Friendly Monthly', 'Rare Collector Club'],
      },
      {
        heading: 'GIFT SUBSCRIPTIONS',
        links: ['3-Month Plant Gift', '6-Month Plant Gift', '12-Month Plant Gift'],
      },
      {
        heading: 'HOW IT WORKS',
        links: ['Nursery Direct Delivery', '30-Day Guarantee', 'Manage Subscription'],
      },
    ],
    tiles: [
      { title: 'Monthly Plant Club', art: 'unboxing', badge: 'Save 15%' },
      { title: 'Pet Safe Club', art: 'calathea', badge: null },
      { title: 'Gift 3 Months', art: 'gift-box', badge: null },
      { title: 'Care Accessories', art: 'airplant', badge: null },
    ],
  },
}

export const heroSlides = [
  {
    id: 'holiday-shop',
    eyebrow: 'UP TO 30% OFF',
    title: 'The Holiday Shop',
    subtitle: 'Festive living greens, poinsettias & personalized planters delivered nursery-fresh.',
    ctaLabel: 'Shop Holiday',
    ctaVariant: 'berry',
    secondaryLabel: null,
    art: 'hero-holiday',
    bgTone: 'from-[#283526] via-[#343f32] to-[#4a3531]',
  },
  {
    id: 'bring-life',
    eyebrow: 'NURSERY TO DOORSTEP',
    title: 'Bring life to your space',
    subtitle: 'Hand-selected indoor trees, pet-safe favorites, and heirloom ceramic pots.',
    ctaLabel: 'Shop All Plants',
    ctaVariant: 'terracotta',
    secondaryLabel: 'Shop Gifts',
    art: 'hero-living',
    bgTone: 'from-[#343f32] via-[#455140] to-[#6a724d]',
  },
]

export const trustItems = [
  { id: 'nursery', title: 'Shipped Direct from the Nursery', icon: 'truck' },
  { id: 'guarantee', title: '30 Day Happiness Guarantee', icon: 'shield' },
  { id: 'support', title: 'Expert Customer Support', icon: 'chat' },
  { id: 'care', title: 'Care Instructions Provided', icon: 'leaf' },
]

export const collectionCategories = [
  { id: 'best-sellers', label: 'Best Sellers', art: 'monstera' },
  { id: 'gifting', label: 'Gifting Favorites', art: 'orchid' },
  { id: 'personalized', label: 'Personalized Gifts', art: 'gift-box' },
  { id: 'pet-friendly', label: 'Pet Friendly', art: 'calathea' },
  { id: 'easy-care', label: 'Easy Care', art: 'snake' },
  { id: 'holiday', label: 'Holiday', art: 'poinsettia' },
]

export const plantTypeCategories = [
  { id: 'orchids', label: 'Orchids', art: 'orchid' },
  { id: 'snake-plants', label: 'Snake Plants', art: 'snake' },
  { id: 'bromeliads', label: 'Bromeliads', art: 'bromeliad' },
  { id: 'air-plants', label: 'Air Plants', art: 'airplant' },
  { id: 'ficus', label: 'Ficus', art: 'ficus' },
  { id: 'succulents', label: 'Succulents', art: 'succulent' },
]

export const bestSellers = catalogProducts.filter((p) => p.homeGroup === 'bestSellers')

export const newArrivals = catalogProducts.filter((p) => p.homeGroup === 'newArrivals')

export const personalizedGifts = catalogProducts.filter((p) => p.homeGroup === 'personalizedGifts')

export const splitBanners = {
  personalized: {
    eyebrow: 'THOUGHTFUL & TIMELESS',
    title: 'Personalized Gifts',
    body: 'Custom-engraved ceramic planters and hand-written botanical gift notes that turn every plant into a lasting keepsake.',
    ctaLabel: 'Shop Personalized',
    art: 'gift-box',
    reverse: false,
  },
  subscription: {
    eyebrow: 'GIFT THAT KEEPS GROWING',
    title: 'Gift Plant Subscription',
    body: 'Surprise someone special with a curated, nursery-fresh plant arriving in our signature eco-friendly box each month.',
    ctaLabel: 'Explore Subscriptions',
    art: 'unboxing',
    reverse: true,
  },
}

export const pressNames = [
  { name: 'The Spruce', style: 'font-serif italic tracking-tight text-lg' },
  { name: 'BuzzFeed', style: 'font-sans font-bold tracking-tight text-lg' },
  { name: "Men's Journal", style: 'font-display font-semibold tracking-wider text-base uppercase' },
  { name: 'mindbodygreen', style: 'font-sans font-light tracking-wide text-base' },
  { name: 'Martha Stewart', style: 'font-display tracking-widest text-sm uppercase' },
  { name: 'Who What Wear', style: 'font-sans font-semibold tracking-[0.16em] text-xs uppercase' },
]

export const inspireHotspots = [
  {
    id: 'spot-monstera',
    x: 24,
    y: 44,
    label: 'Floor Corner — Monstera Deliciosa',
    product: bestSellers[0],
  },
  {
    id: 'spot-orchid',
    x: 56,
    y: 56,
    label: 'Coffee Table — White Waterfall Orchid',
    product: bestSellers[2],
  },
  {
    id: 'spot-snake',
    x: 78,
    y: 34,
    label: 'Console Shelf — Laurentii Snake Plant',
    product: bestSellers[1],
  },
]

export const dualPromos = [
  {
    id: 'indoor',
    title: 'Indoor Plants',
    subtitle: 'Lush greenery tailored for cozy living spaces and home offices.',
    ctaLabel: 'Shop Indoor',
    bgClass: 'bg-forest text-cream',
    btnClass: 'bg-terracotta hover:bg-terracotta-dark text-cream',
    art: 'monstera',
  },
  {
    id: 'patio',
    title: 'Patio Plants',
    subtitle: 'Sun-loving architectural plants ready for porches and sunny balconies.',
    ctaLabel: 'Shop Patio',
    bgClass: 'bg-olive text-white',
    btnClass: 'bg-cream hover:bg-sand text-forest',
    art: 'patio',
  },
]

export const testimonials = [
  {
    id: 't1',
    quote:
      'My Monstera arrived wrapped like royalty—not a single bruised leaf, and the soil was still lightly damp from the nursery.',
    author: 'Hannah M.',
    location: 'Austin, TX',
    plant: 'Monstera Deliciosa',
    rating: 5,
  },
  {
    id: 't2',
    quote:
      'Sent a personalized White Orchid to my mom for the holidays. The engraved pot looked boutique-grade and made her entire week.',
    author: 'Daniel K.',
    location: 'Seattle, WA',
    plant: 'Engraved Ceramic Orchid',
    rating: 5,
  },
  {
    id: 't3',
    quote:
      'The Plant Finder Quiz matched me with low-light pet-safe plants that actually thrive in my apartment. Care cards are super clear.',
    author: 'Priya S.',
    location: 'Chicago, IL',
    plant: 'Rattlesnake Calathea',
    rating: 5,
  },
]

export const journalFeatured = {
  id: 'j-featured',
  tag: 'CARE GUIDE',
  title: 'How to Transition Holiday Plants Into Year-Round Houseplants',
  excerpt:
    'From adjusting winter watering rhythms to giving your poinsettia and Norfolk pine bright indirect light after the festivities.',
  readTime: '5 min read',
  art: 'poinsettia',
}

export const journalLatest = [
  {
    id: 'j1',
    tag: 'PET SAFE',
    title: '7 Non-Toxic Plants That Thrive Alongside Curious Cats & Dogs',
    readTime: '4 min read',
    art: 'calathea',
  },
  {
    id: 'j2',
    tag: 'STYLING',
    title: 'Choosing the Right Ceramic Planter Size for Root Health',
    readTime: '3 min read',
    art: 'ficus',
  },
  {
    id: 'j3',
    tag: 'BEGINNER',
    title: 'Why Yellow Leaves Happen—and How to Fix Moisture Balance',
    readTime: '6 min read',
    art: 'monstera',
  },
  {
    id: 'j4',
    tag: 'GIFTING',
    title: 'Meaningful Living Gifts for Housewarmings & Milestones',
    readTime: '4 min read',
    art: 'gift-box',
  },
]

export const footerColumns = [
  {
    heading: 'Shop',
    links: [
      'Best Sellers',
      'New Arrivals',
      'Holiday Shop',
      'Pet Friendly Plants',
      'Easy Care Plants',
      'Personalized Gifts',
      'Plant Subscriptions',
      'Indoor Trees',
      'Patio Plants',
      'Gift Cards',
    ],
  },
  {
    heading: 'Learn',
    links: [
      'Plant Care Journal',
      'Plant Finder Quiz',
      'Jungle Calculator',
      'Our Nursery Partners',
      'Sustainability Promise',
      'The Garden Club',
      'Corporate Gifting',
      'About potolife',
    ],
  },
  {
    heading: 'Help',
    links: [
      '30 Day Happiness Guarantee',
      'Shipping & Delivery',
      'Track Your Order',
      'Winter Cold-Weather Care',
      'Returns & Replacements',
      'FAQs',
      'Accessibility',
      'Privacy Policy',
    ],
  },
]
