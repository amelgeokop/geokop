export type ServiceContent = {
  seoTitle: string
  seoDescription: string
  intro: string
  steps: { title: string; text: string }[]
  prepare: string[]
  faqs: { q: string; a: string }[]
}

export const serviceContent: Record<string, ServiceContent> = {
  iskopi: {
    seoTitle: "Iskopi mini bagerom Bihać",
    seoDescription: "Mašinski iskopi mini bagerom u Bihaću i Unsko-sanskom kantonu: dvorišta, uske parcele, šahte i priključke, uz odvoz zemlje i šute. Pozovite 060 32 36 364.",
    intro:
      "Mini bager je najpraktičniji kad je prostor ograničen: u dvorištima, uz postojeće kuće, kroz uske prolaze i na parcelama gdje veća mehanizacija ne može proći. Radimo precizno, uz što manje oštećenja okoline, a po potrebi odmah odvozimo višak zemlje.",
    steps: [
      { title: "Dogovor i pregled terena", text: "Pozovete nas ili pošaljete upit, dogovorimo što treba iskopati i po potrebi pogledamo lokaciju ili fotografije parcele." },
      { title: "Ponuda", text: "Na osnovu obima i uslova pristupa dajemo procjenu radova. Procjena je besplatna." },
      { title: "Iskop", text: "Iskopavamo prema dogovorenim mjerama i dubinama, uz poštivanje postojećih objekata i instalacija." },
      { title: "Odvoz i čišćenje", text: "Po dogovoru utovaramo i odvozimo višak zemlje i šute, a gradilište ostavljamo uredno." },
    ],
    prepare: [
      "Označite gdje i do koje dubine treba kopati",
      "Provjerite gdje prolaze postojeće instalacije (voda, struja, kanalizacija)",
      "Osigurajte pristup mašini do parcele",
      "Recite nam da li treba odvoz zemlje ili ostaje na parceli",
    ],
    faqs: [
      { q: "Može li mini bager ući u usko dvorište?", a: "U većini slučajeva da, upravo zato se koristi mini bager. Pošaljite nam širinu prolaza ili fotografiju pa ćemo potvrditi unaprijed." },
      { q: "Odvozite li iskopanu zemlju?", a: "Da, utovar, prijevoz i odvoz zemlje i građevinskog otpada na deponiju radimo po dogovoru." },
      { q: "Radite li iskope za šahte i priključke?", a: "Da, iskopavamo za šahte, priključke na vodu, kanalizaciju i struju, kao i uz postojeće objekte." },
    ],
  },
  temelji: {
    seoTitle: "Iskop temelja Bihać",
    seoDescription: "Iskop temelja za kuće, garaže, ograde i pomoćne objekte u Bihaću i USK. Radimo prema projektu ili dogovoru, uz tačne mjere i dubine.",
    intro:
      "Temelj je osnova svake građevine, pa je važno da iskop bude tačan po mjerama i dubini. Radimo prema projektu ili prema dogovoru s majstorom koji gradi, tako da je temelj spreman za armaturu i betoniranje.",
    steps: [
      { title: "Iskolčenje", text: "Prije iskopa potrebno je obilježiti gabarite objekta. Ako imate geodetu ili projektanta, radimo prema njegovim oznakama." },
      { title: "Iskop do projektovane dubine", text: "Kopamo trake ili cijelu jamu do zadane kote, uz ravno dno i uredne stranice." },
      { title: "Priprema dna", text: "Po dogovoru radimo nasipanje i zbijanje podloge ispod temelja." },
      { title: "Odvoz viška", text: "Višak zemlje odvozimo ili ga razastiremo po parceli, kako se dogovorimo." },
    ],
    prepare: [
      "Projekat ili skica s dimenzijama temelja",
      "Obilježeni gabariti objekta na terenu",
      "Informacija o tlu ako je poznata (kamen, glina, podzemna voda)",
      "Mjesto gdje se može privremeno deponovati zemlja",
    ],
    faqs: [
      { q: "Radite li iskop za podrum?", a: "Da, radimo iskop za podrume i suterene, uz pažljiv pristup susjednim objektima i putevima." },
      { q: "Treba li mi projekat da bih naručio iskop?", a: "Za gradnju kuće da, ali za manje objekte, garaže i ograde dovoljna je jasna skica s mjerama. Javite nam šta imate pa ćemo se dogovoriti." },
      { q: "Mogu li zakazati iskop prije nego završim papire?", a: "Termin možemo dogovoriti, ali radovi se izvode tek kad imate sve potrebne dozvole za gradnju." },
    ],
  },
  kanali: {
    seoTitle: "Kanali za vodu, struju, optiku i gas Bihać",
    seoDescription: "Iskop kanala i rovova za vodovod, kanalizaciju, struju, optiku i plin u Bihaću i USK, uz zatrpavanje nakon polaganja instalacija.",
    intro:
      "Iskopavamo rovove za sve vrste priključaka: vodovod, kanalizaciju, elektro i telekomunikacijske instalacije (optika) te plin. Nakon što majstor položi cijevi ili kablove, rov pažljivo zatrpavamo i zbijamo.",
    steps: [
      { title: "Trasa", text: "Zajedno s vama ili majstorom dogovorimo trasu kanala, širinu i dubinu." },
      { title: "Iskop rova", text: "Kopamo uskim i ravnim rovom, prilagođenim vrsti instalacije." },
      { title: "Polaganje", text: "Instalaciju polaže vaš instalater ili nadležno preduzeće, a mi ostajemo na raspolaganju za potrebne korekcije." },
      { title: "Zatrpavanje", text: "Nakon polaganja rov zatrpavamo i zbijamo, a viška zemlje odvozimo po dogovoru." },
    ],
    prepare: [
      "Trasa i tačka priključka (šahta, mjerni ormarić, kućni priključak)",
      "Uvjeti nadležnog preduzeća za vodu, struju ili plin",
      "Pristup parceli i slobodan prostor za deponiju zemlje",
      "Informacija o postojećim instalacijama na trasi",
    ],
    faqs: [
      { q: "Polažete li i cijevi i kablove?", a: "Mi radimo iskop i zatrpavanje rova. Polaganje instalacije obavlja instalater, a rad s nadležnim preduzećem ostaje na vama." },
      { q: "Koliko dubok treba biti rov?", a: "Dubina ovisi o vrsti instalacije i uvjetima nadležnog preduzeća. Kopamo tačno na traženu dubinu." },
      { q: "Radite li i rovove za drenažu?", a: "Da, kanali za drenažu spadaju u iste radove. Više o tome na stranici Drenaža." },
    ],
  },
  teren: {
    seoTitle: "Priprema i ravnanje terena Bihać",
    seoDescription: "Skidanje humusa, ravnanje, nasipanje i zbijanje podloge za gradnju i popločavanje u Bihaću i USK, uz dovoz tampona i odvoz viška zemlje.",
    intro:
      "Dobra priprema terena je ono što određuje koliko će dugo trajati kuća, plato ili popločana površina. Uklanjamo humus, ravnamo i oblikujemo teren, nasipamo tampon ili šljunak i zbijamo podlogu.",
    steps: [
      { title: "Skidanje humusa", text: "Uklanjamo gornji, plodni sloj koji nije pogodan za nosivu podlogu." },
      { title: "Ravnanje i nivelacija", text: "Oblikujemo teren prema željenim kotama i nagibima, uz odvod vode od objekta." },
      { title: "Nasipanje", text: "Po dogovoru dovozimo tampon ili šljunak i nasipamo u slojevima." },
      { title: "Zbijanje", text: "Podlogu nabijamo kako bi bila stabilna za ploču, behaton ili druge radove." },
    ],
    prepare: [
      "Željena visina i nagib završne površine",
      "Šta će se graditi ili postavljati na tom terenu",
      "Gdje se deponuje ili odvozi višak zemlje",
      "Pristup za mašine i kamion s materijalom",
    ],
    faqs: [
      { q: "Dovozite li tampon i šljunak?", a: "Da, dovoz tampona i šljunka radimo po dogovoru, uz nasipanje i zbijanje podloge." },
      { q: "Mogu li naručiti pripremu terena i popločavanje zajedno?", a: "Da, to je česta kombinacija. Isti izvođač radi podlogu i behaton, pa nema čekanja između faza." },
      { q: "Šta s viškom zemlje?", a: "Odvozimo ga na deponiju ili ga razastremo na vašoj parceli, kako vam odgovara." },
    ],
  },
  drenaza: {
    seoTitle: "Drenaža oko kuće i temelja Bihać",
    seoDescription: "Izrada drenaže oko temelja i na parcelama u Bihaću i USK: drenažne cijevi, geotekstil i šljunak, odvodnja oborinskih voda.",
    intro:
      "Voda koja se zadržava uz temelje uzrokuje vlagu, pukotine i oštećenja zidova. Drenaža odvodi vodu od objekta, a pravilno izvedena štiti kuću dugi niz godina.",
    steps: [
      { title: "Procjena problema", text: "Pogledamo gdje se voda zadržava i kuda se može odvesti." },
      { title: "Iskop kanala", text: "Kopamo kanal uz temelj ili kroz parcelu, s potrebnim nagibom prema izlivu." },
      { title: "Polaganje sistema", text: "Polažemo drenažne cijevi u šljunak, uz geotekstil koji sprječava začepljenje." },
      { title: "Zatrpavanje", text: "Zatrpavamo kanal odgovarajućim slojevima i vraćamo površinu u red." },
    ],
    prepare: [
      "Fotografije ili opis mjesta gdje se zadržava voda",
      "Mjesto gdje se voda može ispustiti (kanal, šahta, teren niže)",
      "Informacija o tome da li je objekat već izoliran",
    ],
    faqs: [
      { q: "Radite li drenažu na već useljenoj kući?", a: "Da, kopamo uz temelj s vanjske strane, uz pažljiv rad oko zidova, stepenica i terase." },
      { q: "Šta je geotekstil i čemu služi?", a: "To je propusna tkanina koja štiti šljunak i cijevi od zamuljivanja, pa drenaža ostaje funkcionalna." },
      { q: "Možete li riješiti i vodu s prilaza ili dvorišta?", a: "Da, izvodimo odvodnju oborinskih voda, uključujući linijske odvodne kanale uz popločane površine." },
    ],
  },
  poplocavanje: {
    seoTitle: "Popločavanje behatonom Bihać",
    seoDescription: "Popločavanje betonskim kockama (behaton), ivičnjaci i priprema podloge za prilaze, staze, parkinge i terase u Bihaću i USK. Referenca: Park Residence Sarajevo.",
    intro:
      "Popločavanje je onoliko dobro koliko je dobra podloga ispod njega. Zato radimo cijeli posao: iskop, tampon, zbijanje, ivičnjake i postavljanje behatona. Radili smo i na većim projektima, poput Park Residence u Sarajevu.",
    steps: [
      { title: "Mjere i izbor ploče", text: "Dogovorimo površinu, oblik i vrstu betonskih kocki, te nagibe za odvod vode." },
      { title: "Iskop i podloga", text: "Iskopamo do potrebne dubine, nasipamo tampon i zbijamo u slojevima." },
      { title: "Ivičnjaci", text: "Postavljamo ivičnjake koji drže behaton na mjestu i oblikuju rub površine." },
      { title: "Postavljanje i fugiranje", text: "Polažemo kocke, režemo ih na rubovima, nabijamo i fugiramo pijeskom." },
    ],
    prepare: [
      "Skica površine koju treba popločati, s dimenzijama",
      "Izabran tip i boja behatona, ili savjet od nas",
      "Mjesto za privremeno odlaganje materijala",
      "Odluka gdje ide odvodnja vode s površine",
    ],
    faqs: [
      { q: "Radite li samo postavljanje ili i podlogu?", a: "Radimo kompletno: iskop, tampon, zbijanje, ivičnjake i postavljanje. Podloga je najvažniji dio trajnosti." },
      { q: "Koje površine popločavate?", a: "Prilaze, staze, parking, terase i dvorišta, kako za privatne tako i za poslovne objekte." },
      { q: "Imate li referencu na većem projektu?", a: "Da, izveli smo popločavanje, drenažu i parterno uređenje na projektu Park Residence u Sarajevu. Fotografije su u galeriji." },
    ],
  },
  dvoriste: {
    seoTitle: "Uređenje dvorišta Bihać",
    seoDescription: "Kompletno uređenje dvorišta i okućnice u Bihaću i USK: iskop, ravnanje, priprema za travnjak, popločavanje i drenaža na jednom mjestu.",
    intro:
      "Uređenje dvorišta često znači nekoliko radova odjednom: iskop, ravnanje, nasipanje, odvodnja i popločavanje. Kad jedna ekipa vodi cijeli posao, nema čekanja između faza, a rezultat je uredan i dugotrajan.",
    steps: [
      { title: "Plan prostora", text: "Zajedno dogovorimo šta gdje ide: prilaz, staze, travnjak, terasa, odvodnja." },
      { title: "Zemljani radovi", text: "Iskopamo, poravnamo, odvezemo višak i pripremimo podlogu." },
      { title: "Odvodnja", text: "Gdje je potrebno, izvodimo drenažu ili linijske odvode." },
      { title: "Završni radovi", text: "Popločavamo, postavljamo ivičnjake i pripremamo zemlju za travnjak." },
    ],
    prepare: [
      "Skica ili fotografije dvorišta",
      "Spisak onoga što želite urediti (prilaz, staza, terasa, travnjak)",
      "Okvirni budžet i rok, da prilagodimo faze",
    ],
    faqs: [
      { q: "Mogu li radove podijeliti u faze?", a: "Da, često se prvo radi teren i odvodnja, a popločavanje kasnije. Dogovorimo redoslijed prema vašem budžetu." },
      { q: "Radite li pripremu za travnjak?", a: "Da, pripremamo teren za travnjak: ravnanje, oblikovanje i nasipanje zemlje." },
      { q: "Radite li izvan Bihaća?", a: "Da, radimo na području Bihaća, Cazina i okolnih općina USK-a, a po dogovoru i u ostatku BiH." },
    ],
  },
}
