// Controlador HTTP de serviços
import * as servicoService from '../services/servicoService.js';

export function listar(req, res, next) {
  try {
    res.status(200).json(servicoService.listar());
  } catch (erro) {
    next(erro);
  }
}

export function criar(req, res, next) {
  try {
    const servico = servicoService.criar(req.body);
    res.status(201).json({ mensagem: 'Serviço cadastrado com sucesso.', servico });
  } catch (erro) {
    next(erro);
  }
}

// PUT: substitui os dados (nome e preço obrigatórios)
export function atualizar(req, res, next) {
  try {
    const servico = servicoService.atualizar(req.params.id, req.body);
    res.status(200).json({ mensagem: 'Serviço atualizado com sucesso.', servico });
  } catch (erro) {
    next(erro);
  }
}

// PATCH: atualiza só os campos enviados
export function atualizarParcial(req, res, next) {
  try {
    const servico = servicoService.atualizar(req.params.id, req.body, true);
    res.status(200).json({ mensagem: 'Serviço atualizado com sucesso.', servico });
  } catch (erro) {
    next(erro);
  }
}

export function remover(req, res, next) {
  try {
    const servico = servicoService.remover(req.params.id);
    res.status(200).json({ mensagem: 'Serviço removido com sucesso.', servico });
  } catch (erro) {
    next(erro);
  }
}
