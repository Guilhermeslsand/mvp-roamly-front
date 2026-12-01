// Hospedagem.tsx
import { useState } from 'react';
import './Hospedagem/Hospedagem.css';

const NIGHTS = 13;

const HOTELS = [
  {
    id: 'himalayan',
    name: 'Himalayan Boutique Hotel',
    rating: 4.9,
    perNight: 280,
  },
  {
    id: 'eco',
    name: 'Kathmandu Eco Resort',
    rating: 4.7,
    perNight: 190,
  },
  {
    id: 'yak',
    name: 'Yak & Yeti Heritage Resort',
    rating: 5.0,
    perNight: 450,
  },
];

const brl = (v: number) => `R$ ${v.toLocaleString('pt-BR')}`;

interface Props {
  onMudarTela?: (tela: number) => void;
  onNext?: () => void;
  onNavigate?: (step: number) => void;
  onSelectHotel?: (hotelId: string) => void;
}

export function Hospedagem({
  onMudarTela,
  onNext,
  onNavigate,
  onSelectHotel,
}: Props) {
  const [selected, setSelected] = useState('himalayan');

  const select = (id: string) => {
    setSelected(id);
    onSelectHotel?.(id);
  };

  const irParaPasseios = () => {
    onMudarTela?.(8);
    onNavigate?.(8);
    onNext?.();
  };

  return (
    <section className="hospedagem">
      <div className="hospedagem__painel">
        <header className="hospedagem__cabecalho">
          <div>
            <h1>7. Seleção de Hospedagem em Kathmandu</h1>
            <p>Escolha onde ficar hospedado durante sua aventura.</p>
          </div>
          <button type="button" onClick={irParaPasseios}>
            Avançar para Passeios <span aria-hidden="true">›</span>
          </button>
        </header>

        <div className="hospedagem__grade">
          {HOTELS.map((hotel) => {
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
                  <div className="hospedagem__imagem" aria-hidden="true" />
                  <h2>{hotel.name}</h2>
                  <p>
                    Café da manhã incluso • Wi-Fi Grátis • Vista para as
                    Montanhas
                  </p>
                </div>
                <div className="hospedagem__rodape">
                  <div className="hospedagem__preco">
                    <strong>{brl(hotel.perNight)}</strong>
                    <span>
                      {brl(hotel.perNight * NIGHTS)} ({NIGHTS} noites)
                    </span>
                  </div>
                  <button
                    type="button"
                    aria-pressed={isSelected}
                    onClick={() => select(hotel.id)}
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

export const Page07 = Hospedagem;
export default Hospedagem;
