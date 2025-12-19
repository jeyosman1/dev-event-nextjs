import { Schema, model, models, Document, Types } from 'mongoose';

export interface IBooking extends Document {
  eventId: Types.ObjectId;
  email: string;
  createdAt: Date;
  updatedAt: Date;
}

const BookingSchema = new Schema<IBooking>({
  eventId: { type: Schema.Types.ObjectId, required: true, ref: 'Event' },
  email: { type: String, required: true },
  createdAt: { type: Date, default: Date.now },
  updatedAt: { type: Date, default: Date.now },
});

export const Booking = models.Booking || model<IBooking>('Booking', BookingSchema);