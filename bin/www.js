// Inicialização do servidor HTTP
import http from 'node:http';
import app from '../app.js';

const PORT = process.env.PORT || 3000;

const server = http.createServer(app);

server.listen(PORT, () => {
  console.log(`Servidor rodando em http://localhost:${PORT}`);
});

server.on('error', (erro) => {
  if (erro.code === 'EADDRINUSE') {
    console.error(`A porta ${PORT} já está em uso. Feche o outro processo ou use outra porta.`);
    process.exit(1);
  }
  throw erro;
});
