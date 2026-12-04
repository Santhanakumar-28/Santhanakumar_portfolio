import { Router } from 'express';
import {
  getExperiences,
  createExperience,
  updateExperience,
  deleteExperience,
} from '../controllers/experience.controller.js';
import { verifyJWT } from '../middleware/auth.middleware.js';

const router = Router();

router.get('/', getExperiences);
router.post('/', verifyJWT, createExperience);
router.put('/:id', verifyJWT, updateExperience);
router.delete('/:id', verifyJWT, deleteExperience);

export default router;
