import { Router } from 'express';
import { getSkills, createSkill, updateSkill, deleteSkill } from '../controllers/skill.controller.js';
import { verifyJWT } from '../middleware/auth.middleware.js';

const router = Router();

router.get('/', getSkills);
router.post('/', verifyJWT, createSkill);
router.put('/:id', verifyJWT, updateSkill);
router.delete('/:id', verifyJWT, deleteSkill);

export default router;
