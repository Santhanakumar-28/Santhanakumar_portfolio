import { Schema, model } from 'mongoose';

const experienceSchema = new Schema(
  {
    company: { type: String, required: true },
    role: { type: String, required: true },
    location: { type: String, required: true },
    description: [{ type: String }],
    startDate: { type: String, required: true },
    endDate: { type: String },
    current: { type: Boolean, default: false },
    techStack: [{ type: String }],
    order: { type: Number, default: 0 },
  },
  { timestamps: true }
);

export const Experience = model('Experience', experienceSchema);
