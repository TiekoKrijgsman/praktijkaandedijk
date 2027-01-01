import { Clock } from "lucide-react";
import type { OpeningHourRow } from "@/lib/schedule";
import SectionHeading from "@/components/SectionHeading";
import FadeIn from "@/components/FadeIn";

interface OpeningHoursProps {
  /** Resolved on the server from data/schedule.ts, so server and client agree */
  rows: OpeningHourRow[];
  /** One sentence about the next change, e.g. an extra day from next month */
  announcement?: string;
}

export default function OpeningHours({ rows, announcement }: OpeningHoursProps) {
  return (
    <FadeIn delay={0.3} className="text-center">
      <SectionHeading title="Openingstijden" icon={Clock} className="mb-6" />

      <div className="bg-white/60 backdrop-blur-sm rounded-2xl border border-green-100 overflow-hidden shadow-soft max-w-sm mx-auto">
        {rows.map(({ day, time, isOpen, teaser }, idx) => (
          <div
            key={day}
            className={`flex items-center justify-between px-6 py-3 text-sm ${
              idx < rows.length - 1 ? "border-b border-green-50" : ""
            } ${isOpen ? "bg-green-50/50" : ""}`}
          >
            <span className={isOpen ? "text-green-800 font-semibold" : "text-green-600"}>
              {day}
            </span>
            <span
              className={`text-right ${isOpen ? "text-green-700 font-semibold" : "text-green-600"}`}
            >
              {time}
              {/* Closed today, but opening soon: "Vanaf 1 januari geopend" */}
              {teaser && (
                <span className="block text-xs italic text-green-500">{teaser}</span>
              )}
            </span>
          </div>
        ))}
      </div>

      {announcement && (
        <p className="text-green-700 text-sm italic mt-4 max-w-sm mx-auto">
          {announcement}
        </p>
      )}
    </FadeIn>
  );
}
