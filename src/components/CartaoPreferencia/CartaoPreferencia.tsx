import type { ReactNode } from 'react';
import './CartaoPreferencia.css';

export interface CartaoPreferenciaProps {
  /** Mesmo `nome` em todos os cartões do grupo: só um pode ficar marcado. */
  nome: string;
  valor: string;
  titulo: string;
  icone: ReactNode;
  selecionado: boolean;
  aoSelecionar: (valor: string) => void;
}

/** Opção em formato de cartão. É um radio por baixo, então funciona com Tab e setas do teclado. */
export function CartaoPreferencia({
  nome,
  valor,
  titulo,
  icone,
  selecionado,
  aoSelecionar,
}: Readonly<CartaoPreferenciaProps>) {
  return (
    <label
      className={`cartao-preferencia${selecionado ? ' cartao-preferencia--selecionado' : ''}`}
    >
      <input
        type="radio"
        name={nome}
        value={valor}
        checked={selecionado}
        onChange={() => aoSelecionar(valor)}
        className="cartao-preferencia__entrada"
      />
      <span className="cartao-preferencia__icone" aria-hidden="true">
        {icone}
      </span>
      <span className="cartao-preferencia__titulo">{titulo}</span>
    </label>
  );
}
