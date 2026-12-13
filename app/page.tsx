import { company } from "@/lib/company"
import { Hero } from "@/components/home/hero"
import { ServicesGrid } from "@/components/home/services-grid"
import { WhyUs } from "@/components/home/why-us"
import { ServiceAreas } from "@/components/site/service-areas"
import { Faq } from "@/components/site/faq"
import { ContactCta } from "@/components/site/contact-cta"

export default function HomePage() {
  return (
    <>
      <Hero />
      <ServicesGrid />
      <WhyUs />
      <section aria-labelledby="google-recenzije" className="bg-background px-4 py-14">
        <div className="mx-auto max-w-5xl rounded-2xl border bg-card p-6 md:p-10">
          <h2 id="google-recenzije" className="text-3xl font-bold">Google recenzije</h2>
          <p className="mt-4 text-2xl font-semibold">4.9 / 5.0 <span aria-hidden="true" className="text-amber-500">★</span></p>
          <p className="mt-1 text-muted-foreground">Na osnovu 32+ Google recenzija.</p>
          <a href={company.mapHref} target="_blank" rel="noopener noreferrer" className="mt-5 inline-block rounded-lg bg-amber-500 px-4 py-3 font-semibold text-gray-950 hover:bg-amber-400">
            Pogledajte sve recenzije ili ostavite svoju ocjenu na Googleu →
          </a>
        </div>
      </section>
      <ServiceAreas />
      <Faq />
      <ContactCta />
    </>
  )
}
