// Regras de negócio de clientes (não conhece req nem res)
import * as clienteRepository from '../repositories/clienteRepository.js';

function erro(status, mensagem) {
  const e = new Error(mensagem);
  e.status = status;
  return e;
}

function validarId(id) {
  const numero = Number(id);
  if (!Number.isInteger(numero) || numero <= 0) {
    throw erro(400, 'O id informado é inválido.');
  }
  return numero;
}

// parcial = true no PATCH: valida apenas os campos enviados
function validarDados(dados = {}, parcial = false) {
  const { nome, email, telefone } = dados;
  const resultado = {};

  if (!parcial || nome !== undefined) {
    if (typeof nome !== 'string' || nome.trim() === '') {
      throw erro(400, 'O nome do cliente é obrigatório e não pode ser vazio.');
    }
    resultado.nome = nome.trim();
  }

  if (email !== undefined) {
    if (typeof email !== 'string' || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      throw erro(400, 'O e-mail informado é inválido.');
    }
    resultado.email = email.trim();
  }

  if (telefone !== undefined) {
    resultado.telefone = String(telefone).trim();
  }

  if (parcial && Object.keys(resultado).length === 0) {
    throw erro(400, 'Envie ao menos um campo para atualizar (nome, email ou telefone).');
  }

  return resultado;
}

export function listar() {
  return clienteRepository.findAll();
}

export function criar(dados) {
  return clienteRepository.create(validarDados(dados));
}

export function atualizar(id, dados, parcial = false) {
  const idNumero = validarId(id);
  if (!clienteRepository.findById(idNumero)) {
    throw erro(404, `Cliente com id ${idNumero} não encontrado.`);
  }
  return clienteRepository.update(idNumero, validarDados(dados, parcial));
}

export function remover(id) {
  const idNumero = validarId(id);
  const removido = clienteRepository.remove(idNumero);
  if (!removido) {
    throw erro(404, `Cliente com id ${idNumero} não encontrado.`);
  }
  return removido;
}
