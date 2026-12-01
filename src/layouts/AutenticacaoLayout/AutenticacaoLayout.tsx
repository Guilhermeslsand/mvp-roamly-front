import type { ReactNode } from 'react';
import { Logo } from '../../components/layout/Logo/Logo';
import './AutenticacaoLayout.css';

/** Estrutura visual comum às duas páginas públicas do Roamly. */
export function AutenticacaoLayout({
  titulo,
  descricao,
  children,
}: Readonly<{
  titulo: string;
  descricao: string;
  children: ReactNode;
}>) {
  return (
    <main className="autenticacao-layout">
      <aside className="autenticacao-layout__apresentacao">
        <Logo descricao="Planeje. Explore. Viaje." />
        <div>
          <h2>O mundo está à sua espera.</h2>
          <p>
            Planeje sua próxima viagem, escolha experiências e organize cada
            detalhe em um só lugar.
          </p>
        </div>
        <small>Roamly • Seu próximo destino começa aqui.</small>
      </aside>
      <section className="autenticacao-layout__conteudo">
        <div className="autenticacao-layout__cartao">
          <h1>{titulo}</h1>
          <p className="autenticacao-layout__descricao">{descricao}</p>
          {children}
        </div>
      </section>
    </main>
  );
}
