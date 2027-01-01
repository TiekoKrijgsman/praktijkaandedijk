import type { Metadata } from "next"
import type React from "react"
import { getSchedule } from "@/lib/schedule"
import { SITE_URL, shareImage } from "@/lib/site"

// generateMetadata instead of a static export so the opening days come from
// data/schedule.ts like everything else
export function generateMetadata(): Metadata {
  const { daysSentence, time } = getSchedule()
  const daysCapitalized = daysSentence.charAt(0).toUpperCase() + daysSentence.slice(1)

  return {
    title: "Pedicure afspraak maken | Praktijk aan de Dijk Haarlem Noord",
    description: `Maak een pedicure afspraak in Haarlem Noord. Via WhatsApp, telefoon of e-mail. Open ${daysSentence} ${time}. Slaperdijkweg 106, Haarlem.`,
    alternates: {
      canonical: `${SITE_URL}/contact`,
    },
    // Next.js merges metadata shallowly per top-level key, so this object fully
    // replaces the root openGraph — image/siteName/locale/type must be repeated here
    openGraph: {
      title: "Afspraak maken | Praktijk aan de Dijk",
      description: `Neem contact op voor een pedicure afspraak in Haarlem. Via WhatsApp, telefoon of e-mail. ${daysCapitalized} geopend.`,
      url: `${SITE_URL}/contact`,
      siteName: "Praktijk aan de Dijk",
      locale: "nl_NL",
      type: "website",
      images: [shareImage],
    },
  }
}

export default function ContactLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return children
}
