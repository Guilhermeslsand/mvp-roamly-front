import type { RoteiroApi, ReservaApi, ResumoReservaApi } from '../../../types/api/reserva';
import type { DetalhesReserva, Roteiro, ResumoReserva } from '../../../types/servicos';
import { codigoReservaValido } from "../../../utils/codigoReserva";
import { destino } from "./catalogo";
import { voo, hotel, passeio } from "./ofertas";
import { viagem } from "./planejamento";
import { passageiro } from "./passageiro";
import { pagamentos, condicao } from "./pagamento";

/** Converte as atividades do roteiro e seus horários opcionais. */
export const roteiro = (r: RoteiroApi): Roteiro => ({
  destination: destino(r.destino),
  trip: viagem(r.viagem),
  confirmed: r.confirmada,
  bookingCode: r.codigo_reserva,
  activities: r.atividades.map((a) => ({
    type: a.tipo,
    title: a.titulo,
    description: a.descricao,
    startDate: a.data_inicio,
    endDate: a.data_fim,
    startTime: a.horario_inicio,
    endTime: a.horario_fim,
  })),
});

/** Converte a resposta completa de reserva, incluindo todas as ofertas e totais. */
export const reserva = (r: ReservaApi): DetalhesReserva => ({
  trip: viagem(r.viagem),
  destinations: r.destinos.map(destino),
  destination: destino(r.destino),
  flights: r.voos.map(voo),
  flight: voo(r.voo),
  hotels: r.hoteis.map(hotel),
  hotel: hotel(r.hotel),
  tours: r.passeios.map(passeio),
  selectedTours: r.passeios_selecionados.map(passeio),
  passengers: r.passageiros.map(passageiro),
  payment: pagamentos[r.metodo_pagamento],
  confirmed: r.confirmada,
  bookingCode: r.codigo_reserva,
  installments: r.quantidade_parcelas ?? 1,
  paymentDetails: r.pagamento ? condicao(r.pagamento) : null,
  paymentOptions: (r.condicoes_pagamento ?? []).map(condicao),
  nights: r.noites,
  costs: {
    flights: r.custos.voos,
    hotel: r.custos.hotel,
    tours: r.custos.passeios,
    fees: r.custos.taxas,
  },
  total: r.total,
  payable: r.valor_a_pagar,
});

/** Converte a resposta compacta para os tipos utilizados nas telas. */
export function resumoReserva(r: ResumoReservaApi): ResumoReserva {
  if (!codigoReservaValido(r.codigo_reserva)) {
    throw new Error(
      'A API retornou uma reserva sem código válido. Verifique o contrato de GET /reservas.'
    );
  }
  return {
    bookingCode: r.codigo_reserva,
    destination: destino(r.destino),
    trip: viagem(r.viagem),
    payable: r.valor_a_pagar,
  };
}
