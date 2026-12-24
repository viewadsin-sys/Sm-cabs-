import { useMemo, useState } from 'react'
import { ChevronRight, Sparkles } from 'lucide-react'
import { company } from '../config/company.js'
import {
  blogCategories,
  blogPosts,
  featuredBlogPost,
} from '../data/blogPosts.js'
import BlogCard from '../components/blog/BlogCard.jsx'
import BlogCategoryFilter from '../components/blog/BlogCategoryFilter.jsx'
import BlogGrid from '../components/blog/BlogGrid.jsx'
import BlogSearch from '../components/blog/BlogSearch.jsx'
import BlogCta from '../components/blog/BlogCta.jsx'
import RelatedBlogs from '../components/blog/RelatedBlogs.jsx'

export default function BlogsPage() {
  const [category, setCategory] = useState('All')
  const [query, setQuery] = useState('')
  const featured = featuredBlogPost

  const filteredPosts = useMemo(() => {
    const term = query.trim().toLowerCase()
    const newestFirst = [...blogPosts].sort((a, b) => b.publishedAt.localeCompare(a.publishedAt))
    return newestFirst.filter((post) => {
      if (category !== 'All' && post.category !== category) return false
      if (!term) return true
      const haystack = [
        post.title,
        post.excerpt,
        post.category,
        post.seoDescription,
        ...post.keywords,
      ]
        .join(' ')
        .toLowerCase()
      return haystack.includes(term)
    })
  }, [category, query])

  const resetFilters = () => {
    setCategory('All')
    setQuery('')
  }

  return (
    <>
      {/* Hero */}
      <section className="relative isolate overflow-hidden bg-navy">
        <div className="absolute -right-24 -top-24 h-80 w-80 rounded-full bg-orange/20 blur-3xl" />
        <div className="absolute -bottom-32 left-1/4 h-72 w-72 rounded-full bg-blue/40 blur-3xl" />
        <div className="container-x relative pb-16 pt-8 sm:pb-20 sm:pt-10">
          <nav aria-label="Breadcrumb">
            <ol className="flex flex-wrap items-center gap-1.5 text-[12px] text-white/60">
              <li>
                <a href="/" className="transition hover:text-orange">
                  Home
                </a>
              </li>
              <li aria-hidden="true">
                <ChevronRight className="h-3.5 w-3.5" />
              </li>
              <li className="text-white/85">Blogs</li>
            </ol>
          </nav>

          <div className="mt-10 max-w-3xl">
            <p className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3.5 py-1.5 text-[11px] font-semibold uppercase tracking-[0.18em] text-white">
              <Sparkles className="h-3.5 w-3.5 text-orange" aria-hidden="true" />
              SM Travels Blog
            </p>

            <h1 className="animate-fade-up mt-5 font-display text-[34px] font-extrabold leading-[1.08] tracking-tight text-white sm:text-5xl lg:text-[56px]">
              Travel Guides &amp; Destination Insights
            </h1>

            <div className="mt-6 h-[3px] w-16 rounded-full bg-orange" />

            <p className="mt-5 max-w-2xl text-base leading-relaxed text-white/80 sm:text-[17px]">
              Explore destinations, discover travel tips and plan your next journey with SM Travels.
            </p>

            <p className="mt-5 font-display text-base font-semibold text-sky sm:text-lg">
              {company.tagline}
            </p>
          </div>
        </div>
      </section>

      {/* Featured blog */}
      <section className="bg-white py-14 sm:py-16 lg:py-20">
        <div className="container-x">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div className="max-w-2xl">
              <p className="eyebrow">Featured Blog</p>
              <h2 className="mt-3 display-title">Start With Our Srisailam Guide</h2>
            </div>
            <p className="max-w-sm text-sm leading-relaxed text-slate">
              A complete travel guide for planning a comfortable pilgrimage from Hyderabad.
            </p>
          </div>

          <div className="mt-8">
            <BlogCard post={featured} featured />
          </div>
        </div>
      </section>

      {/* Latest articles */}
      <section className="bg-mist py-16 sm:py-20">
        <div className="container-x">
          <div className="max-w-2xl">
            <p className="eyebrow">Fresh From the Journal</p>
            <h2 className="mt-3 display-title">Latest Articles</h2>
            <p className="mt-4 text-[15px] leading-relaxed text-slate sm:text-base">
              Browse every guide by category or search for a destination, travel tip or cab service.
            </p>
          </div>

          <div className="mt-8 flex flex-col gap-5">
            <BlogSearch value={query} onChange={setQuery} />
            <BlogCategoryFilter
              categories={blogCategories}
              activeCategory={category}
              onChange={setCategory}
            />
          </div>

          <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
            <p className="text-sm text-slate" role="status">
              {filteredPosts.length} {filteredPosts.length === 1 ? 'article' : 'articles'} found
              {category !== 'All' ? ` in ${category}` : ''}
              {query.trim() ? ` for “${query.trim()}”` : ''}
            </p>
            {(category !== 'All' || query) && (
              <button
                type="button"
                onClick={resetFilters}
                className="text-sm font-semibold text-blue transition hover:text-navy"
              >
                Clear filters
              </button>
            )}
          </div>

          {filteredPosts.length > 0 ? (
            <div className="mt-6">
              <BlogGrid posts={filteredPosts} />
            </div>
          ) : (
            <div className="mt-6 rounded-2xl border border-dashed border-navy/20 bg-white p-10 text-center">
              <h3 className="font-display text-xl font-bold text-navy">No articles found</h3>
              <p className="mt-2 text-sm text-slate">
                Try another category or search word, or show all travel guides.
              </p>
              <button type="button" onClick={resetFilters} className="btn-navy mt-5">
                Show All Articles
              </button>
            </div>
          )}
        </div>
      </section>

      <RelatedBlogs currentPost={featured} />

      <BlogCta
        heading="Have a destination in mind?"
        text="Tell SM Travels where you want to go and when. Share your pickup location, travel date and group size to start a cab or tour enquiry."
        label="Chat on WhatsApp"
      />
    </>
  )
}
