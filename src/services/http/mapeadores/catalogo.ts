import type { EstiloApi, DestinoApi } from '../../../types/api/catalogo';
import type { Destino, EstiloViagem } from '../../../types/viagem';
import { obterUrlImagem } from './imagem';

/** Converte estilos da API para o vocabulário do frontend. */
export const estilos: Record<EstiloApi, EstiloViagem> = {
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

/** Traduz os campos de destino para os nomes usados nas telas. */
export const destino = (d: DestinoApi): Destino => ({
  id: d.id,
  city: d.cidade,
  country: d.pais,
  airport: d.aeroporto,
  image: obterUrlImagem(d.imagem),
  price: d.preco,
  description: d.descricao,
  style: estilos[d.estilo],
  match: d.compatibilidade,
});
