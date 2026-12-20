import fs from 'node:fs/promises'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

import { products } from '../src/data/products.js'
import {
  getProductPricing,
  SALE_MODES,
} from '../src/data/pricing.js'

const scriptDirectory = path.dirname(
  fileURLToPath(import.meta.url)
)

const projectRoot = path.resolve(
  scriptDirectory,
  '..'
)

const outputPath = path.join(
  projectRoot,
  'dist',
  'product-feed.csv'
)

const SITE_URL =
  'https://www.vanyaecoproducts.in'

const BRAND = 'Vanya Eco Products'
const SELLER_NAME = 'Vanya Eco Products'
const STORE_COUNTRY = 'IN'
const TARGET_COUNTRIES = ['IN']

const columns = [
  'item_id',
  'title',
  'description',
  'url',
  'brand',
  'seller_name',
  'image_url',
  'availability',
  'price',
  'target_countries',
  'store_country',
  'is_eligible_search',
  'condition',
  'product_category',
  'size',
  'group_id',
  'listing_has_variations',
  'variant_dict',
  'additional_image_urls',
  'seller_url',
  'accepts_returns',
  'return_policy',
]

function absoluteUrl(value) {
  return new URL(value, SITE_URL).href
}

function plainText(value = '') {
  return String(value)
    .replace(/\*\*/g, '')
    .replace(/\s+/g, ' ')
    .trim()
}

function csvCell(value) {
  if (value === undefined || value === null) {
    return ''
  }

  const text =
    typeof value === 'string'
      ? value
      : JSON.stringify(value)

  if (
    text.includes(',') ||
    text.includes('"') ||
    text.includes('\n') ||
    text.includes('\r')
  ) {
    return `"${text.replaceAll('"', '""')}"`
  }

  return text
}

function productCategory(category) {
  const labels = {
    Masala: 'Food & Beverages > Masalas',
    'Raw Spice': 'Food & Beverages > Spices',
    Beverage: 'Food & Beverages > Tea & Coffee',
    'Nuts & Honey': 'Food & Beverages > Nuts & Honey',
    'Coconut Oil': 'Food & Beverages > Coconut Oils',
  }

  return labels[category] ?? 'Food & Beverages'
}

function additionalImages(product) {
  const primaryImage = absoluteUrl(
    product.imageFront
  )

  return [...new Set([
    product.imageBack,
    ...(product.smallImages ?? []),
  ]
    .filter(Boolean)
    .map(absoluteUrl))]
    .filter((url) => url !== primaryImage)
    .join(',')
}

function feedRows() {
  const rows = []

  for (const product of products) {
    const pricing = getProductPricing(
      product.slug
    )

    if (
      !pricing ||
      pricing.saleMode !==
        SALE_MODES.RETAIL_AND_BULK ||
      pricing.variants.length === 0
    ) {
      continue
    }

    const hasVariants =
      pricing.variants.length > 1

    for (const variant of pricing.variants) {
      const row = {
        item_id: variant.id,
        title: `${product.name} - ${variant.label}`,
        description: plainText(
          product.shortDescription ??
            product.shortDescriptionForHomePage ??
            product.description
        ),
        url: absoluteUrl(
          `/product/${product.slug}`
        ),
        brand: BRAND,
        seller_name: SELLER_NAME,
        image_url: absoluteUrl(
          product.imageFront
        ),
        availability:
          pricing.availability === 'in_stock'
            ? 'in_stock'
            : 'out_of_stock',
        price: `${variant.amount.toFixed(2)} ${variant.currency}`,
        target_countries: TARGET_COUNTRIES,
        store_country: STORE_COUNTRY,
        is_eligible_search: true,
        condition: 'new',
        product_category: productCategory(
          product.category
        ),
        size: variant.label,
        group_id: hasVariants
          ? product.slug
          : '',
        listing_has_variations: hasVariants
          ? true
          : '',
        variant_dict: hasVariants
          ? { 'Pack size': variant.label }
          : '',
        additional_image_urls:
          additionalImages(product),
        seller_url: SITE_URL,
        accepts_returns: false,
        return_policy: absoluteUrl(
          '/shipping-and-refunds'
        ),
      }

      rows.push(
        columns.map((column) =>
          csvCell(row[column])
        )
      )
    }
  }

  return rows
}

const rows = feedRows()

const csv = [
  columns.map(csvCell).join(','),
  ...rows.map((row) => row.join(',')),
].join('\n')

await fs.mkdir(
  path.dirname(outputPath),
  { recursive: true }
)

await fs.writeFile(
  outputPath,
  `${csv}\n`,
  'utf8'
)

console.log(
  `Generated ${rows.length} product feed rows at ${outputPath}`
)