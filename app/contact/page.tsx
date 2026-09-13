import ContactContent from "@/components/ContactContent";
import { getSchedule } from "@/lib/schedule";

// Server component: resolves today's schedule (data/schedule.ts) so the client
// tree renders the same opening hours on server and client
export default function Contact() {
  const { rows, announcement } = getSchedule();
  return <ContactContent openingHours={rows} announcement={announcement} />;
}
