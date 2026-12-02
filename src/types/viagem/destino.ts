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
