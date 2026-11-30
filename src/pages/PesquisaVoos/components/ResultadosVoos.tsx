import type { Voo } from './FiltrosVoos';

interface ResultadosVoosProps {
  voos: Voo[];
  selecionado: string | null;
  onSelecionar: (id: string) => void;
}

const brl = (valor: number) => `R$ ${valor.toLocaleString('pt-BR')}`;

export function ResultadosVoos({
  voos,
  selecionado,
  onSelecionar,
}: ResultadosVoosProps) {
  return (
    <section className="pesquisa-voos__resultados" aria-label="Voos encontrados">
      <div className="pesquisa-voos__lista">
        {voos.length === 0 ? (
          <p role="status" className="pesquisa-voos__sem-resultados">
            Nenhum voo corresponde aos filtros selecionados.
          </p>
        ) : (
          voos.map((voo) => {
            const isSelected = selecionado === voo.id;

            return (
              <article
                key={voo.id}
                className={`pesquisa-voos__voo ${
                  isSelected ? 'pesquisa-voos__voo--selecionado' : ''
                }`}
              >
                <div className="pesquisa-voos__companhia">
                  <span className="pesquisa-voos__codigo">{voo.code}</span>
                  <div className="pesquisa-voos__companhia-dados">
                    <p className="pesquisa-voos__nome">{voo.airline}</p>
                    <p className="pesquisa-voos__detalhe">
                      {voo.stops}{' '}
                      {voo.stops === 1 ? 'parada' : 'paradas'} ({voo.stopCity})
                      {' • '}
                      {voo.duration}
                    </p>
                  </div>
                </div>

                <div className="pesquisa-voos__horario">
                  <p className="pesquisa-voos__trajeto">
                    {voo.departure} ➔ {voo.arrival}
                  </p>
                  <p className="pesquisa-voos__bagagem">
                    Bagagem de mão + despachada inclusa
                  </p>
                </div>

                <div className="pesquisa-voos__preco">
                  <p className="pesquisa-voos__valor">{brl(voo.price)}</p>
                  <button
                    type="button"
                    className={`pesquisa-voos__selecionar ${
                      isSelected ? 'pesquisa-voos__selecionar--ativo' : ''
                    }`}
                    onClick={() => onSelecionar(voo.id)}
                  >
                    {isSelected ? 'Selecionado' : 'Selecionar Voo'}
                  </button>
                </div>
              </article>
            );
          })
        )}
      </div>
    </section>
  );
}
