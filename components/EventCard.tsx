import Link from "next/link";

interface Props {
    title: string;
    image: string;
    slug: string;
    location: string;
    date: string;
    time: string
}

const EventCard = ({ title, image, slug, location, date, time }: Props) => {
  const imageSrc = image.startsWith('http') ? image : image.startsWith('/') ? image : `/images/${image}`;
  return (
    <div id="event-card">
      <Link href={`/events/${slug}`}>
        <img src={imageSrc} alt={title} width={410} height={300} className="poster"/>
        <p className="title">{title}</p>
        <div className="flex flex-row gap-2 items-center">
          <img src="/icons/pin.svg" alt="Location" width={14} height={14} />
          <p className="location">{location}</p>
        </div>
        <div className="datetime">
          <div>
            <img src="/icons/calendar.svg" alt="Date" width={14} height={14} />
            <p className="date">{date}</p>
          </div>
          <div>
            <img src="/icons/clock.svg" alt="Time" width={14} height={14} />
            <p className="time">{time}</p>
          </div>
        </div>
      </Link>
    </div>
  )
}

export default EventCard
