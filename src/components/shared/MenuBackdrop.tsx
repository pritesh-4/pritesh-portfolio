import { type FC, type ReactNode } from 'react';
import { MENU_CLOUDS } from '../../config/arcanaCards';
import { type ArcanaId } from '../../data/menuConfig';
import { TarotCard } from './TarotCard';
import { Waterline } from './Waterline';

interface MenuBackdropProps {
  card: ArcanaId;
  /** Placed between the sky and the card (the sea and the moon). */
  children?: ReactNode;
}

/** The right side of the main menu: one night scene, with the section's tarot card over the water. */
export const MenuBackdrop: FC<MenuBackdropProps> = ({ card, children }) => (
  <div className="p3r-menu-backdrop">
    <div className="p3r-backdrop-sky" aria-hidden="true">
      <div style={{ backgroundImage: `url("${MENU_CLOUDS}")` }} />
    </div>

    {children}

    <div className="p3r-backdrop-card" aria-hidden="true">
      <TarotCard card={card} />
    </div>
    <Waterline />
  </div>
);
