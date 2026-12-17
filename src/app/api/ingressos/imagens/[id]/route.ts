import { buscarImagemIngresso } from "@/services/ingressos-service";

export async function GET(
  _request: Request,
  { params }: RouteContext<"/api/ingressos/imagens/[id]">,
) {
  const imagem = await buscarImagemIngresso((await params).id);
  if (!imagem) {
    return new Response(null, { status: 404 });
  }

  return new Response(imagem.bytes, {
    headers: {
      "Content-Type": imagem.tipo,
      "X-Content-Type-Options": "nosniff",
    },
  });
}
