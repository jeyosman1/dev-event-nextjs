"use client";

import EventForm from "@/components/EventForm";
import { useRouter } from "next/navigation";
import { Event } from "@/database/event.model";

export default function CreateEventPage() {
  const router = useRouter();

  const handleSubmit = async (data: Partial<Event>) => {
    const res = await fetch('/api/events', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
    });
    if (res.ok) {
      router.push('/events');
    } else {
      alert('Failed to create event');
    }
  };

  return (
    <section>
      <h1>Create Event</h1>
      <EventForm onSubmit={handleSubmit} />
    </section>
  );
}