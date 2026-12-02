/** Oferta de hospedagem: diária, avaliação, quarto e comodidades. */
export interface Hotel {
  id: string;
  name: string;
  rating: number;
  nightly: number;
  description: string | null;
  /** URL pronta para exibição, incluindo a alternativa quando não há foto. */
  image: string;
  roomType: string | null;
  amenities: string[];
}
