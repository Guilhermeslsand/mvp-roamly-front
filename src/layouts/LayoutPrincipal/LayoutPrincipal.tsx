import { Outlet, useLocation } from 'react-router-dom';
import { Sidebar } from '../../components/layout/Sidebar/Sidebar';
import { Header } from '../../components/layout/Header/Header';
import { GRUPOS_NAVEGACAO } from '../../constantes/navegacao';
import { obterMetadadosPagina } from '../../utils/obterMetadadosPagina';
import { servicos } from '../../services';
import { useEffect, useRef, useState } from 'react';
import type { Perfil } from '../../types/viagem';
import './LayoutPrincipal.css';
/** Dados compartilhados somente entre o layout e a página de conta. */
export interface LayoutOutletContext {
  atualizarPerfil: (perfil: Perfil) => void;
}

/** Monta sidebar, header e Outlet; carrega o perfil exibido no cabeçalho. */
export function LayoutPrincipal() {
  const { pathname } = useLocation();
  const meta = obterMetadadosPagina(pathname);
  const [menuAberto, setMenuAberto] = useState(false);
  const botaoMenu = useRef<HTMLButtonElement>(null);
  /** Fecha a navegação e devolve o foco ao acionador para uso por teclado. */
  function fecharMenu() {
    setMenuAberto(false);
    requestAnimationFrame(() => botaoMenu.current?.focus());
  }
  // Escape e mudança para desktop encerram a sobreposição mobile.
  useEffect(() => {
    if (!menuAberto) return;
    const desktop = window.matchMedia('(min-width: 1024px)');
    /** Encerra a sobreposição ao entrar no desktop, onde o menu já permanece visível. */
    function aoRedimensionar() { if (desktop.matches) setMenuAberto(false); }
    /** Permite sair do menu usando Escape, sem exigir interação por mouse. */
    function aoPressionar(evento: KeyboardEvent) {
      if (evento.key === 'Escape') { setMenuAberto(false); requestAnimationFrame(() => botaoMenu.current?.focus()); }
    }
    document.addEventListener('keydown', aoPressionar);
    desktop.addEventListener('change', aoRedimensionar);
    const anterior = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    document.querySelector<HTMLButtonElement>('.sidebar__fechar')?.focus();
    return () => {
      document.removeEventListener('keydown', aoPressionar);
      desktop.removeEventListener('change', aoRedimensionar);
      document.body.style.overflow = anterior;
    };
  }, [menuAberto]);
  const [perfil, setPerfil] = useState<Perfil | null>(null);
  useEffect(() => {
    let ativo = true;
    servicos.perfil
      .obter()
      .then((dados) => {
        if (ativo) setPerfil(dados);
      })
      .catch(() => {
        // O cabeçalho continua disponível mesmo sem o perfil.
      });
    return () => {
      ativo = false;
    };
  }, []);
  const outletContext: LayoutOutletContext = { atualizarPerfil: setPerfil };
  // A navegação sequencial de demonstração não deve contornar as ações de reserva.

  return (
    <div className="layout-principal">
      <a
        className="layout-principal__atalho"
        href="#conteudo-principal"
        onClick={(event) => {
          event.preventDefault();
          document.getElementById('conteudo-principal')?.focus();
        }}
      >
        Ir para o conteúdo principal
      </a>
      {menuAberto && <button type="button" className="layout-principal__overlay" tabIndex={-1} aria-label="Fechar navegação" onClick={fecharMenu} />}
      <Sidebar
        aberto={menuAberto}
        aoNavegar={() => { if (menuAberto) fecharMenu(); }}
        aoFechar={fecharMenu}
        grupos={GRUPOS_NAVEGACAO}
        caminhoAtual={pathname}
        versao="MVP 1.0"
      />
      <div className="layout-principal__estrutura" inert={menuAberto}>
        <Header
          botaoMenu={botaoMenu}
          menuAberto={menuAberto}
          aoAlternarMenu={() => setMenuAberto((v) => !v)}
          titulo={meta.titulo}
          subtitulo={meta.descricao}
          perfil={perfil ? { nome: perfil.name } : undefined}
        />
        <main
          id="conteudo-principal"
          tabIndex={-1}
          className="layout-principal__pagina"
        >
          {/* Não remontar o Provider de reserva ao trocar de etapa. */}
          <Outlet context={outletContext} />
        </main>
      </div>
    </div>
  );
}
