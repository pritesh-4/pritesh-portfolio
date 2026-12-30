# Persona 3 Reload Portfolio Asset Rights & Source Register

## 1. Overview & Intellectual Property
All characters, logos, music, trademarks, and visual designs of **Persona 3 Reload** are the intellectual property of **ATLUS Co., Ltd.** and **SEGA Corporation**.

This repository contains:
1. **Public-domain tarot cards and star chart** (`/assets/arcana/`): sources in `docs/ASSET_MANAGEMENT.md`. The official character art was removed.
2. **One official key visual**, on the title screen and the Persona page.
3. **Original Synthesized Audio Test Assets**: 100% original, non-sampled audio cues and ambient background bed created explicitly for interactive UI testing without infringing game audio copyrights.

---

## 2. Licensing Tiers & Permission Matrix

| Asset Group | Count | Physical Files | Current Permission Status | Deployment Recommendation |
|---|---|---|---|---|
| **Tarot cards and star chart** | 10 WebP | Tracked | **PUBLIC DOMAIN** | Free to host and change. |
| **Promotional Key Visual** | 1 PNG | Present (Local) | **PERMISSION REQUIRED** | Official promotional assets from SEGA press server. Permitted for local reference and UI evaluation. |
| **Synthesized Audio SFX** | 5 WAV | Present (Local) | **APPROVED FOR WEBSITE USE** | Original procedural audio created for this project. Safe for web hosting. |
| **Ambient BGM Placeholder** | 2 WAV | Present (Local) | **APPROVED FOR WEBSITE USE** | Original 24-second ambient loop. Not Persona 3 music; safe for web hosting. |
| **Official Persona 3 Reload OST** | 0 Files | Omitted (Policy) | **PERMISSION REQUIRED** | Strictly unbundled. Master & sync licensing required before distributing commercial game soundtrack tracks. |

---

## 3. Official Source Links
- **Official SEGA Asia P3R Site**: [https://asia.sega.com/p3r/en/](https://asia.sega.com/p3r/en/)
- **SEGA Press / Media CDN**: [https://cdn.uc.assets.prezly.com/](https://cdn.uc.assets.prezly.com/)
- **ATLUS Persona Channel**: [https://p-ch.jp/](https://p-ch.jp/)
- **Official Streaming & Image Guidelines**: [https://www.sega.co.jp/en/streaming_guideline/index.html](https://www.sega.co.jp/en/streaming_guideline/index.html)
- **Official Spotify Album**: [https://open.spotify.com/album/0ou89XjahTvTUm8mJu8go6](https://open.spotify.com/album/0ou89XjahTvTUm8mJu8go6)

---

## 4. Audio Clearance Policy
As mandated by intellectual property law and video game asset management standards:
- **No commercial game soundtrack rips** are bundled in this project.
- The web application provides a full-featured HTML5 audio controller supporting play/pause, looping, smooth volume scaling, and mute.
- When an official web synchronization license or streaming embed is approved, the audio source path can be seamlessly plugged into `src/config/personaAssets.ts`.
