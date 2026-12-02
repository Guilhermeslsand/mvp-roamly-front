/** Formata números em reais (BRL), com separadores pt-BR. */
export const formatarMoeda = (value: number) =>
  value.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });

/** Apresenta datas civis ISO em DD/MM/AAAA sem conversão de fuso horário. */
export const formatarData = (data: string) =>
  data.split('-').reverse().join('/');
