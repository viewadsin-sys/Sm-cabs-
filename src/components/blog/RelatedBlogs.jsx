import { ArrowRight } from 'lucide-react'
import { getRelatedPosts } from '../../data/blogPosts.js'
import BlogCard from './BlogCard.jsx'

export default function RelatedBlogs({ currentPost }) {
  const related = getRelatedPosts(currentPost)
  if (!related.length) return null

  return (
    <section className="bg-mist py-16 sm:py-20">
      <div className="container-x">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div className="max-w-2xl">
            <p className="eyebrow">Continue Reading</p>
            <h2 className="mt-3 display-title">Related Articles</h2>
          </div>
          <a
            href="/blogs"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-blue transition hover:gap-2.5 hover:text-navy"
          >
            View all travel guides
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </a>
        </div>

        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {related.map((post) => (
            <BlogCard key={post.id} post={post} />
          ))}
          <article className="flex h-full flex-col justify-between overflow-hidden rounded-2xl bg-navy p-6 text-white sm:p-7">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-orange">
                SM Travels Blog
              </p>
              <h3 className="mt-3 font-display text-[22px] font-extrabold leading-snug text-white">
                More travel guides for your next journey.
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-white/70">
                Read destination guides, pilgrimage travel tips and cab booking advice from SM Travels.
              </p>
            </div>
            <a
              href="/blogs"
              className="btn-primary mt-6 self-start"
            >
              Explore the Blog
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </article>
        </div>
      </div>
    </section>
  )
}
