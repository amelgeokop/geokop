import Image from "next/image"
import Link from "next/link"
import { Phone, ArrowRight, MapPin } from "lucide-react"
import { company } from "@/lib/company"

export function Hero() {
  return (
    <section className="relative overflow-hidden bg-gray-950 text-white">
      <Image
        src="/images/geokop-naslovna.jpg"
        alt="Geo-Kopov Bobcat E27z na gradilištu uz stambenu zgradu"
        fill
        priority
        className="object-cover object-[center_58%] opacity-50"
        sizes="100vw"
      />
      <div className="absolute inset-0 bg-gradient-to-r from-gray-950 via-gray-950/75 to-gray-950/20" />
      <div className="container relative mx-auto px-4 py-24 md:py-36">
        <p className="mb-4 inline-flex items-center gap-2 rounded-full bg-amber-500/15 px-3 py-1 text-sm font-medium text-amber-400">
          <MapPin className="h-4 w-4" aria-hidden="true" />
          {company.area}
        </p>
        <h1 className="max-w-3xl text-balance text-4xl font-bold leading-tight md:text-6xl">
          Iskopi, zemljani radovi i <span className="text-amber-400">uređenje dvorišta</span>
        </h1>
        <p className="mt-6 max-w-2xl text-pretty text-lg leading-relaxed text-gray-300">
          Geo-Kop iz Bihaća izvodi iskope mini bagerom, pripremu i nivelaciju terena, drenažu, odvoz zemlje i šute
          te popločavanje betonskim kockama. Radove za privatne i poslovne objekte izvodimo precizno i u dogovorenom
          roku, uz garanciju na stabilnost podloge.
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <a
            href={company.phoneHref}
            className="inline-flex items-center gap-2 rounded-lg bg-amber-500 px-6 py-3 font-semibold text-gray-950 transition-colors hover:bg-amber-400"
          >
            <Phone className="h-5 w-5" aria-hidden="true" />
            Pozovite {company.phoneDisplay}
          </a>
          <Link
            href="/services"
            className="inline-flex items-center gap-2 rounded-lg border border-white/30 px-6 py-3 font-semibold transition-colors hover:bg-white/10"
          >
            Naše usluge
            <ArrowRight className="h-5 w-5" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  )
}
