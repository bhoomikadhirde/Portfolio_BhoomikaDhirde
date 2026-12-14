# Missing assets

Placeholders are in place for everything below; the site builds and works without them.
Drop the real file at the listed path and it will be picked up automatically unless noted.

## References

- Saved in Phase 2 with a `notes.md` per chapter: cover, forest, pirate, wizard, garden, contact.
- `references/about/`, `references/resume/`, `references/finale/`: creative direction written (no images); each `notes.md` has prompts for moodboards or final art.

## Needed now (Professional mode, Phase 1)

| File | Used for | Current placeholder |
|---|---|---|
| Optional: Grad-CAM heatmap image for Glaucoma Detection | Project card / underwater island | The dashboard screenshot is used now |

## Content still to write (`src/data/content.ts`, marked `todo: true` / `TODO`)

- About: bio (a draft from the resume facts is shown now; please review), hobbies, 3-5 fun facts, "what I'm looking for" (draft shown now).
- Glaucoma Detection: repository URL (shows "Repository coming soon").
- Beyond Code: certificates, hackathons, workshops, hobbies (not shown in Professional mode).
- Skills `usedIn`: inferred from each project's stack; please confirm.

## Config

- Contact form: connected through Web3Forms (key in `.env`). When deploying, add `VITE_WEB3FORMS_KEY` in Vercel and change the form's website on Web3Forms from `localhost` to the live address (see README).
- Site address: on Vercel the production domain is filled in automatically at build time; set `VITE_SITE_URL` only when you add your own domain (see README).

## Cover (Phase 2)

- Optional: generated cover art (prompt in `references/cover/notes.md`). The CSS/SVG cover is complete and can stay; generated art would replace only the leather and ornament layers, keeping the HTML title and charms.

## Later phases

- Intro video: done in Phase 4. It plays in a painted arched plate on the first page, then fades back to the poster. Optional extras: `public/media/intro/hello.vtt` captions (for now the typewriter bubble is the caption) and an idle loop (for now the poster gently "breathes").
- Please confirm the bubble text matches what the video says: `book.greeting` in `src/data/content.ts` (currently "Hello, I'm Bhoomika Dhirde. Welcome to my world.").
- Chapters: all seven chapters and the finale are built (Phases 5-7).
- Chapter 2 (Journey walk): complete with original SVG art drawn in code; no files needed. Optional upgrade: painted watercolour animals and backgrounds generated from the prompts in `references/forest/notes.md` could replace the SVGs later.
- Chapter 2 text still to come from Bhoomika: fun facts for the hedgehog (`about.funFacts`; until then it shares facts from her projects) and extra milestones for the raccoon (`extraMilestones`; until then it says the spot is saved). The golden acorn counts as a keepsake (saved in the browser).
- Chapter 3 (Projects voyage): complete with original SVG art drawn in code; no files needed. Optional upgrade: painted layers (hero ship, rival ship, four islands, cave, chest) generated from the prompts in `references/pirate/notes.md` could replace the SVGs later. The optional sea-shanty instrumental was left out (the generated sea ambience plays instead).
- The pearl in the clam (Chapter 3) counts as a keepsake (saved in the browser).
- Chapter 4 (Skills study): complete with original SVG art drawn in code; it uses the Cinzel and IM Fell English fonts already loaded, so no new files. Optional upgrade: painted study backgrounds, creatures and potions generated from the prompts in `references/wizard/notes.md` could replace the SVGs later.
- Chapter 4 data to confirm with Bhoomika: each skill's `usedIn` list in `src/data/content.ts` drives the "used in N projects" line on each potion card, the quest filter and the cauldron brews. Six skills (Java, C, SQL, MySQL, MongoDB, VS Code) are not linked to any project yet, so their cards say "In my toolkit; not in a featured project yet" and they never brew a match.
- The wand by the spellbook (Chapter 4) counts as a keepsake (saved in the browser).
- Chapter 7 (Contact, the Lantern Night): built with original art drawn in code; no files needed. The lantern form emails messages through Web3Forms like the Professional form.
- The shooting star (Chapter 7) counts as a keepsake (saved in the browser).
- Chapter 6 (Resume, the Royal Scroll): complete with original SVG and CSS art drawn in code; no files needed. The scroll shows the resume built from `src/data/content.ts` (never the phone number), and its Download PDF buttons serve `public/docs/BRD_Resume.pdf`. Optional upgrade: painted props from the prompts in `references/resume/notes.md`.
- The golden quill behind the books (Chapter 6) counts as a keepsake (saved in the browser).
- Chapter 1 (About, the Dressing Table): complete with original SVG and CSS art drawn in code; no files needed. Optional upgrade: painted props from the prompts in `references/about/notes.md`.
- Chapter 1 text still to come from Bhoomika: hobbies and fun facts in `about` (`src/data/content.ts`). Until then the desk shows one "coming soon" polaroid for each. Every real fun fact gets its own polaroid automatically. The bio and "what I'm looking for" are drafts from the resume: please review.
- The heart sticker under the "What's next" polaroid (Chapter 1) counts as a keepsake (saved in the browser).
- Chapter 5 (Beyond Code garden): complete with original SVG and CSS art drawn in code; no files needed. Optional upgrade: painted lilies (closed, half-open, open), daisies, wisteria, arch and birdbath generated from the prompts in `references/garden/notes.md` could replace the SVGs later.
- Chapter 5 text still to come from Bhoomika: the `beyondCode` entries in `src/data/content.ts` (certificates, awards, hackathons, workshops, hobbies). All four are TODO placeholders, so each flower says "budding here, check back soon". Every new entry plants a flower automatically: lilies for achievements, certificates, hackathons and workshops, daisies for hobbies. Optional per entry: a date and a link.
- The silver lily behind the arch (Chapter 5) counts as a keepsake (saved in the browser).
- Optional: painted `/public/img/<chapter>/` art layers could replace the drawn-in-code art in any chapter; prompts are in each `references/<chapter>/notes.md`.
- Audio: none needed. All effects and chapter ambience are generated in code (see ASSETS.md). Optional: recorded loops could replace any scene later.
- Phase 7 (keepsakes and finale): built with original art drawn in code; no files needed. The finale letter is placeholder text (`finale.letter` in `src/data/content.ts`, marked TODO): Bhoomika's own thank-you words are still to come.
