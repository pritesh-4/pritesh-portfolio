import { type ArcanaId } from '../data/menuConfig';
import { assetUrl } from '../lib/assetUrl';

/**
 * Tarot cards from the 1909 Rider-Waite deck (Pamela Colman Smith), recoloured
 * into the theme's blues, ink and crimson. Public domain, from Wikimedia
 * Commons; the source of each file is in docs/ASSET_MANAGEMENT.md.
 */
export const ARCANA_CARDS: Record<ArcanaId, string> = {
  fool: assetUrl('/assets/arcana/fool.webp'),
  magician: assetUrl('/assets/arcana/magician.webp'),
  hierophant: assetUrl('/assets/arcana/hierophant.webp'),
  chariot: assetUrl('/assets/arcana/chariot.webp'),
  hermit: assetUrl('/assets/arcana/hermit.webp'),
  justice: assetUrl('/assets/arcana/justice.webp'),
  threeOfCups: assetUrl('/assets/arcana/three-of-cups.webp'),
  wheelOfFortune: assetUrl('/assets/arcana/wheel-of-fortune.webp'),
  moon: assetUrl('/assets/arcana/moon.webp'),
};

/** Cellarius, Harmonia Macrocosmica (1660), as white line work. Public domain. */
export const STAR_CHART = assetUrl('/assets/arcana/star-chart.webp');

/** Generated cloud texture for the main menu's sky. */
export const MENU_CLOUDS = assetUrl('/assets/arcana/clouds.webp');
