import { ParkResidenceGallery } from "@/components/site/park-residence-gallery"
import type { Metadata } from "next"
import Image from "next/image"
import Link from "next/link"
import { PageHero } from "@/components/site/page-hero"
import { ContactCta } from "@/components/site/contact-cta"

export const metadata: Metadata = {
  alternates: { canonical: "/projects" },
  title: "Galerija radova",
  description: "Pogledajte vrste radova koje Geo-Kop izvodi: iskopi, kanali, temelji, drenaža, popločavanje i uređenje dvorišta.",
}

const projects = [
  { image: "poplocavanje", title: "Popločavanje dvorišta", description: "Betonske kocke uz kamene zidove i stepenice.", alt: "Popločano dvorište uz kamene stepenice", position: "object-center", service: "poplocavanje" },
  { image: "bobcat-e27z", title: "Radovi mini bagerom", description: "Naš Bobcat E27z na gradilištu uz stambeni objekt.", alt: "Bobcat E27z na gradilištu", position: "object-center", service: "iskopi" },
  { image: "vodovod", title: "Iskop kanala za vodovod", description: "Otvoreni rov s položenom vodovodnom cijevi.", alt: "Vodovodna cijev s plavim spojem u iskopanom rovu", position: "object-center", service: "kanali" },
  { image: "priprema-terena", title: "Priprema i ravnanje terena", description: "Zemljani radovi i oblikovanje parcele.", alt: "Poravnat teren s tragovima gusjenica", position: "object-[center_72%]", service: "teren" },
  { image: "odvodnja", title: "Linijska odvodnja", description: "Odvodni kanal uz popločanu površinu ispred ulaza.", alt: "Metalna odvodna rešetka uz popločani ulaz", position: "object-bottom", service: "drenaza" },
  { image: "uredjenje-okucnice", title: "Uređenje okoliša zgrade", description: "Popločana pješačka staza uz zelene površine.", alt: "Popločana staza uz travnjak i stambenu zgradu", position: "object-[center_68%]", service: "dvoriste" },
]

export default function ProjectsPage() {
  return (
    <>
      <PageHero
        eyebrow="Galerija"
        title="Odabrani radovi"
        description="Fotografije s gradilišta i završenih radova Geo-Kop."
        image="/images/radovi/uredjenje-okucnice.jpg"
      />
      <section aria-labelledby="park-residence" className="bg-background pt-16 md:pt-20">
        <div className="container mx-auto px-4">
          <article className="overflow-hidden rounded-2xl border bg-card">
            <div className="p-6 md:p-8">
              <h2 id="park-residence" className="text-2xl font-bold md:text-3xl">Park Residence Sarajevo</h2>
              <p className="mt-3 max-w-3xl leading-relaxed text-muted-foreground">
                Na projektu Park Residence u Sarajevu izveli smo popločavanje pješačkih staza i vanjskih površina,
                drenažne radove i kompletno parterno uređenje oko objekta.
              </p>
            </div>
            <div className="grid gap-px bg-border sm:grid-cols-2">
              <div className="relative aspect-[4/3]">
                <Image
                  src="/images/radovi/park-residence-sarajevo.jpg"
                  alt="Popločane staze i uređene površine ispred stambenih zgrada Park Residence Sarajevo"
                  fill
                  className="object-cover object-[center_68%]"
                  sizes="(min-width: 640px) 50vw, 100vw"
                />
              </div>
              <ParkResidenceGallery />
            </div>
          </article>
        </div>
      </section>
      <section className="bg-background py-16 md:py-20">
        <div className="container mx-auto px-4">
          <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {projects.map((project) => (
              <li key={project.image}>
                <Link href={`/services/${project.service}`} className="group block overflow-hidden rounded-xl border bg-card">
                  <div className="relative aspect-[4/3] overflow-hidden">
                    <Image
                      src={`/images/radovi/${project.image}.jpg`}
                      alt={project.alt}
                      fill
                      className={`object-cover transition-transform duration-500 group-hover:scale-105 ${project.position}`}
                      sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                    />
                  </div>
                  <div className="p-5">
                    <h2 className="font-semibold">{project.title}</h2>
                    <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{project.description}</p>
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
