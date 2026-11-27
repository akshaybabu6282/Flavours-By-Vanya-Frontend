import React, {
  useEffect,
  useMemo,
  useState,
} from 'react'

import {
  BadgeCheck,
  Boxes,
  CheckCircle2,
  Mail,
  MessageCircle,
  Package,
} from 'lucide-react'

import { useSearchParams } from 'react-router-dom'

import {
  formatPrice,
  SALE_MODES,
} from '../data/pricing'

const WHATSAPP_NUMBER = '917907662508'

function RetailPanel({
  product,
  pricing,
}) {
  const [
    selectedVariantId,
    setSelectedVariantId,
  ] = useState(
    pricing.variants[0]?.id ?? ''
  )

  useEffect(() => {
    setSelectedVariantId(
      pricing.variants[0]?.id ?? ''
    )
  }, [pricing])

  const selectedVariant =
    pricing.variants.find(
      (item) =>
        item.id === selectedVariantId
    ) ?? pricing.variants[0]

  if (!selectedVariant) return null

  const price = formatPrice(
    selectedVariant.amount,
    selectedVariant.currency
  )

  const whatsappMessage =
    encodeURIComponent(
      `Hi Vanya Eco Products,

I would like to order ${product.name}.

Pack: ${selectedVariant.label}
Retail Price: ${price}

My Location:
Quantity Required:`
    )

  return (
    <div>
      <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#39734d]">
            Standard retail pack
          </p>

          <div className="mt-2 flex flex-wrap items-baseline gap-x-3 gap-y-1">
            <span className="text-3xl font-extrabold text-[#17271d] sm:text-4xl">
              {price}
            </span>

            <span className="text-base font-semibold text-[#59665d]">
              {selectedVariant.label}
            </span>
          </div>

          <p className="mt-2 text-sm text-[#68736b]">
            GST included · Courier charges
            additional
          </p>
        </div>

        {pricing.variants.length > 1 && (
          <div
            className="flex flex-wrap gap-2"
            aria-label="Select pack size"
          >
            {pricing.variants.map(
              (item) => {
                const selected =
                  item.id ===
                  selectedVariant.id

                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() =>
                      setSelectedVariantId(
                        item.id
                      )
                    }
                    aria-pressed={selected}
                    className={`rounded-xl border px-4 py-2.5 text-sm font-bold transition ${
                      selected
                        ? 'border-[#285c3a] bg-[#285c3a] text-white shadow-sm'
                        : 'border-[#285c3a]/15 bg-white/70 text-[#34523d] hover:border-[#285c3a]/40 hover:bg-white'
                    }`}
                  >
                    {item.label}
                  </button>
                )
              }
            )}
          </div>
        )}
      </div>

      <a
        href={`https://wa.me/${WHATSAPP_NUMBER}?text=${whatsappMessage}`}
        target="_blank"
        rel="noopener noreferrer"
        className="mt-6 inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-xl bg-[#23763c] px-6 py-3 font-semibold text-white shadow-lg shadow-green-950/10 transition hover:-translate-y-0.5 hover:bg-[#195f30] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#23763c]"
      >
        <MessageCircle
          aria-hidden="true"
          className="h-5 w-5"
        />

        Order Retail Pack
      </a>
    </div>
  )
}

function BulkPanel({ product }) {
  const whatsappMessage =
    encodeURIComponent(
      `Hi Vanya Eco Products,

I would like to discuss a bulk requirement for ${product.name}.

Required Quantity:
Required Grade or Specification:
Packaging Requirement:
Delivery Location:
Additional Information:`
    )

  const emailSubject =
    encodeURIComponent(
      `Bulk / Export Enquiry for ${product.name}`
    )

  const emailBody =
    encodeURIComponent(
      `Hi Vanya Eco Products,

I would like to discuss a bulk requirement for ${product.name}.

Required Quantity:
Required Grade or Specification:
Packaging Requirement:
Delivery Location:
Additional Information:

Thank you.`
    )

  return (
    <div>
      <div className="rounded-2xl border border-[#285c3a]/12 bg-white/65 p-5 sm:p-6">
        <div className="flex items-start gap-4">
          <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#e3eee5] text-[#285c3a]">
            <Boxes
              aria-hidden="true"
              className="h-5 w-5"
            />
          </span>

          <div>
            <h3 className="text-lg font-extrabold text-[#1b3122]">
              Separate bulk quotation
            </h3>

            <p className="mt-2 text-sm leading-6 text-[#5d695f] sm:text-base sm:leading-7">
              Bulk pricing is quoted
              separately and is not calculated
              from the displayed retail-pack
              price. The final quotation depends
              on quantity, grade, specification,
              packaging, current availability
              and delivery destination.
            </p>
          </div>
        </div>

        <ul className="mt-5 grid gap-3 sm:grid-cols-2">
          {[
            'Multiple grades and specifications on enquiry',
            'Packaging coordinated for the requirement',
            'India and international enquiries welcome',
            'Availability confirmed before quotation',
          ].map((item) => (
            <li
              key={item}
              className="flex items-start gap-2 text-sm leading-6 text-[#4f5f54]"
            >
              <CheckCircle2
                aria-hidden="true"
                className="mt-1 h-4 w-4 shrink-0 text-[#39734d]"
              />

              {item}
            </li>
          ))}
        </ul>
      </div>

      <div className="mt-5 grid gap-3 sm:grid-cols-2">
        <a
          href={`https://wa.me/${WHATSAPP_NUMBER}?text=${whatsappMessage}`}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl bg-[#234c31] px-5 py-3 font-semibold text-white transition hover:-translate-y-0.5 hover:bg-[#193d27]"
        >
          <MessageCircle
            aria-hidden="true"
            className="h-5 w-5"
          />

          Discuss on WhatsApp
        </a>

        <a
          href={`mailto:business@vanyaecoproducts.in?subject=${emailSubject}&body=${emailBody}`}
          className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl border border-[#285c3a]/20 bg-white/80 px-5 py-3 font-semibold text-[#23452f] transition hover:-translate-y-0.5 hover:border-[#285c3a]/40 hover:bg-white"
        >
          <Mail
            aria-hidden="true"
            className="h-5 w-5"
          />

          Email Business Team
        </a>
      </div>
    </div>
  )
}

function UnavailablePanel({
  product,
}) {
  const whatsappMessage =
    encodeURIComponent(
      `Hi Vanya Eco Products,

Please let me know when ${product.name} becomes available again.`
    )

  return (
    <div className="rounded-2xl border border-amber-700/15 bg-amber-50/80 p-5 sm:p-6">
      <div className="flex items-start gap-4">
        <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-amber-100 text-amber-800">
          <Package
            aria-hidden="true"
            className="h-5 w-5"
          />
        </span>

        <div>
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-amber-800">
            Currently unavailable
          </p>

          <p className="mt-2 text-sm leading-6 text-[#695d48] sm:text-base sm:leading-7">
            This Vanya product is temporarily
            unavailable. You can ask our team
            to let you know when it becomes
            available again.
          </p>
        </div>
      </div>

      <a
        href={`https://wa.me/${WHATSAPP_NUMBER}?text=${whatsappMessage}`}
        target="_blank"
        rel="noopener noreferrer"
        className="mt-5 inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-xl bg-[#5c4a2c] px-5 py-3 font-semibold text-white transition hover:-translate-y-0.5 hover:bg-[#49391f]"
      >
        <MessageCircle
          aria-hidden="true"
          className="h-5 w-5"
        />

        Ask About Availability
      </a>
    </div>
  )
}

export default function ProductPurchasePanel({
  product,
  pricing,
}) {
  const [searchParams] =
    useSearchParams()

  const initialMode = useMemo(() => {
    if (
      pricing?.saleMode ===
      SALE_MODES.BULK_ENQUIRY
    ) {
      return 'bulk'
    }

    return searchParams.get('order') ===
      'bulk'
      ? 'bulk'
      : 'retail'
  }, [
    pricing?.saleMode,
    searchParams,
  ])

  const [
    activeMode,
    setActiveMode,
  ] = useState(initialMode)

  useEffect(() => {
    setActiveMode(initialMode)
  }, [
    initialMode,
    product.slug,
  ])

  if (!pricing) return null

  if (
    pricing.saleMode ===
    SALE_MODES.UNAVAILABLE
  ) {
    return (
      <UnavailablePanel
        product={product}
      />
    )
  }

  if (
    pricing.saleMode ===
    SALE_MODES.BULK_ENQUIRY
  ) {
    return (
      <div>
        <div className="mb-5 flex items-center gap-3">
          <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#e3eee5] text-[#285c3a]">
            <Boxes
              aria-hidden="true"
              className="h-5 w-5"
            />
          </span>

          <div>
            <p className="font-extrabold text-[#1b3122]">
              Bulk-focused product
            </p>

            <p className="text-sm text-[#68736b]">
              Retail quantities may be
              arranged on enquiry
            </p>
          </div>
        </div>

        <BulkPanel
          product={product}
        />
      </div>
    )
  }

  return (
    <div>
      <div
        role="tablist"
        aria-label="Choose retail or bulk enquiry"
        className="mb-6 grid grid-cols-2 rounded-2xl border border-[#285c3a]/10 bg-[#e8eee8] p-1.5"
      >
        <button
          type="button"
          role="tab"
          aria-selected={
            activeMode === 'retail'
          }
          onClick={() =>
            setActiveMode('retail')
          }
          className={`flex min-h-11 items-center justify-center gap-2 rounded-xl px-3 py-2 text-sm font-bold transition sm:text-base ${
            activeMode === 'retail'
              ? 'bg-white text-[#23452f] shadow-sm'
              : 'text-[#657168] hover:text-[#23452f]'
          }`}
        >
          <Package
            aria-hidden="true"
            className="h-4 w-4"
          />

          Retail Pack
        </button>

        <button
          type="button"
          role="tab"
          aria-selected={
            activeMode === 'bulk'
          }
          onClick={() =>
            setActiveMode('bulk')
          }
          className={`flex min-h-11 items-center justify-center gap-2 rounded-xl px-3 py-2 text-sm font-bold transition sm:text-base ${
            activeMode === 'bulk'
              ? 'bg-white text-[#23452f] shadow-sm'
              : 'text-[#657168] hover:text-[#23452f]'
          }`}
        >
          <Boxes
            aria-hidden="true"
            className="h-4 w-4"
          />

          Bulk Requirement
        </button>
      </div>

      {activeMode === 'retail' ? (
        <RetailPanel
          product={product}
          pricing={pricing}
        />
      ) : (
        <BulkPanel
          product={product}
        />
      )}

      <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-[#285c3a]/10 pt-5 text-xs font-semibold text-[#617067] sm:text-sm">
        <span className="flex items-center gap-2">
          <BadgeCheck
            aria-hidden="true"
            className="h-4 w-4 text-[#39734d]"
          />

          FSSAI licensed
        </span>

        <span className="flex items-center gap-2">
          <BadgeCheck
            aria-hidden="true"
            className="h-4 w-4 text-[#39734d]"
          />

          Quality and food-safety systems
        </span>
      </div>
    </div>
  )
}