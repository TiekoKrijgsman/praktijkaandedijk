/**
 * Openingstijden per periode.
 *
 * De site kiest zelf de periode die vandaag geldt (zie lib/schedule.ts), dus
 * een verandering kan hier alvast worden ingevoerd met de datum waarop hij
 * ingaat. Nieuwe dag erbij? Voeg een periode toe met `from` = ingangsdatum en
 * de volledige lijst open dagen. In de ANNOUNCE_DAYS_AHEAD dagen ervoor laat
 * de site dat vanzelf zien: bij de dag in de tabel ("Vanaf 1 januari geopend"),
 * als regel onder de tabel en in de welkom-melding.
 *
 * Lokaal een andere datum bekijken: SCHEDULE_TODAY=2027-01-05 pnpm dev
 */
export const DAYS = [
  "Maandag",
  "Dinsdag",
  "Woensdag",
  "Donderdag",
  "Vrijdag",
  "Zaterdag",
  "Zondag",
] as const;

export type Day = (typeof DAYS)[number];

/** Openingstijd op een open dag */
export const OPENING_TIME = "09:00 - 17:00";

/** Zo veel dagen van tevoren wordt een komende verandering aangekondigd */
export const ANNOUNCE_DAYS_AHEAD = 42;

export interface SchedulePeriod {
  /** Ingangsdatum als YYYY-MM-DD (Nederlandse tijd) */
  from: string;
  /** Dagen waarop de praktijk open is */
  open: readonly Day[];
}

/** De laatste periode die al is ingegaan geldt */
export const schedulePeriods: readonly SchedulePeriod[] = [
  {
    from: "2000-01-01",
    open: ["Woensdag", "Donderdag"],
  },
  {
    // Ilja werkt vanaf 1 januari 2027 volledig als zelfstandig pedicure
    from: "2027-01-01",
    open: ["Maandag", "Woensdag", "Donderdag"],
  },
];

/** Vanaf deze datum vermeldt de bio dat Ilja volledig zelfstandig werkt */
export const FULL_TIME_FROM = "2027-01-01";
