import type { EstiloViagem } from "./destino";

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
