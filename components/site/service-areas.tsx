import { serviceAreas } from "@/lib/company"

export function ServiceAreas() {
  return (
    <section aria-labelledby="podrucje-rada" className="bg-muted/40 px-4 py-14">
      <div className="mx-auto max-w-5xl">
        <h2 id="podrucje-rada" className="text-3xl font-bold">Iskopi i zemljani radovi u Unsko-sanskom kantonu</h2>
        <p className="mt-3 max-w-3xl leading-relaxed text-muted-foreground">
          Sa sjedištem u Bihaću izvodimo iskope mini bagerom, iskope temelja, kanale za instalacije, drenažu i popločavanje u cijelom USK-u i po dogovoru širom Bosne i Hercegovine.
        </p>
        <ul className="mt-6 flex flex-wrap gap-2">
          {serviceAreas.map((a) => (
            <li key={a} className="rounded-full border bg-card px-4 py-2 text-sm font-medium">{a}</li>
          ))}
        </ul>
      </div>
    </section>
  )
}
