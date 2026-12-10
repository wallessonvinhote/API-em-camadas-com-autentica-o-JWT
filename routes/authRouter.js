import { Router } from 'express';
import * as authController from '../controllers/authController.js';

const router = Router();

// Público: gera o token JWT
router.post('/login', authController.login);

export default router;
