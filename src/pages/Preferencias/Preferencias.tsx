import { useReserva } from '../../contexts/ReservaContext';
import { Alert } from '../../components/Alert/Alert';
import { Carregamento } from '../../components/Carregamento/Carregamento';
import { Navigate } from 'react-router-dom';
import type { DetalhesReserva } from '../../services/contratos';
import type { AcoesReserva } from '../../contexts/ReservaContext';
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { Button } from '../../components/Button/Button';
import { CabecalhoPagina } from '../../components/CabecalhoPagina/CabecalhoPagina';
import { Card } from '../../components/Card/Card';
import { CartaoPreferencia } from '../../components/CartaoPreferencia/CartaoPreferencia';
import { Grid } from '../../components/Grid/Grid';
import { GrupoRadio } from '../../components/OptionRadio/OptionRadio';
import { PageActions } from '../../components/PageActions/PageActions';
import { caminhos } from '../../constantes/navegacao';
import './Preferencias.css';

/** Cada opção leva para a página de destinos filtrada por aquele estilo. */
const PREFERENCIAS = [
  {
    estilo: 'beach',
    icone: '☀️',
    titulo: 'Praia & Sol',
    caminho: caminhos.destinosPraia,
  },
  {
    estilo: 'snow',
    icone: '❄️',
    titulo: 'Neve & Frio',
    caminho: caminhos.destinosNeve,
  },
  {
    estilo: 'urban',
    icone: '🏢',
    titulo: 'Urbano & Cultura',
    caminho: caminhos.destinosUrbano,
  },
  {
    estilo: 'adventure',
    icone: '🧭',
    titulo: 'Trilhas & Aventura',
    caminho: caminhos.destinosTrilha,
  },
] as const;

/** Preferências de viagem (passo 2 do planejamento). */
function FormularioPreferencias({
  reserva,
  salvando,
  atualizarViagem,
}: Pick<AcoesReserva, 'atualizarViagem'> & {
  reserva: DetalhesReserva;
  salvando: boolean;
}) {
  const navigate = useNavigate();
  const [caminhoSelecionado, setCaminhoSelecionado] = useState<string | null>(
    PREFERENCIAS.find((pref) => pref.estilo === reserva.trip.style)?.caminho ??
      null
  );

  return (
    <div className="preferencias">
      <Card className="preferencias__painel">
        <CabecalhoPagina
          titulo="Suas preferências de viagem"
          descricao="Ajude nosso sistema a sugerir as melhores experiências para o seu perfil."
        />

        <form
          className="preferencias__formulario"
          onSubmit={(e) => {
            e.preventDefault();
            const pref = PREFERENCIAS.find(
              (p) => p.caminho === caminhoSelecionado
            );
            if (pref && !salvando)
              void atualizarViagem({ style: pref.estilo }, () =>
                navigate(pref.caminho)
              );
          }}
        >
          <GrupoRadio titulo="Estilo de viagem favorito">
            <Grid colunas={4}>
              {PREFERENCIAS.map((pref) => (
                <CartaoPreferencia
                  key={pref.caminho}
                  nome="estilo"
                  valor={pref.caminho}
                  icone={pref.icone}
                  titulo={pref.titulo}
                  selecionado={caminhoSelecionado === pref.caminho}
                  aoSelecionar={(valor) => {
                    if (!salvando) setCaminhoSelecionado(valor);
                  }}
                />
              ))}
            </Grid>
          </GrupoRadio>

          <div className="preferencias__rodape">
            <PageActions back={caminhos.inicio}>
              <Button
                type="submit"
                carregando={salvando}
                disabled={caminhoSelecionado === null}
                iconeDireita={<ArrowRight size={16} />}
              >
                Avançar para Sugestões
              </Button>
            </PageActions>
          </div>
        </form>
      </Card>
    </div>
  );
}

/** A preferência é persistida antes da consulta ao catálogo filtrado. */

export function Preferencias() {
  const {
    reserva,
    carregando,
    salvando,
    erro,
    carregarReserva,
    atualizarViagem,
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
  return (
    <>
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
      <FormularioPreferencias
        key={reserva.trip.style}
        reserva={reserva}
        salvando={salvando}
        atualizarViagem={atualizarViagem}
      />
    </>
  );
}
