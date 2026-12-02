import type { ViagemApi } from '../../../types/api/planejamento';
import type { Viagem } from '../../../types/viagem';
import { estilos, estilosApi } from "./catalogo";

/** Converte as datas e os demais campos de planejamento. */
export const viagem = (v: ViagemApi): Viagem => ({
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
