import { Router } from 'express';
import { sendContactMessage, getContactMessages, deleteContactMessage } from '../controllers/contact.controller.js';
import { verifyJWT } from '../middleware/auth.middleware.js';

const router = Router();

router.post('/', sendContactMessage);
router.get('/', verifyJWT, getContactMessages);
router.delete('/:id', verifyJWT, deleteContactMessage);

export default router;
