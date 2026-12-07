import { Nav, Footer, WaFloat, CtaBand } from "@/components/site"
import { ClientProof } from "@/components/client-proof"
import { Pricing } from "@/components/pricing"
import { VideoGrid } from "@/components/video-grid"
import { ImageGallery } from "@/components/image-gallery"
import { listVideos, loadProducts } from "@/lib/media"
import { SITE_URL } from "@/lib/site"
import { listYouTubeVideos } from "@/lib/youtube-videos"
import { portfolioYouTubeVideos } from "@/lib/portfolio-youtube"

// Cached for speed; refreshed automatically after admin changes (and every 5 min).
export const revalidate = 300

const DESCRIPTION =
  "See AI-generated product imagery and UGC video made for clothing, beauty and consumer brands, produced entirely without a studio or a camera."

export const metadata = {
  title: "AI UGC & Product Imagery Portfolio",
  description: DESCRIPTION,
  alternates: { canonical: "/portfolio" },
  twitter: {
    card: "summary_large_image",
    images: ["/twitter-image"],
    title: "AI UGC & Product Imagery Portfolio | MAYOWA",
    description: DESCRIPTION,
  },
  openGraph: {
    images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: "MAYOWA AI content studio" }],
    type: "website",
    url: `${SITE_URL}/portfolio`,
    title: "AI UGC & Product Imagery Portfolio | MAYOWA",
    description: DESCRIPTION,
  },
}

export default async function PortfolioPage() {
  const [products, videos, savedYouTubeVideos] = await Promise.all([
    loadProducts(),
    listVideos(),
    listYouTubeVideos().catch(() => []),
  ])
  const directIds = new Set(portfolioYouTubeVideos.map((video) => video.id))
  const youtubeVideos = [
    ...portfolioYouTubeVideos,
    ...savedYouTubeVideos.filter((video) => !directIds.has(video.id)),
  ]

  return (
    <div className="flex-1">
      <Nav active="portfolio" />

      <header className="px-6 pt-20 text-center">
        <span className="mb-5 inline-block rounded-full border border-white/15 bg-white/5 px-4 py-1.5 text-xs font-semibold tracking-wide">
          AI UGC Portfolio
        </span>
        <h1 className="text-4xl font-semibold tracking-tight md:text-5xl">Watch the work speak</h1>
        <p className="mx-auto mt-4 max-w-xl text-white/60">
          Every video below was made without a camera, a set, or a creator. Press play, sound on recommended.
        </p>
      </header>

      <section id="youtube-videos" aria-label="Video portfolio" className="scroll-mt-24 px-6 py-20">
        <VideoGrid videos={videos} youtubeVideos={youtubeVideos} />
      </section>

      {/* AI Image Generation — contrasting white section */}
      <section id="images" className="bg-white px-6 py-24 text-neutral-950">
        <div className="mx-auto max-w-6xl">
          <div className="mx-auto mb-12 max-w-xl text-center">
            <span className="mb-5 inline-block rounded-full bg-neutral-950 px-4 py-1.5 text-xs font-semibold tracking-wide text-white">
              AI Image Generation
            </span>
            <h2 className="text-3xl font-semibold tracking-tight md:text-4xl">Products shot without a studio</h2>
            <p className="mt-4 text-neutral-600">
              Every image was generated: no photographer, no samples shipped, no reshoots. Tap a product to see its
              full set.
            </p>
          </div>
          <ImageGallery products={products} onLight />
        </div>
      </section>

      <ClientProof />

      <Pricing />

      <CtaBand
        title="One brief. A month of content."
        subtitle="Send your product and your goal on WhatsApp (a voice note works) and we'll send you a quote: the price and exactly how long it will take."
      />

      <Footer />
      <WaFloat />
    </div>
  )
}
