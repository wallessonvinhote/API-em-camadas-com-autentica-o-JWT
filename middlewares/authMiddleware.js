// Middlewares de autenticação (401) e autorização por perfil (403)
import jwt from 'jsonwebtoken';
import { JWT_SECRET } from '../config/authConfig.js';

// Verifica se existe um token válido no cabeçalho Authorization: Bearer <token>
export function autenticar(req, res, next) {
  const cabecalho = req.headers.authorization;

  if (!cabecalho) {
    return res.status(401).json({ erro: 'Token não fornecido. Faça login em POST /auth/login.' });
  }

  const [tipo, token] = cabecalho.split(' ');

  if (tipo !== 'Bearer' || !token) {
    return res.status(401).json({ erro: 'Formato do token inválido. Use: Authorization: Bearer <token>' });
  }

  try {
    req.usuario = jwt.verify(token, JWT_SECRET); // { id, email, role, iat, exp }
    return next();
  } catch (erro) {
    const mensagem = erro.name === 'TokenExpiredError' ? 'Token expirado.' : 'Token inválido.';
    return res.status(401).json({ erro: mensagem });
  }
}

// Recebe os perfis permitidos. Ex.: autorizar('admin') ou autorizar('admin', 'operador')
// Deve ser usado sempre depois de autenticar.
export function autorizar(...perfisPermitidos) {
  return (req, res, next) => {
    if (!req.usuario || !perfisPermitidos.includes(req.usuario.role)) {
      return res.status(403).json({
        erro: 'Acesso negado. Seu perfil não tem permissão para esta operação.',
        perfilAtual: req.usuario?.role,
        perfisPermitidos,
      });
    }
    return next();
  };
}
