import { treatments } from "@/data/treatments"
import { pedicure, spa } from "@/lib/prices"
import { getSchedule, isFullTime } from "@/lib/schedule"

// "€ 22,50" -> "22.50"
function toSchemaPrice(price: string): string {
  return price.replace(/[^\d,]/g, "").replace(",", ".")
}

export default function SchemaOrg() {
  const schedule = getSchedule()
  const fullTime = isFullTime()

  const businessSchema = {
    "@context": "https://schema.org",
    "@type": ["BeautySalon", "HealthAndBeautyBusiness"],
    name: "Praktijk aan de Dijk",
    description:
      "Pedicure praktijk (niet medisch) in Haarlem Noord. Gespecialiseerd in pedicure behandelingen, spa behandelingen, gellak en nagelbeugels. Persoonlijke aandacht aan de Slaperdijkweg.",
    image: "https://praktijkaandedijk.com/images/pedicure_spa_behandeling.jpg",
    "@id": "https://praktijkaandedijk.com",
    url: "https://praktijkaandedijk.com",
    telephone: "+31619003480",
    email: "Aandedijkpedicure@gmail.com",
    priceRange: "€€",
    currenciesAccepted: "EUR",
    paymentAccepted: "Cash, PIN",
    address: {
      "@type": "PostalAddress",
      streetAddress: "Slaperdijkweg 106",
      addressLocality: "Haarlem",
      addressRegion: "Noord-Holland",
      postalCode: "2026 BL",
      addressCountry: "NL",
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: 52.388352,
      longitude: 4.640375,
    },
    hasMap: "https://www.google.com/maps?cid=15838095679361605536",
    // Derived from data/schedule.ts so Google always sees the current days
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: schedule.daysOfWeek,
        opens: schedule.opens,
        closes: schedule.closes,
      },
    ],
    employee: {
      "@type": "Person",
      name: "Ilja",
      jobTitle: "Pedicure",
      description: fullTime
        ? "Pedicure, opgeleid bij Kollaart in Haarlem. Na 33 jaar tandheelkunde omgeschoold tot pedicure, sinds januari 2027 volledig zelfstandig."
        : "Pedicure, opgeleid bij Kollaart in Haarlem. Na 33 jaar tandheelkunde omgeschoold tot pedicure.",
    },
    contactPoint: {
      "@type": "ContactPoint",
      telephone: "+31619003480",
      contactType: "reservations",
      availableLanguage: "Dutch",
    },
    areaServed: [
      { "@type": "City", name: "Haarlem" },
      { "@type": "City", name: "Santpoort" },
      { "@type": "City", name: "IJmuiden" },
      { "@type": "City", name: "Driehuis" },
      { "@type": "City", name: "Velserbroek" },
      { "@type": "City", name: "Spaarndam" },
      { "@type": "City", name: "Heemstede" },
    ],
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Pedicure Behandelingen",
      // Derived from data/treatments.ts so prices can never drift from the site
      itemListElement: treatments
        .filter((t) => t.currentPrice)
        .map((t) => ({
          "@type": "Offer",
          price: toSchemaPrice(t.currentPrice!),
          priceCurrency: "EUR",
          itemOffered: {
            "@type": "Service",
            name: t.title,
            ...(t.description || t.details
              ? { description: t.description ?? t.details!.join(", ") }
              : {}),
          },
        })),
    },
  }

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: [
      {
        "@type": "Question",
        name: "Wat kost een pedicure behandeling in Haarlem?",
        acceptedAnswer: {
          "@type": "Answer",
          text: `Een pedicure behandeling bij Praktijk aan de Dijk kost ${pedicure.price}. Een uitgebreide spa behandeling${spa.time ? ` (${spa.time})` : ""} kost ${spa.price}.`,
        },
      },
      {
        "@type": "Question",
        name: "Wanneer is de pedicure praktijk geopend?",
        acceptedAnswer: {
          "@type": "Answer",
          text: `Praktijk aan de Dijk is geopend op ${schedule.daysSentence} van ${schedule.opens} tot ${schedule.closes}.`,
        },
      },
      {
        "@type": "Question",
        name: "Waar zit Praktijk aan de Dijk?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Praktijk aan de Dijk is gevestigd aan de Slaperdijkweg 106 in Haarlem Noord (2026 BL).",
        },
      },
      {
        "@type": "Question",
        name: "Hoe kan ik een afspraak maken?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "U kunt een afspraak maken via WhatsApp, telefonisch (06-19003480) of per e-mail (Aandedijkpedicure@gmail.com). Tot 48 uur voor de afspraak kunt u kosteloos annuleren.",
        },
      },
      {
        "@type": "Question",
        name: "Is Praktijk aan de Dijk een medische pedicure?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Nee, Praktijk aan de Dijk is een pedicure praktijk (niet medisch). Wij bieden pedicure behandelingen, spa behandelingen, gellak en nagelbeugels.",
        },
      },
    ],
  }

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(businessSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
    </>
  )
}
