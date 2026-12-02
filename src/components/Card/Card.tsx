import type { ReactNode } from 'react';
import './Card.css';

export interface CardProps {
  children: ReactNode;
  variante?: 'padrao' | 'elevado' | 'selecionado';
  semEspacamento?: boolean;
  className?: string;
}

/** Define a superfície visual reutilizável; o conteúdo e as regras de negócio pertencem aos consumidores. */
export function Card({
  children,
  variante = 'padrao',
  semEspacamento = false,
  className = '',
}: Readonly<CardProps>) {
  const classes = [
    'card',
    `card--${variante}`,
    semEspacamento && 'card--sem-espacamento',
    className,
  ]
    .filter(Boolean)
    .join(' ');

  return <div className={classes}>{children}</div>;
}

/** Agrupa os elementos de identificação do card. */
export function CardCabecalho({
  children,
}: Readonly<Pick<CardProps, 'children'>>) {
  return <div className="card__cabecalho">{children}</div>;
}

/** Organiza o conteúdo interno do card. */
export function CardCorpo({ children }: Readonly<Pick<CardProps, 'children'>>) {
  return <div className="card__corpo">{children}</div>;
}

/** Agrupa as ações e informações finais do card. */
export function CardRodape({
  children,
}: Readonly<Pick<CardProps, 'children'>>) {
  return <div className="card__rodape">{children}</div>;
}
