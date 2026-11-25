import { Hero } from "@/components/home/hero"
import { ServicesGrid } from "@/components/home/services-grid"
import { WhyUs } from "@/components/home/why-us"
import { ContactCta } from "@/components/site/contact-cta"

export default function HomePage() {
  return (
    <>
      <Hero />
      <ServicesGrid />
      <WhyUs />
      <ContactCta />
    </>
  )
}
