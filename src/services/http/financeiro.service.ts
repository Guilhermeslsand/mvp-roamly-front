import type { ServicoFinanceiro } from '../../types/servicos';
import type { FinanceiroApi } from '../../types/api/financeiro';
import { financeiro } from './mapeadores/financeiro';
import { requisitar } from './cliente';
import { codificarReserva } from '../../utils/codigoReserva';

/** Centraliza as requisições deste domínio, mantendo a URL e a conversão em um só lugar. */
const requisitarFinanceiro = async (codigo: string, path = '', method = 'GET', body?: unknown) =>
    requisitar<FinanceiroApi>(
      `/reservas/${codificarReserva(codigo)}/financeiro${path}`,
      method,
      body
    ).then(financeiro);

/** Operações HTTP de financeiro, isoladas da interface React. */
export const financeiroService: ServicoFinanceiro = {
  // Consulta orçamento e despesas da reserva.
  obter: (codigo) => requisitarFinanceiro(codigo),
  // Atualiza somente o orçamento da reserva selecionada.
  atualizarOrcamento: (codigo, orcamento) =>
    requisitarFinanceiro(codigo, '/orcamento', 'PATCH', { orcamento }),
  // Registra uma despesa adicional na reserva selecionada.
  adicionarDespesa: (codigo, descricao, valor) =>
    requisitarFinanceiro(codigo, '/despesas', 'POST', { descricao, valor }),
  // Exclui uma despesa pelo ID, dentro da reserva.
  removerDespesa: (codigo, id) =>
    requisitarFinanceiro(codigo, `/despesas/${encodeURIComponent(id)}`, 'DELETE'),
};
