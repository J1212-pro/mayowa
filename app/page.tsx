import { jsonLd } from "@/lib/sanitize-html"
import Link from "next/link"
import { ShaderBackground } from "@/components/ui/shader-background"
import { HeroCharacter } from "@/components/hero-character"
import { HeroTitle } from "@/components/hero-title"
import { StandaloneVideoCard } from "@/components/video-card"
import { ClientProof } from "@/components/client-proof"
import { About } from "@/components/about"
import { Pricing } from "@/components/pricing"
import { Faq, FAQS } from "@/components/faq"
import { QuoteForm } from "@/components/quote-form"
import { listVideos } from "@/lib/media"
import { listPosts } from "@/lib/blog"
import { SITE_URL, SITE_TITLE, SITE_DESCRIPTION } from "@/lib/site"

// Cached for speed; refreshed automatically after admin changes (and every 5 min).
export const revalidate = 300
import { waHref, PHONE, PHONE_DISPLAY, EMAIL, TIKTOK, INSTAGRAM, UPWORK } from "@/lib/contact"

export const metadata = {
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    url: `${SITE_URL}/`,
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
  },
}

const organizationSchema = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "MAYOWA",
  alternateName: "MAYOWA AI UGC Studio",
  url: `${SITE_URL}/`,
  description: "AI UGC video, AI product imagery and websites for brands.",
  email: EMAIL,
  sameAs: [TIKTOK, INSTAGRAM, UPWORK],
}
import {
  Nav,
  Footer,
  WaFloat,
  CtaBand,
  WhatsAppIcon,
  PhoneIcon,
} from "@/components/site"

const services = [
  {
    icon: "video",
    title: "AI Video Generating & Editing",
    body: "Hook, script, AI talent, voice, captions and the final edit, all done for you. Every video is ready to post on TikTok, Reels, Shorts or as a paid ad.",
    featured: true,
  },
  {
    icon: "ugc",
    title: "AI UGC",
    body: "Creator-style videos that talk to camera, made for TikTok, Reels and paid ads.",
  },
  {
    icon: "drama",
    title: "Short Drama",
    body: "Short story episodes with characters, scenes and cliffhangers that keep viewers watching.",
  },
  {
    icon: "film",
    title: "AI Filmmaking",
    body: "Cinematic scenes, short films and brand films, without a set, a crew or a camera.",
  },
  {
    icon: "book",
    title: "Book Trailer",
    body: "A cinematic trailer that brings your book's story, characters and world to life.",
  },
  {
    icon: "motion",
    title: "Motion Graphics",
    body: "Animated text, logos and explainers that make your message clear and easy to follow.",
  },
  {
    icon: "cube",
    title: "3D Animation",
    body: "3D products, characters and scenes in motion for ads, launches and social.",
  },
  {
    icon: "reveal",
    title: "Product Videos & Reveals",
    body: "Your product in motion: clean showcase shots, unboxings and launch reveals.",
  },
  {
    icon: "image",
    title: "4K Product Image",
    body: "Studio-quality product photos in 4K, with no photoshoot and no shipping samples.",
  },
  {
    icon: "social",
    title: "Social Media Post",
    body: "Scroll-stopping posts, carousels and visuals for Instagram, TikTok and Facebook.",
  },
  {
    icon: "web",
    title: "Website Design",
    body: "Landing pages and full sites built to sell: mobile-first, fast to load, designed around the one action you want visitors to take.",
  },
]

const steps = [
  {
    n: "1",
    title: "Send the brief on WhatsApp",
    body: "Tell us the product, the audience, and the goal. A voice note works. We turn it into a creative plan the same day.",
  },
  {
    n: "2",
    title: "Get your quote",
    body: "We send you the price and how many hours or days your project will take. Once you say go, you get the work: videos, images, or page designs.",
  },
  {
    n: "3",
    title: "Ship and repeat weekly",
    body: "Approved work is delivered in every format you need, then the engine keeps running with fresh batches.",
  },
]

const stats = [
  { b: "30+", s: "ready-to-post creatives per brief" },
  { b: "Clear", s: "price and delivery time agreed before we start" },
  { b: "24", s: "image variants per campaign set" },
  { b: "100%", s: "human-reviewed before shipping" },
]

// Simple line icons, one per service.
const SERVICE_ICONS: Record<string, React.ReactNode> = {
  video: (
    <>
      <path d="m16 13 5.2 3.5a.5.5 0 0 0 .8-.4V7.9a.5.5 0 0 0-.8-.4L16 11" />
      <rect x="2" y="6" width="14" height="12" rx="2" />
    </>
  ),
  ugc: (
    <>
      <rect x="6" y="2" width="12" height="20" rx="2" />
      <path d="M10.5 9.5v5l4-2.5Z" />
    </>
  ),
  drama: (
    <>
      <path d="M20.2 6 3 11l-.9-2.4c-.3-1.1.3-2.2 1.3-2.5l13.5-4c1.1-.3 2.2.3 2.5 1.3Z" />
      <path d="m6.2 5.3 3.1 3.9" />
      <path d="m12.4 3.4 3.1 4" />
      <path d="M3 11h18v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2Z" />
    </>
  ),
  film: (
    <>
      <rect x="3" y="3" width="18" height="18" rx="2" />
      <path d="M7 3v18M17 3v18M3 7.5h4M3 12h18M3 16.5h4M17 7.5h4M17 16.5h4" />
    </>
  ),
  book: (
    <>
      <path d="M12 7v14" />
      <path d="M3 18a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h5a4 4 0 0 1 4 4 4 4 0 0 1 4-4h5a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1h-6a3 3 0 0 0-3 3 3 3 0 0 0-3-3Z" />
    </>
  ),
  motion: (
    <>
      <path d="M8.3 10a.7.7 0 0 1-.6-1.1L11.4 3a.7.7 0 0 1 1.2 0l3.7 5.9a.7.7 0 0 1-.6 1.1Z" />
      <rect x="3" y="14" width="7" height="7" rx="1" />
      <circle cx="17.5" cy="17.5" r="3.5" />
    </>
  ),
  cube: (
    <>
      <path d="M21 8a2 2 0 0 0-1-1.7l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.7l7 4a2 2 0 0 0 2 0l7-4a2 2 0 0 0 1-1.7Z" />
      <path d="m3.3 7 8.7 5 8.7-5" />
      <path d="M12 22V12" />
    </>
  ),
  reveal: (
    <>
      <rect x="3" y="8" width="18" height="4" rx="1" />
      <path d="M12 8v13" />
      <path d="M19 12v7a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2v-7" />
      <path d="M7.5 8a2.5 2.5 0 0 1 0-5A4.8 8 0 0 1 12 8a4.8 8 0 0 1 4.5-5 2.5 2.5 0 0 1 0 5" />
    </>
  ),
  image: (
    <>
      <rect x="3" y="3" width="18" height="18" rx="2" />
      <circle cx="9" cy="9" r="2" />
      <path d="m21 15-3.1-3.1a2 2 0 0 0-2.8 0L6 21" />
    </>
  ),
  social: (
    <path d="M19 14c1.5-1.5 3-3.2 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.8 0-3 .5-4.5 2-1.5-1.5-2.7-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4 3 5.5l7 7Z" />
  ),
  web: (
    <>
      <rect x="2" y="3" width="20" height="14" rx="2" />
      <path d="M8 21h8M12 17v4" />
    </>
  ),
}

function ServiceIcon({ kind }: { kind: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      className="h-5 w-5"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {SERVICE_ICONS[kind] ?? SERVICE_ICONS.video}
    </svg>
  )
}

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: FAQS.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
}

export default async function Home() {
  const [videos, posts] = await Promise.all([listVideos(), listPosts()])
  const teaser = videos.slice(0, 3)
  const latestPosts = posts.slice(0, 2)
  return (
    <div className="flex-1">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(organizationSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(faqSchema) }} />
      <Nav />

      {/* Lightweight CSS hero background */}
      <header className="relative overflow-hidden">
        <ShaderBackground />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-black/30 via-black/50 to-black" />
        <div className="relative mx-auto grid max-w-6xl items-end gap-10 px-6 pt-16 md:min-h-[640px] md:grid-cols-[1.05fr_0.95fr]">
          <div className="pb-16 pt-6 md:pb-20">
            <span className="mb-5 inline-block rounded-full bg-white px-4 py-1.5 text-xs font-semibold tracking-wide text-neutral-950">
              AI Video Generating &amp; Editing
            </span>
            <HeroTitle />
            <p className="mt-6 max-w-md text-lg text-white/70">
              MAYOWA generates and edits AI videos for brands: UGC ads, product videos, and promo cuts, plus product
              imagery and websites. No shoots, creators, or studios.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href={waHref("Hi Mayowa, I'm interested in AI content for my brand")}
                target="_blank"
                rel="noopener"
                className="flex items-center gap-2 rounded-full bg-brand px-7 py-3.5 font-semibold text-white transition hover:-translate-y-0.5 hover:shadow-[0_10px_28px_rgba(255,43,43,0.4)]"
              >
                <WhatsAppIcon />
                Message on WhatsApp
              </a>
              <a
                href={`tel:${PHONE}`}
                className="flex items-center gap-2 rounded-full border border-white/30 px-7 py-3.5 font-semibold text-white transition hover:border-white"
              >
                <PhoneIcon />
                {PHONE_DISPLAY}
              </a>
            </div>
            <p className="mt-5 text-sm text-white/50">Free quote for every project. Reply usually within the hour.</p>
          </div>
          <div className="relative flex items-end justify-center pb-16 md:pb-20">
            <HeroCharacter />
          </div>
        </div>
      </header>

      {/* Services */}
      <section id="services" className="px-6 py-24">
        <div className="mx-auto max-w-6xl">
          <div className="mx-auto mb-13 max-w-xl text-center">
            <span className="mb-5 inline-block rounded-full border border-white/15 bg-white/5 px-4 py-1.5 text-xs font-semibold tracking-wide">
              What We Do
            </span>
            <h2 className="text-3xl font-semibold tracking-tight md:text-4xl">
              AI video generating &amp; editing, done for you
            </h2>
            <p className="mt-4 text-white/60">
              AI does the volume, we do the taste. Everything is human-reviewed before it reaches you.
            </p>
          </div>
          <div className="grid gap-4 sm:grid-cols-2 md:grid-cols-3">
            {services.map((s) => (
              <div
                key={s.title}
                className={`rounded-2xl p-6 transition hover:-translate-y-1.5 ${s.featured ? "bg-brand text-white sm:col-span-2" : "bg-white text-neutral-950"}`}
              >
                <div
                  className={`mb-6 flex h-11 w-11 items-center justify-center rounded-xl ${s.featured ? "bg-white text-brand" : "bg-neutral-950 text-white"}`}
                >
                  <ServiceIcon kind={s.icon} />
                </div>
                <h3 className="text-lg font-semibold">{s.title}</h3>
                <p className={`mt-2 text-sm ${s.featured ? "text-white/85" : "text-neutral-600"}`}>{s.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Portfolio teaser */}
      <section id="portfolio" className="px-6 py-24 pt-0">
        <div className="mx-auto max-w-6xl">
          <div className="mx-auto mb-13 max-w-xl text-center">
            <span className="mb-5 inline-block rounded-full border border-white/15 bg-white/5 px-4 py-1.5 text-xs font-semibold tracking-wide">
              AI UGC Portfolio
            </span>
            <h2 className="text-3xl font-semibold tracking-tight md:text-4xl">Watch the work speak</h2>
            <p className="mt-4 text-white/60">
              Every video was made without a camera, a set, or a creator. Tap a video for sound.
            </p>
          </div>
          <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
            {teaser.map((v) => (
              <StandaloneVideoCard key={v.src} video={{ id: v.src, src: v.src, title: v.tag, poster: v.poster, format: v.format || "short" }} />
            ))}
            <Link
              href="/portfolio"
              className="flex aspect-[9/16] flex-col justify-between rounded-2xl bg-brand p-7 text-xl font-semibold leading-snug transition hover:-translate-y-1.5 hover:shadow-[0_14px_34px_rgba(255,43,43,0.35)]"
            >
              <span>
                View the full portfolio
                <small className="mt-2 block text-sm font-normal opacity-85">{videos.length} videos and counting</small>
              </span>
              <span className="self-end text-4xl leading-none">→</span>
            </Link>
          </div>
        </div>
      </section>

      <ClientProof />

      <About />

      {/* How it works */}
      <section id="how" className="px-6 py-24 pt-0">
        <div className="mx-auto max-w-6xl">
          <div className="mx-auto mb-13 max-w-xl text-center">
            <span className="mb-5 inline-block rounded-full border border-white/15 bg-white/5 px-4 py-1.5 text-xs font-semibold tracking-wide">
              How It Works
            </span>
            <h2 className="text-3xl font-semibold tracking-tight md:text-4xl">From brief to posted in three steps</h2>
            <p className="mt-4 text-white/60">
              You&apos;re only needed at the start and the sign-off. The engine handles the rest.
            </p>
          </div>
          <div className="grid gap-4 md:grid-cols-3">
            {steps.map((st) => (
              <div key={st.n} className="flex min-h-52 flex-col rounded-2xl bg-white p-7 text-neutral-950">
                <span className="mb-auto font-display text-4xl text-brand">{st.n}</span>
                <h3 className="mt-5 font-semibold">{st.title}</h3>
                <p className="mt-1.5 text-sm text-neutral-600">{st.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="px-6 pb-24">
        <div className="mx-auto grid max-w-6xl gap-4 sm:grid-cols-2 md:grid-cols-4">
          {stats.map((st, i) => (
            <div key={st.b} className="rounded-2xl border border-white/10 bg-white/[0.03] p-6">
              <b className={`block text-3xl font-bold tracking-tight ${i % 2 === 0 ? "text-brand" : ""}`}>{st.b}</b>
              <span className="mt-1 block text-sm text-white/60">{st.s}</span>
            </div>
          ))}
        </div>
      </section>

      <Pricing />

      <QuoteForm />

      <Faq />

      {/* Latest from the blog */}
      {latestPosts.length > 0 && (
        <section className="px-6 pb-24">
          <div className="mx-auto max-w-6xl">
            <div className="mx-auto mb-13 max-w-xl text-center">
              <span className="mb-5 inline-block rounded-full border border-white/15 bg-white/5 px-4 py-1.5 text-xs font-semibold tracking-wide">
                From The Blog
              </span>
              <h2 className="text-3xl font-semibold tracking-tight md:text-4xl">AI content, decoded weekly</h2>
            </div>
            <div className="grid gap-4 md:grid-cols-2">
              {latestPosts.map((post) => (
                <Link
                  key={post.slug}
                  href={`/blog/${post.slug}`}
                  className="rounded-2xl border border-white/10 bg-white/[0.03] p-7 transition hover:border-white/25 hover:bg-white/[0.06]"
                >
                  <h3 className="text-lg font-semibold">{post.title}</h3>
                  <p className="mt-2 text-sm text-white/60">{post.description}</p>
                  <span className="mt-4 inline-block text-sm font-semibold text-brand">Read the post →</span>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      <CtaBand
        title="Your competitors post every day. Now you can too."
        subtitle="Send one brief on WhatsApp and we'll send you a quote: the price and exactly how long your project will take."
      />

      <Footer />
      <WaFloat />
    </div>
  )
}
