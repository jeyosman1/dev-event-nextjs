export interface EventItem {
  title: string;
  image: string;
  slug: string;
  location: string;
  date: string;
  time: string;
}

export const events: EventItem[] = [
  {
    title: "React Conf 2024",
    image: "/images/event1.png",
    slug: "react-conf-2024",
    location: "Las Vegas, NV",
    date: "May 15-16, 2024",
    time: "9:00 AM - 6:00 PM PST",
  },
  {
    title: "Next.js Conf",
    image: "/images/event2.png",
    slug: "nextjs-conf",
    location: "San Francisco, CA",
    date: "October 25-26, 2024",
    time: "10:00 AM - 5:00 PM PST",
  },
  {
    title: "AWS re:Invent",
    image: "/images/event3.png",
    slug: "aws-reinvent",
    location: "Las Vegas, NV",
    date: "December 2-6, 2024",
    time: "8:00 AM - 7:00 PM PST",
  },
  {
    title: "Google I/O",
    image: "/images/event4.png",
    slug: "google-io",
    location: "Mountain View, CA",
    date: "May 14-16, 2024",
    time: "9:00 AM - 5:00 PM PST",
  },
  {
    title: "Microsoft Build",
    image: "/images/event5.png",
    slug: "microsoft-build",
    location: "Seattle, WA",
    date: "May 21-23, 2024",
    time: "8:00 AM - 6:00 PM PST",
  },
  {
    title: "DevOps World",
    image: "/images/event6.png",
    slug: "devops-world",
    location: "Orlando, FL",
    date: "June 10-12, 2024",
    time: "9:00 AM - 5:00 PM EST",
  },
];

