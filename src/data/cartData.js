export const cartUpsells = [
  {
    id: 'up-invigorator',
    slug: 'heirloom-succulent-box',
    name: 'Chậu tre phối hai màu',
    price: 5.0,
    compareAt: null,
    art: 'bamboo-pot',
    category: 'Chậu tre Pótơ',
  },
  {
    id: 'up-plant-food',
    slug: 'custom-note-calathea-gift',
    name: 'Chậu tre cuộn vàng tự nhiên',
    price: 17.95,
    compareAt: null,
    art: 'pearl-pot',
    category: 'Chậu tre Pótơ',
  },
  {
    id: 'up-leaflet-monitor',
    slug: 'pink-anthurium',
    name: 'Hoa cúc họa mi kép trắng',
    price: 15.0,
    compareAt: null,
    art: 'bromeliad',
    category: 'Hoa Pótơ',
  },
]

export const freeGiftRule = {
  threshold: 75,
  title: 'FREE GIFT ON ORDERS $75+',
  footnote: '*excludes Gift Subscriptions',
  giftItem: {
    id: 'gift-holiday-tote',
    name: 'potolife Holiday Tote Bag',
    compareAt: 20.0,
    price: 0,
    badge: 'FREE TOTE',
    art: 'gift-box',
  },
}

export const cartPolicy = {
  maxQuantityPerItem: 4,
  limitNotice: 'All sales are limited to 4 items per customer.',
  guaranteeNotice: '30 Day Happiness Guarantee',
  taxShippingNotice: 'Shipping, taxes, and discount codes calculated at checkout.',
  christmasDelivery: {
    title: 'Christmas Delivery',
    subtitle: 'Arrives between 12/21 – 12/24.',
  },
  giftMessageTemplate: {
    cardTitle: 'potolife Gift Message Card',
    emailPreviewLabel: 'Email a Gift Preview',
  },
}
