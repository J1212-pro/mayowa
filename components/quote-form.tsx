"use client"

import { useState } from "react"
import { waHref } from "@/lib/contact"
import { WhatsAppIcon } from "@/components/site"

const TYPES = ["Short UGC ad", "Product video", "Story ad", "Monthly partner", "AI product images", "Website", "Not sure yet"]
const LENGTHS = ["15 sec", "30 sec", "60 sec", "Longer", "Not sure"]
const BUDGETS = ["Under $100", "$100 to $250", "$250 to $500", "$500+", "Let's discuss"]

const field =
  "mt-1.5 w-full rounded-xl border border-neutral-300 bg-white px-4 py-3 text-sm text-neutral-950 outline-none focus:border-neutral-950"

/** Builds a WhatsApp message from the answers. Nothing is sent to or stored on the site. */
export function QuoteForm() {
  const [type, setType] = useState(TYPES[0])
  const [length, setLength] = useState(LENGTHS[0])
  const [budget, setBudget] = useState(BUDGETS[4])
  const [brief, setBrief] = useState("")
  const [name, setName] = useState("")

  const submit = (e: React.FormEvent) => {
    e.preventDefault()
    const lines = [
      `Hi Mayowa, I'd like a quote.${name.trim() ? ` I'm ${name.trim()}.` : ""}`,
      `Project: ${type}`,
      `Length: ${length}`,
      `Budget: ${budget}`,
      brief.trim() ? `Brief: ${brief.trim()}` : "",
    ].filter(Boolean)
    window.open(waHref(lines.join("\n")), "_blank", "noopener")
  }

  return (
    <section id="quote" className="scroll-mt-20 px-6 pb-24">
      <div className="mx-auto grid max-w-6xl gap-10 rounded-3xl bg-white p-8 text-neutral-950 md:grid-cols-[0.9fr_1.1fr] md:p-12">
        <div>
          <span className="mb-5 inline-block rounded-full bg-neutral-950 px-4 py-1.5 text-xs font-semibold tracking-wide text-white">
            Get a quote
          </span>
          <h2 className="text-3xl font-semibold tracking-tight md:text-4xl">Tell us the task, get your price</h2>
          <p className="mt-4 text-neutral-600">
            Answer four quick questions and send them on WhatsApp. You get the exact price and delivery time back,
            usually within the hour.
          </p>
        </div>
        <form onSubmit={submit} className="grid gap-4 sm:grid-cols-2">
          <label className="text-sm font-semibold">
            What do you need?
            <select value={type} onChange={(e) => setType(e.target.value)} className={field}>
              {TYPES.map((t) => <option key={t}>{t}</option>)}
            </select>
          </label>
          <label className="text-sm font-semibold">
            Video length
            <select value={length} onChange={(e) => setLength(e.target.value)} className={field}>
              {LENGTHS.map((t) => <option key={t}>{t}</option>)}
            </select>
          </label>
          <label className="text-sm font-semibold">
            Budget
            <select value={budget} onChange={(e) => setBudget(e.target.value)} className={field}>
              {BUDGETS.map((t) => <option key={t}>{t}</option>)}
            </select>
          </label>
          <label className="text-sm font-semibold">
            Your name <span className="font-normal text-neutral-500">(optional)</span>
            <input value={name} onChange={(e) => setName(e.target.value)} maxLength={60} autoComplete="name" className={field} />
          </label>
          <label className="text-sm font-semibold sm:col-span-2">
            Your product and goal
            <textarea
              value={brief}
              onChange={(e) => setBrief(e.target.value)}
              maxLength={600}
              rows={3}
              placeholder="e.g. A 15-second TikTok ad for our new face serum, aimed at women 25 to 40"
              className={field}
            />
          </label>
          <button
            type="submit"
            className="flex items-center justify-center gap-2 rounded-full bg-brand px-7 py-3.5 font-semibold text-white transition hover:-translate-y-0.5 sm:col-span-2"
          >
            <WhatsAppIcon />
            Send on WhatsApp
          </button>
        </form>
      </div>
    </section>
  )
}
