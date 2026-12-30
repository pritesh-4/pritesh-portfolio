/**
 * Persona 3 Reload Portfolio Asset Configuration & Service
 * 
 * Centralised asset registry referencing local media in /assets/persona3/
 * All assets comply with project IP guidelines (the key art is the only official picture left;
 * procedural audio approved for website testing; licensing tracked in manifests).
 */

import { assetUrl } from '../lib/assetUrl';

export interface PersonaBackground {
  id: string;
  name: string;
  path: string;
  width: number;
  height: number;
  role: string;
  rightsStatus: string;
}

export interface PersonaAudioCue {
  id: string;
  name: string;
  path: string;
  durationSeconds: number;
  rightsStatus: string;
}

export const PERSONA_BACKGROUNDS: Record<string, PersonaBackground> = {
  keyArt: {
    id: 'keyArt',
    name: 'Persona 3 Reload Promotional Key Art',
    path: assetUrl('/assets/persona3/backgrounds/official-wallpapers/p3r-main-key-art.png'),
    width: 1920,
    height: 1080,
    role: 'Home Hero Anchor Composition',
    rightsStatus: 'permission-required'
  }
};

export interface PersonaBgmTrack {
  id: string;
  name: string;
  artist: string;
  album: string;
  path: string;
  fallbackPath: string;
  durationSeconds: number;
  loop: boolean;
  rightsStatus: string;
  note: string;
}

export const PERSONA_AUDIO = {
  bgm: {
    primary: {
      id: 'colour-your-night',
      name: 'Colour Your Night',
      artist: 'Atlus Sound Team (feat. Azumi Takahashi & Lotus Juice)',
      album: 'Persona 3 Reload Original Soundtrack',
      path: assetUrl('/assets/persona3/audio/bgm/colour-your-night.mp3'),
      fallbackPath: assetUrl('/assets/persona3/audio/bgm/bgm-ambient-test.wav'),
      durationSeconds: 228,
      loop: true,
      rightsStatus: 'optional-local-asset',
      note: 'Optional local startup track. Automatically falls back to the original synthesized ambient track when omitted.'
    } as PersonaBgmTrack,
    fallback: {
      id: 'ambient-test-bed',
      name: 'Midnight Ambient Loop (Original Synth)',
      artist: 'Original Procedural Synthesis',
      album: 'Portfolio Ambient Audio Suite',
      path: assetUrl('/assets/persona3/audio/bgm/bgm-ambient-test.wav'),
      fallbackPath: assetUrl('/assets/persona3/audio/bgm/bgm-ambient-test.wav'),
      durationSeconds: 24,
      loop: true,
      rightsStatus: 'approved-for-website-use',
      note: 'Original procedural ambient chord progression played when the optional external OST file is not present.'
    } as PersonaBgmTrack
  },
  sfx: {
    select: {
      name: 'UI Select',
      path: assetUrl('/assets/persona3/audio/ui/ui-select.wav'),
      durationSeconds: 0.11,
      rightsStatus: 'approved-for-website-use'
    },
    hover: {
      name: 'UI Hover',
      path: assetUrl('/assets/persona3/audio/ui/ui-hover.wav'),
      durationSeconds: 0.11,
      rightsStatus: 'approved-for-website-use'
    },
    confirm: {
      name: 'UI Confirm',
      path: assetUrl('/assets/persona3/audio/ui/ui-confirm.wav'),
      durationSeconds: 0.30,
      rightsStatus: 'approved-for-website-use'
    },
    back: {
      name: 'UI Back',
      path: assetUrl('/assets/persona3/audio/ui/ui-back.wav'),
      durationSeconds: 0.19,
      rightsStatus: 'approved-for-website-use'
    },
    transition: {
      name: 'UI Transition Sweep',
      path: assetUrl('/assets/persona3/audio/ui/ui-transition.wav'),
      durationSeconds: 0.48,
      rightsStatus: 'approved-for-website-use'
    }
  }
};


