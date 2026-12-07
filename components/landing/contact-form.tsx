"use client"

import { useState } from "react"
import type { FormEvent } from "react"
import { Send } from "lucide-react"
import { site } from "@/lib/site"

const topics = ["Sales & demo", "Support", "Billing", "Partnerships", "Other"]

const fieldClass =
  "mt-2 min-h-11 w-full rounded-xl border border-navy-900/45 bg-white px-4 py-3 text-base text-navy-950 transition-colors placeholder:text-navy-900/70 focus:border-public-accent focus:outline-2 focus:outline-offset-2 focus:outline-public-accent"
const labelClass = "text-sm font-semibold text-navy-950"

export function ContactForm() {
  const [status, setStatus] = useState("")

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const data = new FormData(event.currentTarget)
    const get = (key: string) => String(data.get(key) ?? "").trim()
    if (!get("name") || !get("message")) {
      setStatus("Enter your full name and a message before continuing.")
      event.currentTarget.querySelector<HTMLElement>(get("name") ? "textarea" : 'input[name="name"]')?.focus()
      return
    }
    const subject = `[${get("topic")}] ${get("company") || get("name")}`
    const details = [
      ["Name", get("name")],
      ["Email", get("email")],
      ["Company", get("company")],
      ["Phone", get("phone")],
    ]
      .filter(([, value]) => value)
      .map(([label, value]) => `${label}: ${value}`)
    const body = [get("message"), "", ...details].join("\r\n")

    window.location.href = `mailto:${site.contactEmail}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
    setStatus(`Your email app should open with your message. If it didn't, email us at ${site.contactEmail}.`)
  }

  return (
    <form action={`mailto:${site.contactEmail}`} method="post" encType="text/plain" onSubmit={submit} className="grid gap-6 sm:grid-cols-2">
      <label className={labelClass}>
        Full name
        <input name="name" required autoComplete="name" placeholder="Jordan Smith" className={fieldClass} />
      </label>
      <label className={labelClass}>
        Work email
        <input name="email" type="email" required autoComplete="email" placeholder="jordan@company.com" className={fieldClass} />
      </label>
      <label className={labelClass}>
        Company <span className="font-normal text-navy-900/75">(optional)</span>
        <input name="company" autoComplete="organization" placeholder="Smith Roofing" className={fieldClass} />
      </label>
      <label className={labelClass}>
        Phone <span className="font-normal text-navy-900/75">(optional)</span>
        <input name="phone" type="tel" autoComplete="tel" placeholder="(555) 000-0000" className={fieldClass} />
      </label>
      <label className={`${labelClass} sm:col-span-2`}>
        What can we help with?
        <select name="topic" defaultValue={topics[0]} className={fieldClass}>
          {topics.map((topic) => <option key={topic}>{topic}</option>)}
        </select>
      </label>
      <label className={`${labelClass} sm:col-span-2`}>
        Message
        <textarea name="message" required rows={5} placeholder="Tell us a bit about your team and what you need." className={`${fieldClass} resize-y`} />
      </label>
      <div className="flex flex-wrap items-center gap-4 sm:col-span-2">
        <button type="submit" className="button button--primary button--sm">
          Send message <Send aria-hidden className="size-4" />
        </button>
        <p role="status" className="text-xs text-navy-900/75">
          {status || "Opens your email app with your message ready to send."}
        </p>
      </div>
    </form>
  )
}
