import { Request, Response } from 'express';
import { Blog } from '../models/Blog.js';
import { ApiResponse } from '../utils/ApiResponse.js';
import { ApiError } from '../utils/ApiError.js';
import { asyncHandler } from '../utils/asyncHandler.js';
import { mockBlogs } from '../config/mockData.js';

const useMock = () => process.env.DB_CONNECTED !== 'true';

export const getBlogs = asyncHandler(async (req: Request, res: Response) => {
  const blogs = useMock() ? mockBlogs().filter((b) => b.published) : await Blog.find({ published: true }).sort({ createdAt: -1 });
  return res.status(200).json(new ApiResponse(200, blogs, 'Blogs fetched'));
});

export const getBlogBySlug = asyncHandler(async (req: Request, res: Response) => {
  if (useMock()) {
    const blog = mockBlogs().find((b) => b.slug === req.params.slug);
    if (!blog) throw new ApiError(404, 'Blog post not found');
    return res.status(200).json(new ApiResponse(200, { ...blog, views: (blog.views || 0) + 1 }, 'Blog details retrieved'));
  }

  const blog = await Blog.findOneAndUpdate({ slug: req.params.slug }, { $inc: { views: 1 } }, { new: true });
  if (!blog) throw new ApiError(404, 'Blog post not found');
  return res.status(200).json(new ApiResponse(200, blog, 'Blog details retrieved'));
});

export const createBlog = asyncHandler(async (req: Request, res: Response) => {
  if (useMock()) {
    const blog = { ...req.body, _id: `mock_blog_${Date.now()}`, createdAt: new Date().toISOString(), updatedAt: new Date().toISOString(), views: 0 };
    return res.status(201).json(new ApiResponse(201, blog, 'Blog created'));
  }
  const blog = await Blog.create(req.body);
  return res.status(201).json(new ApiResponse(201, blog, 'Blog created'));
});

export const updateBlog = asyncHandler(async (req: Request, res: Response) => {
  if (useMock()) {
    const blog = { ...req.body, _id: req.params.id, updatedAt: new Date().toISOString() };
    return res.status(200).json(new ApiResponse(200, blog, 'Blog updated'));
  }
  const blog = await Blog.findByIdAndUpdate(req.params.id, req.body, { new: true });
  if (!blog) throw new ApiError(404, 'Blog post not found');
  return res.status(200).json(new ApiResponse(200, blog, 'Blog updated'));
});

export const deleteBlog = asyncHandler(async (req: Request, res: Response) => {
  if (useMock()) {
    return res.status(200).json(new ApiResponse(200, {}, 'Blog deleted'));
  }
  const blog = await Blog.findByIdAndDelete(req.params.id);
  if (!blog) throw new ApiError(404, 'Blog post not found');
  return res.status(200).json(new ApiResponse(200, {}, 'Blog deleted'));
});

