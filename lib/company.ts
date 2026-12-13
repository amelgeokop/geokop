import { Cable, Droplets, Home, LayoutGrid, Mountain, Shovel, Trees, type LucideIcon } from "lucide-react"

export const company = {
  name: "Geo-Kop",
  tagline: "Mašinski iskopi i zemljani radovi",
  city: "Bihać",
  address: "Hasan-bega Bišćevića, 77000 Bihać",
  phoneDisplay: "060 32 36 364",
  phoneHref: "tel:+387603236364",
  whatsappHref: "https://wa.me/387603236364",
  viberHref: "viber://chat?number=%2B387603236364",
  daibauHref: "https://www.daibau.ba/izvodjac/geo-kop",
  mapEmbed: "https://www.google.com/maps?cid=8869037760494499090&output=embed",
  mapHref: "https://maps.app.goo.gl/emqhvKoRzL6kHKyq9?g_st=ic",
  area: "Bihać, Cazin i po dogovoru ostatak Bosne i Hercegovine",
  serviceArea: "Radove izvodimo na području Bihaća, Cazina i po dogovoru u ostatku Bosne i Hercegovine.",
  email: "geokop26@gmail.com",
}

export type Service = {
  id: string
  title: string
  short: string
  description: string
  points: string[]
  image: string
  icon: LucideIcon
}

export const services: Service[] = [
  {
    id: "iskopi",
    title: "Iskopi mini bagerom",
    short: "Precizni mašinski iskopi mini bagerom na teško pristupačnim mjestima, uz mogućnost utovara i odvoza viška zemlje i građevinskog materijala.",
    description:
      "Mini bager omogućava brz i precizan rad i tamo gdje veća mehanizacija ne može prići – u dvorištima, uz postojeće objekte i na uskim parcelama.",
    points: [
      "Mašinski iskopi mini bagerom za temelje, kanale, drenažu i uređenje okućnica",
      "Iskopi za priključke i šahte uz postojeće objekte",
      "Utovar, prijevoz i odvoz zemlje, šute i građevinskog otpada na deponiju",
      "Dovoz tampona i šljunka po dogovoru",
    ],
    image: "/images/bobcat-hero.jpg",
    icon: Shovel,
  },
  {
    id: "temelji",
    title: "Iskop temelja",
    short: "Iskopi temelja za kuće, garaže, pomoćne objekte i ograde.",
    description:
      "Izvodimo iskope temelja prema projektu ili dogovoru, uz poštivanje zadanih mjera i dubina, kako bi temelj bio spreman za dalje radove.",
    points: ["Temelji za kuće i garaže", "Temeljne trake i ograde", "Iskop podruma"],
    image: "/images/bobcat-temelji.jpg",
    icon: Home,
  },
  {
    id: "kanali",
    title: "Kanali i rovovi za instalacije",
    short: "Kanali za vodu, kanalizaciju, struju, optiku i gas.",
    description:
      "Iskopavamo kanale i rovove za vodovodne, kanalizacione, elektro, telekomunikacijske (optika) i plinske instalacije, te vršimo zatrpavanje nakon polaganja.",
    points: ["Vodovod i kanalizacija", "Elektro i optičke instalacije", "Plinske instalacije i zatrpavanje"],
    image: "/images/radovi/vodovod.jpg",
    icon: Cable,
  },
  {
    id: "teren",
    title: "Priprema i ravnanje terena",
    short: "Ravnanje, nasipanje i priprema podloga za gradnju.",
    description:
      "Pripremamo teren za gradnju i završne radove: uklanjanje humusa, nasipanje, ravnanje i nabijanje podloge za betonske ploče, opločnike i druge radove.",
    points: [
      "Skidanje humusa i ravnanje terena",
      "Mašinski iskopi mini bagerom pri pripremi okućnica, temelja i kanala za drenažu",
      "Prijevoz materijala i odvoz viška zemlje, šute i građevinskog otpada na deponiju",
      "Dovoz tampona i šljunka po dogovoru, nasipanje i zbijanje podloge",
    ],
    image: "/images/bobcat-teren.jpg",
    icon: Mountain,
  },
  {
    id: "drenaza",
    title: "Drenaža",
    short: "Odvodnja vode oko objekata i na zemljištu.",
    description:
      "Izvodimo drenažne sisteme oko temelja i na parcelama kako bismo zaštitili objekat od vlage i spriječili zadržavanje vode na terenu.",
    points: ["Drenaža oko temelja", "Odvodnja oborinskih voda", "Drenažne cijevi, geotekstil i šljunak"],
    image: "/images/geo-drenaza.png",
    icon: Droplets,
  },
  {
    id: "poplocavanje",
    title: "Popločavanje i ivičnjaci",
    short: "Betonske kocke, ivičnjaci i priprema podloge.",
    description:
      "Nudimo popločavanje betonskim kockama (behaton), postavljanje ivičnjaka i kompletnu pripremu podloge za prilaze, staze, parkinge i terase.",
    points: ["Popločavanje betonskim kockama", "Postavljanje ivičnjaka", "Prilazi, staze, parking i terase"],
    image: "/images/geo-poplocavanje.png",
    icon: LayoutGrid,
  },
  {
    id: "dvoriste",
    title: "Uređenje dvorišta",
    short: "Kompletno uređenje dvorišta i okoliša.",
    description:
      "Od iskopa i ravnanja do pripreme za travnjak i popločavanja – uređujemo dvorišta i okoliš kuća prema vašim željama.",
    points: ["Ravnanje i oblikovanje dvorišta", "Priprema za travnjak", "Uređenje okoliša oko objekta"],
    image: "/images/bobcat-dvoriste.jpg",
    icon: Trees,
  },
]

export const siteUrl = "https://www.geo-kop.com"

export const serviceAreas = [
  "Bihać",
  "Cazin",
  "Velika Kladuša",
  "Bosanska Krupa",
  "Bužim",
  "Sanski Most",
  "Ključ",
  "Bosanski Petrovac",
  "Krupa na Uni",
  "Drvar",
]

export const faqs = [
  {
    q: "Na kojem području izvodite iskope i zemljane radove?",
    a: "Radimo u Unsko-sanskom kantonu: Bihać, Cazin, Velika Kladuša, Bosanska Krupa, Bužim, Sanski Most, Ključ i okolna mjesta, a po dogovoru i u ostatku Bosne i Hercegovine.",
  },
  {
    q: "Koliko košta iskop mini bagerom?",
    a: "Cijena ovisi o vrsti i obimu radova, dubini iskopa, pristupu parceli i odvozu zemlje. Pozovite nas na 060 32 36 364 ili pošaljite upit, a procjenu radova dajemo besplatno.",
  },
  {
    q: "Radite li iskop za temelje, kanalizaciju, vodovod i struju?",
    a: "Da. Izvodimo iskope temelja, kanale za vodu, kanalizaciju, struju, optiku i plin te zatrpavanje nakon polaganja instalacija.",
  },
  {
    q: "Možete li odvesti višak zemlje i šute?",
    a: "Da, nudimo utovar, prijevoz i odvoz zemlje, šute i građevinskog otpada, kao i dovoz tampona i šljunka po dogovoru.",
  },
  {
    q: "Radite li popločavanje betonskim kockama i uređenje dvorišta?",
    a: "Da. Radimo pripremu podloge, popločavanje behatonom, postavljanje ivičnjaka, drenažu i kompletno uređenje dvorišta.",
  },
]
