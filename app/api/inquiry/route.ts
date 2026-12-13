import { company, siteUrl } from "@/lib/company"

const unavailable = "Slanje trenutno nije dostupno. Pokušajte ponovo ili nam pišite e-mailom."
const sent = "Upit je poslan. Javit ćemo vam se na navedeni broj telefona."

function readField(value: unknown, maxLength: number) {
  if (typeof value !== "string") return ""
  const text = value.trim()
  return text.length <= maxLength ? text : ""
}

export async function POST(request: Request) {
  const invalid = () => Response.json({ message: "Provjerite unesene podatke i ispunite sva polja." }, { status: 400 })

  if (!request.headers.get("content-type")?.startsWith("application/json")) return invalid()
  const raw = await request.text().catch(() => "")
  if (!raw || raw.length > 24_000) return invalid()

  let input
  try {
    input = JSON.parse(raw)
  } catch {
    return invalid()
  }

  if (!input || typeof input !== "object" || Array.isArray(input)) return invalid()
  if (input.website) return Response.json({ message: sent })

  const name = readField(input.name, 120)
  const phone = readField(input.phone, 40)
  const location = readField(input.location, 120)
  const description = readField(input.description, 3000)

  if (!name || !phone || !location || !description || !/^[+\d ().\-/]+$/.test(phone) || phone.replace(/\D/g, "").length < 6) return invalid()

  const text = `Ime i prezime / Naziv firme: ${name}\nBroj telefona: ${phone}\nLokacija radova: ${location}\n\nOpis potrebnih radova:\n${description}`
  const subject = "Novi upit za ponudu – Geo-Kop"

  // Primary: Resend (when RESEND_API_KEY and CONTACT_EMAIL_FROM are configured).
  // Fallback: FormSubmit.co, which needs no key (first submission sends a one-time activation e-mail to the company inbox).
  const apiKey = process.env.RESEND_API_KEY
  const from = process.env.CONTACT_EMAIL_FROM

  try {
    const response =
      apiKey && from
        ? await fetch("https://api.resend.com/emails", {
            method: "POST",
            headers: { Authorization: `Bearer ${apiKey}`, "Content-Type": "application/json" },
            body: JSON.stringify({ from, to: [company.email], subject, text }),
            signal: AbortSignal.timeout(10_000),
          })
        : await fetch(`https://formsubmit.co/ajax/${company.email}`, {
            method: "POST",
            headers: { "Content-Type": "application/json", Accept: "application/json", Origin: siteUrl, Referer: `${siteUrl}/contact` },
            body: JSON.stringify({ _subject: subject, _template: "table", _captcha: "false", name, phone, location, description }),
            signal: AbortSignal.timeout(10_000),
          })
    if (response.ok) {
      const result = apiKey && from ? { success: true } : await response.json().catch(() => ({ success: false }))
      if (result.success === true || result.success === "true") return Response.json({ message: sent })
      console.error("Inquiry provider rejected submission", JSON.stringify(result).slice(0, 200))
    }
    console.error("Inquiry email provider returned", response.status)
  } catch {
    console.error("Inquiry email provider request failed")
  }

  return Response.json({ message: unavailable }, { status: 502 })
}
