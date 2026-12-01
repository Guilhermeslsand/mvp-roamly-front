import type { FormEvent } from 'react';
import { Search } from 'lucide-react';
import './BarraBusca.css';

export interface DadosBusca {
  origem: string;
  destino: string;
  data: string;
}

export interface BarraBuscaProps {
  aoBuscar: (dados: DadosBusca) => void;
  valoresIniciais?: Partial<DadosBusca>;
}

const CAMPOS: { nome: keyof DadosBusca; rotulo: string }[] = [
  { nome: 'origem', rotulo: 'Origem' },
  { nome: 'destino', rotulo: 'Destino' },
  { nome: 'data', rotulo: 'Data' },
];

/** Barra de busca rápida (origem, destino e data) usada no topo da home. */
export function BarraBusca({
  aoBuscar,
  valoresIniciais = {},
}: Readonly<BarraBuscaProps>) {
  function enviar(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = new FormData(e.currentTarget);
    aoBuscar({
      origem: String(form.get('origem') ?? ''),
      destino: String(form.get('destino') ?? ''),
      data: String(form.get('data') ?? ''),
    });
  }

  return (
    <form className="barra-busca" role="search" onSubmit={enviar}>
      {CAMPOS.map(({ nome, rotulo }, i) => (
        <div key={nome} className="barra-busca__grupo">
          {i > 0 && (
            <span className="barra-busca__divisor" aria-hidden="true" />
          )}
          <label className="barra-busca__campo">
            <span className="barra-busca__rotulo">{rotulo}</span>
            <input
              className="barra-busca__entrada"
              type="text"
              name={nome}
              defaultValue={valoresIniciais[nome]}
            />
          </label>
        </div>
      ))}

      <button className="barra-busca__botao" type="submit">
        <Search size={18} aria-hidden="true" />
        Buscar agora
      </button>
    </form>
  );
}
