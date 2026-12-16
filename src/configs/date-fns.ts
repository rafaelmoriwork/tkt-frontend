import { format, setDefaultOptions } from "date-fns";
import { ptBR } from "date-fns/locale";

// o ptBR abrevia sábado sem acento ("sab")
const DIAS = ["Dom", "Seg", "Ter", "Qua", "Qui", "Sex", "Sáb"];

setDefaultOptions({
  locale: {
    ...ptBR,
    localize: {
      ...ptBR.localize,
      day: (dia, opcoes) =>
        opcoes?.width === "short" ? DIAS[dia] : ptBR.localize.day(dia, opcoes),
    },
  },
});

// importe o format daqui, para garantir o locale configurado acima
export { format };
