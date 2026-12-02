import type { PagamentoApi, CondicaoPagamentoApi } from '../../../types/api/pagamento';
import type { MetodoPagamento } from '../../../types/viagem';
import type { CondicaoPagamento } from '../../../types/servicos';

/** Traduz os métodos retornados pelo backend. */
export const pagamentos: Record<PagamentoApi, MetodoPagamento> = {
  cartao: 'card',
  pix: 'pix',
  boleto: 'boleto',
};

/** Converte o método escolhido pelo usuário para o formato da API. */
export const pagamentoApi = (metodo: MetodoPagamento): PagamentoApi =>
  metodo === 'card' ? 'cartao' : metodo;

/** Converte a cotação de pagamento sem recalcular valores no navegador. */
export const condicao = (p: CondicaoPagamentoApi): CondicaoPagamento => ({
  method: pagamentos[p.metodo_pagamento],
  installments: p.quantidade_parcelas,
  subtotal: p.subtotal,
  discount: p.desconto,
  interest: p.juros,
  payable: p.valor_a_pagar,
  installmentAmount: p.valor_parcela,
  lastInstallmentAmount: p.valor_ultima_parcela,
});
