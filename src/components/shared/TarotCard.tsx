import { type FC } from 'react';
import { ARCANA_CARDS, STAR_CHART } from '../../config/arcanaCards';
import { type ArcanaId } from '../../data/menuConfig';
import '../../styles/arcana.css';

/** A tarot card that turns over to its face, in front of a slowly turning star chart. */
export const TarotCard: FC<{ card: ArcanaId }> = ({ card }) => (
  <div className="arcana">
    <img src={STAR_CHART} alt="" className="arcana-chart" decoding="async" />
    <div className="arcana-tilt">
      <div key={card} className="arcana-card">
        <img src={ARCANA_CARDS[card]} alt="" className="arcana-face" />
        <div className="arcana-back">
          <img src={STAR_CHART} alt="" />
        </div>
      </div>
    </div>
  </div>
);
