import type { ReactNode } from 'react';
import './Etiqueta.css';

export interface EtiquetaProps {
  children: ReactNode;
  variante?:
    'neutra' | 'primaria' | 'sucesso' | 'alerta' | 'perigo' | 'informacao';
  icone?: ReactNode;
}

/** Apresenta um estado visual com variante semântica, sem assumir a regra de negócio. */
export function Etiqueta({
  children,
  variante = 'neutra',
  icone,
}: Readonly<EtiquetaProps>) {
  return (
    <span className={`etiqueta etiqueta--${variante}`}>
      {icone}
      {children}
    </span>
  );
}
