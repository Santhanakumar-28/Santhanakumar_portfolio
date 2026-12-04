import { Schema, model } from 'mongoose';

const skillSchema = new Schema(
  {
    name: { type: String, required: true, trim: true },
    icon: { type: String, default: 'Code2' },
    category: { type: String, required: true },
    proficiency: { type: Number, required: true, min: 0, max: 100 },
    order: { type: Number, default: 0 },
  },
  { timestamps: true }
);

export const Skill = model('Skill', skillSchema);
