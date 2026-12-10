import { Router } from 'express';
import * as produtoController from '../controllers/produtoController.js';
import { autenticar, autorizar } from '../middlewares/authMiddleware.js';

const router = Router();

// Público
router.get('/', produtoController.listar);

// Autenticado (admin ou operador)
router.post('/create', autenticar, autorizar('admin', 'operador'), produtoController.criar);
router.put('/update/:cod', autenticar, autorizar('admin', 'operador'), produtoController.atualizar);
router.patch('/update/:cod', autenticar, autorizar('admin', 'operador'), produtoController.atualizarParcial);

// Restrito (somente admin) — o :id aqui é o "cod" do produto
router.delete('/delete/:id', autenticar, autorizar('admin'), produtoController.remover);

export default router;
