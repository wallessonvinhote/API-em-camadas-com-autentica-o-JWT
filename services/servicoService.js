// Regras de negócio de serviços (não conhece req nem res)
import * as servicoRepository from '../repositories/servicoRepository.js';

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
  const { nome, preco, duracaoHoras } = dados;
  const resultado = {};

  if (!parcial || nome !== undefined) {
    if (typeof nome !== 'string' || nome.trim() === '') {
      throw erro(400, 'O nome do serviço é obrigatório e não pode ser vazio.');
    }
    resultado.nome = nome.trim();
  }

  if (!parcial || preco !== undefined) {
    if (typeof preco !== 'number' || !Number.isFinite(preco) || preco <= 0) {
      throw erro(400, 'O preço do serviço deve ser um número maior que zero.');
    }
    resultado.preco = preco;
  }

  if (duracaoHoras !== undefined) {
    if (typeof duracaoHoras !== 'number' || duracaoHoras <= 0) {
      throw erro(400, 'A duração (duracaoHoras) deve ser um número maior que zero.');
    }
    resultado.duracaoHoras = duracaoHoras;
  }

  if (parcial && Object.keys(resultado).length === 0) {
    throw erro(400, 'Envie ao menos um campo para atualizar (nome, preco ou duracaoHoras).');
  }

  return resultado;
}

export function listar() {
  return servicoRepository.findAll();
}

export function criar(dados) {
  return servicoRepository.create(validarDados(dados));
}

export function atualizar(id, dados, parcial = false) {
  const idNumero = validarId(id);
  if (!servicoRepository.findById(idNumero)) {
    throw erro(404, `Serviço com id ${idNumero} não encontrado.`);
  }
  return servicoRepository.update(idNumero, validarDados(dados, parcial));
}

export function remover(id) {
  const idNumero = validarId(id);
  const removido = servicoRepository.remove(idNumero);
  if (!removido) {
    throw erro(404, `Serviço com id ${idNumero} não encontrado.`);
  }
  return removido;
}
