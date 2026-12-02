import { useEffect, useRef, useState } from 'react';
import { servicos } from '../../services';
import type { DetalhesReserva } from '../../types/servicos';
import type { Destino } from '../../types/viagem';
import type { DadosBusca } from '../../components/BarraBusca/BarraBusca';
import { ESTILOS_DESTINO } from '../../constantes/destinos';
import { Alert } from '../../components/Alert/Alert';
import { Button } from '../../components/Button/Button';
import { Carregamento } from '../../components/Carregamento/Carregamento';
import { Link, useNavigate } from 'react-router-dom';
import { Hero } from '../../components/Hero/Hero';
import { BarraBusca } from '../../components/BarraBusca/BarraBusca';
import { caminhos } from '../../constantes/navegacao';
import { usarImagemAlternativa } from '../../utils/imagem';
import './Inicio.css';

/** Página inicial: busca rápida e destinos populares. */
export function Inicio() {
  const navigate = useNavigate();
  const [reserva, setReserva] = useState<DetalhesReserva | null>(null);
  const [destinos, setDestinos] = useState<Destino[]>([]);
  const [carregando, setCarregando] = useState(true);
  const [salvando, setSalvando] = useState(false);
  const [erro, setErro] = useState('');
  const [tentativa, setTentativa] = useState(0);
  const ativo = useRef(false);
  const operando = useRef(false);
  useEffect(() => {
    let vigente = true;
    ativo.current = true;
    Promise.all([servicos.reserva.obter(), servicos.catalogo.listarDestinos()])
      .then(([r, lista]) => {
        if (vigente) {
          setReserva(r);
          setDestinos(lista);
        }
      })
      .catch((e: unknown) => {
        if (vigente)
          setErro(
            e instanceof Error ? e.message : 'Falha ao carregar destinos.'
          );
      })
      .finally(() => {
        if (vigente) setCarregando(false);
      });
    return () => {
      vigente = false;
      ativo.current = false;
    };
  }, [tentativa]);
  /** Valida origem, destino e período; atualiza o rascunho antes de navegar para evitar pesquisas com dados antigos. */
  async function buscar(dados: DadosBusca) {
    if (!reserva || operando.current) return;
    if (!dados.origem.trim() || dados.volta <= dados.data) {
      setErro('Informe a origem e uma data de volta posterior à ida.');
      return;
    }
    const destino = destinos.find((d) => d.id === dados.destino);
    if (!destino) {
      setErro('Selecione um destino válido.');
      return;
    }
    operando.current = true;
    setSalvando(true);
    setErro('');
    try {
      if (reserva.confirmed) {
        const nova = await servicos.reserva.iniciar();
        if (!ativo.current) return;
        setReserva(nova);
      }
      const atualizada = await servicos.reserva.atualizarViagem({
        origin: dados.origem.trim(),
        destination: destino.id,
        departure: dados.data,
        returnDate: dados.volta,
        style: destino.style,
      });
      if (ativo.current) {
        setReserva(atualizada);
        navigate(caminhos.voos);
      }
    } catch (e) {
      if (ativo.current)
        setErro(e instanceof Error ? e.message : 'Falha ao salvar viagem.');
    } finally {
      operando.current = false;
      if (ativo.current) setSalvando(false);
    }
  }
  if (carregando)
    return <Carregamento mensagem="Carregando destinos…" centralizado />;
  if (!reserva)
    return (
      <Alert variante="perigo">
        {erro || 'Dados indisponíveis.'}{' '}
        <Button
          onClick={() => {
            setErro('');
            setCarregando(true);
            setTentativa((n) => n + 1);
          }}
        >
          Tentar novamente
        </Button>
      </Alert>
    );
  const populares = destinos.slice(0, 4);

  return (
    <div className="home-card">
      <Hero
        etiqueta="Explore o mundo"
        titulo="Para onde você quer ir?"
        descricao="Descubra destinos incríveis, planeje roteiros personalizados e economize na sua próxima viagem."
      >
        <BarraBusca
          valoresIniciais={{
            origem: reserva.trip.origin,
            destino: destinos.some((d) => d.id === reserva.trip.destination)
              ? reserva.trip.destination
              : (destinos[0]?.id ?? ''),
            data: reserva.trip.departure,
            volta: reserva.trip.returnDate,
          }}
          destinos={destinos}
          salvando={salvando}
          aoBuscar={(dados) => void buscar(dados)}
        />
      </Hero>

      {erro && <Alert variante="perigo">{erro}</Alert>}
      <section className="destinations">
        <div className="destinations__header">
          <div>
            <h2 className="destinations__title">Destinos em destaque</h2>
            <p className="destinations__subtitle">
              Explore as opções disponíveis no catálogo
            </p>
          </div>
          <Link to={caminhos.destinos} className="destinations__link">
            Ver todos ›
          </Link>
        </div>

        {populares.length === 0 && <p>Nenhum destino disponível.</p>}
        <div className="destinations__grid">
          {populares.map((destino) => (
            <article key={destino.id} className="card card--destination">
              <span className="badge card__tag">
                {ESTILOS_DESTINO[destino.style].rotulo}
              </span>
              <img
                className="card__image"
                src={destino.image}
                onError={usarImagemAlternativa}
                loading="lazy"
                alt={`${destino.city}, ${destino.country}`}
              />
              <div className="card__body">
                <h3 className="card__title">{`${destino.city}, ${destino.country}`}</h3>
                <p className="card__price">
                  A partir de{' '}
                  <strong>R$ {destino.price.toLocaleString('pt-BR')}</strong>
                </p>
              </div>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
