import type { Metadata } from "next"
import Image from "next/image"
import { Check } from "lucide-react"
import { company } from "@/lib/company"
import { PageHero } from "@/components/site/page-hero"
import { ContactCta } from "@/components/site/contact-cta"

export const metadata: Metadata = {
  title: "O nama",
  description: "Geo-Kop iz Bihaća – iskopi, zemljani radovi i uređenje dvorišta uz pouzdanu mehanizaciju i odgovoran pristup.",
}

const values = [
  "Iskopi mini bagerom i na teško pristupačnim mjestima",
  "Poštivanje dogovorenih rokova i cijena",
  "Uredno i čisto gradilište nakon završetka radova",
  "Rad na području Bihaća, USK-a i po dogovoru šire",
]

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="O nama"
        title="Geo-Kop – iskopi, zemljani radovi i uređenje dvorišta"
        description={company.tagline + " iz Bihaća."}
        image="/images/geo-temelji.png"
      />
      <section className="bg-background py-16 md:py-20">
        <div className="container mx-auto grid items-center gap-12 px-4 lg:grid-cols-2">
          <div className="flex flex-col gap-4 leading-relaxed text-muted-foreground">
            <h2 className="text-balance text-3xl font-bold text-foreground">Ko smo mi</h2>
            <p>
              Geo-Kop iz Bihaća bavi se izvođenjem zemljanih radova, iskopom kanala i rovova za vodovodne, elektro,
              telekomunikacijske i druge instalacije, iskopom temelja, pripremom terena te uređenjem dvorišta.
            </p>
            <p>
              Nudimo i usluge popločavanja betonskim kockama, postavljanja ivičnjaka i pripreme podloga za različite
              građevinske radove.
            </p>
            <p>
              Uz pouzdanu mehanizaciju, precizan rad i odgovoran pristup svakom projektu, cilj nam je pružiti
              kvalitetnu i efikasnu uslugu prilagođenu potrebama naših klijenata.
            </p>
            <p>
              Djelujemo na području Bihaća i okolice, uz mogućnost dogovora za projekte i na drugim lokacijama. Za
              informacije, ponude i dogovor oko izvođenja radova, kontaktirajte Geo-Kop.
            </p>
            <ul className="mt-4 flex flex-col gap-3 text-foreground">
              {values.map((v) => (
                <li key={v} className="flex items-center gap-3">
                  <Check className="h-5 w-5 shrink-0 text-amber-600 dark:text-amber-400" aria-hidden="true" />
                  {v}
                </li>
              ))}
            </ul>
          </div>
          <div className="relative aspect-[4/5] overflow-hidden rounded-2xl">
            <Image
              src="/images/geo-poplocavanje.png"
              alt="Popločan prilaz kući betonskim kockama i ivičnjacima"
              fill
              className="object-cover"
              sizes="(min-width: 1024px) 50vw, 100vw"
            />
          </div>
        </div>
      </section>
      <ContactCta />
    </>
  )
}
