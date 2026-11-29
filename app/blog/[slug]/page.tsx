import { jsonLd, sanitizeHtml } from "@/lib/sanitize-html"
import Link from "next/link"
import { notFound } from "next/navigation"
import { Nav, Footer, WaFloat, TikTokIcon, InstagramIcon } from "@/components/site"
import { TIKTOK, TIKTOK_HANDLE, INSTAGRAM, INSTAGRAM_HANDLE, EMAIL } from "@/lib/contact"
import { getPost, listPosts, type BlogPost } from "@/lib/blog"
import { SITE_URL } from "@/lib/site"

function postSchema(post: BlogPost) {
  const day = post.date.slice(0, 10)
  return {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    description: post.description,
    datePublished: day,
    dateModified: day,
    author: { "@type": "Person", name: "Agbadaola John", url: `${SITE_URL}/` },
    publisher: { "@type": "Organization", name: "MAYOWA", url: `${SITE_URL}/` },
    mainEntityOfPage: { "@type": "WebPage", "@id": `${SITE_URL}/blog/${post.slug}` },
  }
}

// Cached for speed; refreshed automatically when a post is published (and every 5 min).
export const revalidate = 300

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const post = await getPost(slug)
  if (!post) return { title: "Post not found" }
  return {
    title: post.title,
    description: post.description,
    alternates: { canonical: `/blog/${post.slug}` },
    twitter: {
      card: "summary_large_image",
      images: ["/twitter-image"],
      title: post.title,
      description: post.description,
    },
    openGraph: {
      images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: "MAYOWA AI content studio" }],
      type: "article",
      url: `${SITE_URL}/blog/${post.slug}`,
      title: post.title,
      description: post.description,
      publishedTime: post.date,
    },
  }
}

function formatDate(iso: string) {
  return new Date(iso).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" })
}

export default async function BlogPostPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const post = await getPost(slug)
  if (!post) notFound()
  const related = (await listPosts()).filter((p) => p.slug !== post.slug).slice(0, 2)

  return (
    <div className="flex-1">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(postSchema(post)) }} />
      <Nav />

      <article className="mx-auto max-w-3xl px-6 py-16">
        <Link href="/blog" className="text-sm text-white/50 hover:text-white">
          ← All posts
        </Link>
        <time className="mt-8 block text-xs text-white/40">{formatDate(post.date)}</time>
        <h1 className="mt-2 text-3xl font-semibold tracking-tight md:text-4xl">{post.title}</h1>

        <div
          className="prose-mayowa mt-8 space-y-5 leading-relaxed text-white/80 [&_a]:text-brand [&_a]:underline [&_b]:text-white [&_blockquote]:border-l-2 [&_blockquote]:border-brand [&_blockquote]:pl-4 [&_blockquote]:italic [&_h2]:mt-10 [&_h2]:text-2xl [&_h2]:font-semibold [&_h2]:text-white [&_h3]:mt-6 [&_h3]:text-xl [&_h3]:font-semibold [&_h3]:text-white [&_li]:ml-5 [&_ol]:list-decimal [&_ol]:space-y-2 [&_strong]:text-white [&_ul]:list-disc [&_ul]:space-y-2"
          dangerouslySetInnerHTML={{ __html: sanitizeHtml(post.html) }}
        />

        {/* Keep reading — internal links */}
        <div className="mt-12 border-t border-white/10 pt-8">
          <p className="text-sm font-semibold text-white/50">Keep reading</p>
          <ul className="mt-3 space-y-2">
            {related.map((p) => (
              <li key={p.slug}>
                <Link href={`/blog/${p.slug}`} className="text-brand underline hover:text-white">
                  {p.title}
                </Link>
              </li>
            ))}
            <li>
              <Link href="/portfolio" className="text-brand underline hover:text-white">
                See the work: AI UGC & product imagery portfolio
              </Link>
            </li>
          </ul>
        </div>

        {/* CTA */}
        <div className="mt-14 rounded-3xl border border-white/10 bg-white/[0.04] p-8 text-center">
          <h2 className="text-xl font-semibold">Want content like this working for your brand?</h2>
          <p className="mx-auto mt-2 max-w-md text-sm text-white/60">
            MAYOWA makes AI UGC videos, product imagery, and websites. Delivery time agreed per project. DM us or send an
            email.
          </p>
          <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
            <a
              href={TIKTOK}
              target="_blank"
              rel="noopener"
              className="flex items-center gap-2 rounded-full border border-white/20 px-5 py-2.5 text-sm font-semibold transition hover:border-white"
            >
              <TikTokIcon className="h-4 w-4" />
              {TIKTOK_HANDLE}
            </a>
            <a
              href={INSTAGRAM}
              target="_blank"
              rel="noopener"
              className="flex items-center gap-2 rounded-full border border-white/20 px-5 py-2.5 text-sm font-semibold transition hover:border-white"
            >
              <InstagramIcon className="h-4 w-4" />
              {INSTAGRAM_HANDLE}
            </a>
            <a
              href={`mailto:${EMAIL}?subject=Content%20inquiry%20from%20the%20blog`}
              className="rounded-full bg-brand px-5 py-2.5 text-sm font-semibold text-white transition hover:shadow-[0_8px_24px_rgba(255,43,43,0.4)]"
            >
              Email us
            </a>
          </div>
        </div>
      </article>

      <Footer />
      <WaFloat />
    </div>
  )
}
