import {
  Schema,
  model,
  models,
  type Model,
  type InferSchemaType,
} from "mongoose";

// Core Event fields stored in MongoDB.
// Keep this type minimal and reflect only persisted fields.
const EventSchema = new Schema(
  {
    title: { type: String, required: true, trim: true },
    slug: { type: String, required: true, trim: true, unique: true },
    description: { type: String, required: true },
    overview: { type: String, required: true },
    image: { type: String, required: true },
  },
  {
    timestamps: true, // adds createdAt + updatedAt
  }
);

export type Event = InferSchemaType<typeof EventSchema>;

// Prevent model overwrite errors in development due to hot reloads.
const EventModel = (models.Event as Model<Event>) || model<Event>("Event", EventSchema);

export default EventModel;
