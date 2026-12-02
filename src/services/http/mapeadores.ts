import { codigoReservaValido } from '../../utils/codigoReserva';
import type {
  DetalhesReserva,
  DadosFinanceiros,
  CondicaoPagamento,
  Roteiro,
  ResumoReserva,
} from '../contratos';
import type {
  Destino,
  Voo,
  Hotel,
  Passeio,
  Viagem,
  Passageiro,
  MetodoPagamento,
  EstiloViagem,
  Perfil,
  ItemBagagem,
} from '../../types/viagem';

/** Valores de estilo aceitos no contrato HTTP em português. */
type EstiloApi = 'praia' | 'neve' | 'urbano' | 'aventura';
/** Métodos de pagamento no contrato HTTP em português. */
type PagamentoApi = 'cartao' | 'pix' | 'boleto';
/** Converte estilos da API para o vocabulário do frontend. */
const estilos: Record<EstiloApi, EstiloViagem> = {
  praia: 'beach',
  neve: 'snow',
  urbano: 'urban',
  aventura: 'adventure',
};
/** Converte estilos do frontend para valores aceitos pela API. */
export const estilosApi: Record<EstiloViagem, EstiloApi> = {
  beach: 'praia',
  snow: 'neve',
  urban: 'urbano',
  adventure: 'aventura',
};
/** Traduz os métodos retornados pelo backend. */
const pagamentos: Record<PagamentoApi, MetodoPagamento> = {
  cartao: 'card',
  pix: 'pix',
  boleto: 'boleto',
};
/** Converte o método escolhido pelo usuário para o formato da API. */
export const pagamentoApi = (metodo: MetodoPagamento): PagamentoApi =>
  metodo === 'card' ? 'cartao' : metodo;
/** Contrato JSON do destino retornado pelo FastAPI. */
export interface DestinoApi {
  id: string;
  cidade: string;
  pais: string;
  aeroporto: string;
  imagem: string;
  preco: number;
  descricao: string;
  estilo: EstiloApi;
  compatibilidade: number;
}
/** Contrato JSON de uma oferta aérea, incluindo campos opcionais. */
export interface VooApi {
  id: string;
  companhia_aerea: string;
  codigo: string;
  conexao: string;
  duracao: string;
  partida: string;
  chegada: string;
  preco: number;
  bagagens: number;
  avaliacao: number;
  quantidade_escalas?: number | null;
  cidade_conexao?: string | null;
  conexoes?: {
    cidade: string;
    aeroporto: string | null;
    duracao_minutos: number | null;
  }[];
  duracao_minutos?: number | null;
  peso_bagagem_kg?: number | null;
  bagagem_mao_inclusa?: boolean | null;
  aeroporto_partida?: string | null;
  aeroporto_chegada?: string | null;
}
/** Contrato JSON de hospedagem. */
export interface HotelApi {
  id: string;
  nome: string;
  avaliacao: number;
  valor_diaria: number;
  descricao?: string | null;
  imagem?: string | null;
  tipo_quarto?: string | null;
  comodidades?: string[];
}
/** Contrato JSON de passeios e extras. */
export interface PasseioApi {
  id: string;
  titulo: string;
  duracao: string;
  descricao: string;
  preco: number;
}
/** Contrato JSON do planejamento de viagem. */
export interface ViagemApi {
  origem: string;
  destino_id: string;
  data_ida: string;
  data_volta: string;
  quantidade_passageiros: number;
  motivo: 'lazer' | 'negocios';
  estilo: EstiloApi;
}
/** Formato HTTP de um passageiro. */
export interface PassageiroApi {
  nome: string;
  passaporte: string;
  data_nascimento: string;
  email?: string;
}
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
/** Formato HTTP do orçamento e da coleção de despesas. */
export interface FinanceiroApi {
  valor_pacote: number;
  orcamento: number;
  despesas?: { id: string; descricao: string; valor: number }[];
}
/** Formato HTTP de um item do checklist. */
export interface BagagemApi {
  id: string;
  descricao: string;
  concluido?: boolean;
}
/** Formato HTTP dos dados da conta. */
export interface PerfilApi {
  nome: string;
  email: string;
  telefone: string;
}
/** Traduz os campos de destino para os nomes usados nas telas. */
export const destino = (d: DestinoApi): Destino => ({
  id: d.id,
  city: d.cidade,
  country: d.pais,
  airport: d.aeroporto,
  image: d.imagem,
  price: d.preco,
  description: d.descricao,
  style: estilos[d.estilo],
  match: d.compatibilidade,
});
/** Converte a oferta aérea e normaliza campos opcionais de escala e bagagem. */
const voo = (v: VooApi): Voo => ({
  id: v.id,
  airline: v.companhia_aerea,
  code: v.codigo,
  connection: v.conexao,
  duration: v.duracao,
  departure: v.partida,
  arrival: v.chegada,
  price: v.preco,
  bags: v.bagagens,
  rating: v.avaliacao,
  stops: v.quantidade_escalas ?? null,
  stopCity: v.cidade_conexao ?? null,
  connections: (v.conexoes ?? []).map((c) => ({
    city: c.cidade,
    airport: c.aeroporto,
    minutes: c.duracao_minutos,
  })),
  durationMinutes: v.duracao_minutos ?? null,
  baggageWeightKg: v.peso_bagagem_kg ?? null,
  handBaggageIncluded: v.bagagem_mao_inclusa ?? null,
  departureAirport: v.aeroporto_partida ?? null,
  arrivalAirport: v.aeroporto_chegada ?? null,
});
/** Converte os campos de hospedagem e fornece valores para opcionais. */
const hotel = (h: HotelApi): Hotel => ({
  id: h.id,
  name: h.nome,
  rating: h.avaliacao,
  nightly: h.valor_diaria,
  description: h.descricao ?? null,
  image: h.imagem ?? null,
  roomType: h.tipo_quarto ?? null,
  amenities: h.comodidades ?? [],
});
/** Converte um passeio ou extra para o modelo de apresentação. */
const passeio = (p: PasseioApi): Passeio => ({
  id: p.id,
  title: p.titulo,
  duration: p.duracao,
  description: p.descricao,
  price: p.preco,
});
/** Converte as datas e os demais campos de planejamento. */
const viagem = (v: ViagemApi): Viagem => ({
  origin: v.origem,
  destination: v.destino_id,
  departure: v.data_ida,
  returnDate: v.data_volta,
  passengers: v.quantidade_passageiros,
  purpose: v.motivo === 'lazer' ? 'leisure' : 'business',
  style: estilos[v.estilo],
});
/** Converte alterações parciais da viagem antes do PATCH. */
export const viagemApi = (v: Partial<Viagem>): Partial<ViagemApi> => ({
  origem: v.origin,
  destino_id: v.destination,
  data_ida: v.departure,
  data_volta: v.returnDate,
  quantidade_passageiros: v.passengers,
  motivo:
    v.purpose === undefined
      ? undefined
      : v.purpose === 'leisure'
        ? 'lazer'
        : 'negocios',
  estilo: v.style === undefined ? undefined : estilosApi[v.style],
});
/** Converte um passageiro recebido do servidor. */
const passageiro = (p: PassageiroApi): Passageiro => ({
  name: p.nome,
  passport: p.passaporte,
  birth: p.data_nascimento,
  email: p.email ?? '',
});
/** Converte um passageiro antes do envio ao servidor. */
export const passageiroApi = (p: Passageiro): PassageiroApi => ({
  nome: p.name,
  passaporte: p.passport,
  data_nascimento: p.birth,
  email: p.email,
});
/** Converte a cotação de pagamento sem recalcular valores no navegador. */
const condicao = (p: CondicaoPagamentoApi): CondicaoPagamento => ({
  method: pagamentos[p.metodo_pagamento],
  installments: p.quantidade_parcelas,
  subtotal: p.subtotal,
  discount: p.desconto,
  interest: p.juros,
  payable: p.valor_a_pagar,
  installmentAmount: p.valor_parcela,
  lastInstallmentAmount: p.valor_ultima_parcela,
});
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
/** Converte a descrição e o estado de conclusão de um item. */
export const bagagem = (b: BagagemApi): ItemBagagem => ({
  id: b.id,
  label: b.descricao,
  done: b.concluido ?? false,
});
/** Converte dados do perfil retornados pela API. */
export const perfil = (p: PerfilApi): Perfil => ({
  name: p.nome,
  email: p.email,
  phone: p.telefone,
});
/** Traduz os campos editáveis do perfil para o PATCH. */
export const perfilApi = (p: Partial<Perfil>): Partial<PerfilApi> => ({
  nome: p.name,
  email: p.email,
  telefone: p.phone,
});

/** Contrato compacto em português recebido pela listagem de reservas. */
export interface ResumoReservaApi {
  codigo_reserva: string;
  destino: DestinoApi;
  viagem: ViagemApi;
  valor_a_pagar: number;
}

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
