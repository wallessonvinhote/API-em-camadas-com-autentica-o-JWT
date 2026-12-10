import { Router } from 'express';
import * as servicoController from '../controllers/servicoController.js';
import { autenticar, autorizar } from '../middlewares/authMiddleware.js';

const router = Router();

// Público
router.get('/', servicoController.listar);

// Autenticado (admin ou operador)
router.post('/create', autenticar, autorizar('admin', 'operador'), servicoController.criar);
router.put('/update/:id', autenticar, autorizar('admin', 'operador'), servicoController.atualizar);
router.patch('/update/:id', autenticar, autorizar('admin', 'operador'), servicoController.atualizarParcial);

// Restrito (somente admin)
router.delete('/delete/:id', autenticar, autorizar('admin'), servicoController.remover);

export default router;
