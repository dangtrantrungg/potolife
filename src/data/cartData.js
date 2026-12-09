export const cartUpsells = [
  {
    id: 'up-invigorator',
    name: 'House Plant Invigorator',
    price: 5.0,
    compareAt: null,
    art: 'airplant',
    category: 'Care Add-on',
  },
  {
    id: 'up-plant-food',
    name: 'Instant Plant Food',
    price: 17.95,
    compareAt: null,
    art: 'succulent',
    category: 'Care Add-on',
  },
  {
    id: 'up-leaflet-monitor',
    name: 'Leaflet® Plant Monitor',
    price: 68.0,
    compareAt: null,
    art: 'bromeliad',
    category: 'Smart Sensor',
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
