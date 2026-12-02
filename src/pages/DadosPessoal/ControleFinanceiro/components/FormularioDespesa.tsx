import type { FormEvent } from 'react';



import { Button } from '../../../../components/Button/Button';

interface FormularioDespesaProps {
  descricao: string;
  valor: string;
  salvando: boolean;
  aoAlterarDescricao: (descricao: string) => void;
  aoAlterarValor: (valor: string) => void;
  aoAdicionar: (evento: FormEvent) => void;
}

/** Define os campos nativos de uma despesa e delega a persistência à página responsável pelo estado. */
export function FormularioDespesa({
  descricao,
  valor,
  salvando,
  aoAlterarDescricao,
  aoAlterarValor,
  aoAdicionar,
}: Readonly<FormularioDespesaProps>) {
  return (
    <>
      <h3>Adicionar despesa</h3>

      <form className="formulario-despesa" onSubmit={aoAdicionar}>
        <label className="formulario-despesa__campo">
          <span className="formulario-despesa__rotulo">Descrição</span>
          <input className="formulario-despesa__entrada"
            required
            value={descricao}
            onChange={(e) => aoAlterarDescricao(e.target.value)} />
        </label>

        <label className="formulario-despesa__campo">
          <span className="formulario-despesa__rotulo">Valor (R$)</span>
          <input className="formulario-despesa__entrada"
            type="number"
            min="0.01"
            step="0.01"
            required
            value={valor}
            onChange={(e) => aoAlterarValor(e.target.value)} />
        </label>

        <Button type="submit" disabled={salvando}>
          Adicionar
        </Button>
      </form>
    </>
  );
}
