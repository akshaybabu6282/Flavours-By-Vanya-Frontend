import React from 'react'

import {
  getProductPricing,
  SALE_MODES,
} from '../data/pricing'

import {
  getProductAlternateNames,
} from '../data/productSeoCatalog'

import {
  getProductFaqs,
} from '../utils/productFaqs'

const SITE_URL =
  'https://www.vanyaecoproducts.in'

const categoryDetails = {
  Masala: {
    name: 'Masalas',
    path: '/#masalas',
  },

  'Raw Spice': {
    name: 'Spices',
    path: '/#raw-spices',
  },

  Beverage: {
    name: 'Tea & Coffee',
    path: '/#beverages',
  },

  'Nuts & Honey': {
    name: 'Nuts & Honey',
    path: '/#nutsHoney',
  },

  'Coconut Oil': {
    name: 'Coconut Oils',
    path: '/#coconut-oil',
  },
}

function createAbsoluteImageUrl(
  image
) {
  if (!image) {
    return `${SITE_URL}/assets/og-image.png`
  }

  if (
    /^https?:\/\//i.test(image)
  ) {
    return image
  }

  return `${SITE_URL}${
    image.startsWith('/')
      ? image
      : `/${image}`
  }`
}

export default function ProductStructuredData({
  product,
}) {
  if (!product) return null

  const pricing =
    getProductPricing(
      product.slug
    )

  const productUrl =
    `${SITE_URL}/product/${product.slug}`

  const category =
    categoryDetails[
      product.category
    ] || {
      name: product.category,
      path: '/',
    }

  const alternateNames =
    getProductAlternateNames(
      product.slug
    )

  const faqs = getProductFaqs(
    product,
    pricing
  )

  const offers =
    pricing?.saleMode ===
    SALE_MODES.RETAIL_AND_BULK
      ? pricing.variants.map(
          (variant) => ({
            '@type': 'Offer',
            sku: variant.id,
            name:
              `${product.name} ${variant.label}`,
            url: productUrl,
            price: variant.amount,
            priceCurrency:
              variant.currency,
            availability:
              'https://schema.org/InStock',
            itemCondition:
              'https://schema.org/NewCondition',
            seller: {
              '@type':
                'Organization',
              name:
                'Vanya Eco Products',
            },
          })
        )
      : undefined

  const productSchema = {
    '@context':
      'https://schema.org',
    '@type': 'Product',
    name: product.name,

    ...(alternateNames.length
      ? {
          alternateName:
            alternateNames,
        }
      : {}),

    image:
      createAbsoluteImageUrl(
        product.imageBg ||
          product.imageFront
      ),

    description:
      product.shortDescription,

    brand: {
      '@type': 'Brand',
      name: 'Vanya Eco Products',
    },

    category: product.category,
    url: productUrl,

    ...(offers?.length
      ? { offers }
      : {}),
  }

  const breadcrumbSchema = {
    '@context':
      'https://schema.org',
    '@type': 'BreadcrumbList',

    itemListElement: [
      {
        '@type': 'ListItem',
        position: 1,
        name: 'Home',
        item: `${SITE_URL}/`,
      },

      {
        '@type': 'ListItem',
        position: 2,
        name: category.name,
        item:
          `${SITE_URL}${category.path}`,
      },

      {
        '@type': 'ListItem',
        position: 3,
        name: product.name,
        item: productUrl,
      },
    ],
  }

  const faqSchema =
    faqs.length
      ? {
          '@context':
            'https://schema.org',
          '@type': 'FAQPage',

          mainEntity:
            faqs.map(
              (faq) => ({
                '@type':
                  'Question',

                name:
                  faq.question,

                acceptedAnswer: {
                  '@type':
                    'Answer',
                  text:
                    faq.answer,
                },
              })
            ),
        }
      : null

  return (
    <>
      <script
        type="application/ld+json"
      >
        {JSON.stringify(
          productSchema
        )}
      </script>

      <script
        type="application/ld+json"
      >
        {JSON.stringify(
          breadcrumbSchema
        )}
      </script>

      {faqSchema && (
        <script
          type="application/ld+json"
        >
          {JSON.stringify(
            faqSchema
          )}
        </script>
      )}
    </>
  )
}