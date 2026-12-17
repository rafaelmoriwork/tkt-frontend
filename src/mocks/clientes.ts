/**
 * Mock de clientes da área administrativa. Os dados ficam em memória e voltam
 * ao estado inicial quando o servidor reinicia.
 * Só os services em `src/services` (e o mock de auth) chamam estas funções.
 */

import type {
  CadastroClienteFormData,
  EdicaoClienteFormData,
} from "@/schemas/cliente-schema";
import type {
  Cliente,
  FiltrosClientes,
  PaginaClientes,
  ResultadoCliente,
} from "@/types/cliente";

function delay(ms = 1000) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

const POR_PAGINA = 5;

const INICIAIS = [
  "Ana Souza",
  "Bruno Lima",
  "Carla Mendes",
  "Diego Rocha",
  "Elisa Prado",
  "Felipe Castro",
  "Gabriela Nunes",
  "Henrique Alves",
  "Isabela Torres",
  "João Ferreira",
  "Karina Duarte",
  "Lucas Martins",
];

// No globalThis: páginas e route handlers podem carregar cópias deste módulo.
const global_ = globalThis as typeof globalThis & { clientesMock?: Cliente[] };
const clientes = (global_.clientesMock ??= INICIAIS.map((nome, i) => ({
  id: String(i + 1),
  nome,
  email: `${normalizar(nome).replace(" ", ".")}@exemplo.com`,
  ativo: i !== 2 && i !== 6 && i !== 10,
})));

/** Minúsculas e sem acentos, para "joao" encontrar "João". */
function normalizar(texto: string) {
  return texto
    .normalize("NFD")
    .replace(/\p{Diacritic}/gu, "")
    .toLowerCase()
    .trim();
}

function emailEmUso(email: string, ignorarId?: string) {
  return clientes.some(
    (c) => c.id !== ignorarId && normalizar(c.email) === normalizar(email),
  );
}

export async function listarClientesMock(
  filtros: FiltrosClientes,
): Promise<PaginaClientes> {
  const filtrados = clientes.filter(
    (c) =>
      normalizar(c.nome).includes(normalizar(filtros.nome)) &&
      normalizar(c.email).includes(normalizar(filtros.email)) &&
      (filtros.status === "todos" || c.ativo === (filtros.status === "ativos")),
  );
  const totalPaginas = Math.max(1, Math.ceil(filtrados.length / POR_PAGINA));
  const pagina = Math.min(Math.max(1, filtros.pagina), totalPaginas);
  const inicio = (pagina - 1) * POR_PAGINA;

  return {
    clientes: filtrados
      .slice(inicio, inicio + POR_PAGINA)
      .map((c) => ({ ...c })),
    pagina,
    totalPaginas,
  };
}

export async function buscarClienteMock(id: string): Promise<ResultadoCliente> {
  const cliente = clientes.find((c) => c.id === id);
  return cliente
    ? { ok: true, cliente: { ...cliente } }
    : { ok: false, erro: "nao-encontrado" };
}

export async function cadastrarClienteMock(
  dto: Omit<CadastroClienteFormData, "confirmarSenha">,
): Promise<ResultadoCliente> {
  await delay();
  if (emailEmUso(dto.email)) {
    return { ok: false, erro: "email-em-uso" };
  }
  const cliente = {
    id: crypto.randomUUID(),
    nome: dto.nome,
    email: dto.email,
    ativo: true,
  };
  clientes.push(cliente);
  return { ok: true, cliente: { ...cliente } };
}

/** O mock não guarda senhas; o backend real troca a senha se ela vier. */
export async function editarClienteMock(
  id: string,
  dto: Omit<EdicaoClienteFormData, "confirmarSenha">,
): Promise<ResultadoCliente> {
  await delay();
  const cliente = clientes.find((c) => c.id === id);
  if (!cliente) {
    return { ok: false, erro: "nao-encontrado" };
  }
  if (emailEmUso(dto.email, id)) {
    return { ok: false, erro: "email-em-uso" };
  }
  cliente.nome = dto.nome;
  cliente.email = dto.email;
  return { ok: true, cliente: { ...cliente } };
}

export async function alterarStatusClienteMock(
  id: string,
  ativo: boolean,
): Promise<ResultadoCliente> {
  await delay();
  const cliente = clientes.find((c) => c.id === id);
  if (!cliente) {
    return { ok: false, erro: "nao-encontrado" };
  }
  cliente.ativo = ativo;
  return { ok: true, cliente: { ...cliente } };
}

export function clienteDesativadoMock(email: string) {
  return clientes.some(
    (c) => !c.ativo && normalizar(c.email) === normalizar(email),
  );
}
