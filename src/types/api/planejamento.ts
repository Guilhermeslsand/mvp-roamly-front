import type { EstiloApi } from './catalogo';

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
