import type { MetodoPagamento } from '../../../../types/viagem';
import {
  GrupoRadio,
  OpcaoRadio,
} from '../../../../components/OptionRadio/OptionRadio';

/** Expõe apenas os métodos de pagamento disponíveis e comunica a seleção ao componente pai. */
export function MetodosPagamento({ metodo, disponiveis, salvando, aoSelecionar }: Readonly<{ metodo: MetodoPagamento; disponiveis: MetodoPagamento[]; salvando: boolean; aoSelecionar: (metodo: MetodoPagamento) => void }>) {

  return (
    <div className="metodos-pagamento">
      <GrupoRadio titulo="Método de pagamento">
        <OpcaoRadio
          nome="metodo-pagamento"
          valor="cartao"
          rotulo="💳 Cartão de Crédito"
          variante="cartao"
          disabled={salvando || !disponiveis.includes('card')}
          checked={metodo === 'card'}
          onChange={() => aoSelecionar('card')}
        />
        <OpcaoRadio
          nome="metodo-pagamento"
          valor="pix"
          rotulo="⚡ PIX"
          variante="cartao"
          disabled={salvando || !disponiveis.includes('pix')}
          checked={metodo === 'pix'}
          onChange={() => aoSelecionar('pix')}
        />
        <OpcaoRadio
          nome="metodo-pagamento"
          valor="boleto"
          rotulo="📄 Boleto Bancário"
          variante="cartao"
          disabled={salvando || !disponiveis.includes('boleto')}
          checked={metodo === 'boleto'}
          onChange={() => aoSelecionar('boleto')}
        />
      </GrupoRadio>
    </div>
  );
}
