import Link from "next/link"
import { HardHat, MapPin, Phone, MessageCircle } from "lucide-react"
import { company, services } from "@/lib/company"

export function Footer() {
  return (
    <footer className="bg-gray-950 text-gray-300">
      <div className="container mx-auto px-4 py-12 md:py-16">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          <div className="flex flex-col gap-4">
            <Link href="/" className="flex items-center gap-2">
              <span className="bg-amber-500 text-white p-1.5 rounded-md">
                <HardHat className="h-5 w-5" aria-hidden="true" />
              </span>
              <span className="flex flex-col">
                <span className="text-lg font-bold text-white">{company.name}</span>
                <span className="text-xs text-gray-400">{company.tagline}</span>
              </span>
            </Link>
            <p className="text-sm leading-relaxed text-gray-400">
              Iskopi, zemljani radovi i uređenje dvorišta na području Bihaća i okolice, uz mogućnost dogovora i za
              druge lokacije.
            </p>
          </div>

          <div>
            <h3 className="mb-4 text-sm font-semibold uppercase tracking-wider text-white">Usluge</h3>
            <ul className="flex flex-col gap-2 text-sm">
              {services.map((s) => (
                <li key={s.id}>
                  <Link href={`/services#${s.id}`} className="hover:text-amber-400 transition-colors">
                    {s.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="mb-4 text-sm font-semibold uppercase tracking-wider text-white">Stranice</h3>
            <ul className="flex flex-col gap-2 text-sm">
              <li><Link href="/" className="hover:text-amber-400 transition-colors">Početna</Link></li>
              <li><Link href="/services" className="hover:text-amber-400 transition-colors">Usluge</Link></li>
              <li><Link href="/projects" className="hover:text-amber-400 transition-colors">Galerija</Link></li>
              <li><Link href="/about" className="hover:text-amber-400 transition-colors">O nama</Link></li>
              <li><Link href="/contact" className="hover:text-amber-400 transition-colors">Kontakt</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="mb-4 text-sm font-semibold uppercase tracking-wider text-white">Kontakt</h3>
            <ul className="flex flex-col gap-3 text-sm">
              <li className="flex items-start gap-2">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-amber-500" aria-hidden="true" />
                <a href={company.mapHref} target="_blank" rel="noopener noreferrer" className="hover:text-amber-400">
                  {company.address}
                </a>
              </li>
              <li className="flex items-center gap-2">
                <Phone className="h-4 w-4 shrink-0 text-amber-500" aria-hidden="true" />
                <a href={company.phoneHref} className="hover:text-amber-400">{company.phoneDisplay}</a>
              </li>
              <li className="flex items-center gap-2">
                <MessageCircle className="h-4 w-4 shrink-0 text-amber-500" aria-hidden="true" />
                <span>
                  <a href={company.viberHref} className="hover:text-amber-400">Viber</a>
                  {" / "}
                  <a href={company.whatsappHref} target="_blank" rel="noopener noreferrer" className="hover:text-amber-400">
                    WhatsApp
                  </a>
                </span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-2 border-t border-gray-800 pt-6 text-xs text-gray-500 sm:flex-row sm:justify-between">
          <p>&copy; {new Date().getFullYear()} {company.name}. Sva prava zadržana.</p>
          <a href={company.daibauHref} target="_blank" rel="noopener noreferrer" className="hover:text-amber-400">
            Pogledajte nas na Daibau.ba
          </a>
        </div>
      </div>
    </footer>
  )
}
