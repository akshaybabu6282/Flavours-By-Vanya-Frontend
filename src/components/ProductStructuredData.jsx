import React from 'react'

import {
  getProductPricing,
  SALE_MODES,
} from '../data/pricing'

export default function ProductStructuredData({
  product,
}) {
  if (!product) return null

  const pricing =
    getProductPricing(
      product.slug
    )

  const productUrl =
    `https://www.vanyaecoproducts.in/product/${product.slug}`

  const imagePath =
    product.imageBg ||
    product.imageFront

  const productImage =
    /^https?:\/\//i.test(
      imagePath
    )
      ? imagePath
      : `https://www.vanyaecoproducts.in${
          imagePath.startsWith('/')
            ? imagePath
            : `/${imagePath}`
        }`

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
            price:
              variant.amount,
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
    image: productImage,
    description:
      product.shortDescription,
    brand: {
      '@type': 'Brand',
      name:
        'Vanya Eco Products',
    },
    category:
      product.category,
    url: productUrl,
    ...(offers?.length
      ? { offers }
      : {}),
  }

  const faqSchema =
    product.faqs?.length
      ? {
          '@context':
            'https://schema.org',
          '@type': 'FAQPage',
          mainEntity:
            product.faqs.map(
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