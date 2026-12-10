// Acesso e manipulação dos dados de produtos (única camada que conhece data/produto.json)
// O identificador do produto é o campo "cod".
import { readFileSync } from 'node:fs';

const produtos = JSON.parse(
  readFileSync(new URL('../data/produto.json', import.meta.url), 'utf-8')
);

function proximoCod() {
  return produtos.length ? Math.max(...produtos.map((p) => p.cod)) + 1 : 1;
}

export function findAll() {
  return produtos;
}

export function findByCod(cod) {
  return produtos.find((p) => p.cod === cod);
}

export function create(dados) {
  const novo = { cod: proximoCod(), ...dados };
  produtos.push(novo);
  return novo;
}

export function update(cod, dados) {
  const produto = produtos.find((p) => p.cod === cod);
  if (!produto) return null;
  Object.assign(produto, dados, { cod });
  return produto;
}

export function remove(cod) {
  const indice = produtos.findIndex((p) => p.cod === cod);
  if (indice === -1) return null;
  const [removido] = produtos.splice(indice, 1);
  return removido;
}
