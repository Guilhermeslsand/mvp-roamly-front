import { useReserva } from '../../contexts/ReservaContext';
import { Alert } from '../../components/Alert/Alert';
import { Carregamento } from '../../components/Carregamento/Carregamento';
import { Button } from '../../components/Button/Button';
import { Navigate } from 'react-router-dom';
import { caminhos } from '../../constantes/navegacao';
// Passeios.tsx
import { useNavigate } from 'react-router-dom';
import './Passeiosetours.css';

const brl = (v: number) =>
  v.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
/** Apresenta os passeios disponíveis e reflete os itens selecionados pelo backend. */
export function Passeios() {
  const navigate = useNavigate();
  const {
    reserva,
    carregando,
    salvando,
    erro,
    carregarReserva,
    alternarPasseio,
  } = useReserva();
  if (carregando)
    return <Carregamento mensagem="Carregando viagem…" centralizado />;
  if (!reserva)
    return (
      <Alert variante="perigo">
        {erro || 'Dados indisponíveis.'}{' '}
        <Button variante="contorno" onClick={carregarReserva}>
          Tentar novamente
        </Button>
      </Alert>
    );
  if (reserva.confirmed) return <Navigate to={caminhos.viagem} replace />;
  const added = reserva.selectedTours.map((t) => t.id);
  return (
    <section className="passeios" aria-busy={salvando}>
      {erro && (
        <Alert variante="perigo">
          {erro}{' '}
          <Button
            variante="contorno"
            tamanho="pequeno"
            disabled={salvando}
            onClick={carregarReserva}
          >
            Atualizar dados
          </Button>
        </Alert>
      )}
      <div className="passeios__barra">
        <div className="passeios__progresso">
          <span>Pesquisa e seleção</span>
          <strong>Passeios &amp; Tours</strong>
        </div>
        <nav className="passeios__navegacao" aria-label="Navegação da etapa">
          <button
            type="button"
            disabled={salvando}
            onClick={() => navigate(caminhos.hoteis)}
          >
            <span aria-hidden="true">←</span> Anterior
          </button>
          <button
            type="button"
            className="passeios__proximo"
            disabled={salvando}
            onClick={() => navigate(caminhos.resumoReserva)}
          >
            Próxima <span aria-hidden="true">→</span>
          </button>
        </nav>
      </div>

      <section className="passeios__painel" aria-labelledby="titulo-passeios">
        <header className="passeios__cabecalho">
          <div>
            <h1 id="titulo-passeios">Adicionar Passeios e Experiências</h1>
            <p>
              Personalize seu pacote adicionando tours guiados ao seu roteiro.
            </p>
          </div>
          <button
            type="button"
            disabled={salvando}
            onClick={() => navigate(caminhos.resumoReserva)}
          >
            Ir para Resumo da Compra <span aria-hidden="true">›</span>
          </button>
        </header>

        <div className="passeios__lista">
          {reserva.tours.map((tour) => {
            const isAdded = added.includes(tour.id);

            return (
              <article className="passeios__card" key={tour.id}>
                <div className="passeios__detalhes">
                  <h2>
                    {tour.title}
                    <span className="passeios__duracao">{tour.duration}</span>
                  </h2>
                  <p>{tour.description}</p>
                </div>
                <div className="passeios__acoes">
                  <strong>{brl(tour.price)}</strong>
                  <button
                    type="button"
                    aria-pressed={isAdded}
                    className={`passeios__botao${isAdded ? ' passeios__botao--adicionado' : ''}`}
                    disabled={salvando}
                    onClick={() => void alternarPasseio(tour.id)}
                  >
                    {isAdded ? '✓ Adicionado' : '+ Incluir no Pacote'}
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      </section>
    </section>
  );
}

export { Passeios as Passeiostours, Passeios as Passeiosetours };
export default Passeios;
