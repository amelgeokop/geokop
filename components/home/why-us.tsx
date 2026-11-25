import Image from "next/image"
import { CalendarCheck, Ruler, ShieldCheck, Wrench } from "lucide-react"

const reasons = [
  { icon: Wrench, title: "Pouzdana mehanizacija", text: "Mini bager za precizan rad i na uskim, teško pristupačnim mjestima." },
  { icon: Ruler, title: "Precizan rad", text: "Iskopi prema zadanim mjerama i dubinama, uredno i čisto gradilište." },
  { icon: CalendarCheck, title: "Poštivanje rokova", text: "Dogovoreni termini i rokovi se poštuju – bez nepotrebnog čekanja." },
  { icon: ShieldCheck, title: "Odgovoran pristup", text: "Svaki projekat, bez obzira na veličinu, radimo kao da je naš." },
]

export function WhyUs() {
  return (
    <section className="bg-muted/40 py-20">
      <div className="container mx-auto grid items-center gap-12 px-4 lg:grid-cols-2">
        <div className="relative aspect-[4/3] overflow-hidden rounded-2xl">
          <Image
            src="/images/bobcat-teren.jpg"
            alt="Ravnanje i priprema terena mini bagerom"
            fill
            className="object-cover"
            sizes="(min-width: 1024px) 50vw, 100vw"
          />
        </div>
        <div>
          <p className="mb-2 text-sm font-semibold uppercase tracking-wider text-amber-600 dark:text-amber-400">
            Zašto Geo-Kop
          </p>
          <h2 className="text-balance text-3xl font-bold md:text-4xl">Kvalitetna i efikasna usluga prilagođena vama</h2>
          <p className="mt-3 text-pretty leading-relaxed text-muted-foreground">
            Uz pouzdanu mehanizaciju, precizan rad i odgovoran pristup svakom projektu, cilj nam je pružiti uslugu
            prilagođenu potrebama naših klijenata.
          </p>
          <ul className="mt-8 grid gap-6 sm:grid-cols-2">
            {reasons.map((r) => (
              <li key={r.title} className="flex gap-3">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-amber-500 text-gray-950">
                  <r.icon className="h-5 w-5" aria-hidden="true" />
                </span>
                <div>
                  <h3 className="font-semibold">{r.title}</h3>
                  <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{r.text}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
