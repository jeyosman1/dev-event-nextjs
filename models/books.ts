import { Schema, model, models, type Model } from "mongoose";

export type Book = {
  title: string;
  author: string;
  price: number;
  coverImage?: string;
};

const BookSchema = new Schema<Book>(
  {
    title: { type: String, required: true, trim: true },
    author: { type: String, required: true, trim: true },
    price: { type: Number, required: true, min: 0 },
    coverImage: { type: String, required: false },
  },
  {
    timestamps: true, // adds createdAt + updatedAt
  }
);

// Prevent model overwrite errors in development due to hot reloads.
const BookModel = (models.Book as Model<Book>) || model<Book>("Book", BookSchema);

export default BookModel;
