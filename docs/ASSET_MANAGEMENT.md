# Persona 3 Reload Portfolio — Asset Pipeline & Rights Management

This document details the acquisition, provenance, binary validation, and intellectual property compliance policies governing all media assets in the portfolio.

---

## 1. Asset Storage & Structure

Media lives in two folders under `public/assets/`:

```text
public/assets/
├── arcana/                 # Public-domain tarot cards, star chart, generated clouds
└── persona3/
    ├── backgrounds/        # The one official picture: the key art
    ├── audio/              # Procedural ambient loop and 5 UI sounds
    └── manifests/          # Rights register
```

---

## 2. Tarot Cards and Star Chart (public domain)

The cards are the 1909 Rider-Waite deck, drawn by Pamela Colman Smith. The chart is from Andreas Cellarius, *Harmonia Macrocosmica* (1660). Wikimedia Commons lists every file as public domain. They were recoloured into the theme's palette: yellow to sky blue, blue and green to deep blue, red to crimson.

| File in `arcana/` | Commons file | Used for |
|---|---|---|
| `fool.webp` | [RWS_Tarot_00_Fool.jpg](https://commons.wikimedia.org/wiki/File:RWS_Tarot_00_Fool.jpg) | Persona |
| `magician.webp` | [RWS_Tarot_01_Magician.jpg](https://commons.wikimedia.org/wiki/File:RWS_Tarot_01_Magician.jpg) | Skill |
| `hierophant.webp` | [RWS_Tarot_05_Hierophant.jpg](https://commons.wikimedia.org/wiki/File:RWS_Tarot_05_Hierophant.jpg) | Equip |
| `chariot.webp` | [RWS_Tarot_07_Chariot.jpg](https://commons.wikimedia.org/wiki/File:RWS_Tarot_07_Chariot.jpg) | Experience |
| `hermit.webp` | [RWS_Tarot_09_Hermit.jpg](https://commons.wikimedia.org/wiki/File:RWS_Tarot_09_Hermit.jpg) | Quest |
| `justice.webp` | [RWS_Tarot_11_Justice.jpg](https://commons.wikimedia.org/wiki/File:RWS_Tarot_11_Justice.jpg) | Stats |
| `three-of-cups.webp` | [Cups03.jpg](https://commons.wikimedia.org/wiki/File:Cups03.jpg) | Social Link |
| `wheel-of-fortune.webp` | [RWS_Tarot_10_Wheel_of_Fortune.jpg](https://commons.wikimedia.org/wiki/File:RWS_Tarot_10_Wheel_of_Fortune.jpg) | System |
| `moon.webp` | [RWS_Tarot_18_Moon.jpg](https://commons.wikimedia.org/wiki/File:RWS_Tarot_18_Moon.jpg) | 404 page |
| `star-chart.webp` | [Cellarius_Harmonia_Macrocosmica_-_Planisphaerium_Copernicanum.jpg](https://commons.wikimedia.org/wiki/File:Cellarius_Harmonia_Macrocosmica_-_Planisphaerium_Copernicanum.jpg) | Behind every card |

`clouds.webp` is a generated noise texture with no source picture. `src/config/arcanaCards.ts` is the registry.

---

## 3. Official Artwork

**`p3r-main-key-art.png`** (1920&times;1080, from SEGA's press CDN) is the only official picture that ships. It is on the title screen and the Persona page, and needs SEGA / ATLUS permission. `npm test` fails if another one is added.

---

## 4. Audio Architecture & Rights Clearance

### A. Procedural Audio Test Suite (Approved for Website Use)
All audio files bundled in the repository were generated via procedural mathematical synthesis (offline generation scripts are omitted from the distributed source tree):
- **Sample Rate**: 22,050 Hz
- **Format**: 16-bit Linear PCM Mono WAV
- **BGM Test Loop**: 24.0-second ambient chord progression (Am &bull; F &bull; G &bull; Em) with loop-boundary fading.
- **UI Sound Cues**:
  - `ui-select.wav`: 880 Hz + 1320 Hz harmonics (0.11s)
  - `ui-hover.wav`: 880 Hz + 1320 Hz harmonics (0.11s)
  - `ui-confirm.wav`: 660 Hz / 990 Hz / 1320 Hz triad chord (0.30s)
  - `ui-back.wav`: 720 Hz to 480 Hz descending frequency sweep (0.19s)
  - `ui-transition.wav`: White-noise + descending sine sweep (0.48s)

### B. Strict Soundtrack Clearance Policy
- **No Commercial Game Music is Distributed**: Commercial game recordings (*Burn My Dread*, *Color Your Night*, *When the Moon's Reaching Out Stars*) are protected by exclusive master recording and synchronization copyrights owned by ATLUS Co., Ltd. `public/assets/persona3/audio/bgm/colour-your-night.mp3` is gitignored so it is never tracked or shipped in version control.
- **Automatic Fallback & Future Integration**: The audio registry ([`src/config/personaAssets.ts`](../src/config/personaAssets.ts)) and `AudioProvider` automatically fall back to the bundled original synthesized track (`bgm-ambient-test.wav`) when a local MP3 is absent at runtime and update UI track metadata accordingly.

---

## 5. Rights Classification Matrix

| Asset Group | Count | Physical Presence | Rights Status | Deployment Recommendation |
|---|---|---|---|---|
| **Tarot cards and star chart** | 10 WebP | Tracked | `PUBLIC DOMAIN` | Free to host and change. |
| **Key Visual** | 1 PNG | Local | `PERMISSION REQUIRED` | SEGA press server assets; permissible for prototype evaluation. |
| **Synthesized Audio** | 7 WAV | Local | `APPROVED FOR WEBSITE USE` | Original procedural synthesis; safe for public hosting. |
| **Game Soundtrack** | 0 Tracked Files | Gitignored (Optional local playback) | `PERMISSION REQUIRED` | Excluded from Git/distribution; runtime defaults cleanly to synthesized ambient WAV when absent. |

---

## 6. Archive Note

Standalone offline asset archives are not committed to the Git repository; all tracked media assets live under [`public/assets/`](../public/assets/) alongside [`public/og-image.png`](../public/og-image.png).

