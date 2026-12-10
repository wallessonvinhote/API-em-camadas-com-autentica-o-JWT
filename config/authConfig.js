// Configurações de autenticação JWT
// Em produção, defina JWT_SECRET como variável de ambiente.
export const JWT_SECRET = process.env.JWT_SECRET || 'chave-secreta-aula-pratica-jwt-2026';

// Tempo de expiração do token (formato aceito pelo jsonwebtoken: '1h', '30m', '7d'...)
export const JWT_EXPIRES_IN = process.env.JWT_EXPIRES_IN || '1h';
