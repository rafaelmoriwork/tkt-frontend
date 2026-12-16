export type Usuario = {
  id: string;
  nome: string;
  email: string;
};

export type ResultadoCadastro =
  { ok: true; usuario: Usuario } | { ok: false; erro: "dados-invalidos" };
