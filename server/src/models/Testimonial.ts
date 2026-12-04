import { Schema, model } from 'mongoose';

const testimonialSchema = new Schema(
  {
    name: { type: String, required: true },
    role: { type: String, required: true },
    company: { type: String, required: true },
    content: { type: String, required: true },
    avatar: { type: String },
    rating: { type: Number, default: 5 },
    order: { type: Number, default: 0 },
  },
  { timestamps: true }
);

export const Testimonial = model('Testimonial', testimonialSchema);
