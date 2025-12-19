"use client";

import { useState } from "react";
import { Event } from "@/database/event.model";

interface Props {
  initialData?: Partial<Event>;
  onSubmit: (data: Partial<Event>) => void;
  isEdit?: boolean;
}

const EventForm = ({ initialData = {}, onSubmit, isEdit = false }: Props) => {
  const [formData, setFormData] = useState<Partial<Event>>(initialData);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit(formData);
  };

  return (
    <form onSubmit={handleSubmit} className="event-form">
      <input
        type="text"
        name="title"
        placeholder="Title"
        value={formData.title || ""}
        onChange={handleChange}
        required
      />
      <input
        type="text"
        name="image"
        placeholder="Image URL"
        value={formData.image || ""}
        onChange={handleChange}
        required
      />
      <input
        type="text"
        name="slug"
        placeholder="Slug"
        value={formData.slug || ""}
        onChange={handleChange}
        required
      />
      <input
        type="text"
        name="location"
        placeholder="Location"
        value={formData.location || ""}
        onChange={handleChange}
        required
      />
      <input
        type="text"
        name="date"
        placeholder="Date"
        value={formData.date || ""}
        onChange={handleChange}
        required
      />
      <input
        type="text"
        name="time"
        placeholder="Time"
        value={formData.time || ""}
        onChange={handleChange}
        required
      />
      <textarea
        name="description"
        placeholder="Description"
        value={formData.description || ""}
        onChange={handleChange}
      />
      <button type="submit">{isEdit ? "Update Event" : "Create Event"}</button>
    </form>
  );
};

export default EventForm;