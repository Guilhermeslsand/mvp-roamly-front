/** Formato HTTP do orçamento e da coleção de despesas. */
export interface FinanceiroApi {
  valor_pacote: number;
  orcamento: number;
  despesas?: { id: string; descricao: string; valor: number }[];
}
