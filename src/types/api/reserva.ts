import type { DestinoApi } from './catalogo';
import type { VooApi, HotelApi, PasseioApi } from './ofertas';
import type { ViagemApi } from './planejamento';
import type { PassageiroApi } from './passageiro';
import type { PagamentoApi, CondicaoPagamentoApi } from './pagamento';

/** Formato HTTP do roteiro do planejamento atual. */
export interface RoteiroApi {
  destino: DestinoApi;
  viagem: ViagemApi;
  confirmada: boolean;
  codigo_reserva: string | null;
  atividades: {
    tipo: 'voo' | 'hotel' | 'passeio';
    titulo: string;
    descricao: string;
    data_inicio: string | null;
    data_fim: string | null;
    horario_inicio: string | null;
    horario_fim: string | null;
  }[];
}

/** Resposta completa da reserva ou do rascunho, com ofertas e valores. */
export interface ReservaApi {
  viagem: ViagemApi;
  destinos: DestinoApi[];
  destino: DestinoApi;
  voos: VooApi[];
  voo: VooApi;
  hoteis: HotelApi[];
  hotel: HotelApi;
  passeios: PasseioApi[];
  passeios_selecionados: PasseioApi[];
  passageiros: PassageiroApi[];
  metodo_pagamento: PagamentoApi;
  confirmada: boolean;
  codigo_reserva: string | null;
  noites: number;
  custos: { voos: number; hotel: number; passeios: number; taxas: number };
  total: number;
  valor_a_pagar: number;
  quantidade_parcelas?: number;
  pagamento?: CondicaoPagamentoApi;
  condicoes_pagamento?: CondicaoPagamentoApi[];
}

/** Contrato compacto em português recebido pela listagem de reservas. */
export interface ResumoReservaApi {
  codigo_reserva: string;
  destino: DestinoApi;
  viagem: ViagemApi;
  valor_a_pagar: number;
}
