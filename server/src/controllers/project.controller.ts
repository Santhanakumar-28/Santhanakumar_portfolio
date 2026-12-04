import { Request, Response } from 'express';
import { Project } from '../models/Project.js';
import { ApiResponse } from '../utils/ApiResponse.js';
import { ApiError } from '../utils/ApiError.js';
import { asyncHandler } from '../utils/asyncHandler.js';
import { mockProjects } from '../config/mockData.js';

const useMock = () => process.env.DB_CONNECTED !== 'true';

export const getProjects = asyncHandler(async (req: Request, res: Response) => {
  const projects = useMock() ? mockProjects() : await Project.find().sort({ order: 1, createdAt: -1 });
  return res.status(200).json(new ApiResponse(200, projects, 'Projects fetched successfully'));
});

export const getProjectBySlug = asyncHandler(async (req: Request, res: Response) => {
  if (useMock()) {
    const project = mockProjects().find((p) => p.slug === req.params.slug);
    if (!project) throw new ApiError(404, 'Project not found');
    return res.status(200).json(new ApiResponse(200, project, 'Project details retrieved'));
  }

  const project = await Project.findOne({ slug: req.params.slug });
  if (!project) {
    throw new ApiError(404, 'Project not found');
  }
  return res.status(200).json(new ApiResponse(200, project, 'Project details retrieved'));
});

export const createProject = asyncHandler(async (req: Request, res: Response) => {
  if (useMock()) {
    // Mock mode: echo back payload with a mock id
    const project = { ...req.body, _id: `mock_project_${Date.now()}`, createdAt: new Date().toISOString(), updatedAt: new Date().toISOString() };
    return res.status(201).json(new ApiResponse(201, project, 'Project created successfully'));
  }

  const project = await Project.create(req.body);
  return res.status(201).json(new ApiResponse(201, project, 'Project created successfully'));
});

export const updateProject = asyncHandler(async (req: Request, res: Response) => {
  if (useMock()) {
    const project = { ...req.body, _id: req.params.id, updatedAt: new Date().toISOString() };
    return res.status(200).json(new ApiResponse(200, project, 'Project updated successfully'));
  }

  const project = await Project.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true });
  if (!project) {
    throw new ApiError(404, 'Project not found');
  }
  return res.status(200).json(new ApiResponse(200, project, 'Project updated successfully'));
});

export const deleteProject = asyncHandler(async (req: Request, res: Response) => {
  if (useMock()) {
    return res.status(200).json(new ApiResponse(200, {}, 'Project deleted successfully'));
  }

  const project = await Project.findByIdAndDelete(req.params.id);
  if (!project) {
    throw new ApiError(404, 'Project not found');
  }
  return res.status(200).json(new ApiResponse(200, {}, 'Project deleted successfully'));
});

