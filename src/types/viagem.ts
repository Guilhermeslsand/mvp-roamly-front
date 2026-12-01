/** Estilos de viagem usados na filtragem do catálogo e no planejamento. */
export type EstiloViagem = 'beach' | 'snow' | 'urban' | 'adventure';

/** Destino disponível no catálogo: identificação, localização, imagem, preço estimado e estilo. */
export interface Destino {
  id: string;
  city: string;
  country: string;
  airport: string;
  image: string;
  price: number;
  description: string;
  style: EstiloViagem;
  match: number;
}

/** Dados opcionais de uma escala: cidade, aeroporto e duração. */
export interface ConexaoVoo {
  city: string;
  airport: string | null;
  minutes: number | null;
}

/** Oferta aérea retornada pela API, com preço, horários, conexões e bagagem. */
export interface Voo {
  id: string;
  airline: string;
  code: string;
  connection: string;
  duration: string;
  departure: string;
  arrival: string;
  price: number;
  bags: number;
  rating: number;
  stops: number | null;
  stopCity: string | null;
  connections: ConexaoVoo[];
  durationMinutes: number | null;
  baggageWeightKg: number | null;
  handBaggageIncluded: boolean | null;
  departureAirport: string | null;
  arrivalAirport: string | null;
}

/** Oferta de hospedagem: diária, avaliação, quarto e comodidades. */
export interface Hotel {
  id: string;
  name: string;
  rating: number;
  nightly: number;
  description: string | null;
  image: string | null;
  roomType: string | null;
  amenities: string[];
}
/** Atividade ou extra de viagem; preço informado pelo servidor. */
export interface Passeio {
  id: string;
  title: string;
  duration: string;
  description: string;
  price: number;
}
/** Dados enviados para a confirmação simulada de cada viajante. */
export interface Passageiro {
  name: string;
  passport: string;
  birth: string;
  email: string;
}
/** Dados do rascunho: origem, destino, período, passageiros e preferências. */
export interface Viagem {
  origin: string;
  destination: string;
  departure: string;
  returnDate: string;
  passengers: number;
  purpose: 'leisure' | 'business';
  style: EstiloViagem;
}
/** Gasto adicional pertencente ao controle financeiro de uma reserva. */
export interface Despesa {
  id: string;
  description: string;
  value: number;
}
/** Item da mala, com identificador e estado de conclusão. */
export interface ItemBagagem {
  id: string;
  label: string;
  done: boolean;
}
/** Dados editáveis da conta do usuário autenticado. */
export interface Perfil {
  name: string;
  email: string;
  phone: string;
}
/** Métodos de pagamento aceitos na simulação. */
export type MetodoPagamento = 'card' | 'pix' | 'boleto';
