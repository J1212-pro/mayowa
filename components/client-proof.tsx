import Link from "next/link"
import { UPWORK } from "@/lib/contact"

// Quoted word for word from the Upwork profile (truncated reviews end in "…").
const reviews = [
  {
    quote:
      "This is the second time we have worked together and I've had another great experience! John is always committed to ensuring the quality is on point…",
    job: "AI Video Generating & Editing",
    tag: "Repeat client",
    date: "Aug 2026",
  },
  {
    quote:
      "Honestly dealing with John has been so good! He is detailed, clear and willing to adjust the content as needed to suit the vision of our business I couldn't be happier with the content I received!!",
    job: "AI Video Generating & Editing",
    date: "Aug 2026",
  },
  {
    quote: "Very timely and project was completed as discussed. Would highly recommend",
    job: "Logo design",
    date: "Sep 2026",
  },
]

const clients = [
  { name: "FYNE", detail: "Cosmetics · Argentina", work: "AI video" },
  { name: "Botanical Balance", detail: "USA", work: "AI video" },
]

function Stars() {
  return (
    <span className="flex items-center gap-1 text-brand" aria-label="5 out of 5 stars">
      {Array.from({ length: 5 }).map((_, i) => (
        <svg key={i} viewBox="0 0 20 20" className="h-4 w-4 fill-current" aria-hidden="true">
          <path d="M10 1.5l2.6 5.3 5.9.9-4.3 4.1 1 5.8L10 14.9l-5.2 2.7 1-5.8L1.5 7.7l5.9-.9L10 1.5z" />
        </svg>
      ))}
      <span className="ml-1 text-xs font-semibold text-neutral-950">5.0</span>
    </span>
  )
}

export function ClientProof() {
  return (
    <section id="reviews" className="px-6 py-24 pt-0">
      <div className="mx-auto max-w-6xl">
        <div className="mx-auto mb-13 max-w-xl text-center">
          <span className="mb-5 inline-block rounded-full border border-white/15 bg-white/5 px-4 py-1.5 text-xs font-semibold tracking-wide">
            Client Reviews
          </span>
          <h2 className="text-3xl font-semibold tracking-tight md:text-4xl">Clients come back for more</h2>
          <p className="mt-4 text-white/60">Five-star reviews from real projects on Upwork.</p>
        </div>

        <div className="grid gap-4 md:grid-cols-3">
          {reviews.map((r) => (
            <figure key={r.quote} className="flex flex-col rounded-2xl bg-white p-7 text-neutral-950">
              <div className="flex items-center justify-between gap-3">
                <Stars />
                {r.tag && (
                  <span className="rounded-full bg-brand/10 px-3 py-1 text-xs font-semibold text-brand">{r.tag}</span>
                )}
              </div>
              <blockquote className="mt-5 flex-1 text-[15px] leading-relaxed">&ldquo;{r.quote}&rdquo;</blockquote>
              <figcaption className="mt-5 text-xs text-neutral-500">
                Upwork client · {r.job} · {r.date}
              </figcaption>
            </figure>
          ))}
        </div>

        <div className="mt-4 grid gap-4 md:grid-cols-2">
          {clients.map((c) => (
            <Link
              key={c.name}
              href="/portfolio"
              className="flex items-center justify-between gap-4 rounded-2xl border border-white/10 bg-white/[0.03] p-6 transition hover:border-white/25 hover:bg-white/[0.06]"
            >
              <span>
                <span className="block text-xs font-semibold uppercase tracking-wide text-white/45">Brands we&apos;ve made videos for</span>
                <span className="mt-1 block text-xl font-semibold">{c.name}</span>
                <span className="mt-0.5 block text-sm text-white/60">
                  {c.detail} · {c.work}
                </span>
              </span>
              <span className="shrink-0 text-sm font-semibold text-brand">Watch the work →</span>
            </Link>
          ))}
        </div>

        <div className="mt-8 text-center">
          <a
            href={UPWORK}
            target="_blank"
            rel="noopener"
            className="inline-flex items-center gap-2 rounded-full border border-white/30 px-7 py-3.5 font-semibold text-white transition hover:border-white"
          >
            See all reviews &amp; hire on Upwork →
          </a>
        </div>
      </div>
    </section>
  )
}
