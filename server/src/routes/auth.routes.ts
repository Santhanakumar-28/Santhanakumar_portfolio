import { Router } from 'express';
import { loginAdmin, registerAdminSeed, getMe } from '../controllers/auth.controller.js';
import { verifyJWT } from '../middleware/auth.middleware.js';

const router = Router();

router.post('/login', loginAdmin);
router.post('/register', registerAdminSeed);
router.get('/me', verifyJWT, getMe);

export default router;
