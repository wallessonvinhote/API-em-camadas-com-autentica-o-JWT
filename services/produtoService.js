// Regras de negócio de produtos (não conhece req nem res)
import * as produtoRepository from '../repositories/produtoRepository.js';

function erro(status, mensagem) {
  const e = new Error(mensagem);
  e.status = status;
  return e;
}

function validarCod(cod) {
  const numero = Number(cod);
  if (!Number.isInteger(numero) || numero <= 0) {
    throw erro(400, 'O código (cod) informado é inválido.');
  }
  return numero;
}

// parcial = true no PATCH: valida apenas os campos enviados
function validarDados(dados = {}, parcial = false) {
  const { nome, preco, estoque } = dados;
  const resultado = {};

  if (!parcial || nome !== undefined) {
    if (typeof nome !== 'string' || nome.trim() === '') {
      throw erro(400, 'O nome do produto é obrigatório e não pode ser vazio.');
    }
    resultado.nome = nome.trim();
  }

  if (!parcial || preco !== undefined) {
    if (typeof preco !== 'number' || !Number.isFinite(preco) || preco <= 0) {
      throw erro(400, 'O preço do produto deve ser um número maior que zero.');
    }
    resultado.preco = preco;
  }

  if (estoque !== undefined) {
    if (!Number.isInteger(estoque) || estoque < 0) {
      throw erro(400, 'O estoque deve ser um número inteiro maior ou igual a zero.');
    }
    resultado.estoque = estoque;
  } else if (!parcial) {
    resultado.estoque = 0;
  }

  if (parcial && Object.keys(resultado).length === 0) {
    throw erro(400, 'Envie ao menos um campo para atualizar (nome, preco ou estoque).');
  }

  return resultado;
}

export function listar() {
  return produtoRepository.findAll();
}

export function criar(dados) {
  return produtoRepository.create(validarDados(dados));
}

export function atualizar(cod, dados, parcial = false) {
  const codNumero = validarCod(cod);
  if (!produtoRepository.findByCod(codNumero)) {
    throw erro(404, `Produto com cod ${codNumero} não encontrado.`);
  }
  return produtoRepository.update(codNumero, validarDados(dados, parcial));
}

export function remover(cod) {
  const codNumero = validarCod(cod);
  const removido = produtoRepository.remove(codNumero);
  if (!removido) {
    throw erro(404, `Produto com cod ${codNumero} não encontrado.`);
  }
  return removido;
}
