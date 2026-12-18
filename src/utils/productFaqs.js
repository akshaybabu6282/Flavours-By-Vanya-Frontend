import {
  formatPrice,
  getProductPricing,
  SALE_MODES,
} from '../data/pricing.js'

function hasQuestion(
  faqs,
  terms
) {
  return faqs.some((faq) => {
    const question =
      faq.question.toLowerCase()

    return terms.some((term) =>
      question.includes(term)
    )
  })
}

function createAvailabilityFaq(
  product,
  pricing
) {
  if (!pricing) return null

  if (
    pricing.saleMode ===
    SALE_MODES.UNAVAILABLE
  ) {
    return {
      question:
        `Is ${product.name} currently available?`,
      answer:
        `${product.name} is currently unavailable. Availability may change later, so please revisit this page or contact Vanya Eco Products for an update.`,
    }
  }

  if (
    pricing.saleMode ===
    SALE_MODES.BULK_ENQUIRY
  ) {
    return {
      question:
        `Can I order ${product.name} in retail or bulk quantities?`,
      answer:
        `${product.name} is currently focused on bulk supply. Retail availability can be requested directly from Vanya Eco Products. Bulk quotations depend on quantity, grade or specification, packaging and destination.`,
    }
  }

  const variants = pricing.variants
    .map(
      (variant) =>
        `${variant.label} at ${formatPrice(
          variant.amount,
          variant.currency
        )}`
    )
    .join(' and ')

  return {
    question:
      `What retail pack sizes and prices are available for ${product.name}?`,
    answer:
      `The current retail options are ${variants}. Displayed retail prices include GST. Courier charges are additional and depend on the delivery location. Prices and availability are controlled by the current product listing on this page.`,
  }
}

function createBulkFaq(
  product,
  pricing
) {
  if (!pricing?.bulk?.available) {
    return null
  }

  return {
    question:
      `Is ${product.name} available for bulk supply?`,
    answer:
      `Yes. Vanya accepts bulk enquiries for ${product.name}. Available grades, specifications and packaging can be discussed according to the product and requirement. Bulk prices are quoted separately and are not calculated from retail-pack prices.`,
  }
}

function createOrderFaq(
  product,
  pricing
) {
  if (
    !pricing ||
    pricing.saleMode ===
      SALE_MODES.UNAVAILABLE
  ) {
    return null
  }

  return {
    question:
      `How can I order ${product.name} from Vanya?`,
    answer:
      pricing.saleMode ===
      SALE_MODES.BULK_ENQUIRY
        ? `Use the enquiry option on this page to contact Vanya on WhatsApp for current retail availability or a separate bulk quotation for ${product.name}.`
        : `Choose an available retail pack on this page and use the WhatsApp ordering button. For larger quantities, use the separate bulk enquiry option so Vanya can confirm specifications, availability, delivery and pricing.`,
  }
}

export function getProductFaqs(
  product,
  suppliedPricing
) {
  if (!product) return []

  const pricing =
    suppliedPricing ||
    getProductPricing(product.slug)

  const faqs = [
    ...(product.faqs || []),
  ]

  if (
    !hasQuestion(faqs, [
      'pack size',
      'price',
      'currently available',
      'retail or bulk',
    ])
  ) {
    const availabilityFaq =
      createAvailabilityFaq(
        product,
        pricing
      )

    if (availabilityFaq) {
      faqs.push(availabilityFaq)
    }
  }

  if (
    !hasQuestion(faqs, [
      'bulk supply',
      'bulk quantities',
    ])
  ) {
    const bulkFaq = createBulkFaq(
      product,
      pricing
    )

    if (bulkFaq) {
      faqs.push(bulkFaq)
    }
  }

  if (
    !hasQuestion(faqs, [
      'how can i order',
      'how do i order',
    ])
  ) {
    const orderFaq = createOrderFaq(
      product,
      pricing
    )

    if (orderFaq) {
      faqs.push(orderFaq)
    }
  }

  return faqs
}