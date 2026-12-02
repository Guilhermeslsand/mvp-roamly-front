import type { FormEvent } from 'react';

import { Card } from '../../../../components/Card/Card';


import { Button } from '../../../../components/Button/Button';
import { BarraProgresso } from '../../../../components/BarraProgresso/BarraProgresso';
import { formatarMoeda } from '../../../../utils/formatacao';

interface ControleOrcamentoProps {
  orcamento: number;
  total: number;
  valorFormulario: string;
  salvando: boolean;
  aoAlterar: (valor: string) => void;
  aoSalvar: (evento: FormEvent) => void;
}

/** Coleta o orçamento planejado e apresenta o saldo derivado dos valores da reserva. */
export function ControleOrcamento({
  orcamento,
  total,
  valorFormulario,
  salvando,
  aoAlterar,
  aoSalvar,
}: Readonly<ControleOrcamentoProps>) {
  const saldo = orcamento - total;
  const estourado = saldo < 0;

  return (
    <Card>
      <form className="controle-orcamento" onSubmit={aoSalvar}>
        <label className="controle-orcamento__campo">
          <span className="controle-orcamento__rotulo">Orçamento planejado (R$)</span>
          <input className="controle-orcamento__entrada"
            type="number"
            min={1}
            step="0.01"
            required
            value={valorFormulario}
            onChange={(e) => aoAlterar(e.target.value)} />
        </label>

        <Button type="submit" tamanho="pequeno" disabled={salvando}>
          Salvar orçamento
        </Button>
      </form>

      <BarraProgresso
        rotulo="Orçamento utilizado"
        valor={total}
        maximo={orcamento}
        variante={estourado ? 'perigo' : 'primaria'}
      />

      <p>
        {estourado ? 'Acima do orçamento: ' : 'Saldo disponível: '}

        {formatarMoeda(Math.abs(saldo))}
      </p>
    </Card>
  );
}
