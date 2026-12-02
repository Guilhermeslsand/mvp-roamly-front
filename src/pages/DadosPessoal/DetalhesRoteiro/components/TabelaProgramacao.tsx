import './TabelaProgramacao.css';

interface AtividadeProgramada { id: string; when: string; activity: string; detail: string; }

/** Apresenta a programação estimada sem inventar horários ausentes no backend. A página monta a coleção de atividades. */
export function TabelaProgramacao({ atividades }: Readonly<{ atividades: AtividadeProgramada[] }>) {
  return (
    <div className="tabela-programacao" tabIndex={0} role="region" aria-label="Programação da viagem (estimativa)">
      <table className="tabela-programacao__estrutura">
        <caption className="tabela-programacao__titulo">Programação da viagem (estimativa)</caption>
        <thead>
          <tr>
            <th scope="col" className="tabela-programacao__celula">Data</th>
            <th scope="col" className="tabela-programacao__celula">Atividade</th>
            <th scope="col" className="tabela-programacao__celula">Detalhes</th>
          </tr>
        </thead>
        <tbody>
          {atividades.length ? atividades.map((r) => (
            <tr key={r.id}>
              <td className="tabela-programacao__celula">{r.when}</td>
              <td className="tabela-programacao__celula">{r.activity}</td>
              <td className="tabela-programacao__celula">{r.detail}</td>
            </tr>
          )) : <tr>
            <td className="tabela-programacao__vazia" colSpan={3}>Nenhum registro encontrado.</td>
          </tr>}
        </tbody>
      </table>
    </div>
  );
}
