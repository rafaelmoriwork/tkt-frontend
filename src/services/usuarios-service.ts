import "server-only";
import type { ResultadoCadastro } from "@/types/usuario";
import { cadastroSchema } from "@/schemas/cadastro-usuario-publico-schema";
import { cadastrarUsuarioMock } from "@/mocks/usuarios";

/** Valida os dados e cadastra o usuário. */
export async function cadastrar(entrada: unknown): Promise<ResultadoCadastro> {
  const dados = cadastroSchema.safeParse(entrada);
  if (!dados.success) {
    return { ok: false, erro: "dados-invalidos" };
  }

  const { nome, email, senha } = dados.data;
  return {
    ok: true,
    usuario: await cadastrarUsuarioMock({ nome, email, senha }),
  };
}
