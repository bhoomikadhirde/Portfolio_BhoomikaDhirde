# Bhoomika Rajesh Dhirde: portfolio

A two-mode portfolio:

- **Professional** (`#/pro`): a fast, plain, recruiter-friendly page.
- **Magical** (`#/magic`): an illustrated storybook with seven chapters, a guiding fairy, generated sound, seven hidden keepsakes and a secret last page.

Built with Vite, React and TypeScript. All art and sound are drawn or generated in code; there are no runtime dependencies besides React.

## Run it locally

Needs Node.js 22.12 or newer.

```sh
npm install
npm run dev        # http://localhost:5173
```

Other scripts:

```sh
npm run build      # type-check and build into dist/
npm run preview    # serve the built site at http://localhost:4173
npm run lint
```

## Edit the words

All text lives in `src/data/content.ts`. Entries marked `todo: true` or `TODO` are placeholders; they show a friendly "coming soon" until filled in. `ASSETS_TODO.md` lists everything still to write or provide.

## Contact form

Both contact forms (Professional and the Lantern Night chapter) email messages to bhoomikadhirde@gmail.com through [Web3Forms](https://web3forms.com), free.

- The access key is in `VITE_WEB3FORMS_KEY`: in `.env` for local testing (already set up), and in Vercel's Environment Variables for the live site. The key is meant to be public, so this is safe.
- Messages arrive from `notify@web3forms.com` with the subject "Portfolio message from [name]", and **Reply** answers the visitor.
- If they don't show up in Primary, look in Gmail's **Promotions**, **Updates** and **Spam**. Move one to Primary (and mark it "Not spam") so later ones land there. Every message is also saved in your Web3Forms dashboard.

Without a key, the forms ask visitors to email directly.

## Settings (environment variables)

Only `VITE_WEB3FORMS_KEY` is needed. Copy `.env.example` to `.env` for local use. Never commit `.env`.

| Variable | Needed? | What it does |
|---|---|---|
| `VITE_WEB3FORMS_KEY` | To receive messages | Your Web3Forms access key (see Contact form above). |
| `VITE_FORM_ENDPOINT` | Optional | Instead of Web3Forms: any endpoint that accepts a JSON POST, e.g. a Formspree form URL. |
| `VITE_SITE_URL` | Optional | The site's public address, e.g. `https://bhoomikadhirde.com`. Used for link previews, the canonical link and `sitemap.xml`. On Vercel it can stay empty: the project's production domain is used automatically. |

## Deploy to Vercel

The project is ready to deploy as is (`vercel.json` sets the build, caching and security headers).

1. Put the project in a GitHub repository (`.gitignore` already keeps `.env`, `node_modules`, `dist` and the reference images out).
2. On [vercel.com](https://vercel.com), choose **Add New → Project** and import the repository. Vercel detects Vite; keep the defaults.
3. Under **Settings → Environment Variables**, add `VITE_WEB3FORMS_KEY` with your key from `.env` (and `VITE_SITE_URL` if you use your own domain).
4. Deploy. Later changes deploy automatically when you push.

After the first deploy:

- Send yourself a test message through each contact form. On Web3Forms, change the form's website from `localhost` to the live address.
- Paste the site link into a LinkedIn post box or a WhatsApp chat to check the preview card (`public/og-image.jpg`).
- Optional: add the site in Google Search Console and submit `/sitemap.xml`.

## Project map

- `src/modes/professional/`: the Professional page.
- `src/modes/magical/`: the book (cover handoff, intro, contents, chapter shell, keepsake seals).
- `src/chapters/<name>/`: one lazy-loaded folder per chapter (about, forest, pirate, wizard, garden, resume, contact, finale).
- `src/components/`: shared pieces (book, fairy, audio, icons).
- `src/data/content.ts`: every word on the site.
- `public/`: resume PDF, portrait, project images, intro video, link-preview image and icons.
- `ASSETS.md`: where every asset came from and its licence. `ASSETS_TODO.md`: what is still missing.
