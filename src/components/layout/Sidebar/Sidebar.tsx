import { X } from 'lucide-react';
import type { GrupoMenu } from '../../../types/navegacao.tipos';
import { Logo } from '../Logo/Logo';
import { GrupoNav } from '../GrupoNav/GrupoNav';
import './Sidebar.css';

/** Configura grupos de navegação e identificação da aplicação. */
export interface SidebarProps {
  id?: string;
  aberto: boolean;
  aoNavegar: () => void;
  aoFechar: () => void;
  grupos: readonly GrupoMenu[];
  caminhoAtual: string;
  imagemLogo?: string;
  versao?: string;
}

/** Menu permanente: reutiliza a composição do layout e o visual do menu legado. */
export function Sidebar({
  id = 'sidebar',
  aberto,
  aoNavegar,
  aoFechar,
  grupos,
  caminhoAtual,
  imagemLogo,
  versao,
}: Readonly<SidebarProps>) {
  return (
    <aside id={id} className={`sidebar${aberto ? ' sidebar--aberta' : ''}`}>
      <div className="sidebar__marca">
        <Logo imagem={imagemLogo} nome="ROAMLY" descricao="Travel Planner" />
        <button type="button" className="sidebar__fechar" aria-label="Fechar menu" onClick={aoFechar}><X aria-hidden /></button>
      </div>
      <nav className="sidebar__navegacao" aria-label="Navegação principal">
        {grupos.map((grupo) => (
          <GrupoNav
            key={grupo.id}
            grupo={grupo}
            caminhoAtual={caminhoAtual}
            aoNavegar={aoNavegar}
          />
        ))}
      </nav>
      {versao && <footer className="sidebar__rodape">Roamly · {versao}</footer>}
    </aside>
  );
}
