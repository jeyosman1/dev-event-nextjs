import { Event } from "@/database/event.model";
import { getBaseUrl } from "@/lib/utils";

export default async function EventDetailPage({ params }: { params: { slug: string } }) {
  const { slug } = params;
  const baseUrl = await getBaseUrl();
  const res = await fetch(`${baseUrl}/api/events/${slug}`);
  if (!res.ok) {
    return <div>Event not found</div>;
  }
  const event: Event = await res.json();
  const imageSrc = event.image.startsWith('http') ? event.image : event.image.startsWith('/') ? event.image : `/images/${event.image}`;
  return (
    <section>
      <h1>{event.title}</h1>
      <img src={imageSrc} alt={event.title} width={410} height={300} />
      <p>{event.location}</p>
      <p>{event.date} {event.time}</p>
      {event.description && <p>{event.description}</p>}
    </section>
  );
}