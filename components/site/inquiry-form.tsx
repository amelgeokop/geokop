"use client"

import { useState, type FormEvent } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { company } from "@/lib/company"

const WEB3FORMS_KEY = "b74f8477-9ad1-42f1-acdf-b47d9b5688a2" // public key, safe for client code

const fields = [
  { name: "name", label: "Ime i prezime / Naziv firme", autoComplete: "name", maxLength: 120 },
  { name: "phone", label: "Broj telefona", autoComplete: "tel", maxLength: 40 },
  { name: "location", label: "Lokacija radova (grad / mjesto)", autoComplete: "address-level2", maxLength: 120 },
]

export function InquiryForm() {
  const [pending, setPending] = useState(false)
  const [feedback, setFeedback] = useState<{ error: boolean; message: string } | null>(null)

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (pending) return

    const form = event.currentTarget
    setPending(true)
    setFeedback(null)

    const data = Object.fromEntries(new FormData(form)) as Record<string, string>
    const sentMessage = "Upit je poslan. Javit ćemo vam se na navedeni broj telefona."
    const failMessage = "Slanje trenutno nije dostupno. Pokušajte ponovo ili nam pišite e-mailom."

    try {
      if (data.website) {
        setFeedback({ error: false, message: sentMessage })
        form.reset()
        return
      }

      // Primary: Web3Forms (public key, delivers to the company inbox). Fallback: own API route.
      let ok = false
      try {
        const res = await fetch("https://api.web3forms.com/submit", {
          method: "POST",
          headers: { "Content-Type": "application/json", Accept: "application/json" },
          body: JSON.stringify({
            access_key: WEB3FORMS_KEY,
            subject: "Novi upit za ponudu – Geo-Kop",
            from_name: data.name,
            name: data.name,
            phone: data.phone,
            location: data.location,
            message: data.description,
          }),
        })
        const json = await res.json().catch(() => ({}))
        ok = res.ok && json.success === true
      } catch {
        ok = false
      }

      if (!ok) {
        const res = await fetch("/api/inquiry", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(data),
        })
        const json = await res.json().catch(() => ({ message: failMessage }))
        setFeedback({ error: !res.ok, message: json.message })
        if (res.ok) form.reset()
        return
      }

      setFeedback({ error: false, message: sentMessage })
      form.reset()
    } catch {
      setFeedback({ error: true, message: "Slanje trenutno nije dostupno. Pokušajte ponovo ili nam pišite e-mailom." })
    } finally {
      setPending(false)
    }
  }

  return (
    <section id="posalji-upit" aria-labelledby="inquiry-title" className="scroll-mt-24 rounded-2xl border bg-card p-6 md:p-8">
      <h2 id="inquiry-title" className="text-2xl font-bold">Pošalji upit</h2>
      <p className="mt-2 text-sm text-muted-foreground">Opišite radove za koje trebate ponudu. Javit ćemo vam se telefonom.</p>
      <form onSubmit={submit} className="mt-6 space-y-4">
        {fields.map(({ name, label, autoComplete, maxLength }) => (
          <div key={name} className="space-y-2">
            <label htmlFor={`inquiry-${name}`} className="block text-sm font-medium">{label}</label>
            <Input id={`inquiry-${name}`} name={name} inputMode={name === "phone" ? "tel" : undefined} type={name === "phone" ? "tel" : "text"} autoComplete={autoComplete} maxLength={maxLength} required />
          </div>
        ))}
        <div className="space-y-2">
          <label htmlFor="inquiry-description" className="block text-sm font-medium">Opis potrebnih radova</label>
          <Textarea id="inquiry-description" name="description" rows={5} maxLength={3000} placeholder="Npr. iskop, priprema terena, popločavanje ili drenaža" required />
        </div>
        <div hidden>
          <label htmlFor="inquiry-website">Web-stranica</label>
          <input id="inquiry-website" name="website" tabIndex={-1} autoComplete="off" />
        </div>
        <Button type="submit" disabled={pending} className="bg-amber-500 text-gray-950 hover:bg-amber-400">
          {pending ? "Slanje…" : "Pošalji upit"}
        </Button>
        {feedback && (
          <p role={feedback.error ? "alert" : "status"} className="text-sm">
            {feedback.message}
            {feedback.error && (
              <>
                {" "}
                <a className="underline" href={`mailto:${company.email}`}>{company.email}</a>
                {" · "}
                <a className="underline" href={company.whatsappHref} target="_blank" rel="noopener noreferrer">WhatsApp</a>
                {" · "}
                <a className="underline" href={company.phoneHref}>{company.phoneDisplay}</a>
              </>
            )}
          </p>
        )}
      </form>
    </section>
  )
}
