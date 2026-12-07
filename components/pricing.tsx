import { WhatsAppIcon } from "@/components/site"
import { waHref } from "@/lib/contact"

// Starting prices (USD) chosen by the owner; every task still gets its own quote.
export const PACKAGES = [
  {
    name: "Short UGC ad",
    spec: "15 sec · 9:16",
    price: "$40",
    per: "",
    points: ["Creator-style video that talks to camera", "Hook and script written for you", "Ready for TikTok, Reels and Shorts"],
  },
  {
    name: "Product video",
    spec: "10 to 20 sec · 9:16 or 16:9",
    price: "$75",
    per: "",
    points: ["Built around your real product photos", "Clean, premium product shots", "For ads, online stores and launches"],
  },
  {
    name: "Story ad",
    spec: "30 sec · 9:16 or 16:9",
    price: "$150",
    per: "",
    points: ["Script, characters and scenes", "A full mini story around your product", "Made to run as a paid ad"],
  },
  {
    name: "Monthly partner",
    spec: "Ongoing videos for your brand",
    price: "$500",
    per: "/ month",
    points: ["A steady batch of videos every month", "Planned with you around your launches", "Number of videos agreed before the month starts"],
  },
]

export function Pricing() {
  return (
    <section id="prices" className="scroll-mt-20 px-6 pb-24">
      <div className="mx-auto max-w-6xl">
        <div className="mx-auto mb-13 max-w-xl text-center">
          <span className="mb-5 inline-block rounded-full border border-white/15 bg-white/5 px-4 py-1.5 text-xs font-semibold tracking-wide">
            Prices
          </span>
          <h2 className="text-3xl font-semibold tracking-tight md:text-4xl">Starting prices, then a quote for your task</h2>
          <p className="mt-4 text-white/60">
            Every task is different, so you get an exact quote before we start. These are the starting points, in US dollars.
          </p>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {PACKAGES.map((p, i) => (
            <div
              key={p.name}
              className={`flex flex-col rounded-2xl p-7 ${i === 3 ? "bg-brand text-white" : "bg-white text-neutral-950"}`}
            >
              <h3 className="text-lg font-semibold">{p.name}</h3>
              <p className={`mt-1 text-sm ${i === 3 ? "text-white/80" : "text-neutral-500"}`}>{p.spec}</p>
              <p className="mt-6">
                <span className={`text-sm ${i === 3 ? "text-white/80" : "text-neutral-500"}`}>from </span>
                <span className="text-4xl font-bold tracking-tight">{p.price}</span>
                {p.per && <span className={`text-sm ${i === 3 ? "text-white/80" : "text-neutral-500"}`}> {p.per}</span>}
              </p>
              <ul className={`mt-6 flex-1 space-y-2.5 text-sm ${i === 3 ? "text-white/90" : "text-neutral-600"}`}>
                {p.points.map((pt) => (
                  <li key={pt} className="flex gap-2">
                    <span aria-hidden="true" className={i === 3 ? "text-white" : "text-brand"}>✓</span>
                    {pt}
                  </li>
                ))}
              </ul>
              <a
                href={waHref(`Hi Mayowa, I'd like a quote for: ${p.name} (${p.spec}). Here's my product and goal: `)}
                target="_blank"
                rel="noopener"
                className={`mt-7 flex items-center justify-center gap-2 rounded-full px-5 py-3 text-sm font-semibold transition hover:-translate-y-0.5 ${
                  i === 3 ? "bg-white text-neutral-950" : "bg-neutral-950 text-white hover:bg-brand"
                }`}
              >
                <WhatsAppIcon className="h-4 w-4" />
                {i === 3 ? "Talk about monthly" : "I want a video like this"}
              </a>
            </div>
          ))}
        </div>

        <div className="mt-6 grid gap-3 rounded-2xl border border-white/10 bg-white/[0.03] p-6 text-sm text-white/70 md:grid-cols-4">
          <p><b className="block text-white">2 rounds of revisions</b>Included in every price.</p>
          <p><b className="block text-white">Half now, half on approval</b>50% to start, 50% when you approve the final video.</p>
          <p><b className="block text-white">The videos are yours</b>Once paid, post them anywhere and run them as ads.</p>
          <p><b className="block text-white">Something bigger?</b>Longer videos and extra versions get a custom quote.</p>
        </div>
      </div>
    </section>
  )
}
