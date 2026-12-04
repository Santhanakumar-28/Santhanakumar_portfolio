import { Schema, model } from 'mongoose';

const projectSchema = new Schema(
  {
    title: { type: String, required: true, trim: true },
    slug: { type: String, required: true, unique: true, lowercase: true, trim: true },
    description: { type: String, required: true },
    longDescription: { type: String },
    thumbnail: { type: String, required: true },
    images: [{ type: String }],
    techStack: [{ type: String }],
    category: { type: String, required: true, default: 'Full-Stack' },
    liveUrl: { type: String },
    githubUrl: { type: String },
    featured: { type: Boolean, default: false },
    order: { type: Number, default: 0 },
  },
  { timestamps: true }
);

export const Project = model('Project', projectSchema);
