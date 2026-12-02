import { CabecalhoPagina } from '../../../components/CabecalhoPagina/CabecalhoPagina';
import { Button } from '../../../components/Button/Button';
import { useLocation, useNavigate } from 'react-router-dom';
import { useEffect, useState } from 'react';
import type { DetalhesReserva } from '../../../types/servicos';
import { Alert } from '../../../components/Alert/Alert';
import { Carregamento } from '../../../components/Carregamento/Carregamento';
import { codigoReservaValido } from '../../../utils/codigoReserva';
import { consultarConfirmacao } from './consultarConfirmacao';
import { formatarData, formatarMoeda } from '../../../utils/formatacao';
import { caminhos } from '../../../constantes/navegacao';
import { Card, CardCorpo } from '../../../components/Card/Card';
import '../Reserva.css';

/** Consulta a confirmação e exibe somente a reserva efetivamente reconhecida pela API. */
export function Confirmacao() {
  const navigate = useNavigate();
  const { state, key } = useLocation();
  const codigo = codigoReservaValido(state?.codigo) ? state.codigo : null;
  const [tentativa, setTentativa] = useState(0);
  // Identifica a consulta para não mostrar uma compra anterior durante outra leitura.
  const chave = `${key}:${tentativa}`;
  const [consulta, setConsulta] = useState<{
    chave: string;
    reserva: DetalhesReserva | null;
    erro: string;
  } | null>(null);

  useEffect(() => {
    let ativo = true;
    consultarConfirmacao(codigo)
      .then((reserva) => {
        if (ativo) setConsulta({ chave, reserva, erro: '' });
      })
      .catch((e: unknown) => {
        if (ativo)
          setConsulta({
            chave,
            reserva: null,
            erro:
              e instanceof Error
                ? e.message
                : 'Falha ao consultar confirmação.',
          });
      });
    return () => {
      ativo = false;
    };
  }, [codigo, chave]);

  if (!consulta || consulta.chave !== chave)
    return <Carregamento mensagem="Consultando confirmação…" centralizado />;
  if (consulta.erro)
    return (
      <Alert variante="perigo">
        {consulta.erro}{' '}
        <Button onClick={() => setTentativa((n) => n + 1)}>
          Tentar novamente
        </Button>{' '}
        <Button variante="contorno" onClick={() => navigate(caminhos.roteiro)}>
          Meu roteiro
        </Button>
      </Alert>
    );
  const reserva = consulta.reserva;
  if (!reserva)
    return (
      <div className="confirmacao-pagina">
        <Card className="reserva-card confirmacao-pagina__card">
          <CabecalhoPagina
            titulo="Confirmação da reserva"
            descricao="A confirmação estará disponível após a conclusão da compra simulada."
          />
          <Alert variante="atencao" titulo="Reserva ainda não finalizada">
            Você precisa finalizar a reserva para visualizar a confirmação da
            compra.
          </Alert>
          <div className="confirmacao-pagina__acao">
            <Button onClick={() => navigate(caminhos.pagamento)}>
              Ir para pagamento
            </Button>
            <Button
              variante="contorno"
              onClick={() => navigate(caminhos.roteiro)}
            >
              Meu roteiro
            </Button>
          </div>
        </Card>
      </div>
    );

  return (
    <div className="confirmacao-pagina">
      <Card className="reserva-card confirmacao-pagina__card">
        <CabecalhoPagina
          titulo={`Sua viagem para ${reserva.destination.city} está confirmada!`}
          descricao="Compra simulada concluída. Consulte a reserva em Meu roteiro."
        />

        <CardCorpo>
          <div className="confirmacao-pagina__linha confirmacao-pagina__linha--codigo">
            <span className="confirmacao-pagina__rotulo">
              Código da Reserva:
            </span>
            <span className="confirmacao-pagina__codigo">
              {reserva.bookingCode}
            </span>
          </div>
          <div className="confirmacao-pagina__linha confirmacao-pagina__linha--passageiro">
            <span className="confirmacao-pagina__rotulo">
              Passageiro Principal:
            </span>
            <span className="confirmacao-pagina__valor">
              {reserva.passengers[0]?.name || 'Não informado'}
            </span>
          </div>
          <div className="confirmacao-pagina__linha">
            <span className="confirmacao-pagina__rotulo">Data da Ida:</span>
            <span className="confirmacao-pagina__valor">
              {formatarData(reserva.trip.departure)}
            </span>
          </div>
          <div className="confirmacao-pagina__linha">
            <span className="confirmacao-pagina__rotulo">Valor da compra:</span>
            <span className="confirmacao-pagina__valor">
              {formatarMoeda(reserva.payable)}
            </span>
          </div>
        </CardCorpo>

        <div className="confirmacao-pagina__acao">
          <Button tamanho="grande" onClick={() => navigate(caminhos.roteiro)}>
            Acessar meu Roteiro
          </Button>
        </div>
      </Card>
    </div>
  );
}
