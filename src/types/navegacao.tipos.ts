import type { LucideIcon } from 'lucide-react';

/** Contrato de uma opção do menu, incluindo rota, rótulo e ícone Lucide. */
export interface ItemMenu {
  id: string;
  rotulo: string;
  caminho: string;
  icone: LucideIcon;
  caminhosRelacionados?: string[];
}

/** Agrupa itens relacionados em uma seção da sidebar. */
export interface GrupoMenu {
  id: string;
  titulo: string;
  itens: ItemMenu[];
}
