import { CalendarDays, ChevronRight, Clock, User } from 'lucide-react'
import { formatBlogDate } from '../data/blogPosts.js'
import BlogArticle from '../components/blog/BlogArticle.jsx'
import RelatedBlogs from '../components/blog/RelatedBlogs.jsx'
import BlogCta from '../components/blog/BlogCta.jsx'

export default function BlogPostPage({ post }) {
  if (!post) return null

  return (
    <>
      {/* Article header */}
      <section className="relative isolate overflow-hidden bg-navy">
        <div className="absolute -right-24 -top-20 h-80 w-80 rounded-full bg-orange/20 blur-3xl" />
        <div className="absolute -bottom-32 left-1/4 h-72 w-72 rounded-full bg-blue/40 blur-3xl" />
        <div className="container-x relative pb-20 pt-8 sm:pb-24 sm:pt-10">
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
              <li>
                <a href="/blogs" className="transition hover:text-orange">
                  Blogs
                </a>
              </li>
              <li aria-hidden="true">
                <ChevronRight className="h-3.5 w-3.5" />
              </li>
              <li className="text-white/85" aria-current="page">
                {post.title}
              </li>
            </ol>
          </nav>

          <div className="mt-10 max-w-4xl">
            <span className="inline-flex rounded-full bg-orange/15 px-3.5 py-1.5 text-[11px] font-semibold uppercase tracking-[0.16em] text-orange">
              {post.category}
            </span>

            <h1 className="mt-5 font-display text-[32px] font-extrabold leading-[1.12] tracking-tight text-white sm:text-[44px] lg:text-[52px]">
              {post.title}
            </h1>

            <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-white/75">
              <span className="inline-flex items-center gap-2">
                <User className="h-4 w-4 text-orange" aria-hidden="true" />
                {post.author}
              </span>
              <span className="inline-flex items-center gap-2">
                <CalendarDays className="h-4 w-4 text-orange" aria-hidden="true" />
                <time dateTime={post.publishedAt}>{formatBlogDate(post.publishedAt)}</time>
              </span>
              <span className="inline-flex items-center gap-2">
                <Clock className="h-4 w-4 text-orange" aria-hidden="true" />
                {post.readTime}
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Featured image */}
      <section className="relative bg-white">
        <div className="container-x">
          <figure className="-mt-1 overflow-hidden rounded-3xl border border-navy/10 bg-mist shadow-[0_24px_60px_-40px_rgba(2,34,90,0.45)]">
            <img
              src={post.featuredImage}
              alt={post.imageAlt}
              width={post.imageWidth}
              height={post.imageHeight}
              fetchpriority="high"
              decoding="async"
              className="aspect-[16/9] w-full object-cover"
            />
          </figure>
        </div>
      </section>

      {/* Article body */}
      <section className="bg-white pb-16 pt-10 sm:pb-20 sm:pt-12">
        <BlogArticle post={post} />
      </section>

      <RelatedBlogs currentPost={post} />

      <BlogCta
        heading={post.ctaHeading || 'Plan Your Srisailam Trip with SM Travels'}
        text={
          post.ctaText ||
          'Send your pickup location, travel date and group size. The team will share vehicle options and fare details for your journey.'
        }
        label={post.ctaLabel}
        message={post.whatsappMessage}
      />
    </>
  )
}
