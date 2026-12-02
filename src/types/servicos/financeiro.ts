import type { Despesa } from '../viagem';

/** Orçamento e despesas adicionais pertencentes à reserva selecionada. */
export interface DadosFinanceiros {
  /** Valor do pacote confirmado, calculado e persistido pelo backend. */
  payable: number;
  budget: number;
  expenses: Despesa[];
}

/** Operações financeiras; todas exigem o código da reserva. */
export interface ServicoFinanceiro {
  obter(codigo: string): Promise<DadosFinanceiros>;
  atualizarOrcamento(codigo: string, value: number): Promise<DadosFinanceiros>;
  adicionarDespesa(
    codigo: string,
    description: string,
    value: number
  ): Promise<DadosFinanceiros>;
  removerDespesa(codigo: string, id: string): Promise<DadosFinanceiros>;
}
