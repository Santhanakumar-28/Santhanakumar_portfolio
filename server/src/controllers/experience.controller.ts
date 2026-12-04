import { Request, Response } from 'express';
import { Experience } from '../models/Experience.js';
import { ApiResponse } from '../utils/ApiResponse.js';
import { ApiError } from '../utils/ApiError.js';
import { asyncHandler } from '../utils/asyncHandler.js';
import { mockExperiences } from '../config/mockData.js';

const useMock = () => process.env.DB_CONNECTED !== 'true';

export const getExperiences = asyncHandler(async (req: Request, res: Response) => {
  const experiences = useMock() ? mockExperiences() : await Experience.find().sort({ order: 1, startDate: -1 });
  return res.status(200).json(new ApiResponse(200, experiences, 'Experiences fetched'));
});

export const createExperience = asyncHandler(async (req: Request, res: Response) => {
  if (useMock()) {
    const exp = { ...req.body, _id: `mock_exp_${Date.now()}`, createdAt: new Date().toISOString(), updatedAt: new Date().toISOString() };
    return res.status(201).json(new ApiResponse(201, exp, 'Experience created'));
  }
  const exp = await Experience.create(req.body);
  return res.status(201).json(new ApiResponse(201, exp, 'Experience created'));
});

export const updateExperience = asyncHandler(async (req: Request, res: Response) => {
  if (useMock()) {
    const exp = { ...req.body, _id: req.params.id, updatedAt: new Date().toISOString() };
    return res.status(200).json(new ApiResponse(200, exp, 'Experience updated'));
  }
  const exp = await Experience.findByIdAndUpdate(req.params.id, req.body, { new: true });
  if (!exp) throw new ApiError(404, 'Experience not found');
  return res.status(200).json(new ApiResponse(200, exp, 'Experience updated'));
});

export const deleteExperience = asyncHandler(async (req: Request, res: Response) => {
  if (useMock()) {
    return res.status(200).json(new ApiResponse(200, {}, 'Experience deleted'));
  }
  const exp = await Experience.findByIdAndDelete(req.params.id);
  if (!exp) throw new ApiError(404, 'Experience not found');
  return res.status(200).json(new ApiResponse(200, {}, 'Experience deleted'));
});

