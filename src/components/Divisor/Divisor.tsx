import './Divisor.css';

export interface DivisorProps {
  texto?: string;
  decorativo?: boolean;
}

/** Separa grupos de conteúdo e permite identificar quando a divisão é apenas decorativa. */
export function Divisor({ texto, decorativo = false }: Readonly<DivisorProps>) {
  return (
    <div
      className="divisor"
      role={decorativo ? undefined : 'separator'}
      aria-hidden={decorativo || undefined}
    >
      {texto && <span className="divisor__texto">{texto}</span>}
    </div>
  );
}
