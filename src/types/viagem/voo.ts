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
