// Controlador HTTP de produtos
// As rotas usam /update/:cod e /delete/:id (como nas diretrizes); os dois apontam para o campo "cod".
import * as produtoService from '../services/produtoService.js';

function codDaRota(req) {
  return req.params.cod ?? req.params.id;
}

export function listar(req, res, next) {
  try {
    res.status(200).json(produtoService.listar());
  } catch (erro) {
    next(erro);
  }
}

export function criar(req, res, next) {
  try {
    const produto = produtoService.criar(req.body);
    res.status(201).json({ mensagem: 'Produto cadastrado com sucesso.', produto });
  } catch (erro) {
    next(erro);
  }
}

// PUT: substitui os dados (nome e preço obrigatórios)
export function atualizar(req, res, next) {
  try {
    const produto = produtoService.atualizar(codDaRota(req), req.body);
    res.status(200).json({ mensagem: 'Produto atualizado com sucesso.', produto });
  } catch (erro) {
    next(erro);
  }
}

// PATCH: atualiza só os campos enviados
export function atualizarParcial(req, res, next) {
  try {
    const produto = produtoService.atualizar(codDaRota(req), req.body, true);
    res.status(200).json({ mensagem: 'Produto atualizado com sucesso.', produto });
  } catch (erro) {
    next(erro);
  }
}

export function remover(req, res, next) {
  try {
    const produto = produtoService.remover(codDaRota(req));
    res.status(200).json({ mensagem: 'Produto removido com sucesso.', produto });
  } catch (erro) {
    next(erro);
  }
}
