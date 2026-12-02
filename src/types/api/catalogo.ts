/** Valores de estilo aceitos no contrato HTTP em português. */
export type EstiloApi = 'praia' | 'neve' | 'urbano' | 'aventura';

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
