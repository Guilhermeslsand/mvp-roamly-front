import { imagemIndisponivel } from '../../../constantes/imagens';
import { urlApi } from '../transporte';

// Mantém a configuração de imagens existente e usa o endereço HTTP como padrão.
const origemImagens = (import.meta.env.VITE_API_URL || urlApi)
  .trim()
  .replace(/\/+$/, '')
  .replace(/\/api\/v1$/, '');

/**
 * Normaliza referências de imagens retornadas pela API antes de entregá-las à interface.
 * Preserva URLs HTTP(S) válidas, codifica nomes de arquivos e fornece uma alternativa
 * para referências ausentes ou inválidas. Assim, as telas não dependem do servidor de imagens.
 */
export function obterUrlImagem(nome: string | null | undefined): string {
  const imagem = nome?.trim();
  if (!imagem) return imagemIndisponivel;

  if (/^https?:\/\//i.test(imagem)) {
    try {
      const url = new URL(imagem);
      if (url.hostname && !url.username && !url.password) return imagem;
    } catch {
      // Uma URL inválida não deve ser entregue ao componente.
    }
    return imagemIndisponivel;
  }

  // Aceita apenas referências locais de arquivo ou URLs HTTP(S) completas.
  if (/^[a-z][a-z0-9+.-]*:/i.test(imagem) || imagem.startsWith('//')) {
    return imagemIndisponivel;
  }

  const arquivo = imagem.replace(/^\/?images\//, '');
  const segmentos = arquivo.split('/');

  // Evita caminhos vazios ou que possam sair do diretório /images.
  if (segmentos.some((segmento) => !segmento || segmento === '.' || segmento === '..')) {
    return imagemIndisponivel;
  }

  return `${origemImagens}/images/${segmentos.map(encodeURIComponent).join('/')}`;
}
