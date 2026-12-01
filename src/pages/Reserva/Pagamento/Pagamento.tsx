import { CabecalhoPagina } from '../../../components/CabecalhoPagina/CabecalhoPagina';
import { Card } from '../../../components/Card/Card';
import { DadosPagamento } from './components/DadosPagamento';
import { MetodosPagamento } from './components/MetodosPagamento';
import '../Reserva.css';

export function Pagamento() {
  return (
    <div className="container pagamento-pagina">
      <Card className="reserva-pagina__card pagamento-pagina__card">
        <CabecalhoPagina
          titulo="Tela de Pagamento Seguro"
          descricao="Escolha o método de sua preferência para concluir a reserva."
        />

        <div className="pagamento-pagina__conteudo">
          <MetodosPagamento />
          <DadosPagamento />
        </div>
      </Card>
    </div>
  );
}
