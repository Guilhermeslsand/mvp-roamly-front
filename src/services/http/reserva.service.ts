import type { ServicoReserva } from '../../types/servicos';
import type { ReservaApi, ResumoReservaApi, RoteiroApi } from '../../types/api/reserva';
import { reserva, resumoReserva, roteiro } from './mapeadores/reserva';
import { requisitar } from './cliente';
import { codificarReserva } from '../../utils/codigoReserva';
import { viagemApi } from './mapeadores/planejamento';
import { passageiroApi } from './mapeadores/passageiro';
import { pagamentoApi } from './mapeadores/pagamento';

/** Centraliza as requisições deste domínio, mantendo a URL e a conversão em um só lugar. */
const requisitarReserva = (path = '', method = 'GET', body?: unknown) =>
    requisitar<ReservaApi>(`/reserva${path}`, method, body).then(reserva);

/** Operações HTTP de reserva, isoladas da interface React. */
export const reservaService: ServicoReserva = {
  // Carrega o planejamento atual.
  obter: () => requisitarReserva(),
  // Reinicia o rascunho preservando as reservas confirmadas.
  iniciar: () => requisitarReserva('/nova', 'POST'),
  // Retorna os resumos das reservas confirmadas do usuário.
  listar: () =>
    requisitar<ResumoReservaApi[]>('/reservas').then((items) =>
      items.map(resumoReserva)
    ),
  // Carrega os detalhes históricos de uma reserva.
  obterPorCodigo: async (codigo) =>
    requisitar<ReservaApi>(`/reservas/${codificarReserva(codigo)}`).then(
      reserva
    ),
  // Edita exclusivamente o passageiro do registro histórico indicado (índice baseado em zero).
  atualizarPassageiro: (codigo, indice, passageiro) =>
    requisitar<ReservaApi>(
      `/reservas/${codificarReserva(codigo)}/passageiros/${indice}`,
      'PATCH',
      passageiroApi(passageiro)
    ).then(reserva),
  // Consulta a programação do planejamento atual (endpoint legado).
  roteiro: () => requisitar<RoteiroApi>('/reserva/roteiro').then(roteiro),
  // Persiste campos alterados da viagem e recebe a nova cotação.
  atualizarViagem: (patch) => requisitarReserva('/viagem', 'PATCH', viagemApi(patch)),
  // Persiste a escolha de um voo e atualiza os valores.
  selecionarVoo: (id) => requisitarReserva('/voo', 'PUT', { voo_id: id }),
  // Persiste a hospedagem escolhida e atualiza a cotação.
  selecionarHotel: (id) => requisitarReserva('/hotel', 'PUT', { hotel_id: id }),
  // Inclui ou remove o passeio/extra escolhido.
  alternarPasseio: (id) =>
    requisitarReserva(`/passeios/${encodeURIComponent(id)}/alternar`, 'POST'),
  // Envia a lista completa de passageiros para validação.
  salvarPassageiros: (passageiros) =>
    requisitarReserva('/passageiros', 'PUT', {
      passageiros: passageiros.map(passageiroApi),
    }),
  // Altera método e parcelas; o servidor calcula o valor.
  selecionarPagamento: (metodo, parcelas) =>
    requisitarReserva('/pagamento', 'PUT', {
      metodo_pagamento: pagamentoApi(metodo),
      quantidade_parcelas: parcelas,
    }),
  // Confirma a simulação após verificar o aceite e a cotação.
  confirmar: (aceitou, valor) =>
    requisitarReserva('/confirmar', 'POST', {
      aceitou_simulacao: aceitou,
      valor_esperado: valor,
    }),
};
