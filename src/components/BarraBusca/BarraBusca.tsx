import type { FormEvent } from 'react';
import { Search } from 'lucide-react';
import type { Destino } from '../../types/viagem';
import './BarraBusca.css';

export interface DadosBusca {
  origem: string;
  destino: string;
  data: string;
  volta: string;
}
export interface BarraBuscaProps {
  aoBuscar: (dados: DadosBusca) => void;
  valoresIniciais: DadosBusca;
  destinos: Destino[];
  salvando?: boolean;
}

/** Busca rápida com IDs do catálogo e datas aceitas pela API. */
export function BarraBusca({
  aoBuscar,
  valoresIniciais,
  destinos,
  salvando = false,
}: Readonly<BarraBuscaProps>) {
  /** Evita a submissão padrão do navegador e encaminha os dados validados à operação responsável. */
  function enviar(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = new FormData(e.currentTarget);
    if (!salvando)
      aoBuscar({
        origem: String(form.get('origem')),
        destino: String(form.get('destino')),
        data: String(form.get('data')),
        volta: String(form.get('volta')),
      });
  }
  return (
    <form
      className="barra-busca"
      role="search"
      onSubmit={enviar}
      aria-busy={salvando}
    >
      <div className="barra-busca__grupo">
        <label className="barra-busca__campo">
          <span className="barra-busca__rotulo">Origem</span>
          <input
            className="barra-busca__entrada"
            name="origem"
            defaultValue={valoresIniciais.origem}
            required
            maxLength={200}
            disabled={salvando}
          />
        </label>
      </div>
      <div className="barra-busca__grupo">
        <span className="barra-busca__divisor" aria-hidden="true" />
        <label className="barra-busca__campo">
          <span className="barra-busca__rotulo">Destino</span>
          <select
            className="barra-busca__entrada"
            name="destino"
            defaultValue={valoresIniciais.destino}
            required
            disabled={salvando}
          >
            {destinos.map((d) => (
              <option key={d.id} value={d.id}>
                {d.city}, {d.country}
              </option>
            ))}
          </select>
        </label>
      </div>
      <div className="barra-busca__grupo">
        <span className="barra-busca__divisor" aria-hidden="true" />
        <div className="barra-busca__campo">
          <label>
            <span className="barra-busca__rotulo">Ida</span>
            <input
              className="barra-busca__entrada"
              type="date"
              name="data"
              required
              defaultValue={valoresIniciais.data}
              disabled={salvando}
            />
          </label>
          <label>
            <span className="barra-busca__rotulo">Volta</span>
            <input
              className="barra-busca__entrada"
              type="date"
              name="volta"
              required
              defaultValue={valoresIniciais.volta}
              disabled={salvando}
            />
          </label>
        </div>
      </div>
      <button
        className="barra-busca__botao"
        type="submit"
        disabled={salvando || !destinos.length}
      >
        <Search size={18} aria-hidden="true" />
        {salvando ? 'Buscando…' : 'Buscar agora'}
      </button>
    </form>
  );
}
