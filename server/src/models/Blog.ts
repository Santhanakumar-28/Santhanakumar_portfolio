import { Schema, model } from 'mongoose';

const blogSchema = new Schema(
  {
    title: { type: String, required: true },
    slug: { type: String, required: true, unique: true, lowercase: true },
    content: { type: String, required: true },
    excerpt: { type: String, required: true },
    coverImage: { type: String, required: true },
    tags: [{ type: String }],
    category: { type: String, default: 'Engineering' },
    published: { type: Boolean, default: true },
    readTime: { type: Number, default: 5 },
    views: { type: Number, default: 0 },
  },
  { timestamps: true }
);

export const Blog = model('Blog', blogSchema);
