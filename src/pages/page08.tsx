// Passeios.tsx
import { useState } from 'react';
import './Passeiosetours/Passeiosetours.css';

const TOURS = [
  {
    id: 'everest',
    title: 'Trekking ao Acampamento Base do Everest (Voo de Helicóptero)',
    duration: '1 dia inteiro',
    description:
      'Sobrevoo espetacular pelos picos mais altos do planeta com parada para café da manhã nas montanhas.',
    price: 1450,
  },
  {
    id: 'durbar',
    title: 'Tour Cultural Templos de Kathmandu & Durbar Square',
    duration: '6 horas',
    description:
      'Guia historiador local, entradas para templos sagrados e transporte privado incluídos.',
    price: 220,
  },
  {
    id: 'chitwan',
    title: 'Safari de Rinocerontes no Parque Nacional de Chitwan',
    duration: '2 dias / 1 noite',
    description:
      'Aventura na selva nepalesa com avistamento de fauna selvagem e hospedagem estilo eco-lodge.',
    price: 580,
  },
];

const brl = (v: number) => `R$ ${v.toLocaleString('pt-BR')}`;

interface Props {
  onMudarTela?: (tela: number) => void;
  onNext?: () => void;
  onNavigate?: (step: number) => void;
  onChange?: (selectedIds: string[]) => void;
}

export function Passeios({ onMudarTela, onNext, onNavigate, onChange }: Props) {
  const [added, setAdded] = useState<string[]>(['everest']);

  const toggle = (id: string) => {
    setAdded((prev) => {
      const next = prev.includes(id)
        ? prev.filter((t) => t !== id)
        : [...prev, id];
      onChange?.(next);
      return next;
    });
  };

  const irParaResumo = () => {
    onMudarTela?.(9);
    onNavigate?.(9);
    onNext?.();
  };

  const voltar = () => {
    onMudarTela?.(7);
    onNavigate?.(7);
  };

  return (
    <section className="passeios">
      <div className="passeios__barra">
        <div className="passeios__progresso">
          <span>Tela 8 de 16</span>
          <strong>8. Passeios &amp; Tours</strong>
        </div>
        <nav className="passeios__navegacao" aria-label="Navegação da etapa">
          <button type="button" onClick={voltar}>
            <span aria-hidden="true">←</span> Anterior
          </button>
          <button
            type="button"
            className="passeios__proximo"
            onClick={irParaResumo}
          >
            Próxima <span aria-hidden="true">→</span>
          </button>
        </nav>
      </div>

      <section className="passeios__painel" aria-labelledby="titulo-passeios">
        <header className="passeios__cabecalho">
          <div>
            <h1 id="titulo-passeios">8. Adicionar Passeios e Experiências</h1>
            <p>
              Personalize seu pacote adicionando tours guiados ao seu roteiro.
            </p>
          </div>
          <button type="button" onClick={irParaResumo}>
            Ir para Resumo da Compra <span aria-hidden="true">›</span>
          </button>
        </header>

        <div className="passeios__lista">
          {TOURS.map((tour) => {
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
                    className={isAdded ? 'passeios__adicionado' : ''}
                    onClick={() => toggle(tour.id)}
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

export const Page08 = Passeios;
export default Passeios;
