// Configuração central do Express
import express from 'express';

import authRouter from './routes/authRouter.js';
import clienteRouter from './routes/clienteRouter.js';
import produtoRouter from './routes/produtoRouter.js';
import servicoRouter from './routes/servicoRouter.js';
import { notFound, errorHandler } from './middlewares/errorHandler.js';

const app = express();

app.use(express.json());

app.get('/', (req, res) => {
  res.status(200).json({
    mensagem: 'API de Clientes, Produtos e Serviços (camadas + JWT)',
    rotas: ['/auth/login', '/cliente', '/produto', '/servico'],
  });
});

app.use('/auth', authRouter);
app.use('/cliente', clienteRouter);
app.use('/produto', produtoRouter);
app.use('/servico', servicoRouter);

// 404 e tratamento global de erros (sempre por último)
app.use(notFound);
app.use(errorHandler);

export default app;
