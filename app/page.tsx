import ExploreBtn from "@/components/ExploreBtn";
import EventCard from "@/components/EventCard";
import { Event } from "@/database/event.model";
import { getBaseUrl } from "@/lib/utils";


export default async function Home() {
  const baseUrl = await getBaseUrl();
  const res = await fetch(`${baseUrl}/api/events`);
  const events: Event[] = await res.json();

  return (
    <section>
        <h1 className="text-center"> The Hub for Every Dev <br />Event You Can't Miss</h1>
        <p className="text-center mt-5 text-light-100">Hackathons, Meetups, and Conferences All in One Place</p>

        <ExploreBtn />

        <div className="mt-20 space-y-7">
          <h3 className="text-foreground">Popular Events</h3>

          {events.length > 0 ? (
            <ul className="events">
              {
                events.map((event) => (
                  <li key={event.slug}>
                    <EventCard
                      title={event.title}
                      image={event.image}
                      slug={event.slug}
                      location={event.location}
                      date={event.date}
                      time={event.time}
                    />
                  </li>
                ))
              }
            </ul>
          ) : (
            <p>No events available</p>
          )}
        </div>

    </section>
  );
}
