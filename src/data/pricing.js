export const SALE_MODES = {
  RETAIL_AND_BULK: 'retail-and-bulk',
  BULK_ENQUIRY: 'bulk-enquiry',
  UNAVAILABLE: 'unavailable',
}

const retailAndBulk = (variants) => ({
  saleMode: SALE_MODES.RETAIL_AND_BULK,
  gstIncluded: true,
  courierIncluded: false,
  availability: 'in_stock',
  variants,
  bulk: {
    available: true,
    pricing: 'separate-quotation',
  },
})

const bulkEnquiry = () => ({
  saleMode: SALE_MODES.BULK_ENQUIRY,
  gstIncluded: true,
  courierIncluded: false,
  availability: 'on_enquiry',
  retailOnEnquiry: true,
  variants: [],
  bulk: {
    available: true,
    pricing: 'separate-quotation',
  },
})

const unavailable = () => ({
  saleMode: SALE_MODES.UNAVAILABLE,
  gstIncluded: true,
  courierIncluded: false,
  availability: 'out_of_stock',
  variants: [],
  bulk: {
    available: false,
  },
})

const variant = (id, label, amount) => ({
  id,
  label,
  amount,
  currency: 'INR',
})

// This is the single source of truth for retail prices,
// pack sizes, availability and bulk status.
//
// Retail prices include GST.
// Courier and freight charges are additional.
// Bulk prices are quoted separately and are not
// calculated from retail-pack prices.
export const pricingBySlug = {
  // Masalas
  'turmeric-powder': retailAndBulk([
    variant(
      'turmeric-powder-100g',
      '100 g',
      145
    ),
  ]),

  'chilli-powder': retailAndBulk([
    variant(
      'chilli-powder-100g',
      '100 g',
      152
    ),
  ]),

  'kashmiri-chili-powder': retailAndBulk([
    variant(
      'kashmiri-chili-powder-100g',
      '100 g',
      205
    ),
  ]),

  'pepper-powder': retailAndBulk([
    variant(
      'pepper-powder-100g',
      '100 g',
      225
    ),
  ]),

  'coriander-powder': retailAndBulk([
    variant(
      'coriander-powder-100g',
      '100 g',
      135
    ),
  ]),

  'garam-masala': retailAndBulk([
    variant(
      'garam-masala-100g',
      '100 g',
      205
    ),
  ]),

  'chicken-masala': retailAndBulk([
    variant(
      'chicken-masala-100g',
      '100 g',
      165
    ),
  ]),

  'biriyani-masala': retailAndBulk([
    variant(
      'biriyani-masala-100g',
      '100 g',
      182
    ),
  ]),

  'sambar-powder': retailAndBulk([
    variant(
      'sambar-powder-100g',
      '100 g',
      142
    ),
  ]),

  'rasam-powder': retailAndBulk([
    variant(
      'rasam-powder-100g',
      '100 g',
      155
    ),
  ]),

  'egg-masala': retailAndBulk([
    variant(
      'egg-masala-100g',
      '100 g',
      142
    ),
  ]),

  'fish-masala': unavailable(),

  'pickle-powder': unavailable(),

  // Raw spices
  'raw-pepper': retailAndBulk([
    variant(
      'raw-pepper-100g',
      '100 g',
      210
    ),
  ]),

  cardamom: retailAndBulk([
    variant(
      'cardamom-75g',
      '75 g',
      350
    ),
  ]),

  'malabar-tamarind': bulkEnquiry(),

  cloves: bulkEnquiry(),

  cinnamon: bulkEnquiry(),

  'dry-ginger': bulkEnquiry(),

  // Nuts and honey
  almond: retailAndBulk([
    variant(
      'almond-100g',
      '100 g',
      215
    ),
  ]),

  cashew: retailAndBulk([
    variant(
      'cashew-100g',
      '100 g',
      205
    ),
  ]),

  'forest-honey': retailAndBulk([
    variant(
      'forest-honey-350g',
      '350 g',
      750
    ),
  ]),

  'black-pepper-cashews': retailAndBulk([
    variant(
      'black-pepper-cashews-100g',
      '100 g',
      210
    ),
  ]),

  // Tea and coffee
  'wayanad-tea': retailAndBulk([
    variant(
      'wayanad-tea-100g',
      '100 g',
      140
    ),
  ]),

  'wayanad-coffee': retailAndBulk([
    variant(
      'wayanad-coffee-100g',
      '100 g',
      250
    ),
  ]),

  'cardamom-tea': retailAndBulk([
    variant(
      'cardamom-tea-100g',
      '100 g',
      230
    ),
  ]),

  'masala-tea': retailAndBulk([
    variant(
      'masala-tea-100g',
      '100 g',
      255
    ),
  ]),

  'ginger-tea': retailAndBulk([
    variant(
      'ginger-tea-100g',
      '100 g',
      170
    ),
  ]),

  'lemon-tea': bulkEnquiry(),

  'green-tea': retailAndBulk([
    variant(
      'green-tea-50g',
      '50 g',
      140
    ),
  ]),

  'earl-grey-tea': bulkEnquiry(),

  'masala-coffee': bulkEnquiry(),

  'ginger-coffee': bulkEnquiry(),

  // Coconut oils
  'pure-coconut-oil': retailAndBulk([
    variant(
      'pure-coconut-oil-250ml',
      '250 ml',
      130
    ),
    variant(
      'pure-coconut-oil-1l',
      '1 L',
      520
    ),
  ]),

  'pure-virgin-coconut-oil-cold-pressed':
    retailAndBulk([
      variant(
        'virgin-coconut-oil-250ml',
        '250 ml',
        505
      ),
    ]),

  'vendha-velichenna-pure-virgin-coconut-oil-hot-pressed':
    retailAndBulk([
      variant(
        'vendha-velichenna-250ml',
        '250 ml',
        515
      ),
    ]),
}

export function getProductPricing(slug) {
  return pricingBySlug[slug] ?? null
}

export function getPrimaryVariant(pricing) {
  return pricing?.variants?.[0] ?? null
}

export function formatPrice(
  amount,
  currency = 'INR'
) {
  if (!Number.isFinite(amount)) return ''

  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency,
    maximumFractionDigits: 0,
  }).format(amount)
}

export function getAvailabilityLabel(pricing) {
  if (!pricing) return ''

  if (
    pricing.saleMode ===
    SALE_MODES.UNAVAILABLE
  ) {
    return 'Currently unavailable'
  }

  if (
    pricing.saleMode ===
    SALE_MODES.BULK_ENQUIRY
  ) {
    return 'Bulk focused · Retail on enquiry'
  }

  return 'Retail pack · Bulk supply available'
}