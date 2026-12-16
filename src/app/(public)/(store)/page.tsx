import { listarEventos } from "@/services/eventos-service";
import { format } from "@/configs/date-fns";
import { formatarPreco } from "@/helpers/currency-helper";
import { EventosCarrossel } from "./eventos-carrossel";
import { ProximosEventos } from "./proximos-eventos";

export default async function Home({ searchParams }: PageProps<"/">) {
  const { pagina } = await searchParams;
  const eventos = await listarEventos();

  const slides = eventos
    .filter((e) => e.destaque)
    .map((e) => ({
      id: e.id,
      nome: e.nome,
      genero: e.genero,
      data: format(e.inicio, "EEEEEE, d MMM '·' HH:mm"),
      local: `${e.local} · ${e.cidade}`,
      preco: formatarPreco(e.precoCentavos),
      imagem: e.imagem,
    }));

  return (
    <>
      <EventosCarrossel slides={slides} />
      <ProximosEventos
        eventos={eventos.filter((e) => !e.destaque)}
        pagina={Number(pagina) || 1}
      />
    </>
  );
}
