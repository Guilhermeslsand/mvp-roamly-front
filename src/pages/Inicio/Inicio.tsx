import { Link, useNavigate } from 'react-router-dom';
import { Hero } from '../../components/Hero/Hero';
import { BarraBusca } from '../../components/BarraBusca/BarraBusca';
import { caminhos } from '../../constantes/navegacao';
import { obterUrlImagem } from '../../utils/formatacao';
import './Inicio.css';

/** Cards da seção "Destinos Populares em Alta". `imagem` é só o nome do arquivo em public/images/. */
const DESTINOS_POPULARES = [
  {
    titulo: 'Kathmandu, Nepal',
    categoria: 'Aventura',
    preco: 5200,
    imagem: 'Nepal.PNG',
  },
  {
    titulo: 'Paris, França',
    categoria: 'Romântico',
    preco: 12100,
    imagem: 'Paris.PNG',
  },
  {
    titulo: 'Bariloche, Argentina',
    categoria: 'Neve',
    preco: 3400,
    imagem: 'Barioche.PNG',
  },
  {
    titulo: 'Phuket, Tailândia',
    categoria: 'Praia',
    preco: 4800,
    imagem: 'Phuket.PNG',
  },
];

/** Página inicial: busca rápida e destinos populares. */
export function Inicio() {
  const navigate = useNavigate();

  return (
    <div className="home-card">
      <Hero
        etiqueta="Explore o mundo"
        titulo="Para onde você quer ir?"
        descricao="Descubra destinos incríveis, planeje roteiros personalizados e economize na sua próxima viagem."
      >
        <BarraBusca
          valoresIniciais={{
            origem: 'São Paulo (GRU)',
            destino: 'Kathmandu, Nepal',
            data: '12 Mai - 25 Mai',
          }}
          aoBuscar={() => navigate(caminhos.voos)}
        />
      </Hero>

      <section className="destinations">
        <div className="destinations__header">
          <div>
            <h2 className="destinations__title">Destinos Populares em Alta</h2>
            <p className="destinations__subtitle">
              As opções mais buscadas pelos viajantes este mês
            </p>
          </div>
          <Link to={caminhos.destinos} className="destinations__link">
            Ver todos ›
          </Link>
        </div>

        <div className="destinations__grid">
          {DESTINOS_POPULARES.map((destino) => (
            <article key={destino.titulo} className="card card--destination">
              <span className="badge card__tag">{destino.categoria}</span>
              <img
                className="card__image"
                src={obterUrlImagem(destino.imagem)}
                alt={destino.titulo}
              />
              <div className="card__body">
                <h3 className="card__title">{destino.titulo}</h3>
                <p className="card__price">
                  A partir de{' '}
                  <strong>R$ {destino.preco.toLocaleString('pt-BR')}</strong>
                </p>
              </div>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
