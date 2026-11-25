import Image from "next/image"

export function PageHero({
  eyebrow,
  title,
  description,
  image,
}: {
  eyebrow: string
  title: string
  description: string
  image: string
}) {
  return (
    <section className="relative overflow-hidden bg-gray-950 text-white">
      <Image src={image || "/placeholder.svg"} alt="" fill priority className="object-cover opacity-40" sizes="100vw" />
      <div className="absolute inset-0 bg-gradient-to-r from-gray-950 via-gray-950/80 to-transparent" />
      <div className="container relative mx-auto px-4 py-20 md:py-28">
        <p className="mb-3 text-sm font-semibold uppercase tracking-wider text-amber-400">{eyebrow}</p>
        <h1 className="max-w-2xl text-balance text-4xl font-bold leading-tight md:text-5xl">{title}</h1>
        <p className="mt-4 max-w-xl text-pretty text-lg leading-relaxed text-gray-300">{description}</p>
      </div>
    </section>
  )
}
