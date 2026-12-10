export const quizSteps = [
  {
    id: 'pets',
    type: 'single',
    question: 'Do you have Pets in your home?',
    hint: 'Select One',
    tip: 'Over 70 of our nursery favorites are certified non-toxic for curious cats and dogs.',
    art: 'calathea',
    options: [
      { value: 'yes', label: 'Yes — keep it pet safe' },
      { value: 'no', label: 'No pets at home' },
    ],
  },
  {
    id: 'experience',
    type: 'single',
    question: 'What is your experience with plants?',
    hint: 'Select One',
    tip: 'Every plant ships with tailored light, water, and humidity care instructions.',
    art: 'snake',
    options: [
      { value: 'beginner', label: 'I am a beginner' },
      { value: 'intermediate', label: 'I have some plants' },
      { value: 'expert', label: 'Call me Gaia' },
    ],
  },
  {
    id: 'travel',
    type: 'single',
    question: 'Do you travel much?',
    hint: 'Select One',
    tip: 'Frequent travelers love drought-tolerant plants or our Smart Watering planters.',
    art: 'succulent',
    options: [
      { value: 'low', label: 'Less than 5 days per month' },
      { value: 'high', label: 'More than 5 days per month' },
    ],
  },
  {
    id: 'light',
    type: 'multi',
    question: 'How much light do you have for your plants?',
    hint: 'Select all that apply.',
    tip: 'Bright indirect light means near an east or south window with filtered sun.',
    art: 'living-room',
    options: [
      { value: 'Low / Shade', label: 'Low / Shade' },
      { value: 'Bright Indirect', label: 'Bright Indirect' },
      { value: 'Direct Sunlight', label: 'Direct Sunlight' },
    ],
  },
  {
    id: 'sizes',
    type: 'multi',
    question: 'What size plants are you interested in?',
    hint: 'Select all that apply.',
    tip: 'Small fits desks (4" pot), Medium fits side tables (6" pot), Large & XL anchor rooms.',
    art: 'monstera',
    options: [
      { value: 'Small', label: 'Small (up to 18")' },
      { value: 'Medium', label: 'Medium (up to 24")' },
      { value: 'Large', label: 'Large (up to 32")' },
      { value: 'Extra Large', label: 'Extra Large (up to 39")' },
    ],
  },
]

export const subscriptionPlans = [
  {
    id: 'sub-easy-care',
    name: 'Easy Care Plant Subscription',
    tagline: 'Resilient, low-maintenance indoor favorites shipped each season.',
    price: 49.0,
    firstBoxPrice: 34.3,
    rating: 4.8,
    reviews: 56,
    petFriendly: false,
    art: 'snake',
    badge: '30% OFF First Box',
  },
  {
    id: 'sub-pet-friendly',
    name: 'Pet Friendly Plant Subscription',
    tagline: 'Guaranteed cat- and dog-safe greenery curated by horticulturists.',
    price: 54.0,
    firstBoxPrice: 37.8,
    rating: 4.9,
    reviews: 74,
    petFriendly: true,
    art: 'calathea',
    badge: '30% OFF First Box',
  },
  {
    id: 'sub-collector',
    name: 'Not-So-Common Subscription',
    tagline: 'Distinctive variegated & architectural plants for growing collections.',
    price: 62.0,
    firstBoxPrice: 43.4,
    rating: 4.9,
    reviews: 41,
    petFriendly: false,
    art: 'monstera',
    badge: '30% OFF First Box',
  },
  {
    id: 'sub-orchid',
    name: 'Seasonal Orchid Club',
    tagline: 'Fresh blooming Phalaenopsis orchids delivered in ceramic keepsakes.',
    price: 64.0,
    firstBoxPrice: 44.8,
    rating: 4.9,
    reviews: 38,
    petFriendly: true,
    art: 'orchid',
    badge: '30% OFF First Box',
  },
  {
    id: 'sub-gift',
    name: 'Gift Plant Subscription',
    tagline: 'Prepaid 3, 6, or 12-month unboxing surprise with custom gift note.',
    price: 55.0,
    firstBoxPrice: 38.5,
    rating: 5.0,
    reviews: 92,
    petFriendly: true,
    art: 'unboxing',
    badge: '30% OFF First Box',
  },
]

export const subscriptionPillars = [
  {
    title: 'A Fresh Plant Every Season',
    body: 'Choose delivery every 3 or 6 months so your space evolves naturally all year.',
  },
  {
    title: 'Better Vibes, Year-Round',
    body: 'Hand-packed in sustainable nursery sleeves for happier rooms and calmer mornings.',
  },
  {
    title: "It's Never the Same Plant Twice",
    body: 'Our growers rotate varieties each cycle so you always unbox something new.',
  },
]

export const subscriptionFaqs = [
  {
    q: 'How does a plant subscription work?',
    a: 'Pick your style (Easy Care, Pet Friendly, Collector, or Orchid) and cadence (3 or 6 months). We ship a fresh, surprise plant straight from our nursery.',
  },
  {
    q: 'Can I pause or cancel anytime?',
    a: 'Yes! After your first two deliveries, you can skip, pause, or cancel directly from your Subscriber Portal at no extra fee.',
  },
  {
    q: 'Can I send a subscription as a gift?',
    a: 'Select "Send as a gift" before adding to cart and include a personalized gift message card at checkout.',
  },
  {
    q: 'Is shipping included on subscriptions?',
    a: 'Every subscription box includes complimentary standard shipping and our 30 Day Happiness Guarantee.',
  },
]

export const journalArticles = [
  {
    slug: 'holiday-plant-gift-guide',
    tag: 'CARE GUIDE',
    title: 'How to Transition Holiday Plants Into Year-Round Houseplants',
    date: 'Nov 20, 2026',
    readTime: '5 min read',
    author: 'Maya Lin',
    authorInitials: 'ML',
    art: 'poinsettia',
    excerpt:
      'From adjusting winter watering rhythms to giving your poinsettia and Norfolk pine bright indirect light after the festivities.',
    recommendedSlug: 'ruby-heritage-poinsettia',
    sections: [
      {
        heading: '1. Ease Back on Winter Watering',
        body: 'Cooler winter rooms slow evaporation. Let the top inch of potting mix dry slightly before watering deeply, and empty saucer runoff after 15 minutes.',
      },
      {
        heading: '2. Maximize Bright Indirect Light',
        body: 'Once holiday decor wraps up, relocate Norfolk pines and poinsettias near an east- or south-facing window away from heating vents.',
      },
      {
        heading: '3. Repot in Spring Growth',
        body: 'Wait until April when days lengthen before sizing up one pot diameter with fresh aerated indoor potting mix.',
      },
    ],
  },
  {
    slug: 'pet-safe-indoor-plants',
    tag: 'PET SAFE',
    title: '7 Non-Toxic Plants That Thrive Alongside Curious Cats & Dogs',
    date: 'Nov 12, 2026',
    readTime: '4 min read',
    author: 'Elena Brooks',
    authorInitials: 'EB',
    art: 'calathea',
    excerpt:
      'Create a lush green home without worrying about playful paws—discover Calathea, Parlor Palm, and Orchids.',
    recommendedSlug: 'rattlesnake-calathea',
    sections: [
      {
        heading: '1. Calathea & Prayer Plants',
        body: 'Patterned foliage moves softly with daylight cycles and stays 100% non-toxic to cats and dogs.',
      },
      {
        heading: '2. Parlor Palms & Orchids',
        body: 'Both bring vertical height and crisp color without sap irritants, making them ideal for living room floors and tables.',
      },
    ],
  },
  {
    slug: 'choosing-right-planter-size',
    tag: 'STYLING',
    title: 'Choosing the Right Ceramic Planter Size for Root Health',
    date: 'Oct 29, 2026',
    readTime: '3 min read',
    author: 'Jordan Hayes',
    authorInitials: 'JH',
    art: 'ficus',
    excerpt: 'Why jumping up only 2 inches in pot diameter prevents soggy soil and boosts new leaf growth.',
    recommendedSlug: 'fiddle-leaf-fig',
    sections: [
      {
        heading: '1. Follow the Two-Inch Rule',
        body: 'Extra soil without roots holds excess moisture. Pair a 4" Small nursery pot with a 4"–5" cachepot, or step up cleanly to 6" Medium.',
      },
      {
        heading: '2. Drainage & Smart Watering',
        body: 'Eco Pots pair well with nursery liners, while Smart Watering reservoirs keep thirsty tropicals consistent between waterings.',
      },
    ],
  },
  {
    slug: 'why-yellow-leaves-happen',
    tag: 'BEGINNER',
    title: 'Why Yellow Leaves Happen—and How to Fix Moisture Balance',
    date: 'Oct 15, 2026',
    readTime: '6 min read',
    author: 'Maya Lin',
    authorInitials: 'ML',
    art: 'monstera',
    excerpt: 'Diagnose lower yellow leaves quickly by checking soil moisture two inches deep and ambient light.',
    recommendedSlug: 'split-leaf-philodendron',
    sections: [
      {
        heading: '1. Overwatering vs. Underwatering',
        body: 'Soft yellowing across lower stems usually points to wet soil; crisp brown edges with curling signals thirst or dry radiator air.',
      },
      {
        heading: '2. Simple Recovery Routine',
        body: 'Trim spent yellow leaves cleanly at the base and check moisture with your finger before the next watering day.',
      },
    ],
  },
  {
    slug: 'meaningful-living-gifts',
    tag: 'GIFTING',
    title: 'Meaningful Living Gifts for Housewarmings & Milestones',
    date: 'Oct 04, 2026',
    readTime: '4 min read',
    author: 'Elena Brooks',
    authorInitials: 'EB',
    art: 'gift-box',
    excerpt: 'From braided Money Trees to custom engraved ceramic orchids, living gifts outlast cut bouquets.',
    recommendedSlug: 'engraved-ceramic-orchid',
    sections: [
      {
        heading: '1. Symbolism That Sticks',
        body: 'Money Trees celebrate new ventures, Snake Plants anchor calm home offices, and White Orchids bring timeless elegance.',
      },
    ],
  },
  {
    slug: 'low-light-office-plants',
    tag: 'LOW LIGHT',
    title: 'Best Low-Light Desk & Apartment Plants That Actually Thrive',
    date: 'Sep 22, 2026',
    readTime: '4 min read',
    author: 'Jordan Hayes',
    authorInitials: 'JH',
    art: 'snake',
    excerpt: 'North-facing apartment? ZZ Plants, Snake Plants, and Golden Pothos stay vibrant with minimal sun.',
    recommendedSlug: 'zz-plant',
    sections: [
      {
        heading: '1. Meet the Low-Light Champions',
        body: 'ZZ Plants store water in thick rhizomes, thriving happily several feet away from shaded windows.',
      },
    ],
  },
]

export const aboutPillars = [
  {
    title: '200+ Years of Horticultural Craft',
    body: 'Rooted in San Diego family nurseries, every plant is inspected by horticulturists before packing.',
  },
  {
    title: 'Nursery-to-Doorstep Freshness',
    body: 'Skipping middlemen warehouses keeps leaves vibrant, soil moist, and root systems stress-free.',
  },
  {
    title: 'Eco-Conscious Packaging',
    body: 'Recyclable kraft inserts, biodegradable dirt bags, and insulated sleeves protect plants in transit.',
  },
  {
    title: 'Coach From Checkout to Care',
    body: 'QR-linked care cards and responsive Plant Experts help new plant parents succeed long-term.',
  },
]

export const packagingSteps = [
  { step: '01', title: 'Protective Soil Wrap', body: 'Breathable dirt collar locks potting soil securely around the roots.' },
  { step: '02', title: 'Botanical Leaf Sleeve', body: 'Custom kraft sleeve cushions delicate foliage without crushing stems.' },
  { step: '03', title: 'Precision Box Insert', body: 'Folded corrugated locks hold the planter steady during transit.' },
  { step: '04', title: 'Seasonal Thermal Care', body: 'Insulated winter liners protect tropical greenery in cold weather.' },
]

export const shippingFaqs = [
  {
    q: 'What does the 30 Day Happiness Guarantee cover?',
    a: 'If your plant arrives damaged or declines within 30 days despite following the care guide, send a quick photo and we will replace it free of charge.',
  },
  {
    q: 'How much is standard shipping and when does my order arrive?',
    a: 'Standard ground shipping is $9 (free on qualifying subscriptions). Orders ship Monday–Wednesday from our nursery and typically arrive in 3–6 business days.',
  },
  {
    q: 'How do you protect plants during cold winter weather?',
    a: 'Orders heading into chilly zip codes automatically receive insulated packaging and optional cold-weather thermal packs.',
  },
  {
    q: 'Can I choose a delivery window for holiday gifts?',
    a: 'Yes! Toggle Christmas Delivery inside the Cart Drawer or Cart page to schedule arrival between 12/21 – 12/24.',
  },
  {
    q: 'Do plants arrive already potted?',
    a: 'Grower plants arrive in recyclable nursery pots; Eco Pot and Smart Watering upgrades arrive nested and ready to display.',
  },
  {
    q: 'What is the maximum quantity per plant?',
    a: 'To ensure fresh stock from our nursery, retail orders are capped at 4 items per plant variant (contact Corporate Gifting for bulk orders).',
  },
]

export const corporateSteps = [
  { step: '01', title: 'Select Plants & Branded Pots', body: 'Choose from low-maintenance desk plants or statement gifts with custom logos.' },
  { step: '02', title: 'Upload Your Recipient List', body: 'Ship to one office headquarters or hundreds of individual home addresses.' },
  { step: '03', title: 'Add Custom Branded Cards', body: 'Include personalized team messages with guaranteed 30-day delivery care.' },
]
