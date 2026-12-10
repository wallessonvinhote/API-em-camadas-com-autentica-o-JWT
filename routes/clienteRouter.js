import { Router } from 'express';
import * as clienteController from '../controllers/clienteController.js';
import { autenticar, autorizar } from '../middlewares/authMiddleware.js';

const router = Router();

// Público
router.get('/', clienteController.listar);

// Autenticado (admin ou operador)
router.post('/create', autenticar, autorizar('admin', 'operador'), clienteController.criar);
router.put('/update/:id', autenticar, autorizar('admin', 'operador'), clienteController.atualizar);
router.patch('/update/:id', autenticar, autorizar('admin', 'operador'), clienteController.atualizarParcial);

// Restrito (somente admin)
router.delete('/delete/:id', autenticar, autorizar('admin'), clienteController.remover);

export default router;
