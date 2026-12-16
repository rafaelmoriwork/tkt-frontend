import "server-only";
import { NextResponse, type NextRequest } from "next/server";
import { privateRoutes } from "@/app/(private)/routes";
import { publicRoutes } from "@/app/(public)/routes";
import { listarPermissoes } from "@/mocks/auth";
import { getTokenSessaoDaRequisicao } from "@/helpers/session-helper";

/**
 * Proxy (antigo middleware): checagem otimista de rota e permissão.
 * Toda página precisa estar em (public)/routes.ts ou (private)/routes.ts;
 * fora dos dois, vai para "/".
 * A autorização real continua no layout de (private) e na API.
 */

const ROTA_PADRAO = "/";
const ROTA_LOGIN = "/login";

function corresponde(pathname: string, rota: string) {
  return pathname === rota || pathname.startsWith(`${rota}/`);
}

/** Item de `privateRoutes` que cobre o pathname. Vence o caminho mais específico. */
function buscarRota(pathname: string) {
  return (
    privateRoutes
      // Junta os itens de todos os grupos em um único array de RouteItem.
      .flatMap((grupo) => grupo.RouteItems)
      .filter((item) => corresponde(pathname, item.route))
      // Mais de um item pode combinar (/clientes e /clientes/cadastrar).
      // Ordena do caminho mais longo ao mais curto para o [0] ser o mais específico.
      .sort((a, b) => b.route.length - a.route.length)[0]
  );
}

export async function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const rota = buscarRota(pathname);

  // A rota privada é checada antes: vence uma pública que também combine.
  if (!rota) {
    if (publicRoutes.some(({ route }) => corresponde(pathname, route))) {
      return NextResponse.next();
    }
    return NextResponse.redirect(new URL(ROTA_PADRAO, request.url));
  }

  // Rota privada exige login.
  const token = getTokenSessaoDaRequisicao(request);
  if (!token) {
    return NextResponse.redirect(new URL(ROTA_LOGIN, request.url));
  }

  // Mesma fonte de GET /api/acl, sem uma requisição HTTP para o próprio app.
  const { permissions } = await listarPermissoes(token);
  if (!permissions.includes(rota.permission)) {
    return NextResponse.redirect(new URL(ROTA_LOGIN, request.url));
  }

  return NextResponse.next();
}

export const config = {
  // Fora: rotas de API (BFF), arquivos do Next e arquivos com extensão.
  matcher: ["/((?!api|_next/static|_next/image|.*\\..*).*)"],
};
