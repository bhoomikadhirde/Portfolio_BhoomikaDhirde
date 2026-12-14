# MASTER PROMPT FOR CLAUDE CODE — Bhoomika's Magical Book Portfolio

(Paste everything in this file into Claude Code. You can also save it as `CLAUDE.md` in the project root so it is always loaded. Work in the phases listed in Section 15, one phase at a time.)

---

## 1. Your role and the goal

You are building a complete personal portfolio website for **Bhoomika Rajesh Dhirde**, a final-year B.Tech Information Technology student. The site has **two modes** that read from the SAME content file:

1. **Professional Portfolio**: a fast, clean, recruiter-friendly site. No intro, no sound, no heavy animation.
2. **Magical Portfolio**: an immersive storybook experience. It opens on a vintage leather book, a fairy guides the visitor, and each chapter is a different illustrated world.

The first screen is the book cover with the title **"Welcome to Bhoomika Rajesh Dhirde's Portfolio"** and two choices: **Professional Portfolio** and **Magical Portfolio**.

The quality bar: it must feel like a real, polished, original product, not a template. It must also stay fast, accessible and usable on mobile.

## 2. Working rules (follow strictly)

- Work **one phase at a time** (Section 15). At the start of each phase, restate your plan in a few lines. At the end, list what was built, what is placeholder, and which assets are still missing. Then STOP and wait for my review.
- Read everything in `/references/` and `/assets/` before designing. Each chapter has a folder with images and a `notes.md`.
- **References are inspiration only.** Never copy, trace or ship the reference images, and never use their text. Build original art using the assets I provide in `/public/`.
- If an asset is missing, build a **tasteful placeholder** (CSS gradient, simple SVG, or a labeled box) and list it in `ASSETS_TODO.md`. Do not invent final art, and do not stop the build.
- **No copyrighted or trademarked material**: no Harry Potter names, crests, characters, spells or logos; no game screenshots; no film music. The wizard chapter must be an ORIGINAL wizard school ("The Academy of Enchanted Code").
- Record every asset's source and license in `ASSETS.md` (fonts, sounds, images, Lottie files).
- Keep all text content in `src/data/content.ts`. Never duplicate content between modes.
- Use TypeScript strictly (no `any`). Small, well-named components. Add short comments where logic is non-obvious.
- Never commit secrets. API keys and form endpoints go in `.env` (`.env.example` provided).
- Do not display the phone number anywhere on the site. Contact = email, LinkedIn, GitHub and the contact form.

## 3. Tech stack and structure

- Vite + React + TypeScript
- Framer Motion (UI transitions), GSAP with ScrollTrigger and MotionPathPlugin (scroll storytelling)
- lottie-react (character, small animated props), Howler.js (audio), @tsparticles (sparkles), Canvas for large particle crowds (lanterns, fireflies)
- Book: CSS 3D transforms (preferred for bundle size) or react-pageflip
- Routing: hash-based (`#/pro`, `#/magic`, `#/magic/forest`, ...) so it works on static hosting
- Deploy target: Vercel
- Remember the chosen mode in `localStorage` (wrapped in try/catch; the site must work if storage is empty or blocked)

```
/public
  /audio           ambient loops + sfx (mp3/ogg)
  /media/intro     hello.webm, hello.mp4, hello-poster.webp, idle-loop.webm
  /img             WebP only, grouped by chapter
  /docs            Bhoomika_Dhirde_Resume.pdf
/references/<chapter>/   moodboards + notes.md (inspiration only, never shipped)
/src
  /data/content.ts       ALL text content (single source of truth)
  /modes/professional    recruiter view
  /modes/magical         book experience shell
  /components/Book       cover, page flip, ribbon bookmark, wax-seal buttons
  /components/Fairy      sprite, flight system, trail
  /components/Audio      audio manager + mute toggle
  /components/PaperPlate torn-paper-edge frame for painted art
  /chapters/{about,forest,pirate,wizard,garden,resume,contact,finale}
  /theme/tokens.css      per-chapter CSS variables
/ASSETS.md  /ASSETS_TODO.md  /.env.example
```

## 4. Content (source of truth for `content.ts`)

**Identity**
- Name: Bhoomika Rajesh Dhirde
- Tagline (professional): "Information Technology student building full-stack and AI projects"
- Email: bhoomikadhirde@gmail.com
- LinkedIn: https://linkedin.com/in/BhoomikaDhirde
- GitHub: https://github.com/bhoomikadhirde
- Resume PDF: `/docs/Bhoomika_Dhirde_Resume.pdf` (download button)

**Education**
- B.Tech, Information Technology: Yeshwantrao Chavan College of Engineering (YCCE), Nagpur, Maharashtra. 2023 - 2027. CGPA 7.97
- 12th HSC (State Board), Science: Somalwar Nikalas Junior College, Nagpur. 2022 - 2023
- 10th SSC (State Board): Somalwar Nikalas High School, Nagpur. 2020 - 2021

**Experience**
- Web Development Intern, InternPe (Remote, Jaipur). June 2025 - July 2025
  - Built a responsive e-commerce web app (HTML, CSS, JavaScript) with advanced UI components and interactive modals. Live: https://heavenfashion.vercel.app
  - Client-side management with LocalStorage: shopping cart, user authentication, session tracking, coupon processing and a simulated checkout.
  - Collaborated with a team on real projects.

**Projects** (order for the pirate voyage is chronological; Doc-Saab is the finale)
1. **Heaven Fashion** (June - July 2025). HTML, CSS, JavaScript, LocalStorage. Responsive e-commerce app built during the InternPe internship. Live: https://heavenfashion.vercel.app. Repo: https://github.com/bhoomikadhirde/E-Commerce-WebPage
2. **C++ RAG Chatbot** (Feb 2026). Python, LangChain, HuggingFace Embeddings, FAISS, Streamlit.
   - RAG chatbot to query domain-specific knowledge bases.
   - NLP pipeline indexes 200-character text chunks into a FAISS vector database and retrieves the top 3 contextual matches.
   - Streamlit UI with caching to avoid redundant database initialisation and speed up queries.
   - Live: https://chatbotapp-bhoomikadhirde.streamlit.app (free Streamlit apps sleep; show a friendly "waking up the app" note). Repo: https://github.com/bhoomikadhirde/C--ChatBotStreamlit
3. **Glaucoma Detection System** (May 2026). EfficientNet-V2, Transfer Learning, CLAHE, Grad-CAM.
   - AI-based glaucoma detection on retinal fundus images with 93% accuracy.
   - Transfer learning, CLAHE preprocessing and data augmentation: 96.57% specificity and 88.50% sensitivity.
   - Grad-CAM explainable-AI heatmaps for model transparency and clinical interpretability.
   - Repo: TODO (leave a clearly marked placeholder; show screenshots/heatmap if provided)
4. **Doc-Saab** (July 2026). React, TypeScript, Node.js, Tesseract.js, Groq (Llama 3).
   - Full-stack AI healthcare platform that automates patient triage, reducing clinical intake time by 40%.
   - Secure OCR pipeline with Tesseract.js extracts medical history with 95% accuracy and cuts manual data entry by over 60%.
   - Groq's Llama 3 LLM generates diagnostic summaries to speed up pre-consultation assessment.
   - Live: https://docshaab.vercel.app. Repo: https://github.com/bhoomikadhirde/DOC-SHAAB

**Skills**
- Languages: Java, Python, C, JavaScript, TypeScript, SQL, HTML, CSS
- Web: React.js, Node.js
- AI / data: LangChain, FAISS, HuggingFace Embeddings, EfficientNet-V2, Streamlit
- Databases: MySQL, MongoDB
- Core concepts: Data Structures and Algorithms, Object-Oriented Programming
- Tools: Git, GitHub, Vercel, VS Code
- For each skill store `usedIn: ProjectId[]`. Show "used in N projects" dots. NEVER show percentage "mastery" bars.

**Beyond Code / Achievements** (garden chapter)
- Placeholder entries marked `TODO` (certificates, hackathons, workshops, hobbies). Build the UI so adding items to the array adds flowers automatically.

**About Me**
- Short bio, hobbies and 3 - 5 fun facts: placeholders marked `TODO` for me to fill in. Build the polaroid UI to accept the array.

## 5. Professional mode specification

A single, fast page. It uses the same brand (parchment, ink, antique gold, burgundy) in a calm, modern layout. No intro, no sound, no heavy animation (subtle fade-in only).

Sections in order: Hero (name, tagline, buttons: Download Resume, GitHub, LinkedIn, Contact) -> About (photo + short bio) -> Education -> Experience -> Projects (cards: description, impact metrics, tech tags, Live and GitHub buttons) -> Skills (grouped chips) -> Contact (email, LinkedIn, GitHub, simple form).

Requirements: semantic HTML, responsive, light and fast (target Lighthouse Performance 90+), keyboard accessible, proper `<title>`, meta description, Open Graph image, JSON-LD `Person` schema. A small, unobtrusive "Try the magical version" link in the header. The Magical bundle must be **code-split** so the Professional route never downloads GSAP, Lottie, Howler or the book assets.

## 6. Global design system (Magical mode)

**Art direction:** vintage dark-academia storybook. Antique **embossed leather book** frame with **parchment pages**, torn-paper edges, pressed flowers, wax seals, tags and faint handwriting. Every chapter's artwork is a **painted plate** pasted onto the page: wrap it in the reusable `PaperPlate` component (torn-paper mask edge, faint paper grain overlay, soft drop shadow) so very different chapter styles still feel like one book.

**Book palette (default):** burgundy `#5B1A22`, antique gold `#C9A24B`, leather brown `#5A3820`, parchment `#E8D5B0`, moss green `#4A5D3A`, ink brown `#2B1B12`.

**Fonts (Google Fonts, always provide fallback stacks):** Cinzel Decorative (cover title), IM Fell English (headings and body on book pages), Cormorant Garamond (body), a handwriting font for notes (Caveat).

**Per-chapter tokens** (CSS variables on the chapter root, soft crossfade between chapters):

| Chapter | Key colors | Heading font |
|---|---|---|
| About (girl aesthetic) | blush `#F4C6D0`, cream `#FFF6EA`, lilac `#C9B6E4`, soft gold `#E6C27A` | script + rounded sans |
| Forest | sage `#A8B88F`, moss `#5E7547`, cream `#F3E9D2`, fox `#D9833B`, blossom `#E7A0A8`, lavender `#9C8AC7`, mist `#CFE0D8` | Playfair Display Italic |
| Pirate | teal `#0F4C5C`, jade `#1FA39A`, sunset `#F28C38`, gold `#D4A64A`, wood `#5A3820`, night `#0B1B33` | Pirata One |
| Wizard | midnight `#2A1B4A`, burgundy `#5B1A22`, candle `#E5B84B`, emerald `#1F7A5A`, arcane blue `#3B5BA9`, magenta `#D6336C`, teal glow `#2EC4B6` | Cinzel |
| Garden | blush `#E8A0B4`, lily `#D6537A`, wisteria `#B9A7E0`, daisy `#F6EFD9`, leaf `#5F8A4B`, golden light `#F2C879` | Playfair Display Italic |
| Resume | parchment `#E8D5B0`, ink `#2B1B12`, gold `#C9A24B` | IM Fell English |
| Contact | night `#070A18`, indigo `#1B2250`, lantern `#F5A33B`, glow `#FFD08A`, moon `#F3E9C6`, river `#12324A` | Cormorant Garamond Italic |

## 7. Magical flow

1. **Cover.** Closed leather book (default: deep burgundy and green leather with antique-gold embossing, like the cover reference; replace with my generated art when provided). Title in gold inside the central oval, rendered as real HTML text (not baked into an image). A cord-and-tassel closure holds the book shut. The two choices hang as charms: a plain brass tag **Professional Portfolio** and a glowing wax seal **Magical Portfolio** (tiny fairy imprint). Ambient touches: floating dust motes, candle glow, gilded corners, spine bands, visible page edges, ribbon bookmark. Hover on Magical makes the book glow and releases a few sparks.
2. **Audio unlock.** Clicking "Magical Portfolio" is the user gesture that unlocks audio. Audio is otherwise OFF.
3. **Loading.** A short "opening the book" loader while the magical bundle and the first assets load.
4. **Book opens** with a 3D cover swing. The fairy appears, circles the book and leaves a sparkle trail.
5. **Intro page (left page).** The illustrated character video plays here (see Section 7a). A typewriter speech bubble says: *"Hello, I'm Bhoomika Dhirde. Welcome to my world."* Captions are always visible. The right page invites the visitor to turn the page.
6. **Table of contents (next spread).** Chapter links are scattered across the page as small objects, not a plain list: a mini ship (Projects), a potion bottle (Skills), a flower (Beyond Code), a polaroid (About), an acorn or tiny tree (Journey), a rolled scroll (Resume), a lantern (Contact). Hover: chime and glow.
7. **Fairy navigation.** Clicking a TOC item sends the fairy along a curved path to it (whoosh in flight, chime on arrival). The item glows, the page turns, and the chapter opens as a full-screen world ("falling into the page"). A ribbon bookmark and a small book icon always return to the TOC (the fairy flies back).
8. **Always visible controls:** Switch to Professional, Skip intro, Mute/Unmute, Back to book.
9. **Finale.** After all seven collectibles are found, a secret last page opens with a short thank-you from Bhoomika, sparkles, and contact links.

### 7a. Intro video: where it goes and how to use it

- Files: `/public/media/intro/hello.webm` (VP9 with alpha, transparent background), `hello.mp4` (fallback), `hello-poster.webp` (first frame), `idle-loop.webm` (smiling idle loop), optional `hello.vtt` captions.
- Placement: the **left page of the first spread after the book opens**, the character standing on the page with the speech bubble beside her.
- Behavior: after the book finishes opening, play `hello` (with sound if audio is on; otherwise muted with captions). When it ends, crossfade to `idle-loop` so the character never freezes. Use `playsInline`, `preload="metadata"`, the poster image, and lazy-load.
- If the video files are missing, show the poster/static illustration with the typewriter bubble and a placeholder, and log it in `ASSETS_TODO.md`.
- Professional mode never loads this video.

## 8. Fairy system

- A single `<Fairy/>` component mounted above all pages. States: `idle` (figure-8 drift, loosely follows the cursor with eased lerp), `flying` (cubic Bezier path to a target element's bounding box), `perched` (rests by the active chapter title).
- Public API: `fairy.flyTo(target, { onArrive })`, `fairy.perch(target)`, `fairy.setOutfit(outfit)`, `fairy.reset()`.
- Visuals: Lottie or SVG sprite with flapping wings and glow. Sparkle trail with tsParticles or canvas; cap particle counts; pause when the tab is hidden.
- **Outfits per chapter** (small accessory overlays): bow (About), leaf crown (Forest), pirate hat (Pirate), wizard hat (Wizard), flower crown (Garden), quill (Resume), tiny lantern (Contact).
- Touch devices: no cursor following; use shorter, simpler flights.
- Reduced motion: replace flights with a quick fade and glow.
- Easter egg: clicking the fairy 5 times triggers a sparkle burst.

## 9. Audio system

- Howler.js manager with channels: `ambient` (one loop per chapter, crossfaded), `sfx`, `voice`. Master mute toggle always visible; remember choice. Default volume low. Lazy-load per chapter. Pause when the tab is hidden.
- Required sfx: hover chime, fairy whoosh, page turn, wax seal crack, collectible found. Per-chapter ambience as listed in the chapter sections.
- Never autoplay before the user gesture. Missing audio files must fail silently (log in `ASSETS_TODO.md`).

## 10. Chapters

For each chapter, read `/references/<chapter>/` first and match its mood. Each chapter is its own lazy-loaded module.

### Chapter 1: About Me ("The Dressing Table"), girl aesthetic
Pastel vanity desk seen from above: mirror, polaroids, washi tape, stickers, diary, perfume bottle, fairy lights. Polaroids flip to reveal facts (education, interests, what Bhoomika is looking for). The diary opens to the bio and a pink gel pen "writes" it. Transition in: the page peels like a sticker. Fairy wears a bow and sits on the mirror edge. Sound: soft lo-fi chime, pen scratch. Collectible: heart sticker.

### Chapter 2: Education and Journey ("Whispers of My Journey"), forest animals
Soft watercolor woodland. Scroll walks a winding path; time of day moves from misty morning to golden afternoon to firefly dusk. Parallax layers: distant pines, mid trees, path, swaying foreground flowers. Idle life: blinking, ear twitches, drifting butterflies. Title appears in a cream scalloped frame with a green ribbon banner.
Stops (cream speech bubble on hover/tap): **Rabbit** = 10th SSC (2020-21); **Fawn** = 12th HSC (2022-23); **Owl** = B.Tech IT at YCCE (2023-2027, CGPA 7.97); **Fox** by a small treehouse = InternPe internship (June-July 2025); **Bear** under a big oak = "What's next" with links to Projects and Contact. **Hedgehog** hides a fun fact. **Squirrel** holds the golden acorn (collectible). **Raccoon** = free slot for extra milestones (`TODO`).
Fairy: leaf crown, fireflies join her trail. Sound: birdsong -> stream -> crickets at dusk, owl hoot at the owl stop. Transition in: leaves swirl and clear.

### Chapter 3: Projects ("The Treasure Voyage"), pirate seas
A long scroll-driven voyage. Hero ship (weathered brown galleon with cream sails; add warm lantern glow for night scenes) follows a curved SVG path via GSAP ScrollTrigger + MotionPath, bobbing on the waves, sails swaying. Fairy rides the mast in a tiny pirate hat. Parallax sea from 3-4 SVG/PNG wave layers, clouds, gulls.
Time of day and depth change with scroll using color overlays on reusable layers: misty dawn harbor (title scroll unrolls) -> bright morning -> golden sunset -> **dive underwater** (teal light rays, jellyfish, shipwreck) -> moonlit night and a short storm -> warm treasure cave with a shaft of golden light.
Stops, in order: **Heaven Fashion** (colorful market island, bright bay), **RAG Chatbot** (library island at sunset, stacked books, floating pages, lighthouse lamp), **Glaucoma Detection** (underwater ruin with a giant eye-shaped stone; coral glowing in Grad-CAM red/yellow/green), **Doc-Saab** (lighthouse-hospital island at night, calm harbor), **Finale cave** (chest opens to GitHub, Resume and Contact links).
Each island: rises out of fog when the ship nears; click drops anchor and opens a weathered **treasure-map card** (screenshot, description, impact metrics, tech stack as small flags, Live Demo and GitHub buttons).
Navigation: a **top-down treasure-map mini-map** in the corner with a dotted route and an X per island (click an X to sail there); a compass shows progress; a ship's wheel returns to the book.
Optional small event: a rival ship with black-and-red sails appears once; clicking fires a cannon and shows a playful line ("Even pirates need code reviews."). Keep it small.
Storm: darker sky, bigger waves, soft thunder. **No rapid flashing**; reduced-motion users get a calm version. Sound: waves and gulls, creaking wood, muffled bubbling underwater, soft thunder, cave drips and echo, cannon, an optional soft sea-shanty-style instrumental. Collectible: a pearl.

### Chapter 4: Skills ("The Enchanted Study"), original wizard school
A candle-lit gothic study at **The Academy of Enchanted Code** (brass plate). Arched windows with stained glass containing `</>` and `{}` motifs. **Floating candles** light one by one as the visitor scrolls in. Shelves of glowing potion bottles with vintage labels, a spellbook on a lectern, a bubbling cauldron, and in the center a **glowing crystal orb on a stool** with four colored smoke trails rising from it that form creatures.
Four schools (skill groups): **Fire** (red ember dragon): Languages and core. **Earth** (emerald forest stag): Web. **Sky** (blue silver owl): AI and data. **Gold** (golden lynx): Databases and tools. Clicking a creature scrolls to its shelf.
Interactions:
1. **"Choose your quest"** filter at the start (Web app / AI project / Data and databases). Matching potions glow, the rest dim.
2. **Potions**: each skill is a bottle with an invented playful label name (e.g. Java "Elixir of Objects", Python "Moonlit Brew", MongoDB "Leafwater Tonic"). Hover: bubbling and glow. Click: parchment card showing where it was used (from `usedIn`). Show "used in N projects" dots, not percentages.
3. **Cauldron**: drag two potions in to reveal a project that used both (e.g. React + Node.js -> Doc-Saab; Python + FAISS -> RAG Chatbot).
4. **Spellbook**: Data Structures and Algorithms, and the four pillars of OOP, as invented "spells" on turning pages.
5. **Owl post**: an owl delivers a letter that links to Resume and Contact.
Fairy: tiny wizard hat; lights the candles. **Do not use any Harry Potter names, spell names, crests, hats or characters.** Sound: crackling fire, bubbling, glassy chimes, page rustle, soft ambient pad. Transition in: pages flip quickly with ink sparkles, candles ignite left to right. Collectible: an original enchanted wand.

### Chapter 5: Beyond Code / Achievements ("The Secret Garden")
Enter by walking **through a stone arch draped with wisteria**. Circular garden path around a central stone birdbath; flowerbeds are the sections. Golden sunbeams and moving leaf shadows; butterflies and bees; falling petals. **Lilies are the signature flower.** Each achievement or certificate is a lily that **opens** on hover/tap with a parchment label rising from its center; smaller interests are daisies in an inked pressed-flower style. Fairy: flower crown, waters each flower just before it blooms. Sound: birdsong, breeze, bees, trickling water, soft bell on bloom. Transition in: petals fall and the arch opens. Collectible: a glowing silver lily hidden behind the arch. Data comes from the Beyond Code array (placeholders marked `TODO`).

### Chapter 6: Resume ("The Royal Scroll")
Calm, readable, recruiter-safe. A wax-sealed scroll on a wooden desk with an ink pot and quill. Click to break the wax seal; the scroll unrolls to a clean, well-structured rendering of the resume with a prominent **Download PDF** button. No distracting motion on the text. Fairy carries a quill. Sound: wax crack, parchment rustle. Collectible: a golden quill.

### Chapter 7: Contact ("The Lantern Night")
Deep indigo night, crescent moon, stars, a calm river mirroring the lights. Lanterns rise slowly at different depths (large and soft in front, tiny and many behind); render the crowd on a canvas and keep about 30-60 interactive. Four larger lanterns carry Email, LinkedIn, GitHub and Resume.
**Contact form** is a lantern-shaped paper (name, email, message). On Send it folds, lights and floats up into the sky with a soft whoosh. Delivery via the endpoint in `.env` (`VITE_FORM_ENDPOINT`, e.g. Formspree or EmailJS), with a hidden honeypot field, client-side validation and clear success/error states. Fairy carries a tiny lantern and leaves a starlight trail. Sound: crickets, soft water, quiet piano pad. Collectible: a shooting star that crosses the sky once (click to catch).

### Finale: secret page
Appears after all 7 collectibles: heart sticker, golden acorn, pearl, wand, silver lily, golden quill, shooting star. Show found items as wax seals on the TOC page. Collectible state is kept in `localStorage` (try/catch). The finale has a short thank-you note and contact links.

## 11. Mobile and responsive behavior

- Book becomes a single-page vertical layout on small screens; chapters stack and use simplified parallax.
- Tap instead of hover (show labels on first tap). Large touch targets (44px minimum).
- Fairy flights are shorter and simpler; no cursor follow.
- Reduce layer counts and particle counts on low-powered devices; offer a "Lite effects" toggle.

## 12. Performance, accessibility and quality

- First load under about 5 MB for Magical mode; Professional mode must be far lighter. Code-split by mode and by chapter, lazy-load images and audio, WebP only, preload the next chapter's critical layers.
- Respect `prefers-reduced-motion`: no flights, parallax or particles; use simple fades.
- Full keyboard navigation (Tab/Enter/Esc), visible focus, alt text, captions for any speech, ARIA labels on icon buttons, sufficient color contrast on text over art.
- Audio off by default, always mutable. No flashing effects.
- Test on a throttled mobile profile; fix jank before moving on.
- Provide a plain static fallback if WebGL/canvas is unavailable.

## 13. Assets provided (what you will find in the project)

- `/public/docs/Bhoomika_Dhirde_Resume.pdf`
- `/public/img/portrait.webp` (photo for Professional About)
- `/public/media/intro/*` (character intro video, see 7a)
- `/public/img/<chapter>/*` (transparent layers per chapter: ship, islands, animals, potions, flowers, lanterns, etc.)
- `/public/img/projects/<project-id>/*` (screenshots for each project)
- `/public/audio/*` (ambient loops and sfx)
- `/references/<chapter>/*` (moodboards + `notes.md`; inspiration only)

Anything missing: build a placeholder and add it to `ASSETS_TODO.md`.

## 14. Optional later phase: "Ask Bhoomika" assistant

A small hand-mirror button on the intro page opens a chat that answers questions about Bhoomika's projects, using only `content.ts` as context. Implement as a serverless function (`/api/chat`) with the API key stored in a server environment variable (never in frontend code), rate limiting, and a short system prompt that restricts answers to the portfolio content. Only build this after everything else is approved.

## 15. Build phases (do ONE at a time and stop for review)

1. **Foundation + Professional mode.** Project setup, hash routing, `content.ts`, theme tokens, Professional mode complete and deployable, mode switch.
2. **Cover + book + mode choice.** Cover with title, charms, tassel, book-open animation, loader, audio unlock, mute toggle.
3. **Fairy + audio systems.** Fairy states, flight API, trail, outfits, audio manager, sfx.
4. **Intro page + TOC + navigation.** Intro video page, typewriter bubble, scattered TOC, fairy navigation, chapter transition shell, bookmark return.
5. **Projects chapter (Pirate).** Complete, including mini-map and island cards.
6. **Remaining chapters,** one per review: Forest, Wizard, Garden, About, Resume, Contact.
7. **Collectibles + finale + easter eggs.**
8. **Polish:** mobile pass, reduced-motion pass, performance and accessibility audit, SEO, deploy.
9. **Optional:** "Ask Bhoomika" assistant.

Acceptance for every phase: builds without errors or TypeScript warnings, runs on desktop and a mobile viewport, respects reduced motion, and matches the references' mood without copying them.

## 16. Start now

Read this prompt, then read `/references/` and `/public/`. Reply with: (1) a short summary of your understanding, (2) a list of any missing assets or open questions, and (3) your plan for **Phase 1 only**. Then begin Phase 1 and stop when it is done.
