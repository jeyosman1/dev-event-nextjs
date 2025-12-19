import EventList from "@/components/EventList";
import { Event } from "@/database/event.model";
import { getBaseUrl } from "@/lib/utils";

export default async function EventsPage() {
  const baseUrl = await getBaseUrl();
  const res = await fetch(`${baseUrl}/api/events`);
  const events: Event[] = await res.json();

  return (
    <section>
      <h1>All Events</h1>
      <EventList events={events} />
    </section>
  );
}