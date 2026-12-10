// Controlador de login
import * as authService from '../services/authService.js';

export async function login(req, res, next) {
  try {
    const { email, senha } = req.body ?? {};
    const resultado = await authService.login(email, senha);
    res.status(200).json(resultado);
  } catch (erro) {
    next(erro);
  }
}
