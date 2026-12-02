import type { VooApi, HotelApi, PasseioApi } from '../../../types/api/ofertas';
import type { Voo, Hotel, Passeio } from '../../../types/viagem';
import { obterUrlImagem } from './imagem';

/** Converte a oferta aérea e normaliza campos opcionais de escala e bagagem. */
export const voo = (v: VooApi): Voo => ({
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
export const hotel = (h: HotelApi): Hotel => ({
  id: h.id,
  name: h.nome,
  rating: h.avaliacao,
  nightly: h.valor_diaria,
  description: h.descricao ?? null,
  image: obterUrlImagem(h.imagem),
  roomType: h.tipo_quarto ?? null,
  amenities: h.comodidades ?? [],
});

/** Converte um passeio ou extra para o modelo de apresentação. */
export const passeio = (p: PasseioApi): Passeio => ({
  id: p.id,
  title: p.titulo,
  duration: p.duracao,
  description: p.descricao,
  price: p.preco,
});
