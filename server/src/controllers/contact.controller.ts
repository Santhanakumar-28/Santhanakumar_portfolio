import { Request, Response } from 'express';
import { Contact } from '../models/Contact.js';
import { ApiResponse } from '../utils/ApiResponse.js';
import { ApiError } from '../utils/ApiError.js';
import { asyncHandler } from '../utils/asyncHandler.js';
import { mockContactInbox } from '../config/mockData.js';

const useMock = () => process.env.DB_CONNECTED !== 'true';

export const sendContactMessage = asyncHandler(async (req: Request, res: Response) => {
  const { name, email, subject, message } = req.body;

  if (!name || !email || !subject || !message) {
    throw new ApiError(400, 'All message fields are required');
  }

  if (useMock()) {
    const contactMessage = {
      _id: `mock_contact_${Date.now()}`,
      name,
      email,
      subject,
      message,
      read: false,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };
    return res.status(201).json(new ApiResponse(201, contactMessage, 'Message transmitted successfully'));
  }

  const contactMessage = await Contact.create({ name, email, subject, message });
  return res.status(201).json(new ApiResponse(201, contactMessage, 'Message transmitted successfully'));
});

export const getContactMessages = asyncHandler(async (req: Request, res: Response) => {
  const messages = useMock() ? mockContactInbox() : await Contact.find().sort({ createdAt: -1 });
  return res.status(200).json(new ApiResponse(200, messages, 'Contact messages fetched'));
});

export const deleteContactMessage = asyncHandler(async (req: Request, res: Response) => {
  if (useMock()) {
    return res.status(200).json(new ApiResponse(200, {}, 'Message deleted'));
  }

  const msg = await Contact.findByIdAndDelete(req.params.id);
  if (!msg) throw new ApiError(404, 'Message not found');
  return res.status(200).json(new ApiResponse(200, {}, 'Message deleted'));
});

