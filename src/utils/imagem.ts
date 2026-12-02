import type { SyntheticEvent } from 'react';
import { imagemIndisponivel } from '../constantes/imagens';

/**
 * Trata falhas de carregamento na interface. Evita uma nova tentativa se a própria
 * imagem alternativa falhar. A manipulação do elemento HTML não pertence ao Service.
 */
export function usarImagemAlternativa(evento: SyntheticEvent<HTMLImageElement>): void {
  const imagem = evento.currentTarget;
  if (imagem.getAttribute('src') !== imagemIndisponivel) {
    imagem.src = imagemIndisponivel;
  }
}
