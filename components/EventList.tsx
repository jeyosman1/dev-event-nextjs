import EventCard from "./EventCard";
import { Event } from "@/database/event.model";

interface Props {
  events: Event[];
}

const EventList = ({ events }: Props) => {
  return (
    <ul className="events">
      {events.map((event) => (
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
      ))}
    </ul>
  );
};

export default EventList;