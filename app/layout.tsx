import type React from "react"
import type { Metadata, Viewport } from "next"
import Script from "next/script"
import { Montserrat, Poppins } from "next/font/google"
import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { ThemeProvider } from "@/components/theme-provider"
import { ScrollToTop } from "@/components/scroll-to-top"
import { company, serviceAreas, siteUrl } from "@/lib/company"

import "./globals.css"

const montserrat = Montserrat({ subsets: ["latin", "latin-ext"], weight: ["600", "700", "800"], variable: "--font-montserrat", display: "swap" })
const poppins = Poppins({ subsets: ["latin", "latin-ext"], weight: ["300", "400", "500", "600", "700"], variable: "--font-poppins", display: "swap" })

const description =
  "Geo-Kop Bihać: iskopi mini bagerom, iskop temelja, kanali za vodu, struju, optiku i gas, ravnanje terena, drenaža, popločavanje betonskim kockama i uređenje dvorišta u Unsko-sanskom kantonu. Tel: 060 32 36 364."

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Geo-Kop | Iskopi mini bagerom i zemljani radovi Bihać, USK",
    template: "%s | Geo-Kop Bihać",
  },
  description,
  keywords: [
    "Geo-Kop",
    "iskopi Bihać",
    "mini bager Bihać",
    "zemljani radovi Bihać",
    "iskop temelja",
    "kanali za vodu",
    "popločavanje Bihać",
    "behaton",
    "uređenje dvorišta",
    "Unsko-sanski kanton",
    "iskopi Cazin",
    "iskopi USK",
  ],
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "bs_BA",
    siteName: "Geo-Kop",
    url: siteUrl,
    title: "Geo-Kop | Iskopi mini bagerom i zemljani radovi Bihać",
    description,
    images: [{ url: "/images/geokop-naslovna.jpg", alt: "Geo-Kop Bobcat E27z na gradilištu" }],
  },
  twitter: { card: "summary_large_image", title: "Geo-Kop | Iskopi i zemljani radovi Bihać", description, images: ["/images/geokop-naslovna.jpg"] },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 } },
  formatDetection: { telephone: true },
}

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#f59e0b" },
    { media: "(prefers-color-scheme: dark)", color: "#111827" },
  ],
}

const jsonLd = {
  "@context": "https://schema.org",
  "@type": ["LocalBusiness", "HomeAndConstructionBusiness"],
  "@id": `${siteUrl}/#business`,
  name: company.name,
  description,
  url: siteUrl,
  telephone: "+387603236364",
  email: company.email,
  image: `${siteUrl}/images/geokop-naslovna.jpg`,
  logo: `${siteUrl}/images/geokop-logo.png`,
  priceRange: "$$",
  address: { "@type": "PostalAddress", streetAddress: "Hasan-bega Bišćevića", postalCode: "77000", addressLocality: "Bihać", addressCountry: "BA" },
  areaServed: serviceAreas.map((name) => ({ "@type": "City", name })),
  sameAs: [company.daibauHref, company.mapHref],
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="bs" className={`${montserrat.variable} ${poppins.variable}`} suppressHydrationWarning>
      <head>
        <Script id="google-tag-manager" strategy="afterInteractive">
          {`(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src='https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);})(window,document,'script','dataLayer','GTM-MBL6LZ5X');`}
        </Script>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />
      </head>
      <body className="font-sans antialiased">
        <noscript>
          <iframe src="https://www.googletagmanager.com/ns.html?id=GTM-MBL6LZ5X" height="0" width="0" style={{ display: "none", visibility: "hidden" }} title="Google Tag Manager" />
        </noscript>
        <ThemeProvider attribute="class" defaultTheme="light" enableSystem disableTransitionOnChange>
          <div className="flex min-h-screen flex-col">
            <Navbar />
            <main className="flex-grow">{children}</main>
            <Footer />
            <ScrollToTop />
          </div>
        </ThemeProvider>
      </body>
    </html>
  )
}
