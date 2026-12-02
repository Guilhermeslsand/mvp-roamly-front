import { NavLink } from 'react-router-dom';
import type { ItemMenu } from '../../../types/navegacao.tipos';
import './ItemNav.css';

/** Dados e estado ativo do link de navegação. */
export interface ItemNavProps {
  item: ItemMenu;
  ativo: boolean;
  aoNavegar: () => void;
}

/** Link semântico com destaque para a rota atual. */
export function ItemNav({ item, ativo, aoNavegar }: Readonly<ItemNavProps>) {
  const Icone = item.icone;
  return (
    <NavLink
      to={item.caminho}
      onClick={aoNavegar}
      end={item.caminho !== '/itinerary'}
      aria-label={item.rotulo}
      className={({ isActive }) =>
        `item-nav${isActive || ativo ? ' item-nav--ativo' : ''}`
      }
    >
      <Icone className="item-nav__icone" aria-hidden />
      <span>{item.rotulo}</span>
    </NavLink>
  );
}
