const moeda = new Intl.NumberFormat("pt-BR", {
  style: "currency",
  currency: "BRL",
});

/** 39000 → "R$ 390,00" */
export function formatarPreco(centavos: number) {
  return moeda.format(centavos / 100);
}
