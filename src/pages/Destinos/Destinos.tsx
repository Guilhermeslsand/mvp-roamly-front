import { useReserva } from '../../contexts/ReservaContext';
import { Navigate } from 'react-router-dom';
import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { Button } from '../../components/Button/Button';
import { CabecalhoPagina } from '../../components/CabecalhoPagina/CabecalhoPagina';
import { DestinationCard } from '../../components/DestinationCard/DestinationCard';
import { Grid } from '../../components/Grid/Grid';
import { Alert } from '../../components/Alert/Alert';
import { Carregamento } from '../../components/Carregamento/Carregamento';
import { caminhos } from '../../constantes/navegacao';
import { ESTILOS_DESTINO, ehEstiloDestino } from '../../constantes/destinos';
import { servicos } from '../../services';
import type { Destino } from '../../types/viagem';
import './Destinos.css';

/** Consulta os destinos persistidos e salva a escolha antes de navegar aos voos. */
export function Destinos() {
  const {
    reserva,
    salvando,
    atualizarViagem,
    carregando,
    erro: erroReserva,
    carregarReserva,
  } = useReserva();
  const navigate = useNavigate();
  const { estilo } = useParams();
  const filtro = ehEstiloDestino(estilo) ? estilo : 'todos';
  const [destinos, setDestinos] = useState<Destino[] | null>(null);
  const [erro, setErro] = useState('');
  const [tentativa, setTentativa] = useState(0);
  useEffect(() => {
    let ativo = true;
    servicos.catalogo
      .listarDestinos(filtro === 'todos' ? undefined : filtro)
      .then((dados) => {
        if (ativo) setDestinos(dados);
      })
      .catch((e: unknown) => {
        if (ativo)
          setErro(
            e instanceof Error ? e.message : 'Falha ao consultar destinos.'
          );
      });
    return () => {
      ativo = false;
    };
  }, [filtro, tentativa]);
  // O catálogo permanece uma consulta local; somente a escolha altera o rascunho.
  function selecionar(destino: Destino) {
    if (salvando) return;
    void atualizarViagem(
      { destination: destino.id, style: destino.style },
      () => navigate(caminhos.viagem)
    );
  }
  if (carregando)
    return <Carregamento mensagem="Carregando viagem…" centralizado />;
  if (!reserva)
    return (
      <Alert variante="perigo">
        {erroReserva || 'Dados indisponíveis.'}{' '}
        <Button variante="contorno" onClick={carregarReserva}>
          Tentar novamente
        </Button>
      </Alert>
    );
  if (reserva.confirmed) return <Navigate to={caminhos.viagem} replace />;
  return (
    <div className="destinos" aria-busy={salvando}>
      <CabecalhoPagina
        titulo="Sugestões de destinos recomendados"
        descricao={`Estilo: ${ESTILOS_DESTINO[filtro].rotulo}`}
        acoes={
          <Button variante="contorno" onClick={() => navigate(caminhos.viagem)}>
            Dados da viagem
          </Button>
        }
      />
      {erroReserva && (
        <Alert variante="perigo">
          {erroReserva}{' '}
          <Button
            variante="contorno"
            onClick={carregarReserva}
            disabled={salvando}
          >
            Atualizar dados
          </Button>
        </Alert>
      )}
      {erro && (
        <Alert variante="perigo">
          {erro}{' '}
          <Button
            variante="contorno"
            onClick={() => {
              setErro('');
              setDestinos(null);
              setTentativa((n) => n + 1);
            }}
          >
            Tentar novamente
          </Button>
        </Alert>
      )}
      {destinos?.length === 0 && (
        <p>Nenhum destino encontrado para este estilo.</p>
      )}
      {!destinos && !erro && (
        <Carregamento mensagem="Carregando destinos…" centralizado />
      )}
      {destinos && (
        <Grid colunas={3}>
          {destinos.map((d) => (
            <DestinationCard
              key={d.id}
              destination={d}
              recommended
              selected={reserva.destination.id === d.id}
              onSelect={() => selecionar(d)}
              disabled={salvando}
            />
          ))}
        </Grid>
      )}
    </div>
  );
}
