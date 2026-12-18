import React from 'react'

import {
  ArrowUpRight,
  BookOpen,
} from 'lucide-react'

import {
  Link,
} from 'react-router-dom'

import {
  blogs,
} from '../data/blogs'

import {
  getProductRelatedArticleSlugs,
} from '../data/productSeoCatalog'

const categoryDescriptions = {
  Masala:
    'Learn how freshness, storage and careful spice blending influence aroma, flavour and everyday cooking.',

  'Raw Spice':
    'Learn about sourcing, storage, natural characteristics and practical ways to understand this spice.',

  'Nuts & Honey':
    'Explore useful guidance about natural characteristics, sourcing and product selection.',

  Beverage:
    'Explore useful guidance about ingredients, flavour and the products connected with this blend.',

  'Coconut Oil':
    'Understand preparation methods, product character and the differences between coconut oil styles.',
}

export default function ProductRelatedArticles({
  product,
}) {
  if (!product) return null

  const selectedSlugs =
    getProductRelatedArticleSlugs(
      product.slug
    )

  const relatedArticles =
    selectedSlugs
      .map((slug) =>
        blogs.find(
          (blog) =>
            blog.slug === slug
        )
      )
      .filter(Boolean)

  if (
    relatedArticles.length === 0
  ) {
    return null
  }

  const sectionDescription =
    categoryDescriptions[
      product.category
    ] ||
    'Explore useful guidance related to this product, its character and practical use.'

  return (
    <section
      aria-labelledby="related-guides-title"
      className="bg-[#eef1ea] py-16 sm:py-20"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <span className="mx-auto flex h-11 w-11 items-center justify-center rounded-full bg-[#dfe9e1] text-[#285c3a]">
            <BookOpen
              aria-hidden="true"
              className="h-5 w-5"
            />
          </span>

          <p
            className="mt-4 text-xs font-bold uppercase tracking-[0.25em] text-[#39734d]"
            style={{
              fontFamily:
                '"Roboto", sans-serif',
            }}
          >
            Learn before choosing
          </p>

          <h2
            id="related-guides-title"
            className="mt-3 text-3xl font-extrabold text-[#18251c] sm:text-4xl"
            style={{
              fontFamily:
                '"Raleway", sans-serif',
            }}
          >
            Guides Related to{' '}
            {product.name}
          </h2>

          <p
            className="mt-4 text-base leading-7 text-[#68736b]"
            style={{
              fontFamily:
                '"Roboto", sans-serif',
            }}
          >
            {sectionDescription}
          </p>
        </div>

        <div className="mt-10 grid gap-6 md:grid-cols-2">
          {relatedArticles.map(
            (article) => (
              <article
                key={article.slug}
                className="group overflow-hidden rounded-2xl border border-[#285c3a]/10 bg-[#fffdf8] shadow-[0_14px_40px_rgba(32,53,38,0.08)] transition duration-300 hover:-translate-y-1 hover:shadow-[0_20px_50px_rgba(32,53,38,0.14)]"
              >
                <Link
                  to={`/blog/${article.slug}`}
                  className="block h-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#285c3a]"
                >
                  <div className="relative h-56 overflow-hidden">
                    <img
                      src={
                        article.image
                      }
                      alt=""
                      loading="lazy"
                      decoding="async"
                      className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
                    />

                    <span className="absolute left-4 top-4 rounded-full bg-[#173722]/90 px-3 py-1.5 text-xs font-semibold uppercase tracking-[0.14em] text-white backdrop-blur-sm">
                      {
                        article.category
                      }
                    </span>
                  </div>

                  <div className="p-6 sm:p-7">
                    <h3
                      className="text-xl font-bold leading-8 text-[#1b2c20] sm:text-2xl"
                      style={{
                        fontFamily:
                          '"Raleway", sans-serif',
                      }}
                    >
                      {
                        article.title
                      }
                    </h3>

                    <p
                      className="mt-3 line-clamp-3 text-sm leading-7 text-[#667168] sm:text-base"
                      style={{
                        fontFamily:
                          '"Roboto", sans-serif',
                      }}
                    >
                      {
                        article.excerpt
                      }
                    </p>

                    <span
                      className="mt-6 inline-flex items-center gap-2 font-semibold text-[#285c3a]"
                      style={{
                        fontFamily:
                          '"Roboto", sans-serif',
                      }}
                    >
                      Read guide

                      <ArrowUpRight
                        aria-hidden="true"
                        className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                      />
                    </span>
                  </div>
                </Link>
              </article>
            )
          )}
        </div>
      </div>
    </section>
  )
}