import type { Metadata, Viewport } from "next"
import "./globals.css"
import { Poppins } from "next/font/google"
import localFont from "next/font/local"
import type React from "react"
import SchemaOrg from "../components/schema-org"
import MotionProvider from "@/components/MotionProvider"
import Header from "@/components/Header"
import IljaBio from "@/components/IljaBio"
import Footer from "@/components/ui/Footer"
import { isFullTime } from "@/lib/schedule"

// Pages are prerendered, but re-rendered at most hourly so the date-driven
// schedule (data/schedule.ts) switches over on its own, without a redeploy
export const revalidate = 3600

const customFont = localFont({
  src: "../public/fonts/DreamAvenue.ttf",
  variable: "--font-custom",
  display: "swap",
})

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-poppins",
  display: "swap",
})

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#fafaf9",
}

export const metadata: Metadata = {
  title: "Praktijk aan de Dijk | Pedicure Haarlem Noord",
  description:
    "Pedicure praktijk in Haarlem Noord. Pedicure vanaf €38, ook spa behandelingen, gellak, scrub & nagelbeugels. ✓ Persoonlijke aandacht ✓ Direct afspraak maken",
  metadataBase: new URL("https://praktijkaandedijk.com"),
  keywords: [
    "pedicure Haarlem",
    "pedicure Haarlem Noord",
    "cosmetische pedicure Haarlem",
    "voetverzorging Haarlem",
    "voetzorg Haarlem",
    "spa behandeling voeten",
    "scrub masker voeten Haarlem",
    "likdoorn verwijderen Haarlem",
    "nagelverzorging Haarlem",
    "nagelbeugel Haarlem",
    "gellak voeten Haarlem",
    "eelt verwijderen Haarlem",
    "ingegroeide nagel Haarlem",
    "scrub en masker voeten",
    "pedicure praktijk Slaperdijkweg",
    "pedicure behandeling Haarlem",
    "pedicure afspraak maken Haarlem",
    "pedicure in de buurt Haarlem",
    "wellness voeten Haarlem",
    "cadeaubon pedicure Haarlem",
    "pedicure Santpoort",
    "pedicure IJmuiden",
    "pedicure Driehuis",
    "pedicure Velserbroek",
    "pedicure Spaarndam",
    "pedicure Heemstede",
    "pedicure Kennemerland",
  ],
  openGraph: {
    title: "Praktijk aan de Dijk | Pedicure Haarlem Noord",
    description:
      "Pedicure praktijk in Haarlem Noord. Pedicure, spa behandelingen, gellak en scrub. Direct een afspraak maken!",
    url: "https://praktijkaandedijk.com",
    siteName: "Praktijk aan de Dijk",
    locale: "nl_NL",
    type: "website",
    images: [
      {
        url: "/images/pedicure_spa_behandeling.jpg",
        width: 1200,
        height: 630,
        alt: "Praktijk aan de Dijk - Pedicure in Haarlem Noord",
      },
    ],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  twitter: {
    card: "summary_large_image",
    title: "Praktijk aan de Dijk | Pedicure Haarlem Noord",
    description:
      "Pedicure praktijk in Haarlem Noord. Pedicure vanaf €38. Spa, gellak, scrub en meer.",
    images: ["/images/pedicure_spa_behandeling.jpg"],
  },
  alternates: {
    canonical: "https://praktijkaandedijk.com",
  },
  verification: {
    google: "Dd97IZcnzJzOGtO7cPilyXKMGUSw-Txeo9MLDgRkqcY",
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="nl" data-scroll-behavior="smooth">
      <body
        className={`${poppins.variable} ${customFont.variable} antialiased`}
      >
        <SchemaOrg />
        <MotionProvider>
          <div className="relative min-h-screen bg-gradient-to-b from-stone-50 via-green-50/20 to-stone-50">
            {/* Fixed flower background */}
            <div
              className="hidden md:block fixed inset-0 pointer-events-none z-0 bg-[url('/images/flower.png')] bg-no-repeat bg-left-bottom md:bg-flower-md lg:bg-flower-lg"
              aria-hidden
            />
            <Header />
            {children}
            {/* Shared on both pages; lives in the layout so the fixed bio
                sidebar doesn't replay its entrance on client navigation */}
            <div className="relative z-10">
              <IljaBio fullTime={isFullTime()} />
              <Footer />
            </div>
          </div>
        </MotionProvider>
      </body>
    </html>
  )
}
