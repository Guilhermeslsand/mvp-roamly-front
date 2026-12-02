import type { Servicos } from '../contratos';
import { codificarReserva } from '../../utils/codigoReserva';
import { requisitar } from './cliente';
import {
  reserva,
  resumoReserva,
  destino,
  estilosApi,
  roteiro,
  viagemApi,
  passageiroApi,
  pagamentoApi,
  financeiro,
  bagagem,
  perfil,
  perfilApi,
} from './mapeadores';
import type {
  ReservaApi,
  ResumoReservaApi,
  DestinoApi,
  RoteiroApi,
  FinanceiroApi,
  BagagemApi,
  PerfilApi,
} from './mapeadores';

/** Implementa os contratos de serviço utilizando o cliente REST e os mapeadores. */
export function criarServicosHttp(): Servicos {
  /** Executa operações do rascunho atual e traduz a resposta completa. */
  const r = (path = '', method = 'GET', body?: unknown) =>
    requisitar<ReservaApi>(`/reserva${path}`, method, body).then(reserva);
  /** Executa operações financeiras no caminho da reserva informada. */
  const f = async (codigo: string, path = '', method = 'GET', body?: unknown) =>
    requisitar<FinanceiroApi>(
      `/reservas/${codificarReserva(codigo)}/financeiro${path}`,
      method,
      body
    ).then(financeiro);
  /** Executa operações de bagagem no caminho da reserva informada. */
  const b = async (codigo: string, path = '', method = 'GET', body?: unknown) =>
    requisitar<BagagemApi[]>(
      `/reservas/${codificarReserva(codigo)}/lista-bagagem${path}`,
      method,
      body
    ).then((items) => items.map(bagagem));
  return {
    catalogo: {
      // Consulta o catálogo; envia o filtro de estilo quando informado.
      listarDestinos: (estilo) =>
        requisitar<DestinoApi[]>(
          `/destinos${estilo ? `?estilo=${encodeURIComponent(estilosApi[estilo])}` : ''}`
        ).then((items) => items.map(destino)),
    },
    reserva: {
      // Carrega o planejamento atual.
      obter: () => r(),
      // Reinicia o rascunho preservando as reservas confirmadas.
      iniciar: () => r('/nova', 'POST'),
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
      atualizarViagem: (patch) => r('/viagem', 'PATCH', viagemApi(patch)),
      // Persiste a escolha de um voo e atualiza os valores.
      selecionarVoo: (id) => r('/voo', 'PUT', { voo_id: id }),
      // Persiste a hospedagem escolhida e atualiza a cotação.
      selecionarHotel: (id) => r('/hotel', 'PUT', { hotel_id: id }),
      // Inclui ou remove o passeio/extra escolhido.
      alternarPasseio: (id) =>
        r(`/passeios/${encodeURIComponent(id)}/alternar`, 'POST'),
      // Envia a lista completa de passageiros para validação.
      salvarPassageiros: (passageiros) =>
        r('/passageiros', 'PUT', {
          passageiros: passageiros.map(passageiroApi),
        }),
      // Altera método e parcelas; o servidor calcula o valor.
      selecionarPagamento: (metodo, parcelas) =>
        r('/pagamento', 'PUT', {
          metodo_pagamento: pagamentoApi(metodo),
          quantidade_parcelas: parcelas,
        }),
      // Confirma a simulação após verificar o aceite e a cotação.
      confirmar: (aceitou, valor) =>
        r('/confirmar', 'POST', {
          aceitou_simulacao: aceitou,
          valor_esperado: valor,
        }),
    },
    financeiro: {
      // Consulta orçamento e despesas da reserva.
      obter: (codigo) => f(codigo),
      // Atualiza somente o orçamento da reserva selecionada.
      atualizarOrcamento: (codigo, orcamento) =>
        f(codigo, '/orcamento', 'PATCH', { orcamento }),
      // Registra uma despesa adicional na reserva selecionada.
      adicionarDespesa: (codigo, descricao, valor) =>
        f(codigo, '/despesas', 'POST', { descricao, valor }),
      // Exclui uma despesa pelo ID, dentro da reserva.
      removerDespesa: (codigo, id) =>
        f(codigo, `/despesas/${encodeURIComponent(id)}`, 'DELETE'),
    },
    listaBagagem: {
      // Carrega os itens do checklist correspondente.
      obter: (codigo) => b(codigo),
      // Inverte a conclusão de um item da reserva.
      alternar: (codigo, id) =>
        b(codigo, `/${encodeURIComponent(id)}/alternar`, 'POST'),
      // Cria um item de bagagem da reserva selecionada.
      adicionar: (codigo, descricao) => b(codigo, '', 'POST', { descricao }),
    },
    perfil: {
      // Consulta o perfil autenticado.
      obter: () => requisitar<PerfilApi>('/perfil').then(perfil),
      // Persiste somente os campos editáveis informados.
      atualizar: (patch) =>
        requisitar<PerfilApi>('/perfil', 'PATCH', perfilApi(patch)).then(
          perfil
        ),
    },
  };
}
