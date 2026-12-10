// Controlador HTTP de clientes
import * as clienteService from '../services/clienteService.js';

export function listar(req, res, next) {
  try {
    res.status(200).json(clienteService.listar());
  } catch (erro) {
    next(erro);
  }
}

export function criar(req, res, next) {
  try {
    const cliente = clienteService.criar(req.body);
    res.status(201).json({ mensagem: 'Cliente cadastrado com sucesso.', cliente });
  } catch (erro) {
    next(erro);
  }
}

// PUT: substitui os dados (nome obrigatório)
export function atualizar(req, res, next) {
  try {
    const cliente = clienteService.atualizar(req.params.id, req.body);
    res.status(200).json({ mensagem: 'Cliente atualizado com sucesso.', cliente });
  } catch (erro) {
    next(erro);
  }
}

// PATCH: atualiza só os campos enviados
export function atualizarParcial(req, res, next) {
  try {
    const cliente = clienteService.atualizar(req.params.id, req.body, true);
    res.status(200).json({ mensagem: 'Cliente atualizado com sucesso.', cliente });
  } catch (erro) {
    next(erro);
  }
}

export function remover(req, res, next) {
  try {
    const cliente = clienteService.remover(req.params.id);
    res.status(200).json({ mensagem: 'Cliente removido com sucesso.', cliente });
  } catch (erro) {
    next(erro);
  }
}
