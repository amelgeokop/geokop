import Link from "next/link"
import { ArrowRight } from "lucide-react"
import { services } from "@/lib/company"

export function ServicesGrid() {
  return (
    <section className="bg-background py-20">
      <div className="container mx-auto px-4">
        <div className="mb-12 max-w-2xl">
          <p className="mb-2 text-sm font-semibold uppercase tracking-wider text-amber-600 dark:text-amber-400">
            Čime se bavimo
          </p>
          <h2 className="text-balance text-3xl font-bold md:text-4xl">Usluge iskopa i zemljanih radova</h2>
          <p className="mt-3 text-pretty leading-relaxed text-muted-foreground">
            Od prvog iskopa do završnog popločavanja – kompletne usluge za kuće, dvorišta i gradilišta.
          </p>
        </div>
        <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {services.map((s) => (
            <li key={s.id}>
              <Link
                href={`/services#${s.id}`}
                className="group flex h-full flex-col gap-4 rounded-xl border bg-card p-6 transition-colors hover:border-amber-500"
              >
                <span className="flex h-12 w-12 items-center justify-center rounded-lg bg-amber-500/15 text-amber-600 dark:text-amber-400">
                  <s.icon className="h-6 w-6" aria-hidden="true" />
                </span>
                <h3 className="text-lg font-semibold">{s.title}</h3>
                <p className="text-sm leading-relaxed text-muted-foreground">{s.short}</p>
                <span className="mt-auto inline-flex items-center gap-1 text-sm font-medium text-amber-600 dark:text-amber-400">
                  Saznajte više
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
