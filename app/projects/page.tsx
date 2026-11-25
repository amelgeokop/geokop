import type { Metadata } from "next"
import Image from "next/image"
import Link from "next/link"
import { services } from "@/lib/company"
import { PageHero } from "@/components/site/page-hero"
import { ContactCta } from "@/components/site/contact-cta"

export const metadata: Metadata = {
  title: "Galerija radova",
  description: "Pogledajte vrste radova koje Geo-Kop izvodi: iskopi, kanali, temelji, drenaža, popločavanje i uređenje dvorišta.",
}

export default function ProjectsPage() {
  return (
    <>
      <PageHero
        eyebrow="Galerija"
        title="Radovi koje izvodimo"
        description="Pregled vrsta radova koje svakodnevno izvodimo na terenu u Bihaću i okolici."
        image="/images/geo-dvoriste.png"
      />
      <section className="bg-background py-16 md:py-20">
        <div className="container mx-auto px-4">
          <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {services.map((s) => (
              <li key={s.id}>
                <Link href={`/services#${s.id}`} className="group block overflow-hidden rounded-xl border bg-card">
                  <div className="relative aspect-[4/3] overflow-hidden">
                    <Image
                      src={s.image || "/placeholder.svg"}
                      alt={s.title}
                      fill
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                      sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                    />
                  </div>
                  <div className="p-5">
                    <h2 className="font-semibold">{s.title}</h2>
                    <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{s.short}</p>
                  </div>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>
      <ContactCta />
    </>
  )
}
