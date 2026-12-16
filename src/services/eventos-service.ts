import "server-only";
import type { Evento } from "@/types/evento";
import { buscarEventoMock, listarEventosMock } from "@/mocks/eventos";

/** Todos os eventos, do mais próximo ao mais distante. */
export async function listarEventos(): Promise<Evento[]> {
  return listarEventosMock();
}

export async function buscarEvento(id: string): Promise<Evento | null> {
  return buscarEventoMock(id);
}
