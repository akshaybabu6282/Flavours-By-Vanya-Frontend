import React from 'react'

import {
  ChevronRight,
  Home,
} from 'lucide-react'

import { Link } from 'react-router-dom'

const categoryLinks = {
  Masala: {
    label: 'Masalas',
    path: '/#masalas',
  },

  'Raw Spice': {
    label: 'Spices',
    path: '/#raw-spices',
  },

  Beverage: {
    label: 'Tea & Coffee',
    path: '/#beverages',
  },

  'Nuts & Honey': {
    label: 'Nuts & Honey',
    path: '/#nutsHoney',
  },

  'Coconut Oil': {
    label: 'Coconut Oils',
    path: '/#coconut-oil',
  },
}

export default function ProductBreadcrumbs({
  product,
}) {
  if (!product) return null

  const category =
    categoryLinks[product.category] || {
      label: product.category,
      path: '/',
    }

  return (
    <nav
      aria-label="Breadcrumb"
      className="mb-6"
      style={{
        fontFamily: '"Roboto", sans-serif',
      }}
    >
      <ol className="flex flex-wrap items-center gap-x-2 gap-y-2 text-sm">
        <li>
          <Link
            to="/"
            className="inline-flex items-center gap-1.5 font-medium text-[#526258] transition hover:text-[#285c3a] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#285c3a]"
          >
            <Home
              aria-hidden="true"
              className="h-4 w-4"
            />

            <span>Home</span>
          </Link>
        </li>

        <li aria-hidden="true">
          <ChevronRight className="h-4 w-4 text-[#89928b]" />
        </li>

        <li>
          <Link
            to={category.path}
            className="font-medium text-[#526258] transition hover:text-[#285c3a] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#285c3a]"
          >
            {category.label}
          </Link>
        </li>

        <li aria-hidden="true">
          <ChevronRight className="h-4 w-4 text-[#89928b]" />
        </li>

        <li
          aria-current="page"
          className="max-w-full font-semibold text-[#285c3a]"
        >
          {product.name}
        </li>
      </ol>
    </nav>
  )
}