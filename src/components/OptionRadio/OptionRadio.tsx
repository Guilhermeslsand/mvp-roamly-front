import './OptionRadio.css';
import type { InputHTMLAttributes, ReactNode } from 'react';

export interface OptionRadioProps extends Omit<
  InputHTMLAttributes<HTMLInputElement>,
  'type' | 'name' | 'value'
> {
  nome: string;
  valor: string;
  rotulo: string;
  descricao?: string;
  variante?: 'padrao' | 'cartao';
}

export interface GrupoRadioProps {
  titulo: string;
  children: ReactNode;
}

/** Associa a opção nativa ao rótulo e mantém o grupo de seleção acessível. */
export function OpcaoRadio({
  nome,
  valor,
  rotulo,
  descricao,
  variante = 'padrao',
  ...props
}: Readonly<OptionRadioProps>) {
  return (
    <label className={`option-radio option-radio--${variante}`}>
      <input
        {...props}
        type="radio"
        name={nome}
        value={valor}
        className="option-radio__entrada"
      />
      <span>
        {rotulo}
        {descricao && (
          <small className="option-radio__descricao">{descricao}</small>
        )}
      </span>
    </label>
  );
}

/** Agrupa opções relacionadas em um fieldset semântico com título próprio. */
export function GrupoRadio({ titulo, children }: Readonly<GrupoRadioProps>) {
  return (
    <fieldset className="grupo-radio">
      <legend>{titulo}</legend>
      {children}
    </fieldset>
  );
}
