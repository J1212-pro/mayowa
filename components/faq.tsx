// Answers reflect the owner's stated terms (starting prices, two revisions,
// half-now/half-on-approval, client owns paid videos). Keep them in sync.
export const FAQS = [
  {
    q: "What kind of videos do you make?",
    a: "AI UGC ads, short dramas, AI films, book trailers, motion graphics, 3D animation, product videos and reveals, in vertical 9:16 for TikTok, Reels and Shorts or landscape 16:9. We also make 4K product images, social media posts and websites.",
  },
  {
    q: "How much does a video cost?",
    a: "Short UGC ads start at $40, product videos at $75, 30-second story ads at $150 and monthly partnerships at $500 a month. Every task is different, so you get an exact quote before any work starts.",
  },
  {
    q: "How long does it take?",
    a: "It depends on the task. The delivery time is agreed in your quote, before we start, so you know exactly when to expect your videos.",
  },
  {
    q: "Can you use my real product?",
    a: "Yes. Send photos of your product and tell us who it's for. The video is built around it.",
  },
  {
    q: "What do you need from me to start?",
    a: "Your product, your audience and the goal of the video. A short WhatsApp voice note is enough.",
  },
  {
    q: "What if I don't like the first version?",
    a: "Every price includes two rounds of revisions. If the first batch misses your brief, we redo it.",
  },
  {
    q: "How do payments work?",
    a: "Half to start and half when you approve the final video.",
  },
  {
    q: "Do I own the videos?",
    a: "Yes. Once paid, the final videos are yours to post anywhere and run as paid ads.",
  },
  {
    q: "Will it look like AI?",
    a: "Every video is checked by a person before it reaches you. Watch the portfolio: every video there was made with AI.",
  },
]

export function Faq() {
  return (
    <section id="faq" className="scroll-mt-20 px-6 pb-24">
      <div className="mx-auto max-w-3xl">
        <div className="mb-10 text-center">
          <span className="mb-5 inline-block rounded-full border border-white/15 bg-white/5 px-4 py-1.5 text-xs font-semibold tracking-wide">
            FAQ
          </span>
          <h2 className="text-3xl font-semibold tracking-tight md:text-4xl">Questions brands ask first</h2>
        </div>
        <div className="divide-y divide-white/10 rounded-2xl border border-white/10 bg-white/[0.03]">
          {FAQS.map((f) => (
            <details key={f.q} className="group px-6 py-5">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-semibold [&::-webkit-details-marker]:hidden">
                {f.q}
                <span aria-hidden="true" className="text-xl leading-none text-brand transition group-open:rotate-45">+</span>
              </summary>
              <p className="mt-3 text-sm leading-relaxed text-white/65">{f.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  )
}
