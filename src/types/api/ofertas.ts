/** Contrato JSON de uma oferta aérea, incluindo campos opcionais. */
export interface VooApi {
  id: string;
  companhia_aerea: string;
  codigo: string;
  conexao: string;
  duracao: string;
  partida: string;
  chegada: string;
  preco: number;
  bagagens: number;
  avaliacao: number;
  quantidade_escalas?: number | null;
  cidade_conexao?: string | null;
  conexoes?: {
    cidade: string;
    aeroporto: string | null;
    duracao_minutos: number | null;
  }[];
  duracao_minutos?: number | null;
  peso_bagagem_kg?: number | null;
  bagagem_mao_inclusa?: boolean | null;
  aeroporto_partida?: string | null;
  aeroporto_chegada?: string | null;
}

/** Contrato JSON de hospedagem. */
export interface HotelApi {
  id: string;
  nome: string;
  avaliacao: number;
  valor_diaria: number;
  descricao?: string | null;
  imagem?: string | null;
  tipo_quarto?: string | null;
  comodidades?: string[];
}

/** Contrato JSON de passeios e extras. */
export interface PasseioApi {
  id: string;
  titulo: string;
  duracao: string;
  descricao: string;
  preco: number;
}
