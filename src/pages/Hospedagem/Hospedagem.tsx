import { useReserva } from '../../contexts/ReservaContext';
import { Alert } from '../../components/Alert/Alert';
import { Carregamento } from '../../components/Carregamento/Carregamento';
import { Button } from '../../components/Button/Button';
import { Navigate } from 'react-router-dom';
import { caminhos } from '../../constantes/navegacao';
import { usarImagemAlternativa } from '../../utils/imagem';
// Hospedagem.tsx
import { useNavigate } from 'react-router-dom';
import './Hospedagem.css';

const brl = (v: number) =>
  v.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
/** Exibe as ofertas de hospedagem e solicita ao contexto a persistência da escolha. */
export function Hospedagem() {
  const navigate = useNavigate();
  const {
    reserva,
    carregando,
    salvando,
    erro,
    carregarReserva,
    selecionarHotel,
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
  const selected = reserva.hotel.id;
  return (
    <section className="hospedagem" aria-busy={salvando}>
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
      <div className="hospedagem__painel">
        <header className="hospedagem__cabecalho">
          <div>
            <h1>Seleção de Hospedagem em {reserva.destination.city}</h1>
            <p>Escolha onde ficar hospedado durante sua aventura.</p>
          </div>
          <button
            type="button"
            disabled={salvando}
            onClick={() => navigate(caminhos.passeios)}
          >
            Avançar para Passeios <span aria-hidden="true">›</span>
          </button>
        </header>

        <div className="hospedagem__grade">
          {reserva.hotels.map((hotel) => {
            const isSelected = selected === hotel.id;

            return (
              <article
                key={hotel.id}
                className={`hospedagem__hotel${isSelected ? ' hospedagem__hotel--selecionado' : ''}`}
              >
                <span className="hospedagem__avaliacao">
                  ★ {hotel.rating.toFixed(1)}
                </span>
                <div className="hospedagem__detalhes">
                  <img
                    className="hospedagem__imagem"
                    src={hotel.image}
                    alt={`Foto de ${hotel.name}`}
                    loading="lazy"
                    onError={usarImagemAlternativa}
                  />
                  <h2>{hotel.name}</h2>
                  <p>
                    {[hotel.roomType, ...hotel.amenities]
                      .filter(Boolean)
                      .join(' • ') ||
                      hotel.description ||
                      'Detalhes não informados'}
                  </p>
                </div>
                <div className="hospedagem__rodape">
                  <div className="hospedagem__preco">
                    <strong>{brl(hotel.nightly)}</strong>
                    <span>
                      {brl(hotel.nightly * reserva.nights)} ({reserva.nights}{' '}
                      noites)
                    </span>
                  </div>
                  <button
                    type="button"
                    aria-pressed={isSelected}
                    disabled={salvando}
                    onClick={() => void selecionarHotel(hotel.id)}
                  >
                    {isSelected ? 'Selecionado' : 'Escolher'}
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default Hospedagem;
