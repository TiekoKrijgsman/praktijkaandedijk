import Link from "next/link";
import { Calendar } from "lucide-react";
import Hero from "@/components/Hero";
import TreatmentCard from "@/components/TreatmentCard";
import SectionHeading from "@/components/SectionHeading";
import FadeIn from "@/components/FadeIn";
import WelcomeToast from "@/components/WelcomeToast";
import { treatments } from "@/data/treatments";
import { getSchedule } from "@/lib/schedule";

export default function PedicureMenu() {
  // An upcoming schedule change (data/schedule.ts) is announced in the toast too
  const { announcement } = getSchedule();
  const welcome = ["Welkom! Ik neem op dit moment weer nieuwe klanten aan.", announcement]
    .filter(Boolean)
    .join(" ");

  return (
    <>
      <main className="max-w-4xl mx-auto relative z-10 px-4 md:px-8 pb-[calc(2.5rem+env(safe-area-inset-bottom))] md:pb-14">
        <Hero />

        <section aria-labelledby="behandelingen-heading">
          {/* One gate for heading + grid: on load the above-fold cards appear
              together with their heading, after the hero — below-fold cards
              still reveal individually on scroll */}
          <FadeIn delay={0.3}>
            <SectionHeading
              id="behandelingen-heading"
              title="Mijn behandelingen"
              className="mt-12 md:mt-14 mb-6 md:mb-8"
            />

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5 md:gap-6">
              {treatments.map((treatment, index) => (
                <TreatmentCard
                  key={treatment.title}
                  treatment={treatment}
                  index={index}
                />
              ))}
            </div>
          </FadeIn>

          {/* Booking CTA — the natural next step after the prices */}
          <FadeIn delay={0.1} className="text-center mt-10">
            <Link
              href="/contact"
              className="inline-flex items-center justify-center gap-2 min-h-[48px] px-8 rounded-full bg-green-800 text-white text-base shadow-md hover:bg-green-700 hover:shadow-lg transition-all duration-300 active:scale-[0.99] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-green-600 focus-visible:ring-offset-2"
            >
              <Calendar className="w-4 h-4" aria-hidden />
              Maak een afspraak
            </Link>
          </FadeIn>
        </section>
      </main>

      <WelcomeToast message={welcome} />
    </>
  );
}
