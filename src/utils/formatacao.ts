import type { SyntheticEvent } from 'react';

/** Formata números em reais (BRL), com separadores pt-BR. */
export const formatarMoeda = (value: number) =>
  value.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });

/** Imagem local neutra usada quando a oferta não possui foto disponível. */
export const imagemIndisponivel = `${import.meta.env.BASE_URL}images/indisponivel.svg`;

/** Usa a URL HTTP(S) fornecida pela API; preserva o formato legado de arquivo. */
export const obterUrlImagem = (name: string | null | undefined): string => {
  const imagem = name?.trim();
  if (!imagem) return imagemIndisponivel;
  if (/^https?:\/\//i.test(imagem)) {
    try {
      const url = new URL(imagem);
      if (url.hostname && !url.username && !url.password) return imagem;
    } catch {
      /* URL inválida: exibe a alternativa local. */
    }
    return imagemIndisponivel;
  }
  if (/^[a-z][a-z0-9+.-]*:/i.test(imagem) || imagem.startsWith('//'))
    return imagemIndisponivel;
  const origem = (
    import.meta.env.VITE_API_URL || 'https://api-a3-usab.duckdns.org'
  )
    .trim()
    .replace(/\/+$/, '')
    .replace(/\/api\/v1$/, '');
  const arquivo = imagem.replace(/^\/?images\//, '');
  return `${origem}/images/${arquivo.split('/').map(encodeURIComponent).join('/')}`;
};

/** Substitui imagens com falha de carregamento, sem repetir a tentativa indefinidamente. */
export function usarImagemAlternativa(
  evento: SyntheticEvent<HTMLImageElement>
) {
  const imagem = evento.currentTarget;
  if (imagem.getAttribute('src') !== imagemIndisponivel)
    imagem.src = imagemIndisponivel;
}

/** Apresenta datas civis ISO em DD/MM/AAAA sem conversão de fuso horário. */
export const formatarData = (data: string) =>
  data.split('-').reverse().join('/');
