// Acesso e manipulação dos dados de clientes (única camada que conhece data/cliente.json)
import { readFileSync } from 'node:fs';

const clientes = JSON.parse(
  readFileSync(new URL('../data/cliente.json', import.meta.url), 'utf-8')
);

function proximoId() {
  return clientes.length ? Math.max(...clientes.map((c) => c.id)) + 1 : 1;
}

export function findAll() {
  return clientes;
}

export function findById(id) {
  return clientes.find((c) => c.id === id);
}

export function create(dados) {
  const novo = { id: proximoId(), ...dados };
  clientes.push(novo);
  return novo;
}

export function update(id, dados) {
  const cliente = clientes.find((c) => c.id === id);
  if (!cliente) return null;
  Object.assign(cliente, dados, { id });
  return cliente;
}

export function remove(id) {
  const indice = clientes.findIndex((c) => c.id === id);
  if (indice === -1) return null;
  const [removido] = clientes.splice(indice, 1);
  return removido;
}
