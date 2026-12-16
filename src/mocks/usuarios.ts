/**
 * Mock de usuários: cadastro.
 * Só os services em `src/services` chamam estas funções.
 */

import type { UsuarioCadastroPublicoDto } from "@/dtos/cadastro-usuario-publico-schema";
import type { Usuario } from "@/types/usuario";

function delay(ms = 4000) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

/** Mock: cadastro inicial. Todo cadastro novo é "cliente". */
export async function cadastrarUsuarioMock(
  dto: Omit<UsuarioCadastroPublicoDto, "confirmarSenha">,
): Promise<Usuario> {
  await delay();
  return {
    id: crypto.randomUUID(),
    nome: dto.nome,
    email: dto.email,
  };
}
