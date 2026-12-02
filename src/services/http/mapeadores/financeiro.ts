import type { FinanceiroApi } from '../../../types/api/financeiro';
import type { DadosFinanceiros } from '../../../types/servicos';

/** Converte o orçamento e as despesas da reserva selecionada. */
export function financeiro(f: FinanceiroApi): DadosFinanceiros {
  if (!Number.isFinite(f.valor_pacote)) {
    throw new Error(
      'A API não retornou o valor do pacote. Atualize o backend para a versão compatível.'
    );
  }
  return {
    payable: f.valor_pacote,
    budget: f.orcamento,
    expenses: (f.despesas ?? []).map((d) => ({
      id: d.id,
      description: d.descricao,
      value: d.valor,
    })),
  };
}
