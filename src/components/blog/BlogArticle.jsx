import { Fragment } from 'react'
import {
  ArrowLeft,
  ArrowRight,
  MessageCircle,
  Phone,
  Share2,
} from 'lucide-react'
import { company, waLink } from '../../config/company.js'

function renderInline(text) {
  const parts = []
  const pattern = /\[([^\]]+)\]\(([^)]+)\)/g
  let lastIndex = 0
  let match

  while ((match = pattern.exec(text)) !== null) {
    if (match.index > lastIndex) parts.push(text.slice(lastIndex, match.index))
    const [, label, href] = match
    parts.push(
      <a
        key={`${match.index}-${href}`}
        href={href}
        className="font-semibold text-blue underline decoration-blue/30 underline-offset-2 transition hover:text-navy"
      >
        {label}
      </a>,
    )
    lastIndex = pattern.lastIndex
  }

  if (lastIndex < text.length) parts.push(text.slice(lastIndex))
  return parts
}

function buildToc(post) {
  const items = []
  for (const block of post.content) {
    if (block.type === 'h2') {
      items.push({ id: block.id, text: block.text, level: 2 })
    } else if (block.type === 'h3') {
      items.push({ id: block.id, text: block.text, level: 3 })
    } else if (block.type === 'faqs') {
      items.push({
        id: 'frequently-asked-questions',
        text: 'Frequently Asked Questions',
        level: 2,
      })
    }
  }
  return items
}

function FaqSection({ faqs }) {
  return (
    <section id="frequently-asked-questions" className="mt-11 scroll-mt-28">
      <h2 className="font-display text-[26px] font-extrabold leading-tight text-navy sm:text-[30px]">
        Frequently Asked Questions
      </h2>
      <div className="mt-5 space-y-3">
        {faqs.map((faq, index) => (
          <details
            key={faq.q}
            className="group rounded-2xl border border-navy/10 bg-white px-5 py-4 open:border-navy/20"
            open={index === 0}
          >
            <summary className="flex cursor-pointer list-none items-start justify-between gap-4 font-display text-[15px] font-bold text-navy [&::-webkit-details-marker]:hidden">
              {faq.q}
              <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-mist text-blue transition group-open:rotate-45">
                <span aria-hidden="true" className="text-lg leading-none">
                  +
                </span>
              </span>
            </summary>
            <p className="mt-3 pr-6 text-[15px] leading-relaxed text-slate">{faq.a}</p>
          </details>
        ))}
      </div>
    </section>
  )
}

function InlineCta({ post }) {
  return (
    <div className="my-10 overflow-hidden rounded-3xl bg-navy px-6 py-8 text-white sm:px-8">
      <p className="text-[11px] font-semibold tracking-[0.12em] text-orange">{company.tagline}</p>
      <h2 className="mt-3 font-display text-[24px] font-extrabold leading-tight text-white sm:text-[28px]">
        {post.ctaHeading || 'Plan your Srisailam trip with SM Travels'}
      </h2>
      <p className="mt-3 max-w-xl text-[15px] leading-relaxed text-white/80">
        {post.ctaText ||
          'Send your pickup location, travel date and group size. The team will share available vehicle options and fare details for your journey.'}
      </p>
      <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center">
        <a
          href={waLink(post.whatsappMessage)}
          target="_blank"
          rel="noopener noreferrer"
          className="btn-primary"
        >
          <MessageCircle className="h-4 w-4" aria-hidden="true" />
          {post.ctaLabel}
        </a>
        <a href={company.phoneHref} className="btn-light">
          <Phone className="h-4 w-4" aria-hidden="true" />
          {company.phoneDisplay}
        </a>
      </div>
      <p className="mt-4 text-xs text-white/55">
        An enquiry is not a confirmed booking. The team confirms vehicle availability and fare before
        booking.
      </p>
    </div>
  )
}

function ArticleBlock({ block, post, index }) {
  if (block.type === 'p') {
    return <p className="mt-5 max-w-[68ch] text-[16px] leading-[1.8] text-slate">{renderInline(block.text)}</p>
  }

  if (block.type === 'h2') {
    return (
      <h2
        id={block.id}
        className="mt-12 scroll-mt-28 font-display text-[26px] font-extrabold leading-tight text-navy sm:text-[30px]"
      >
        {block.text}
      </h2>
    )
  }

  if (block.type === 'h3') {
    return (
      <h3
        id={block.id}
        className="mt-8 scroll-mt-28 font-display text-[20px] font-bold leading-snug text-navy sm:text-[22px]"
      >
        {block.text}
      </h3>
    )
  }

  if (block.type === 'ul') {
    return (
      <ul className="mt-5 max-w-[68ch] list-disc space-y-2.5 pl-5 text-[16px] leading-[1.75] text-slate marker:text-orange">
        {block.items.map((item) => (
          <li key={item}>{renderInline(item)}</li>
        ))}
      </ul>
    )
  }

  if (block.type === 'ol') {
    return (
      <ol className="mt-5 max-w-[68ch] list-decimal space-y-2.5 pl-5 text-[16px] leading-[1.75] text-slate marker:font-semibold marker:text-navy">
        {block.items.map((item) => (
          <li key={item}>{renderInline(item)}</li>
        ))}
      </ol>
    )
  }

  if (block.type === 'figure') {
    return (
      <figure className="my-8 overflow-hidden rounded-2xl border border-navy/10 bg-white">
        <img
          src={block.src}
          alt={block.alt}
          width={block.width}
          height={block.height}
          loading="lazy"
          decoding="async"
          className="h-auto w-full object-cover"
        />
        <figcaption className="border-t border-navy/5 px-4 py-3 text-xs leading-relaxed text-slate/75">
          {block.caption}
        </figcaption>
      </figure>
    )
  }

  if (block.type === 'faqs') {
    return <FaqSection faqs={post.faqs} />
  }

  if (block.type === 'cta') {
    return <InlineCta post={post} />
  }

  if (block.type === 'tagline') {
    return (
      <p className="mt-10 flex items-center gap-3 font-display text-lg font-extrabold tracking-tight text-navy sm:text-xl">
        <span className="h-[3px] w-8 shrink-0 rounded-full bg-orange" aria-hidden="true" />
        {block.text}
      </p>
    )
  }

  return <Fragment key={index} />
}

export default function BlogArticle({ post }) {
  const toc = buildToc(post)
  const shareUrl = `${company.baseUrl}/blogs/${post.slug}`
  const shareText = encodeURIComponent(post.title)
  const encodedUrl = encodeURIComponent(shareUrl)
  const shareLinks = [
    {
      label: 'WhatsApp',
      href: `https://wa.me/?text=${encodeURIComponent(`${post.title} ${shareUrl}`)}`,
    },
    {
      label: 'Facebook',
      href: `https://www.facebook.com/sharer/sharer.php?u=${encodedUrl}`,
    },
    {
      label: 'X',
      href: `https://twitter.com/intent/tweet?url=${encodedUrl}&text=${shareText}`,
    },
    {
      label: 'LinkedIn',
      href: `https://www.linkedin.com/sharing/share-offsite/?url=${encodedUrl}`,
    },
  ]

  return (
    <div className="container-x">
      <div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_280px] lg:gap-14">
        <article className="min-w-0 max-w-[760px]">
          <details className="mb-8 rounded-2xl border border-navy/10 bg-mist/70 p-4 lg:hidden">
            <summary className="cursor-pointer list-none font-display text-sm font-bold text-navy [&::-webkit-details-marker]:hidden">
              Table of Contents
            </summary>
            <ol className="mt-4 space-y-2 border-l border-navy/10">
              {toc.map((item) => (
                <li key={item.id} className={item.level === 3 ? 'pl-5' : 'pl-3'}>
                  <a
                    href={`#${item.id}`}
                    className={`block text-[13px] leading-snug transition hover:text-blue ${
                      item.level === 3 ? 'text-slate/75' : 'font-semibold text-navy'
                    }`}
                  >
                    {item.text}
                  </a>
                </li>
              ))}
            </ol>
          </details>

          {post.content.map((block, index) => (
            <ArticleBlock key={block.id || `${block.type}-${index}`} block={block} post={post} index={index} />
          ))}

          <div className="mt-10 rounded-2xl border border-navy/10 bg-mist p-5 sm:p-6">
            <p className="eyebrow">Plan Your Journey</p>
            <h2 className="mt-2 font-display text-xl font-bold text-navy">Useful links for your trip</h2>
            <ul className="mt-4 grid gap-2.5 sm:grid-cols-2">
              {post.relatedLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="group inline-flex items-start gap-2 text-sm font-semibold text-blue transition hover:text-navy"
                  >
                    <ArrowRight
                      className="mt-0.5 h-4 w-4 shrink-0 text-orange transition group-hover:translate-x-0.5"
                      aria-hidden="true"
                    />
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="mt-8 flex flex-col gap-4 rounded-2xl border border-navy/10 p-5 sm:flex-row sm:items-center sm:justify-between sm:p-6">
            <div className="flex items-center gap-2 text-sm font-semibold text-navy">
              <Share2 className="h-4 w-4 text-blue" aria-hidden="true" />
              Share this guide
            </div>
            <div className="flex flex-wrap gap-2">
              {shareLinks.map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-full border border-navy/15 bg-white px-4 py-2 text-xs font-semibold text-navy transition hover:border-blue/40 hover:text-blue"
                >
                  {item.label}
                </a>
              ))}
            </div>
          </div>

          <div className="mt-8">
            <a
              href="/blogs"
              className="inline-flex items-center gap-2 text-sm font-semibold text-blue transition hover:text-navy"
            >
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              Back to Blogs
            </a>
          </div>
        </article>

        <aside className="hidden lg:block">
          <div className="sticky top-24 space-y-4">
            <nav aria-labelledby="toc-heading" className="rounded-2xl border border-navy/10 bg-mist/70 p-5">
              <p id="toc-heading" className="eyebrow">
                On This Page
              </p>
              <ol className="mt-4 space-y-2.5 border-l border-navy/10">
                {toc.map((item) => (
                  <li key={item.id} className={item.level === 3 ? 'pl-5' : 'pl-3'}>
                    <a
                      href={`#${item.id}`}
                      className={`block text-[13px] leading-snug transition hover:text-blue ${
                        item.level === 3 ? 'text-slate/75' : 'font-semibold text-navy'
                      }`}
                    >
                      {item.text}
                    </a>
                  </li>
                ))}
              </ol>
            </nav>

            <div className="rounded-2xl border border-navy/10 bg-white p-5">
              <p className="text-[11px] font-semibold tracking-[0.1em] text-orange">{company.tagline}</p>
              <p className="mt-2 text-sm font-semibold text-navy">Need help planning your trip?</p>
              <a
                href={waLink(post.whatsappMessage)}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary mt-4 w-full text-[13px]"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                Enquire on WhatsApp
              </a>
            </div>
          </div>
        </aside>
      </div>
    </div>
  )
}
