import type { Metadata } from "next"
import { Clock, MapPin, MessageCircle, Phone } from "lucide-react"
import { company } from "@/lib/company"
import { PageHero } from "@/components/site/page-hero"

export const metadata: Metadata = {
  title: "Kontakt",
  description: `Kontaktirajte Geo-Kop Bihać za ponudu i dogovor: ${company.phoneDisplay}, ${company.address}.`,
}

const items = [
  { icon: Phone, label: "Telefon", value: company.phoneDisplay, href: company.phoneHref },
  { icon: MessageCircle, label: "WhatsApp", value: "Pošaljite poruku", href: company.whatsappHref, external: true },
  { icon: MessageCircle, label: "Viber", value: "Pošaljite poruku", href: company.viberHref },
  { icon: MapPin, label: "Adresa", value: company.address, href: company.mapHref, external: true },
]

export default function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow="Kontakt"
        title="Zatražite ponudu ili dogovorite radove"
        description="Javite se telefonom ili porukom – opišite šta vam treba i dogovorićemo izlazak na teren."
        image="/images/geo-drenaza.png"
      />
      <section className="bg-background py-16 md:py-20">
        <div className="container mx-auto grid gap-10 px-4 lg:grid-cols-2">
          <div className="flex flex-col gap-4">
            {items.map((it) => (
              <a
                key={it.label}
                href={it.href}
                {...(it.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                className="flex items-center gap-4 rounded-xl border bg-card p-5 transition-colors hover:border-amber-500"
              >
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-amber-500 text-gray-950">
                  <it.icon className="h-6 w-6" aria-hidden="true" />
                </span>
                <span>
                  <span className="block text-sm text-muted-foreground">{it.label}</span>
                  <span className="block text-lg font-semibold">{it.value}</span>
                </span>
              </a>
            ))}
            <div className="flex items-center gap-4 rounded-xl border bg-card p-5">
              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-muted text-foreground">
                <Clock className="h-6 w-6" aria-hidden="true" />
              </span>
              <span>
                <span className="block text-sm text-muted-foreground">Područje rada</span>
                <span className="block font-semibold">
                  {company.area}, ostale lokacije po dogovoru
                </span>
              </span>
            </div>
          </div>
          <div className="min-h-[400px] overflow-hidden rounded-2xl border">
            <iframe
              src={company.mapEmbed}
              title="Lokacija Geo-Kop na mapi"
              className="h-full min-h-[400px] w-full"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>
      </section>
    </>
  )
}
