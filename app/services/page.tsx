import type { Metadata } from "next"
import Image from "next/image"
import Link from "next/link"
import { Check } from "lucide-react"
import { company, services } from "@/lib/company"
import { PageHero } from "@/components/site/page-hero"
import { Faq } from "@/components/site/faq"
import { ContactCta } from "@/components/site/contact-cta"

export const metadata: Metadata = {
  alternates: { canonical: "/services" },
  title: "Usluge",
  description:
    "Iskopi mini bagerom, iskop temelja, kanali za vodu, struju, optiku i gas, priprema terena, drenaža, popločavanje i uređenje dvorišta u Bihaću.",
}

export default function ServicesPage() {
  return (
    <>
      <PageHero
        eyebrow="Usluge"
        title="Sve što vam treba – od iskopa do popločavanja"
        description={company.serviceArea}
        image="/images/radovi/vodovod.jpg"
      />
      <div className="bg-background py-16 md:py-20">
        <div className="container mx-auto flex flex-col gap-16 px-4 md:gap-24">
          {services.map((s, i) => (
            <section key={s.id} id={s.id} className="grid scroll-mt-24 items-center gap-8 lg:grid-cols-2 lg:gap-12">
              <div className={`relative aspect-[4/3] overflow-hidden rounded-2xl ${i % 2 === 1 ? "lg:order-2" : ""}`}>
                <Image src={s.image || "/placeholder.svg"} alt={s.title} fill className="object-cover" sizes="(min-width: 1024px) 50vw, 100vw" />
              </div>
              <div>
                <span className="mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-amber-500 text-gray-950">
                  <s.icon className="h-6 w-6" aria-hidden="true" />
                </span>
                <h2 className="text-balance text-3xl font-bold">{s.title}</h2>
                <p className="mt-4 text-pretty leading-relaxed text-muted-foreground">{s.description}</p>
                <ul className="mt-6 flex flex-col gap-3">
                  {s.points.map((p) => (
                    <li key={p} className="flex items-center gap-3">
                      <Check className="h-5 w-5 shrink-0 text-amber-600 dark:text-amber-400" aria-hidden="true" />
                      <span>{p}</span>
                    </li>
                  ))}
                </ul>
                <Link href={`/services/${s.id}`} className="mt-6 inline-block font-semibold text-amber-700 underline hover:text-amber-600">
                  Saznajte više o usluzi →
                </Link>
              </div>
            </section>
          ))}
        </div>
      </div>
      <Faq />
      <ContactCta />
    </>
  )
}
