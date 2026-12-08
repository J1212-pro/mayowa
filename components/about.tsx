import { AboutVideo } from "@/components/about-video"
import { WhatsAppIcon } from "@/components/site"
import { waHref, UPWORK } from "@/lib/contact"

export function About() {
  return (
    <section id="about" className="scroll-mt-20 px-6 py-24 pt-0">
      <div className="mx-auto grid max-w-6xl gap-8 md:grid-cols-[0.9fr_1.1fr] md:grid-rows-[1fr_auto_auto_1fr] md:gap-x-14 md:gap-y-0">
        <div className="md:col-start-1 md:row-start-2">
          <span className="mb-5 inline-block rounded-full border border-white/15 bg-white/5 px-4 py-1.5 text-xs font-semibold tracking-wide">
            About Me
          </span>
          <h2 className="text-3xl font-semibold tracking-tight md:text-4xl">
            Hi, I&apos;m Mayowa.
            <span className="mt-1 block text-brand">Your AI video editor.</span>
          </h2>
        </div>
        <div className="md:col-start-2 md:row-span-4 md:row-start-1 md:self-center">
          <AboutVideo />
        </div>
        <div className="md:col-start-1 md:row-start-3">
          <p className="text-white/70 md:mt-5">
            I generate and edit AI videos for brands: UGC ads, product videos and promo cuts, plus 4K product shots and
            websites. No shoots, no creators, no studio bookings.
          </p>
          <p className="mt-4 text-white/70">
            I&apos;ve made videos for brands like FYNE in Argentina and Botanical Balance in the USA. Send me your brief
            on WhatsApp, get a clear quote first, and I check every video myself before it reaches you.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href={waHref("Hi Mayowa, I just watched your intro video. I'd like a quote.")}
              target="_blank"
              rel="noopener"
              className="flex items-center gap-2 rounded-full bg-brand px-6 py-3 font-semibold text-white transition hover:-translate-y-0.5 hover:shadow-[0_10px_28px_rgba(255,43,43,0.4)]"
            >
              <WhatsAppIcon />
              Message me on WhatsApp
            </a>
            <a
              href={UPWORK}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 rounded-full border border-white/30 px-6 py-3 font-semibold text-white transition hover:border-white"
            >
              My Upwork reviews
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
