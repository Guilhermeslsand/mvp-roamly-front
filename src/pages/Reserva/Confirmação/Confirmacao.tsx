import { CabecalhoPagina } from '../../../components/CabecalhoPagina/CabecalhoPagina';
import { Button } from '../../../components/Button/Button';
import { useNavigate } from 'react-router-dom';
import { caminhos } from '../../../constantes/navegacao';
import { Card, CardCorpo } from '../../../components/Card/Card';
import '../Reserva.css';

export function Confirmacao() {
  const navigate = useNavigate();

  return (
    <div className="container confirmacao-pagina">
      <Card className="reserva-pagina__card confirmacao-pagina__card">
        <CabecalhoPagina
          titulo="Sua viagem para o Nepal esta confirmada!"
          descricao="Enviamos o voucher completo de confirmação e os e-tickets para o seu e-mail cadastrado."
        />

        <CardCorpo>
          <div
            className="confirmacao-pagina__linha confirmacao-pagina__linha--codigo"
          >
            <span className="confirmacao-pagina__rotulo">
              Código da Reserva:
            </span>
            <span className="confirmacao-pagina__codigo">
              #TRV-89412-NEPAL
            </span>
          </div>
          <div
            className="confirmacao-pagina__linha confirmacao-pagina__linha--passageiro"
          >
            <span className="confirmacao-pagina__rotulo">
              Passageiro Principal:
            </span>
            <span className="confirmacao-pagina__valor">Ashik Kumar</span>
          </div>
          <div className="confirmacao-pagina__linha">
            <span className="confirmacao-pagina__rotulo">Data da Ida:</span>
            <span className="confirmacao-pagina__valor">
              12 de Maio de 2026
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