// Acesso e manipulação dos dados de serviços (única camada que conhece data/servico.json)
import { readFileSync } from 'node:fs';

const servicos = JSON.parse(
  readFileSync(new URL('../data/servico.json', import.meta.url), 'utf-8')
);

function proximoId() {
  return servicos.length ? Math.max(...servicos.map((s) => s.id)) + 1 : 1;
}

export function findAll() {
  return servicos;
}

export function findById(id) {
  return servicos.find((s) => s.id === id);
}

export function create(dados) {
  const novo = { id: proximoId(), ...dados };
  servicos.push(novo);
  return novo;
}

export function update(id, dados) {
  const servico = servicos.find((s) => s.id === id);
  if (!servico) return null;
  Object.assign(servico, dados, { id });
  return servico;
}

export function remove(id) {
  const indice = servicos.findIndex((s) => s.id === id);
  if (indice === -1) return null;
  const [removido] = servicos.splice(indice, 1);
  return removido;
}
