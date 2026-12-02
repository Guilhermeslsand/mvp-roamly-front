import { ChevronRight, Menu, X } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Avatar } from '../../Avatar/Avatar';
import { caminhos } from '../../../constantes/navegacao';
import './Header.css';

/** Contrato dos dados exibidos no cabeçalho e identificação do usuário. */
export interface HeaderProps {
  titulo: string;
  menuAberto: boolean;
  aoAlternarMenu: () => void;
  subtitulo?: string;
  perfil?: {
    nome: string;
    descricao?: string;
    imagem?: string;
  };
}

/** Exibe o título da rota e um link visual para o perfil do usuário. */
export function Header({
  titulo,
  subtitulo,
  perfil,
  menuAberto,
  aoAlternarMenu,
}: Readonly<HeaderProps>) {
  return (
    <header className="header">
      <button
        type="button"
        className="header__menu"
        aria-label={menuAberto ? 'Fechar menu' : 'Abrir menu'}
        aria-expanded={menuAberto}
        aria-controls="sidebar"
        onClick={aoAlternarMenu}
      >
        {menuAberto ? <X aria-hidden /> : <Menu aria-hidden />}
      </button>
      <div className="header__informacoes">
        <strong>{titulo}</strong>
        <small>{subtitulo}</small>
      </div>
      <Link className="header__perfil" to={caminhos.minhaConta}>
        <Avatar nome={perfil?.nome} imagem={perfil?.imagem} />
        <span className="header__perfil-texto">
          <strong>{perfil?.nome ?? 'Minha conta'}</strong>
          <small>Minha conta</small>
        </span>
        <ChevronRight size={16} aria-hidden className="header__perfil-icone" />
      </Link>
    </header>
  );
}
