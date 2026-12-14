# Asset sources and licenses

Every asset that ships with the site is listed here with its source and license.
Reference images in `/references/` are inspiration only and are never shipped.

## Fonts (loaded from Google Fonts)

| Asset | Used in | Source | License |
|---|---|---|---|
| Cormorant Garamond | Professional headings; Chapter 6 resume body text (medium weights loaded only when that chapter opens) | https://fonts.google.com/specimen/Cormorant+Garamond | SIL Open Font License 1.1 |
| Cinzel Decorative | Cover title ("Welcome to", "Portfolio") | https://fonts.google.com/specimen/Cinzel+Decorative | SIL Open Font License 1.1 |
| Cinzel | Name on the cover (Cinzel Decorative's capitals interlock "OO"); later the wizard chapter | https://fonts.google.com/specimen/Cinzel | SIL Open Font License 1.1 |
| IM Fell English | Book page headings and speech bubble | https://fonts.google.com/specimen/IM+Fell+English | SIL Open Font License 1.1 |
| Caveat | Handwritten notes in the book | https://fonts.google.com/specimen/Caveat | SIL Open Font License 1.1 |
| Pirata One | Chapter 3 headings, island signs, map cards (loaded only when that chapter opens) | https://fonts.google.com/specimen/Pirata+One | SIL Open Font License 1.1 |
| Playfair Display (italic) | Chapter 2 title and speech-bubble headings; Chapter 5 title, bed and label headings (loaded only when those chapters open) | https://fonts.google.com/specimen/Playfair+Display | SIL Open Font License 1.1 |
| Lora | Chapter 2 body text and trail signs; Chapter 5 body text (loaded only when those chapters open) | https://fonts.google.com/specimen/Lora | SIL Open Font License 1.1 |
| Dancing Script | Chapter 1 title, polaroid titles, diary heading and signature (loaded only when that chapter opens) | https://fonts.google.com/specimen/Dancing+Script | SIL Open Font License 1.1 |
| Quicksand | Chapter 1 labels and buttons (loaded only when that chapter opens) | https://fonts.google.com/specimen/Quicksand | SIL Open Font License 1.1 |

Body text in Professional mode uses the visitor's system sans-serif font (nothing downloaded).
Book fonts are loaded only by the cover and the magical book, never by Professional mode.

## Images and icons

| Asset | Source | License |
|---|---|---|
| `public/favicon.svg` (BD monogram) | Original, made for this project | Project's own |
| `public/og-image.jpg` (1200x630 link preview) and `public/apple-touch-icon.png` (180x180 home-screen icon) | Original, drawn with a Python script for this project from `public/img/portrait.webp`; the lettering is Georgia (a Windows system font) rendered into the image, so no font file is shipped | Project's own |
| Inline UI icons in `src/components/Icon.tsx` (mail, download, external, menu, close, sparkle, arrows, play, pause, replay, book) | Original simple SVG paths | Project's own |
| GitHub and LinkedIn marks in `src/components/Icon.tsx` | Simplified brand marks, used only to label links to those profiles | Trademarks of GitHub, Inc. and LinkedIn Corporation, used per their brand guidelines for linking |
| Leather book, cover ornament (frame, corners, spine bands, floral vines, medallion), cord, stud, ribbon, tassel, brass tag, candles, dust motes (`src/components/Book/*`) | Original CSS and SVG drawn in code for this project (no images) | Project's own |
| `public/img/portrait.webp`, `public/media/intro/hello-poster.webp` | Bhoomika's own watercolor portrait (appears AI-generated: it carried a small generator watermark, cropped out). Converted to WebP and cropped to 4:5 | Bhoomika's own; confirm the generator's terms allow use on a personal site |
| `public/img/projects/*/cover.webp` | Bhoomika's own screenshots of her projects, browser bar cropped, converted to WebP | Bhoomika's own |
| Fairy (body, wings, glow, 7 outfits: bow, leaf crown, pirate hat, wizard hat, flower crown, quill, lantern) in `src/components/Fairy/FairySprite.tsx` | Original SVG drawn in code for this project. The wizard hat is a generic starry cone, nothing from any franchise | Project's own |
| Fairy sparkle trail, fireflies, starlight (`src/components/Fairy/trail.ts`) | Drawn on a canvas at runtime | Project's own |
| Leather, paper and parchment grain (`--grain`, `--grain-soft`, `--mottle` in `book.css`) | Generated SVG noise (feTurbulence), no image files | Project's own |
| Contents objects (polaroid, tree with acorn, ship, potion, lily, sealed scroll, sky lantern) in `src/modes/magical/TocArt.tsx` | Original SVG drawn in code for this project, inspired by (not copied from) the reference boards | Project's own |
| Chapter 2 woodland art in `src/chapters/forest/art/*`: rabbit and mossy stump, fawn, owl in a graduation cap on a tall stump, fox, treehouse, bear, big oak with lantern and swing, hedgehog, squirrel with the golden acorn, raccoon and hollow log, footbridge, flower clumps, butterflies, leaves, clouds; pine and tree silhouettes, the path, creek and grass are generated shapes | Original SVG drawn and generated in code for this project. The cozy watercolour mood, scalloped cream title frame and green ribbon were inspired by the forest mood boards; nothing was traced or copied, and no text or art from the references was reused | Project's own |
| Chapter 3 voyage art in `src/chapters/pirate/art/*`: hero galleon, rival ship, Market Isle, Library Isle, Sunken Ruin with the eye stone, Lighthouse Isle, harbour dock, treasure chest, clam and pearl, jellyfish, waves, clouds, far shores, stars, gulls, cave mouth | Original SVG drawn in code for this project. The ship, sea and cave moods were inspired by the pirate mood boards; nothing was traced or copied, and the game screenshot was used for mood only | Project's own |
| Treasure-map card, mini-map, compass and ship's wheel (`src/chapters/pirate/*`) | Original SVG and CSS drawn in code | Project's own |
| Chapter 4 study art in `src/chapters/wizard/art/*`: gothic stained-glass windows with `</>` and `{}`, floating candles, crystal orb on a stool, four smoke creatures (ember dragon, forest stag, silver owl, golden lynx), five potion-bottle shapes, cauldron, lectern, post owl with a sealed letter, wand; the spellbook sigil and the invented potion names and spells (`src/data/content.ts`) | Original SVG drawn in code and original text written for this project. The candle-lit study and smoke-from-the-orb moods were inspired by the wizard mood boards; nothing was traced or copied, and no names, spells, crests, houses or characters from any franchise are used (the trademarked sticker sheet was mood only) | Project's own |
| Chapter 5 garden art in `src/chapters/garden/art/*`: stone arch with wisteria clusters and a vine curtain, lilies (bud and open), inked pressed-flower daisies, birdbath with a bird, butterflies, a bee, wrought-iron gate, the silver lily; hedges, sunbeams, leaf shadows and petals are CSS | Original SVG and CSS drawn in code for this project. The wisteria arch, birdbath and lily moods were inspired by the garden mood boards; nothing was traced or copied, and the inked lily artwork (another artist's) was used for mood only | Project's own |
| Chapter 7 night art in `src/chapters/contact/*`: crescent moon, the four link lanterns, the shooting star, the flame, and the canvas lantern crowd with river reflections (`lanternSky.ts`); the sky, river, paper-lantern form and stars are CSS | Original SVG, canvas and CSS drawn in code for this project; the lantern mood board in `references/contact/` was used for mood only | Project's own |
| Chapter 6 scroll art in `src/chapters/resume/art/*`: brass candlestick, leather book stack, brass ink pot with a feather quill, the golden quill, the red wax seal stamped "BD" and the wooden scroll rollers; the walnut desk, brass plaque, ribbon and parchment are CSS | Original SVG and CSS drawn in code for this project, following the direction in `references/resume/notes.md` | Project's own |
| Chapter 1 dressing-table art in `src/chapters/about/art/*`: oval gold mirror, fairy-light string, blush diary cover, perfume bottle, chai cup, plant, hair clip, star stickers, puffy heart sticker, and the painted polaroid scenes (campus, laptop, paper plane, palette, chai, flower, night sky); the writing gel pen, washi tape, desk grain, linen runner and the sticker peel are CSS | Original SVG and CSS drawn in code for this project, following the direction in `references/about/notes.md` | Project's own |
| Diary photo in Chapter 1 | Bhoomika's own watercolor portrait (`public/img/portrait.webp`), supplied by her | Bhoomika's own |
| Phase 7 keepsakes and finale: the seven wax-seal keepsakes (`KeepsakeSeal.tsx`), the keepsake note, the marbled endpaper (an SVG noise filter in `finale.css`), the parchment letter, fairy doodle, wax-seal links and golden motes in `src/chapters/finale/*` | Original SVG and CSS drawn in code for this project; the written direction in `references/finale/notes.md` guided the mood | Project's own |
| Intro plate frame, speech bubble, page-turn leaf, chapter doors, chapter backdrops, ribbon bookmark, keepsake seal outlines (`magical.css`, `book.css`) | Original CSS and SVG drawn in code | Project's own |

## Audio

Every sound, effects and chapter ambience alike, is synthesised in the browser with the Web Audio API: oscillators and filtered noise, no recordings or downloaded files, so there is nothing to license and nothing to download.

### Effects (`src/components/Audio/synth.ts`)

| Sound | Used for |
|---|---|
| `sealCrack` | Breaking the wax seal on the resume scroll (Chapter 6) |
| `cordRelease` | Cord slipping off before the book opens |
| `bookOpen` | Leather creak, cover swing and landing |
| `pageTurn` | Page turns (from Phase 4) |
| `chime`, `sparkle` | Hover chimes and sparkles |
| `whoosh`, `arrive` | Fairy flight and landing |
| `collect` | Collectible found |
| `burst` | Fairy easter egg (5 clicks) |
| `parchment` | Resume scroll unrolling |

### Chapter ambience (`src/components/Audio/ambience/scenes/*.ts`, each loaded only when needed, crossfaded)

| Scene | What you hear | Live controls |
|---|---|---|
| `book` | Room tone, candle crackle, warm low pad | |
| `about` | Slow lo-fi piano chords, soft vinyl hiss | event `pen` (gel-pen scratch) |
| `forest` | Wind, leaves, a stream, birdsong that gives way to crickets | `dusk`, `stream`; event `owl` |
| `pirate` | Swell and waves, gulls, creaking wood; underwater rumble and bubbles; rain and soft thunder; cave drips with echo | `underwater`, `storm`, `cave`, `night` (driven by the voyage's scroll); events `cannon`, `thunder`, `anchor` (chain and splash) |
| `wizard` | Hearth crackle, bubbling cauldron, glassy chimes, mysterious pad, page rustles | events `chime`, `bubble`, `rustle` |
| `garden` | Breeze, birdsong, bees passing, trickling birdbath | event `bloom` |
| `resume` | Very quiet candle and room tone, rare page rustle | |
| `contact` | Crickets, calm river, sparse quiet piano | event `release` |
| `finale` | Slow music-box tune over a warm pad | |

Thunder and the cannon are deliberately soft, with no sudden loud peaks.
Note: the spec suggests Howler.js. Because every sound is generated rather than loaded from a file, the audio manager uses the Web Audio API directly (no extra library). If recorded audio files are added later, they can be decoded into the same channels.

## Video

| Asset | Source | License |
|---|---|---|
| `public/media/intro/hello.mp4` (720x1280, 10 s, with voice) | Bhoomika's own animated intro | Bhoomika's own; confirm the generator's terms if AI-made |

## Documents

| Asset | Source | Notes |
|---|---|---|
| `public/docs/BRD_Resume.pdf` | Bhoomika's resume | Linked from every "Download Resume" button (saved as `Bhoomika_Dhirde_Resume.pdf`). Contains her phone number by her choice; the site's own pages never show it. |

## Lottie

None yet.

Original full-size files that were converted are kept outside the build in `assets/originals/` (not shipped).
