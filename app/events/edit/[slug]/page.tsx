"use client";

import EventForm from "@/components/EventForm";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { Event } from "@/database/event.model";

export default function EditEventPage({ params }: { params: { slug: string } }) {
  const { slug } = params;
  const router = useRouter();
  const [event, setEvent] = useState<Partial<Event> | null>(null);

  useEffect(() => {
    fetch(`/api/events/${slug}`).then(res => res.json()).then(setEvent);
  }, [slug]);

  const handleSubmit = async (data: Partial<Event>) => {
    const res = await fetch(`/api/events/${slug}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
    });
    if (res.ok) {
      router.push('/events');
    } else {
      alert('Failed to update event');
    }
  };

  if (!event) return <div>Loading...</div>;

  return (
    <section>
      <h1>Edit Event</h1>
      <EventForm initialData={event} onSubmit={handleSubmit} isEdit />
    </section>
  );
}