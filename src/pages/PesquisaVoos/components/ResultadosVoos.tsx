import type { Voo } from '../../../types/viagem';

interface ResultadosVoosProps {
  voos: Voo[];
  selecionado: string | null;
  salvando: boolean;
  onSelecionar: (id: string) => void;
}

const brl = (valor: number) => `R$ ${valor.toLocaleString('pt-BR')}`;

/** Renderiza a coleção filtrada e comunica a escolha do voo ao fluxo de planejamento. */
export function ResultadosVoos({
  voos,
  selecionado,
  salvando,
  onSelecionar,
}: ResultadosVoosProps) {
  return (
    <section
      className="pesquisa-voos__resultados"
      aria-label="Voos encontrados"
    >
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
                      {voo.stops === null
                        ? voo.connection
                        : `${voo.stops} ${voo.stops === 1 ? 'parada' : 'paradas'}`}
                      {voo.stopCity ? ` (${voo.stopCity})` : ''}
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
                    {voo.bags} bagagem(ns) despachada(s)
                    {voo.baggageWeightKg !== null
                      ? ` de ${voo.baggageWeightKg} kg`
                      : ''}
                    {voo.handBaggageIncluded === true
                      ? ' + bagagem de mão'
                      : ''}
                  </p>
                </div>

                <div className="pesquisa-voos__preco">
                  <p className="pesquisa-voos__valor">{brl(voo.price)}</p>
                  <button
                    type="button"
                    className={`pesquisa-voos__selecionar ${
                      isSelected ? 'pesquisa-voos__selecionar--ativo' : ''
                    }`}
                    aria-pressed={isSelected}
                    disabled={salvando}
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
