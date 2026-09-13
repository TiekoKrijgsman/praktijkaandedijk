import {
  ANNOUNCE_DAYS_AHEAD,
  DAYS,
  FULL_TIME_FROM,
  OPENING_TIME,
  schedulePeriods,
  type Day,
  type SchedulePeriod,
} from "@/data/schedule";

export interface OpeningHourRow {
  day: Day;
  time: string;
  isOpen: boolean;
  /** Bij een gesloten dag die binnenkort opengaat: "Vanaf 1 januari geopend" */
  teaser?: string;
}

export interface Schedule {
  /** Alle zeven dagen, voor de openingstijden-tabel */
  rows: OpeningHourRow[];
  /** Eerstvolgende verandering, bijv. "Vanaf 1 januari ook op maandag geopend." */
  announcement?: string;
  /** "maandag, woensdag en donderdag", voor lopende tekst */
  daysSentence: string;
  /** Schema.org dayOfWeek-waarden van de open dagen */
  daysOfWeek: string[];
  time: string;
  opens: string;
  closes: string;
}

const DAY_OF_WEEK: Record<Day, string> = {
  Maandag: "Monday",
  Dinsdag: "Tuesday",
  Woensdag: "Wednesday",
  Donderdag: "Thursday",
  Vrijdag: "Friday",
  Zaterdag: "Saturday",
  Zondag: "Sunday",
};

// Sorted once so data/schedule.ts may list periods in any order
const periods = [...schedulePeriods].sort((a, b) => a.from.localeCompare(b.from));

/**
 * Vandaag in Nederland als YYYY-MM-DD. Server-only: de server draait in UTC,
 * vandaar de expliciete tijdzone. SCHEDULE_TODAY overschrijft de datum om een
 * andere periode lokaal te bekijken.
 */
export function todayInNL(): string {
  const override = process.env.SCHEDULE_TODAY;
  if (override && /^\d{4}-\d{2}-\d{2}$/.test(override)) return override;
  // en-CA formats as YYYY-MM-DD
  return new Intl.DateTimeFormat("en-CA", {
    timeZone: "Europe/Amsterdam",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).format(new Date());
}

export function getSchedule(today: string = todayInNL()): Schedule {
  const current = currentPeriod(today);
  const upcoming = upcomingPeriods(today);
  const isOpen = (day: Day) => current.open.includes(day);
  const openDays = DAYS.filter(isOpen);
  const [opens, closes] = OPENING_TIME.split(" - ");

  const rows: OpeningHourRow[] = DAYS.map((day) => {
    if (isOpen(day)) return { day, time: OPENING_TIME, isOpen: true };
    // A closed day gets a teaser if a period inside the announcement window opens it
    const opensIn = upcoming.find((period) => period.open.includes(day));
    return {
      day,
      time: "Gesloten",
      isOpen: false,
      ...(opensIn ? { teaser: `Vanaf ${formatDate(opensIn.from)} geopend` } : {}),
    };
  });

  // The first upcoming period that adds a day, as one sentence for the table + toast
  const next = upcoming.find((period) => period.open.some((day) => !isOpen(day)));
  const announcement = next
    ? `Vanaf ${formatDate(next.from)} ook op ${listSentence(
        next.open.filter((day) => !isOpen(day)).map((day) => day.toLowerCase())
      )} geopend.`
    : undefined;

  return {
    rows,
    announcement,
    daysSentence: listSentence(openDays.map((day) => day.toLowerCase())),
    daysOfWeek: openDays.map((day) => DAY_OF_WEEK[day]),
    time: OPENING_TIME,
    opens,
    closes,
  };
}

/** Of Ilja (al) volledig als zelfstandig pedicure werkt; stuurt de bio-tekst */
export function isFullTime(today: string = todayInNL()): boolean {
  return today >= FULL_TIME_FROM;
}

function currentPeriod(today: string): SchedulePeriod {
  const started = periods.filter((period) => period.from <= today);
  return started[started.length - 1] ?? periods[0];
}

/** Periods that start within the announcement window, earliest first */
function upcomingPeriods(today: string): SchedulePeriod[] {
  const horizon = addDays(today, ANNOUNCE_DAYS_AHEAD);
  return periods.filter((period) => period.from > today && period.from <= horizon);
}

function addDays(isoDate: string, days: number): string {
  const date = new Date(`${isoDate}T00:00:00Z`);
  date.setUTCDate(date.getUTCDate() + days);
  return date.toISOString().slice(0, 10);
}

const dutchDate = new Intl.DateTimeFormat("nl-NL", {
  day: "numeric",
  month: "long",
  timeZone: "UTC",
});

/** "2027-01-01" -> "1 januari" */
function formatDate(isoDate: string): string {
  return dutchDate.format(new Date(`${isoDate}T00:00:00Z`));
}

/** ["a", "b", "c"] -> "a, b en c" */
function listSentence(items: string[]): string {
  if (items.length < 2) return items.join("");
  return `${items.slice(0, -1).join(", ")} en ${items[items.length - 1]}`;
}
