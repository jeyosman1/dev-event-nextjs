import {
  Schema,
  model,
  models,
  type Model,
  type InferSchemaType,
  type Types,
} from "mongoose";

// Booking represents a reservation/purchase for an Event.
// If your app needs different fields (e.g. userId, status), adjust here.
const BookingSchema = new Schema(
  {
    eventId: {
      type: Schema.Types.ObjectId,
      ref: "Event",
      required: true,
    },
    name: { type: String, required: true, trim: true },
    email: { type: String, required: true, trim: true, lowercase: true },
    quantity: { type: Number, required: true, min: 1 },
  },
  {
    timestamps: true, // adds createdAt + updatedAt
  }
);

export type Booking = Omit<InferSchemaType<typeof BookingSchema>, "eventId"> & {
  eventId: Types.ObjectId;
};

// Prevent model overwrite errors in development due to hot reloads.
const BookingModel =
  (models.Booking as Model<Booking>) || model<Booking>("Booking", BookingSchema);

export default BookingModel;
