/** Métodos de pagamento no contrato HTTP em português. */
export type PagamentoApi = 'cartao' | 'pix' | 'boleto';

/** Condições de pagamento e arredondamento calculados no servidor. */
export interface CondicaoPagamentoApi {
  metodo_pagamento: PagamentoApi;
  quantidade_parcelas: number;
  subtotal: number;
  desconto: number;
  juros: number;
  valor_a_pagar: number;
  valor_parcela: number;
  valor_ultima_parcela: number;
}
