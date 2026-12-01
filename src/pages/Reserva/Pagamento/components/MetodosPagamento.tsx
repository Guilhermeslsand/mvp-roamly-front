import { useState } from 'react';
import {
  GrupoRadio,
  OpcaoRadio,
} from '../../../../components/OptionRadio/OptionRadio';

export function MetodosPagamento() {
  const [metodo, setMetodo] = useState<'cartao' | 'pix' | 'boleto'>('cartao');

  return (
    <div className="metodos-pagamento">
      <GrupoRadio titulo="Método de pagamento">
        <OpcaoRadio
          nome="metodo-pagamento"
          valor="cartao"
          rotulo="💳 Cartão de Crédito"
          variante="cartao"
          checked={metodo === 'cartao'}
          onChange={() => setMetodo('cartao')}
        />
        <OpcaoRadio
          nome="metodo-pagamento"
          valor="pix"
          rotulo="⚡ PIX (5% Desconto)"
          variante="cartao"
          checked={metodo === 'pix'}
          onChange={() => setMetodo('pix')}
        />
        <OpcaoRadio
          nome="metodo-pagamento"
          valor="boleto"
          rotulo="📄 Boleto Bancário"
          variante="cartao"
          checked={metodo === 'boleto'}
          onChange={() => setMetodo('boleto')}
        />
      </GrupoRadio>
    </div>
  );
}
