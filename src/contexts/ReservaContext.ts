import type { FiltrosPesquisaVoos } from '../utils/filtrarVoos';
import { createContext, useContext } from 'react';
import type { DetalhesReserva } from '../services/contratos';
import type { Viagem, Passageiro, MetodoPagamento } from '../types/viagem';

/** Ações de planejamento. O retorno indica se a operação foi concluída. */
export interface AcoesReserva {
  iniciarReserva(): Promise<boolean>;
  atualizarViagem(
    dados: Partial<Viagem>,
    aoConcluir?: (dados: DetalhesReserva) => void
  ): Promise<boolean>;
  selecionarVoo(id: string): Promise<boolean>;
  selecionarHotel(id: string): Promise<boolean>;
  alternarPasseio(id: string): Promise<boolean>;
  salvarPassageiros(
    passageiros: Passageiro[],
    aoConcluir?: (dados: DetalhesReserva) => void
  ): Promise<boolean>;
  selecionarPagamento(
    metodo: MetodoPagamento,
    parcelas: number
  ): Promise<boolean>;
  confirmarReserva(
    aceitouSimulacao: boolean,
    valorEsperado: number,
    aoConcluir?: (dados: DetalhesReserva) => void
  ): Promise<boolean>;
}

/** Contrato do estado compartilhado; o backend permanece como fonte de verdade. */
export interface EstadoReserva extends AcoesReserva {
  reserva: DetalhesReserva | null;
  filtrosVoos: FiltrosPesquisaVoos;
  alterarFiltrosVoos(dados: Partial<FiltrosPesquisaVoos>): void;
  limparFiltrosVoos(): void;
  carregando: boolean;
  salvando: boolean;
  erro: string;
  carregarReserva(): void;
}

/** Instância consumida somente dentro das rotas de planejamento. */
export const ReservaContext = createContext<EstadoReserva | null>(null);

/** Acessa o Provider existente; não cria uma nova reserva nem outro estado. */
export function useReserva() {
  const contexto = useContext(ReservaContext);
  if (!contexto)
    throw new Error('useReserva deve ser utilizado dentro do ReservaProvider.');
  return contexto;
}
