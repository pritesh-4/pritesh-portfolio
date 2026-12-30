import { type FC, type ReactNode } from 'react';
import { type ArcanaId } from '../../data/menuConfig';
import { TarotCard } from './TarotCard';
import { Waterline } from './Waterline';

interface PlateHeroProps {
  title: string;
  /** The tarot card that stands for this page. */
  card: ArcanaId;
  lead: string;
  children?: ReactNode;
}

/** Opens a page: its title in the water, and its tarot card on a slanted panel. */
export const PlateHero: FC<PlateHeroProps> = ({ title, card, lead, children }) => (
  <section className="pl-hero" aria-label="Introduction">
    <div className="pl-hero-art" aria-hidden="true">
      <div className="pl-hero-panel">
        <TarotCard card={card} />
      </div>
    </div>
    <div className="pl-wrap pl-hero-copy">
      <h1 className="pl-hero-title">{title}</h1>
      <p className="pl-hero-lead">{lead}</p>
      {children}
    </div>
    <Waterline />
  </section>
);
