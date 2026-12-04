import { Request, Response } from 'express';
import { Skill } from '../models/Skill.js';
import { ApiResponse } from '../utils/ApiResponse.js';
import { ApiError } from '../utils/ApiError.js';
import { asyncHandler } from '../utils/asyncHandler.js';
import { mockSkills } from '../config/mockData.js';

const useMock = () => process.env.DB_CONNECTED !== 'true';

export const getSkills = asyncHandler(async (req: Request, res: Response) => {
  const skills = useMock() ? mockSkills() : await Skill.find().sort({ order: 1 });
  return res.status(200).json(new ApiResponse(200, skills, 'Skills retrieved'));
});

export const createSkill = asyncHandler(async (req: Request, res: Response) => {
  if (useMock()) {
    const skill = { ...req.body, _id: `mock_skill_${Date.now()}`, createdAt: new Date().toISOString(), updatedAt: new Date().toISOString() };
    return res.status(201).json(new ApiResponse(201, skill, 'Skill created'));
  }
  const skill = await Skill.create(req.body);
  return res.status(201).json(new ApiResponse(201, skill, 'Skill created'));
});

export const updateSkill = asyncHandler(async (req: Request, res: Response) => {
  if (useMock()) {
    const skill = { ...req.body, _id: req.params.id, updatedAt: new Date().toISOString() };
    return res.status(200).json(new ApiResponse(200, skill, 'Skill updated'));
  }
  const skill = await Skill.findByIdAndUpdate(req.params.id, req.body, { new: true });
  if (!skill) throw new ApiError(404, 'Skill not found');
  return res.status(200).json(new ApiResponse(200, skill, 'Skill updated'));
});

export const deleteSkill = asyncHandler(async (req: Request, res: Response) => {
  if (useMock()) {
    return res.status(200).json(new ApiResponse(200, {}, 'Skill deleted'));
  }
  const skill = await Skill.findByIdAndDelete(req.params.id);
  if (!skill) throw new ApiError(404, 'Skill not found');
  return res.status(200).json(new ApiResponse(200, {}, 'Skill deleted'));
});

