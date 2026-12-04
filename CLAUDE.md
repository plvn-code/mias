# MIAS — жіноче взуття (Instagram @mias_uafashion, Telegram outlet @mias_shoes)

- Client: MIAS, women's shoes made at their own workshop in Kyiv (natural leather/suede, sizes 36–41, customisation +10%,
  production under the client's brand, pay on delivery, warranty/exchange/return). No phone/address published → orders to Direct.
  Outlet manager in Telegram: @YanaHumenchuk.
- Brief 2026-12-04: premium, white, **in the style of domino.ua**, harmonious photo cards, **the same font as domino.ua**.
- domino.ua fonts: Gill Sans Nova (paid, Monotype) + Playfair Display SemiBold. Playfair is used as is (Google Fonts);
  Gill Sans Nova is replaced by Alegreya Sans until the client licenses it — set `NEXT_PUBLIC_TYPEKIT_ID` to an
  Adobe Fonts kit containing "gill-sans-nova" and it is loaded automatically (first in `--font`, `src/app/site.css`).
  Never copy font files from domino.ua.
- Ukrainian only, port **3084** (3082 is taken by ~/Desktop/mayak), Chrome.
- **Diverges from the template**: Header.tsx (two-row domino header), Hero.tsx (boxed banner + arrows), `[lang]/page.tsx`
  (domino home), ProductView (Telegram source link), layout.tsx (fonts), scripts/brand.py (Playfair) and `HOME` in
  src/content.ts. **Do not run `~/Desktop/_ig/sync.sh mias`** — it would overwrite these files.
- Screenshots: `node ~/Desktop/_ig/cdpshot.mjs <url> <out.png> <width> [mobile=1]` (real 390-px emulation via CDP;
  the Playwright extension was disconnected on 2026-12-04).

# Client store built on the shared shop template

**Talk to the user in Russian.** The client section at the top of this file says who the client is, the languages and
the port. Read `docs/STATUS.md` first.

## How the site is put together
- Template source: `~/Desktop/_shoptpl` (white onebyone.ua style, from LAIMA/Brooklyn). Shared code is copied into a site
  with `~/Desktop/_ig/sync.sh <folder>` — it never touches the site's own files:
  `src/lib/site.ts` (facts, languages, currency, chat), `src/content.ts` (all brand copy), `scripts/catalog.py`,
  `src/data/`, `public/`, `src/app/site.css`, icons/OG image, `CLAUDE.md`, `docs/`. Fix shared bugs in the template, then sync.
- Languages: `site.langs` — first is the default (no URL prefix), the second (kz) lives under `/kz/…`.
  Texts are `{ ru, kz }`; `ru` is the **primary slot** (it holds Ukrainian on a Ukrainian site). Interface strings
  are Russian in code and go through `src/lib/ua.ts` on Ukrainian sites (`tr(lang, ru, kz, ua?)`).
- Orders: `/checkout` → `api/orders` → Telegram if `TELEGRAM_BOT_TOKEN`+`TELEGRAM_CHAT_ID`, otherwise the order text is
  sent to the brand's chat (`site.chat`: WhatsApp prefilled; Direct/Telegram/Viber — text copied, chat opened).
- Wordmark = text (`site.logoText`), or a traced PNG via `site.logo` (CSS mask).

## Commands
```bash
./scripts/restart.sh                          # build + restart preview on the port in .port
npm run lint && npx tsc --noEmit              # must stay clean
PY=~/Desktop/nudes/research/.venv/bin/python
$PY -I scripts/prep.py <name>                 # ~/Desktop/_ig/<name>.json → research/ (posts since 2026-09-01)
$PY -I scripts/fetch.py covers|<code>…        # photos → research/raw/<code>_<i>.jpg (CDN links expire in days → re-scrape)
$PY -I scripts/frames.py <code>…              # 10 frames per reel → research/raw/<code>_f0…f9.jpg
$PY -I scripts/covers.py <sheet> · rows.py <sheet> <code>…   # contact sheets → research/sheets
$PY -I scripts/build.py                       # catalog.py + raw → src/data/catalog.json + public/images/{p,ed}
$PY -I scripts/reels.py <code>[:start]…       # muted loops → public/video
$PY -I scripts/brand.py "WORD" "SUBLINE" ed1 ed2 ed3   # icon, apple-icon, OG image
```
`node_modules` → symlink to `~/Desktop/nudes/node_modules`. Raw frames are deleted after a build (low disk).

## Rules
- Only facts from the brand's Instagram (bio, captions, highlights). No invented prices, sizes, addresses, history.
- Cards are 2:3 (`RATIO` in catalog.py); avoid frames with two people or items on hangers when a worn shot exists.
- Never put state-driven classes on a `[data-reveal]` element. Check 390 px and 1440 px (and the second language).
