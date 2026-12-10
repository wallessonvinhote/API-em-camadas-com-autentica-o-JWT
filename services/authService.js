// Validação de credenciais (bcrypt) e geração do token JWT
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { JWT_SECRET, JWT_EXPIRES_IN } from '../config/authConfig.js';

// Usuários de teste. As senhas ficam guardadas apenas como hash bcrypt.
// Senha de ambos: 123456
const usuarios = [
  {
    id: 1,
    nome: 'Administrador',
    email: 'admin@empresa.com',
    senhaHash: '$2b$10$GUd8FN7tZedl4.eas3VQ6.3/5GQhY4Ah/lWMtB43FMXR8eiFL8.iC',
    role: 'admin',
  },
  {
    id: 2,
    nome: 'Operador',
    email: 'operador@empresa.com',
    senhaHash: '$2b$10$GUd8FN7tZedl4.eas3VQ6.3/5GQhY4Ah/lWMtB43FMXR8eiFL8.iC',
    role: 'operador',
  },
];

function erro(status, mensagem) {
  const e = new Error(mensagem);
  e.status = status;
  return e;
}

export async function login(email, senha) {
  if (!email || !senha) {
    throw erro(400, 'Informe e-mail e senha.');
  }

  const usuario = usuarios.find(
    (u) => u.email === String(email).trim().toLowerCase()
  );

  // Mesma mensagem para e-mail ou senha errados (não revela qual dos dois falhou)
  const senhaCorreta = usuario
    ? await bcrypt.compare(String(senha), usuario.senhaHash)
    : false;

  if (!senhaCorreta) {
    throw erro(401, 'E-mail ou senha inválidos.');
  }

  const payload = { id: usuario.id, email: usuario.email, role: usuario.role };
  const token = jwt.sign(payload, JWT_SECRET, { expiresIn: JWT_EXPIRES_IN });

  return {
    token,
    tipo: 'Bearer',
    expiraEm: JWT_EXPIRES_IN,
    usuario: { id: usuario.id, nome: usuario.nome, email: usuario.email, role: usuario.role },
  };
}
