import { Outlet, useLocation } from 'react-router-dom';
import { Sidebar } from '../../components/layout/Sidebar/Sidebar';
import { Header } from '../../components/layout/Header/Header';
import { GRUPOS_NAVEGACAO } from '../../constantes/navegacao';
import { obterMetadadosPagina } from '../../utils/obterMetadadosPagina';
import { servicos } from '../../services';
import { useEffect, useState } from 'react';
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
      <Sidebar
        aberto={menuAberto}
        aoNavegar={() => setMenuAberto(false)}
        grupos={GRUPOS_NAVEGACAO}
        caminhoAtual={pathname}
        versao="MVP 1.0"
      />
      <div className="layout-principal__estrutura">
        <Header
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
