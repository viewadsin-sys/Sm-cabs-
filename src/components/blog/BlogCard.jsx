import { ArrowRight, CalendarDays, Clock } from 'lucide-react'
import { formatBlogDate } from '../../data/blogPosts.js'

export default function BlogCard({ post, featured = false }) {
  const href = `/blogs/${post.slug}`

  if (featured) {
    return (
      <article className="group overflow-hidden rounded-3xl border border-navy/10 bg-white shadow-[0_24px_60px_-40px_rgba(2,34,90,0.45)]">
        <div className="grid lg:grid-cols-[1.15fr_0.85fr]">
          <a href={href} className="relative block overflow-hidden bg-mist">
            <img
              src={post.featuredImage}
              alt={post.imageAlt}
              width={post.imageWidth}
              height={post.imageHeight}
              loading="lazy"
              decoding="async"
              className="h-full min-h-[230px] w-full object-cover transition duration-500 group-hover:scale-[1.03] sm:min-h-[310px] lg:min-h-[390px]"
            />
            <span className="absolute left-4 top-4 rounded-full bg-navy px-3 py-1.5 text-[10px] font-semibold uppercase tracking-[0.16em] text-white">
              Featured Guide
            </span>
          </a>
          <div className="flex flex-col justify-center p-6 sm:p-8 lg:p-10">
            <div className="flex flex-wrap items-center gap-3">
              <span className="rounded-full bg-orange/15 px-3 py-1 text-[11px] font-semibold text-navy">
                {post.category}
              </span>
              <span className="inline-flex items-center gap-1.5 text-xs text-slate/75">
                <CalendarDays className="h-3.5 w-3.5 text-blue" aria-hidden="true" />
                {formatBlogDate(post.publishedAt)}
              </span>
              <span className="inline-flex items-center gap-1.5 text-xs text-slate/75">
                <Clock className="h-3.5 w-3.5 text-blue" aria-hidden="true" />
                {post.readTime}
              </span>
            </div>
            <h3 className="mt-4 font-display text-[24px] font-extrabold leading-tight text-navy sm:text-[28px]">
              <a href={href} className="transition hover:text-blue">
                {post.title}
              </a>
            </h3>
            <p className="mt-4 text-[15px] leading-relaxed text-slate">{post.excerpt}</p>
            <a
              href={href}
              className="mt-6 inline-flex items-center gap-2 self-start text-sm font-semibold text-blue transition hover:gap-3 hover:text-navy"
            >
              Read More
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>
        </div>
      </article>
    )
  }

  return (
    <article className="card card-hover group flex h-full flex-col overflow-hidden p-0">
      <a href={href} className="block overflow-hidden bg-mist">
        <img
          src={post.featuredImage}
          alt={post.imageAlt}
          width={post.imageWidth}
          height={post.imageHeight}
          loading="lazy"
          decoding="async"
          className="aspect-[16/9] w-full object-cover transition duration-500 group-hover:scale-[1.04]"
        />
      </a>
      <div className="flex flex-1 flex-col p-5 sm:p-6">
        <span className="self-start rounded-full bg-orange/15 px-3 py-1 text-[11px] font-semibold text-navy">
          {post.category}
        </span>
        <h3 className="mt-3 font-display text-[19px] font-extrabold leading-snug text-navy">
          <a href={href} className="transition hover:text-blue">
            {post.title}
          </a>
        </h3>
        <p className="mt-3 flex-1 text-sm leading-relaxed text-slate">{post.excerpt}</p>
        <div className="mt-5 flex flex-wrap items-center gap-x-4 gap-y-2 border-t border-navy/10 pt-4 text-xs text-slate/75">
          <span className="inline-flex items-center gap-1.5">
            <CalendarDays className="h-3.5 w-3.5 text-blue" aria-hidden="true" />
            {formatBlogDate(post.publishedAt)}
          </span>
          <span className="inline-flex items-center gap-1.5">
            <Clock className="h-3.5 w-3.5 text-blue" aria-hidden="true" />
            {post.readTime}
          </span>
        </div>
        <a
          href={href}
          className="mt-4 inline-flex items-center gap-1.5 self-start text-sm font-semibold text-blue transition hover:gap-2.5 hover:text-navy"
        >
          Read More
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </a>
      </div>
    </article>
  )
}
