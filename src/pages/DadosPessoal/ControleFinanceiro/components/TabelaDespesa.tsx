import './TabelaDespesa.css';

import { Button } from '../../../../components/Button/Button';
import { formatarMoeda } from '../../../../utils/formatacao';

import type { DadosFinanceiros } from '../../../../types/servicos';

interface TabelaDespesasProps {
  despesas: DadosFinanceiros['expenses'];
  salvando: boolean;
  aoRemover: (id: string) => void;
}

/** Renderiza as colunas próprias do controle financeiro e encaminha a exclusão à página responsável. */
export function TabelaDespesas({
  despesas,
  salvando,
  aoRemover,
}: Readonly<TabelaDespesasProps>) {
  return (
    <div className="tabela-despesas" tabIndex={0} role="region" aria-label="Despesas adicionais">
      <table className="tabela-despesas__estrutura">
        <caption className="tabela-despesas__titulo">Despesas adicionais</caption>
        <thead>
          <tr>
            <th scope="col" className="tabela-despesas__celula">Descrição</th>
            <th scope="col" className="tabela-despesas__celula">Valor</th>
            <th scope="col" className="tabela-despesas__celula">Ações</th>
          </tr>
        </thead>
        <tbody>
          {despesas.length ? despesas.map((despesa) => (
            <tr key={despesa.id}>
              <td className="tabela-despesas__celula">{despesa.description}</td>
              <td className="tabela-despesas__celula">{formatarMoeda(despesa.value)}</td>
              <td className="tabela-despesas__celula">
                <Button
                  variante="perigo"
                  tamanho="pequeno"
                  disabled={salvando}
                  onClick={() => aoRemover(despesa.id)}
                >
                  Remover
                </Button>
              </td>
            </tr>
          )) : <tr>
            <td className="tabela-despesas__vazia" colSpan={3}>Nenhum registro encontrado.</td>
          </tr>}
        </tbody>
      </table>
    </div>
  );
}
