import { Request, Response } from 'express';
import jwt from 'jsonwebtoken';
import { User } from '../models/User.js';
import { ApiError } from '../utils/ApiError.js';
import { ApiResponse } from '../utils/ApiResponse.js';
import { asyncHandler } from '../utils/asyncHandler.js';
import { AuthRequest } from '../middleware/auth.middleware.js';

const useMock = () => process.env.DB_CONNECTED !== 'true';

export const loginAdmin = asyncHandler(async (req: Request, res: Response) => {
  const { email, password } = req.body;

  if (!email || !password) {
    throw new ApiError(400, 'Email and password are required');
  }

  if (useMock()) {
    // Mock auth: accept any email, require password 'admin123'
    if (password !== 'admin123') {
      throw new ApiError(401, 'Invalid authentication credentials');
    }

    const token = jwt.sign(
      { _id: 'mock_admin_id', email, role: 'admin' },
      process.env.JWT_SECRET || 'fallback_secret_key_123456',
      { expiresIn: '7d' }
    );

    return res.status(200).json(
      new ApiResponse(
        200,
        {
          user: { _id: 'mock_admin_id', name: 'Mock Admin', email, role: 'admin' },
          token,
        },
        'Authentication successful'
      )
    );
  }

  const user = await User.findOne({ email });
  if (!user) {
    throw new ApiError(404, 'Admin credentials not found');
  }

  const isMatch = await (user as any).comparePassword(password);
  if (!isMatch) {
    throw new ApiError(401, 'Invalid authentication credentials');
  }

  const token = jwt.sign(
    { _id: user._id, email: user.email, role: user.role },
    process.env.JWT_SECRET || 'fallback_secret_key_123456',
    { expiresIn: '7d' }
  );

  return res.status(200).json(
    new ApiResponse(
      200,
      {
        user: { _id: user._id, name: user.name, email: user.email, role: user.role },
        token,
      },
      'Authentication successful'
    )
  );
});

export const registerAdminSeed = asyncHandler(async (req: Request, res: Response) => {
  if (useMock()) {
    // In mock mode, pretend we seeded an admin account.
    return res.status(201).json(new ApiResponse(201, { user: req.body }, 'Admin account successfully seeded'));
  }

  const existingUser = await User.findOne({ role: 'admin' });
  if (existingUser) {
    throw new ApiError(400, 'Admin account has already been registered.');
  }

  const { name, email, password } = req.body;
  const user = await User.create({ name, email, password, role: 'admin' });

  return res.status(201).json(new ApiResponse(201, { user }, 'Admin account successfully seeded'));
});

export const getMe = asyncHandler(async (req: AuthRequest, res: Response) => {
  if (useMock()) {
    return res.status(200).json(new ApiResponse(200, { _id: req.user._id, role: 'admin', email: req.user.email, name: 'Mock Admin' }, 'Current user data retrieved'));
  }

  const user = await User.findById(req.user._id).select('-password');
  return res.status(200).json(new ApiResponse(200, user, 'Current user data retrieved'));
});

