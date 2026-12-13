import type { Metadata } from "next"
import Image from "next/image"
import Link from "next/link"
import { notFound } from "next/navigation"
import { Check, Phone } from "lucide-react"
import { company, serviceAreas, services, siteUrl } from "@/lib/company"
import { serviceContent } from "@/lib/service-content"
import { PageHero } from "@/components/site/page-hero"
import { ContactCta } from "@/components/site/contact-cta"

export function generateStaticParams() {
  return services.map((s) => ({ slug: s.id }))
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params
  const content = serviceContent[slug]
  if (!content) return {}
  return {
    title: content.seoTitle,
    description: content.seoDescription,
    alternates: { canonical: `/services/${slug}` },
    openGraph: { title: `${content.seoTitle} | Geo-Kop`, description: content.seoDescription, url: `${siteUrl}/services/${slug}` },
  }
}

export default async function ServicePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const service = services.find((s) => s.id === slug)
  const content = serviceContent[slug]
  if (!service || !content) notFound()

  const url = `${siteUrl}/services/${slug}`
  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "Service",
      name: service.title,
      description: content.seoDescription,
      url,
      provider: { "@id": `${siteUrl}/#business` },
      areaServed: serviceAreas.map((name) => ({ "@type": "City", name })),
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Početna", item: siteUrl },
        { "@type": "ListItem", position: 2, name: "Usluge", item: `${siteUrl}/services` },
        { "@type": "ListItem", position: 3, name: service.title, item: url },
      ],
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: content.faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
    },
  ]
  const others = services.filter((s) => s.id !== slug)

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />
      <PageHero eyebrow="Usluge" title={`${service.title} – Bihać i USK`} description={content.intro} image={service.image} />

      <div className="bg-background py-16 md:py-20">
        <div className="container mx-auto grid gap-12 px-4 lg:grid-cols-[2fr_1fr]">
          <div className="flex flex-col gap-12">
            <section aria-labelledby="sta-radimo">
              <h2 id="sta-radimo" className="text-2xl font-bold md:text-3xl">Šta radimo</h2>
              <p className="mt-4 leading-relaxed text-muted-foreground">{service.description}</p>
              <ul className="mt-5 flex flex-col gap-3">
                {service.points.map((p) => (
                  <li key={p} className="flex items-start gap-3">
                    <Check className="mt-0.5 h-5 w-5 shrink-0 text-amber-600" aria-hidden="true" />
                    <span>{p}</span>
                  </li>
                ))}
              </ul>
            </section>

            <section aria-labelledby="kako-radimo">
              <h2 id="kako-radimo" className="text-2xl font-bold md:text-3xl">Kako izgleda posao</h2>
              <ol className="mt-5 flex flex-col gap-4">
                {content.steps.map((step, i) => (
                  <li key={step.title} className="flex gap-4 rounded-xl border bg-card p-5">
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-amber-500 font-bold text-gray-950">{i + 1}</span>
                    <span>
                      <span className="block font-semibold">{step.title}</span>
                      <span className="mt-1 block leading-relaxed text-muted-foreground">{step.text}</span>
                    </span>
                  </li>
                ))}
              </ol>
            </section>

            <section aria-labelledby="priprema">
              <h2 id="priprema" className="text-2xl font-bold md:text-3xl">Šta je korisno pripremiti prije poziva</h2>
              <ul className="mt-5 flex flex-col gap-3">
                {content.prepare.map((p) => (
                  <li key={p} className="flex items-start gap-3">
                    <Check className="mt-0.5 h-5 w-5 shrink-0 text-amber-600" aria-hidden="true" />
                    <span>{p}</span>
                  </li>
                ))}
              </ul>
            </section>

            <section aria-labelledby="pitanja">
              <h2 id="pitanja" className="text-2xl font-bold md:text-3xl">Česta pitanja</h2>
              <div className="mt-5 divide-y rounded-2xl border bg-card">
                {content.faqs.map((f) => (
                  <details key={f.q} className="p-5">
                    <summary className="cursor-pointer font-semibold">{f.q}</summary>
                    <p className="mt-3 leading-relaxed text-muted-foreground">{f.a}</p>
                  </details>
                ))}
              </div>
            </section>
          </div>

          <aside className="flex flex-col gap-6 lg:sticky lg:top-28 lg:self-start">
            <div className="relative aspect-[4/3] overflow-hidden rounded-2xl">
              <Image src={service.image} alt={service.title} fill className="object-cover" sizes="(min-width: 1024px) 33vw, 100vw" />
            </div>
            <div className="rounded-2xl border bg-card p-6">
              <h2 className="text-xl font-bold">Besplatna procjena</h2>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{company.serviceArea}</p>
              <a href={company.phoneHref} className="mt-4 inline-flex items-center gap-2 rounded-lg bg-amber-500 px-5 py-3 font-semibold text-gray-950 hover:bg-amber-400">
                <Phone className="h-5 w-5" aria-hidden="true" />
                {company.phoneDisplay}
              </a>
              <Link href="/contact#posalji-upit" className="mt-3 block font-semibold underline">Ili pošaljite upit</Link>
            </div>
            <div className="rounded-2xl border bg-card p-6">
              <h2 className="text-lg font-bold">Ostale usluge</h2>
              <ul className="mt-3 flex flex-col gap-2 text-sm">
                {others.map((s) => (
                  <li key={s.id}>
                    <Link href={`/services/${s.id}`} className="hover:text-amber-600 hover:underline">{s.title}</Link>
                  </li>
                ))}
              </ul>
            </div>
          </aside>
        </div>
      </div>
      <ContactCta />
    </>
  )
}
