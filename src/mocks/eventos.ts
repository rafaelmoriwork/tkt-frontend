/**
 * Mock de eventos: o que a loja exibe e o CRUD de ingressos da área
 * administrativa. Os dados ficam em memória e voltam ao estado inicial quando o
 * servidor reinicia. Leituras sem delay: a home lista os eventos a cada visita.
 * As fotos são ilustrativas (créditos em ./images/CREDITOS.md).
 */

import type { Evento } from "@/types/evento";
import type {
  ArquivoImagem,
  DadosIngresso,
  FiltrosIngressos,
  PaginaIngressos,
  ResultadoIngresso,
} from "@/types/ingresso";
import show01 from "./images/show-01.jpg";
import show02 from "./images/show-02.jpg";
import show03 from "./images/show-03.jpg";
import show04 from "./images/show-04.jpg";
import show05 from "./images/show-05.jpg";
import show06 from "./images/show-06.jpg";
import show07 from "./images/show-07.jpg";
import show08 from "./images/show-08.jpg";
import show09 from "./images/show-09.jpg";
import show10 from "./images/show-10.jpg";
import show11 from "./images/show-11.jpg";
import show12 from "./images/show-12.jpg";

type EventoMock = Omit<Evento, "descricao" | "destaque" | "ativo"> & {
  destaque?: boolean;
  descricao?: string;
};

const EVENTOS: EventoMock[] = [
  { id: "system-of-a-down", destaque: true, nome: "System of a Down", genero: "Metal", inicio: "2027-03-13T20:00:00", local: "Allianz Parque", cidade: "São Paulo, SP", precoCentavos: 39000, imagem: show01 },
  { id: "slipknot", destaque: true, nome: "Slipknot", genero: "Nu metal", inicio: "2027-03-26T21:00:00", local: "Jeunesse Arena", cidade: "Rio de Janeiro, RJ", precoCentavos: 35000, imagem: show02 },
  { id: "bring-me-the-horizon", destaque: true, nome: "Bring Me the Horizon", genero: "Metalcore", inicio: "2027-04-10T20:30:00", local: "Espaço Unimed", cidade: "São Paulo, SP", precoCentavos: 28000, imagem: show03 },
  { id: "thirty-seconds-to-mars", destaque: true, nome: "Thirty Seconds to Mars", genero: "Rock", inicio: "2027-04-25T19:00:00", local: "Pedreira Paulo Leminski", cidade: "Curitiba, PR", precoCentavos: 26000, imagem: show04 },
  { id: "korn", nome: "Korn", genero: "Nu metal", inicio: "2027-02-18T21:00:00", local: "Vibra São Paulo", cidade: "São Paulo, SP", precoCentavos: 24000, imagem: show11 },
  { id: "nirvana", nome: "Nirvana", genero: "Grunge", inicio: "2027-03-05T22:00:00", local: "Opinião", cidade: "Porto Alegre, RS", precoCentavos: 12000, imagem: show07 },
  { id: "sex-pistols", nome: "Sex Pistols", genero: "Punk", inicio: "2027-03-20T21:00:00", local: "Circo Voador", cidade: "Rio de Janeiro, RJ", precoCentavos: 18000, imagem: show08 },
  { id: "linkin-park", nome: "Linkin Park", genero: "Rock", inicio: "2027-03-31T20:00:00", local: "Morumbis", cidade: "São Paulo, SP", precoCentavos: 42000, imagem: show10 },
  { id: "deftones", nome: "Deftones", genero: "Metal alternativo", inicio: "2027-04-16T21:30:00", local: "Tokio Marine Hall", cidade: "São Paulo, SP", precoCentavos: 26000, imagem: show06 },
  { id: "foo-fighters", nome: "Foo Fighters", genero: "Rock", inicio: "2027-05-01T19:00:00", local: "Mineirão", cidade: "Belo Horizonte, MG", precoCentavos: 38000, imagem: show12 },
  { id: "pearl-jam", nome: "Pearl Jam", genero: "Grunge", inicio: "2027-05-09T19:30:00", local: "Arena da Baixada", cidade: "Curitiba, PR", precoCentavos: 36000, imagem: show09 },
  { id: "iron-maiden", nome: "Iron Maiden", genero: "Heavy metal", inicio: "2027-05-22T20:00:00", local: "Arena MRV", cidade: "Belo Horizonte, MG", precoCentavos: 40000, imagem: show03 },
  { id: "metallica", nome: "Metallica", genero: "Thrash metal", inicio: "2027-06-05T19:00:00", local: "Estádio Beira-Rio", cidade: "Porto Alegre, RS", precoCentavos: 45000, imagem: show01 },
  { id: "avenged-sevenfold", nome: "Avenged Sevenfold", genero: "Heavy metal", inicio: "2027-06-18T21:00:00", local: "Qualistage", cidade: "Rio de Janeiro, RJ", precoCentavos: 29000, imagem: show05 },
  { id: "green-day", nome: "Green Day", genero: "Punk rock", inicio: "2027-07-03T20:00:00", local: "Arena Fonte Nova", cidade: "Salvador, BA", precoCentavos: 32000, imagem: show04 },
  { id: "sepultura", nome: "Sepultura", genero: "Thrash metal", inicio: "2027-07-16T22:00:00", local: "Audio", cidade: "São Paulo, SP", precoCentavos: 15000, imagem: show02 },
  { id: "pitty", nome: "Pitty", genero: "Rock", inicio: "2027-07-31T21:00:00", local: "Concha Acústica", cidade: "Salvador, BA", precoCentavos: 11000, imagem: show07 },
  { id: "red-hot-chili-peppers", nome: "Red Hot Chili Peppers", genero: "Rock", inicio: "2027-08-14T20:00:00", local: "Estádio Nilton Santos", cidade: "Rio de Janeiro, RJ", precoCentavos: 41000, imagem: show08 },
];

function completar(evento: EventoMock): Evento {
  return {
    ...evento,
    destaque: evento.destaque ?? false,
    ativo: true,
    descricao:
      evento.descricao ??
      `Uma noite inteira de ${evento.genero.toLowerCase()} no ${evento.local}, com abertura nacional. Portões abertos 3 horas antes do show; classificação 16 anos.`,
  };
}

// No globalThis: páginas e route handlers podem carregar cópias deste módulo.
const global_ = globalThis as typeof globalThis & {
  eventosMock?: Evento[];
  imagensMock?: Map<string, ArquivoImagem>;
};
const eventos = (global_.eventosMock ??= EVENTOS.map(completar));
const imagens = (global_.imagensMock ??= new Map());

const POR_PAGINA = 5;

function delay(ms = 1000) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

/** Minúsculas e sem acentos. */
function normalizar(texto: string) {
  return texto
    .normalize("NFD")
    .replace(/\p{Diacritic}/gu, "")
    .toLowerCase()
    .trim();
}

function ordenados() {
  return eventos
    .map((e) => ({ ...e }))
    .sort((a, b) => a.inicio.localeCompare(b.inicio));
}

/** Eventos ativos, do mais próximo ao mais distante. */
export async function listarEventosMock(): Promise<Evento[]> {
  return ordenados().filter((e) => e.ativo);
}

export async function buscarEventoMock(id: string): Promise<Evento | null> {
  const evento = eventos.find((e) => e.id === id && e.ativo);
  return evento ? { ...evento } : null;
}

export async function listarIngressosMock(
  filtros: FiltrosIngressos,
): Promise<PaginaIngressos> {
  const filtrados = ordenados().filter((e) =>
    normalizar(e.nome).includes(normalizar(filtros.nome)),
  );
  const totalPaginas = Math.max(1, Math.ceil(filtrados.length / POR_PAGINA));
  const pagina = Math.min(Math.max(1, filtros.pagina), totalPaginas);
  const inicio = (pagina - 1) * POR_PAGINA;

  return {
    ingressos: filtrados.slice(inicio, inicio + POR_PAGINA),
    pagina,
    totalPaginas,
  };
}

export async function buscarIngressoMock(
  id: string,
): Promise<ResultadoIngresso> {
  const evento = eventos.find((e) => e.id === id);
  return evento
    ? { ok: true, ingresso: { ...evento } }
    : { ok: false, erro: "nao-encontrado" };
}

const BLUR =
  "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mNkYAAAAAYAAjCB0C8AAAAASUVORK5CYII=";

function guardarImagem(dataUrl: string): Evento["imagem"] {
  const [cabecalho, base64] = dataUrl.split(",");
  const id = crypto.randomUUID();
  imagens.set(id, {
    tipo: cabecalho.slice("data:".length, cabecalho.indexOf(";")),
    bytes: new Uint8Array(Buffer.from(base64, "base64")),
  });
  // O next/image usa `fill` nas telas, então largura e altura são só formais.
  return {
    src: `/api/ingressos/imagens/${id}`,
    width: 1600,
    height: 1000,
    blurDataURL: BLUR,
  };
}

export async function buscarImagemIngressoMock(
  id: string,
): Promise<ArquivoImagem | null> {
  return imagens.get(id) ?? null;
}

export async function cadastrarIngressoMock({
  imagem,
  ...dados
}: DadosIngresso): Promise<ResultadoIngresso> {
  await delay();
  const evento = {
    ...dados,
    id: crypto.randomUUID(),
    ativo: true,
    imagem: guardarImagem(imagem),
  };
  eventos.push(evento);
  return { ok: true, ingresso: { ...evento } };
}

export async function editarIngressoMock(
  id: string,
  { imagem, ...dados }: DadosIngresso,
): Promise<ResultadoIngresso> {
  await delay();
  const evento = eventos.find((e) => e.id === id);
  if (!evento) {
    return { ok: false, erro: "nao-encontrado" };
  }
  Object.assign(evento, dados, imagem && { imagem: guardarImagem(imagem) });
  return { ok: true, ingresso: { ...evento } };
}

export async function alterarStatusIngressoMock(
  id: string,
  ativo: boolean,
): Promise<ResultadoIngresso> {
  await delay();
  const evento = eventos.find((e) => e.id === id);
  if (!evento) {
    return { ok: false, erro: "nao-encontrado" };
  }
  evento.ativo = ativo;
  return { ok: true, ingresso: { ...evento } };
}
