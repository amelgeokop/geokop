import { Phone, MessageCircle } from "lucide-react"
import { company } from "@/lib/company"

export function ContactCta() {
  return (
    <section className="bg-amber-500 text-gray-950">
      <div className="container mx-auto flex flex-col items-start gap-6 px-4 py-14 md:flex-row md:items-center md:justify-between">
        <div className="max-w-xl">
          <h2 className="text-balance text-3xl font-bold">Trebate iskop ili uređenje dvorišta?</h2>
          <p className="mt-2 text-pretty leading-relaxed text-gray-900">
            Pozovite nas za informacije, besplatnu procjenu i dogovor oko izvođenja radova.
          </p>
        </div>
        <div className="flex flex-wrap gap-3">
          <a
            href={company.phoneHref}
            className="inline-flex items-center gap-2 rounded-lg bg-gray-950 px-6 py-3 font-semibold text-white transition-colors hover:bg-gray-800"
          >
            <Phone className="h-5 w-5" aria-hidden="true" />
            {company.phoneDisplay}
          </a>
          <a
            href={company.whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-lg border-2 border-gray-950 px-6 py-3 font-semibold transition-colors hover:bg-gray-950 hover:text-white"
          >
            <MessageCircle className="h-5 w-5" aria-hidden="true" />
            WhatsApp
          </a>
        </div>
      </div>
    </section>
  )
}
