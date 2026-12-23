# Vela design reference: version 2 (light)

This file describes the design of Vela version 2 (live at https://velaie-v2.web.app and https://technoverse.ie/demo/vela/v2/). Use it as the starting point for the dashboard, so the product and the landing page look like one brand.

All values come from the version 2 code: `src/styles/v2.css`, `src/components/v2/*.astro` and `src/data/channels.ts`. A few things a dashboard needs (form fields, tables, warning colours) don't exist on the landing page. They're in their own section and marked **New for the dashboard**, built from the same values.

---

## 1. The feel in one paragraph

Bright, soft and friendly, but tidy. A near-white lilac page, white rounded cards with a soft violet-tinted shadow, very bold headings with tight letter spacing, and colour used in small, confident doses: a violet-to-orange gradient for the important words and the main button, and one clear colour per topic. Light comes from behind the product (a blurred gradient glow), never from blobs at the top of the page. Everything is rounded: pills for controls, 24 px corners for cards.

**Rules carried over from the site**

- No grid patterns and no animated backgrounds.
- No colour blobs at the top or behind the header.
- Gradient text only for a short highlighted phrase, never whole paragraphs.
- UK English in all text ("colour", "organisation").
- Text is never smaller than 11 px.
- Every tap target is at least 44 × 44 px.

---

## 2. Colours

### 2.1 Base (neutrals)

| Token | Value | Use |
|---|---|---|
| `--paper` | `#f7f6fc` | Page background. Also the browser `theme-color`. |
| `--card` | `#ffffff` | Cards, panels, inputs, the header when scrolled |
| `--ink` | `#15132b` | Headings, main text, dark "active" fills (selected nav link, selected chip) |
| `--ink-2` | `#474562` | Body text, card descriptions, secondary labels |
| `--ink-3` | `#6b6987` | Meta text, captions, small labels, placeholders |
| `--line` | `rgb(21 19 43 / 0.09)` | 1 px borders on every white surface, dividers |
| `--hair` | `rgb(21 19 43 / 0.08)` | Very faint tracks (e.g. the back-to-top ring) |

Light fills used inside cards:

| Value | Use |
|---|---|
| `#faf8ff` | Bottom of a soft white-to-lilac panel gradient (`linear-gradient(180deg, #fff, #faf8ff)`) |
| `#f6f5fb` | Preview frames, empty states |
| `#f3f1fb` | Assistant reply bubble, "not started" steps |
| `#f1edff` | Violet tint behind tags ("Hosted") |
| `#ecebf5` | Progress tracks, ring track, plain number badges |
| `#dcdae8` | Placeholder lines (skeleton bars) |
| `rgb(109 74 255 / 0.05)` | Row hover |
| `rgb(109 74 255 / 0.07–0.09)` | Nav link hover, soft violet buttons, "Example" tags |

### 2.2 Brand accents

| Token | Value | Use |
|---|---|---|
| `--violet` | `#6d4aff` | Main accent: links on hover, focus ring, icons, arrows, selection |
| `--violet-deep` | `#5434e8` | Violet text on violet tints (tags, soft buttons) |
| `--pink` | `#e8479b` | Accent (assistant, warm highlights) |
| `--orange` | `#ff7d45` | Accent (avatar lessons, warm glows) |
| `--sky` | `#2bb8f0` | Accent (pathways, cool glows) |
| `--mint` | `#19c39a` | Accent (progress, success graphics) |
| `--sun` | `#ffc23d` | Accent (challenges, first place) |

Bright accents (`orange`, `sky`, `mint`, `sun`) are for **fills, dots, icons and glows only**. They're too light for text on white (see 2.7).

### 2.3 Gradients

| Token | Value | Use |
|---|---|---|
| `--grad` | `linear-gradient(115deg, #6d4aff 0%, #b84cf6 42%, #ff6a7a 74%, #ff9a3d 100%)` | Highlighted words in headings, small dots, progress fills, the header's scroll bar, the border of the featured card |
| `--grad-solid` | `linear-gradient(115deg, #5b37f0 0%, #a033dc 52%, #d42f74 100%)` | **Surfaces that carry white text:** main button, closing call-to-action band, "promise" card, step numbers, the user's chat bubble |
| `--grad-cool` | `linear-gradient(120deg, #6d4aff 0%, #2bb8f0 100%)` | Defined but not used on the page yet. Good for "info" or "learning" visuals. |
| Success gradient | `linear-gradient(135deg, #19c39a, #2bb8f0)` | "Quiz ready" icon square, dashboard bars |
| Gold | `linear-gradient(135deg, #ffd34d, #ff9a3d)` | First place medal |
| Gold row | `linear-gradient(90deg, #fff4d6, #fff)` | Highlighted first row in a leaderboard |
| Progress line | `linear-gradient(90deg, #6d4aff, #ff6a7a)` | The line joining the five steps |

The main button's gradient is `background-size: 160% 100%` and slides to `background-position: 100% 0` on hover.

### 2.4 Topic colours

Each use case has its own colour. It's carried everywhere that topic appears: its dot, icon square, card tint, lesson label and the ring around its thumbnail. `on` is the text colour to use on top of it.

| Topic | Colour | Text on it |
|---|---|---|
| Employee onboarding | `#ff7a1a` | `#0d0f1f` (dark) |
| Policies and compliance | `#4326e0` | `#ffffff` |
| Operational training | `#097a6c` | `#ffffff` |
| Product knowledge | `#d1236f` | `#ffffff` |
| Customer education | `#1769e0` | `#ffffff` |
| Continuous development | `#ffc83d` | `#0d0f1f` (dark) |

How a topic colour is used:

- **Tinted card:** `linear-gradient(155deg, #fff 35%, color-mix(in srgb, <topic> 16%, #fff))`
- **Icon square:** filled with the topic colour, with shadow `0 10px 22px -10px <topic>`
- **Card hover glow:** `0 30px 60px -28px color-mix(in srgb, <topic> 70%, transparent)`
- **Top bar of a card:** 4 px, `linear-gradient(90deg, <topic>, color-mix(in srgb, <topic> 30%, #fff))`

### 2.5 Feature colours (the six feature cards)

| Feature | Colour |
|---|---|
| Avatar-led training | `#ff7d45` |
| Interactive quizzes | `#6d4aff` |
| AI learning assistant | `#e8479b` |
| Progress and reporting | `#19c39a` |
| Learning pathways | `#2bb8f0` |
| Challenges and leaderboards | `#ffb020` |

The "one document in, three things out" section uses deeper versions for white text: Lesson `#e85d1f`, Quiz `#6d4aff`, Assistant `#d6337f`. Document icon blue: `#2b6be8`.

### 2.6 Status colours

| Meaning | Colour | Background | Border | Where on the site |
|---|---|---|---|---|
| Live / playing | `#f0445a` (`--air`) | none (dot with halo) | | "Live lesson", "Playing" |
| Next / info | `#0b84b5` (`--cue-text`), dot `#2bb8f0` | | | "Up next" |
| Ready / success | `#0d8a63` (`--ready-text`), dot `#17b07f` | `#dff7ee` | | "Ready", ✓ badges |
| Correct answer | `#0b6b4c` | `#e5faf2` | `#5fcfa8` | Quiz right answer |
| Problem | `#d23a50` | `#ffe9ec` | | ✕ badges |
| Wrong answer | `#b02a41` | `#ffeef0` | `#f3a5b0` | Quiz wrong answer |

**Status dot:** an 8 px dot in `currentColor` with a 3 px halo, `box-shadow: 0 0 0 3px color-mix(in srgb, currentColor 18%, transparent)`, followed by a 12 px bold label in the same colour.

### 2.7 Contrast (checked)

WCAG asks for 4.5:1 for normal text, and 3:1 for large text, icons and chart lines.

| Colour | On white | On `--paper` | Safe for |
|---|---|---|---|
| `--ink` `#15132b` | 18.1 | 16.9 | Any text |
| `--ink-2` `#474562` | 9.2 | 8.5 | Any text |
| `--ink-3` `#6b6987` | 5.3 | 4.9 | Any text, including small |
| `--violet` `#6d4aff` | 5.2 | 4.8 | Text, icons |
| `--violet-deep` `#5434e8` | 6.9 | 6.4 | Text on violet tints |
| `#0b6b4c` / `#b02a41` | 6.5 / 6.5 | 6.1 / 6.0 | Small success / error text |
| `#0d8a63` / `#d23a50` | 4.4 / 4.7 | 4.0 / 4.4 | Bold labels and icons only, not small body text |
| `#0b84b5` (`--cue-text`) | 4.2 | 3.9 | Bold labels and icons only |
| `--pink` `#e8479b` | 3.6 | 3.4 | Large text, icons, fills |
| `orange`, `sky`, `mint`, `sun` | 1.6–2.5 | | **Fills and dots only, never text or thin lines** |

White text on `--grad-solid` passes at every stop (4.7–6.5). White text on `--grad` does **not** pass on its pink and orange end, which is why surfaces with text use `--grad-solid`.

---

## 3. Typography

### 3.1 Font

- **Plus Jakarta Sans** (variable, weights 200–800), installed from `@fontsource-variable/plus-jakarta-sans`.
- Stack: `'Plus Jakarta Sans Variable', 'Plus Jakarta Sans', system-ui, sans-serif`.
- The logo's "Vela" wordmark is Poppins 500, but that's part of the logo artwork, not the interface font.
- Numbers in stats, timers and tables: `font-variant-numeric: tabular-nums`.

### 3.2 Weights

| Weight | Use |
|---|---|
| 400 | Body text |
| 500 | Quiet meta inside rows (e.g. team name in a leaderboard) |
| 600 | Navigation, list items, chips, row text |
| 700 | Buttons, labels, tags, small headings in lists |
| 750 | Card and step titles (`.heavy`, with `letter-spacing: -0.02em`) |
| 800 | Page and section headings, big numbers, card titles in grids |

### 3.3 Scale

Sizes as they appear on a 14-inch laptop and on phones. Headings get **tighter** as they get bigger.

| Role | Size | Weight | Line height | Letter spacing | Colour |
|---|---|---|---|---|---|
| Page hero heading | 32–54 px on phones and tablets, about 56 px on a laptop. CSS: `clamp(2rem, 10.2vw, 3.4rem)`, from 1024 px `min(3.9rem, 4.6vw)` | 800 | 1.04–1.05 | -0.045em | ink |
| Closing call-to-action heading | `clamp(1.95rem, 1.2rem + 3.2vw, 4rem)` | 800 | 1.04 | -0.045em | white |
| Section heading (`.h2`) | 30–50 px: `clamp(1.9rem, 1.35rem + 2.4vw, 3.5rem)` | 800 | 1.05 | -0.035em | ink |
| Large card heading | 26–38 px | 800 | 1.1 | -0.035em | ink |
| Statement on a gradient card | `clamp(1.35rem, 2.2vw, 1.9rem)` | 800 | 1.2 | -0.03em | white |
| Card title | 20–21 px | 800 | | -0.02em | ink |
| Sub-card title | 16.5–18 px | 750 | 1.3 | -0.01em | ink |
| Lede (intro paragraph) | 17 px (16 px on phones) | 400 | 1.65 (1.55) | | ink-2 |
| Body / card text | 15–15.5 px | 400 | 1.55–1.6 | | ink-2 |
| Button | 15.5 px | 700 | | | |
| Nav link, row text | 14–14.5 px | 600 | | | ink-2 |
| Small text, captions | 13–13.5 px | 400–600 | 1.35–1.45 | | ink-3 |
| Micro label, tag, status | 11–12.5 px | 700 | | 0.04em on status labels | ink-3 or status colour |
| Big number (stat) | 19–26 px on the site (use 28–36 px for dashboard KPIs) | 800 | 0.9–1.1 | -0.02 to -0.03em | ink or accent |

Headings and short headings use `text-wrap: balance`.

**Highlighted words:** wrap a short phrase in `.chyron`:

```css
background: var(--grad);
-webkit-background-clip: text;
background-clip: text;
color: transparent;
```

### 3.4 Laptop scaling (optional)

On screens 1024 px and wider, the site scales everything with the screen so a 13-inch laptop sees the same layout as a 14-inch one:

```css
:root { --px: 1px; }
@media (min-width: 1024px) {
  html { font-size: clamp(10.8px, min(1vw, 1.8vh), 16px); }
  :root { --px: min(1px, 1rem / 13.88); }
}
```

Text is written as `calc(15 * var(--px))`: 15 px on a 14-inch laptop, slightly smaller on smaller laptops, never under 11 px (`max(11px, 12 * var(--px))`). Spacing is in `rem`.

**For a dashboard,** people need dense, steady layouts, so this scaling is optional. If you skip it, use the px sizes in the table above and normal `16px` rem.

---

## 4. Layout and spacing

| Item | Value |
|---|---|
| Content width | `max-width: 82rem` (about 1180 px), centred. Narrow blocks use 64rem. |
| Side padding | 1.25rem on phones, 2rem from 640 px |
| Header height | 4.5rem |
| Section padding (top and bottom) | `clamp(3.25rem, 8vw, 7rem)` |
| Grid | 12 columns on laptops (`lg:grid-cols-12`), with gaps of 2–3rem. Typical split: heading 5 or 7 columns, content 7 or 5. |
| Card grids | 1 column on phones, 2 from 768 px, 3 from 1024 px. Gap 1rem. |
| Card padding | `clamp(1.2rem, 2.4vw, 1.5rem)`; larger cards 1.6–1.8rem |
| Gap between title and text in a card | 0.5rem |
| Gaps in lists of rows | 0.25–0.7rem |

**Spacing steps used** (rem): 0.25, 0.35, 0.45, 0.6, 0.8, 0.9, 1, 1.2, 1.5, 1.8, 2.5, 3, 7.

**Breakpoints:** 480, 640, 768, 1024 px (plus a short-screen check at `max-height: 520px` for phones held sideways).

**Phones:** long rows of cards become a sideways swipe row (cards 84% wide, snap to start) with a thin gradient progress bar and round previous/next buttons underneath.

---

## 5. Shape, borders and shadows

### 5.1 Corner radius

| Radius | Use |
|---|---|
| `999px` | Buttons, nav, tags, chips, tabs, progress bars, segmented controls |
| 2rem | Closing call-to-action band |
| 1.75rem | Big product frames (hero screen, app preview, "why" band) |
| 1.6rem | Plan cards |
| **1.5rem** (`--r`) | **Standard card**, tiles, statement card |
| 1.1rem | Images inside cards, comparison rows |
| 1rem | Floating chips, small cards, chat bubbles, preview frames |
| 0.8–0.9rem | Answer options, playlist rows, icon squares, captions |
| 0.7rem | Thumbnails, small icon squares, step pills, leaderboard rows |
| 0.5–0.6rem | Tiny icons, logo mark |

Chat bubbles use one smaller corner on the speaker's side: `1rem 1rem 0.3rem 1rem` (user, right) and `1rem 1rem 1rem 0.3rem` (assistant, left).

### 5.2 Borders

- Every white surface has `1px solid var(--line)`.
- The **featured** card gets a 2 px gradient border: an outer box with `padding: 2px; background: var(--grad)` and an inner white box with radius `calc(1.6rem - 2px)`.
- A selected item gets a coloured ring instead of a border: `box-shadow: 0 0 0 1.5px <colour>, 0 10px 24px -12px <colour>`.

### 5.3 Shadows

Shadows are tinted violet, never plain grey or black.

| Token | Value | Use |
|---|---|---|
| `--shadow` | `0 1px 2px rgb(21 19 43 / 0.04), 0 18px 44px -18px rgb(76 48 190 / 0.28)` | Resting cards, buttons, pills, nav |
| `--shadow-lg` | `0 2px 4px rgb(21 19 43 / 0.04), 0 40px 80px -30px rgb(76 48 190 / 0.42)` | Hovered or raised cards, floating chips, big frames, dropdowns |
| Main button | `0 12px 28px -10px rgb(140 60 230 / 0.6), inset 0 1px 0 rgb(255 255 255 / 0.3)` | Gradient buttons (hover: `0 18px 34px -12px … / 0.7`) |
| Gradient surface | `0 24px 50px -22px rgb(150 60 230 / 0.7)` | Statement card, closing band (`0 40px 80px -40px … / 0.8`) |
| Coloured element | `0 8px 18px -8px <colour>` | Icon squares, the current step, coloured buttons |

---

## 6. Backgrounds and light

- **Page:** flat `--paper` (`#f7f6fc`).
- **Section washes:** soft round patches of colour at 10–16% strength that fade out before the edges, so sections run into each other with no visible seams. Example (hero):

  ```css
  background:
    radial-gradient(42% 48% at 78% 52%, rgb(184 76 246 / 0.16), transparent 70%),
    radial-gradient(30% 40% at 96% 88%, rgb(255 125 69 / 0.12), transparent 70%),
    radial-gradient(34% 44% at 6% 78%, rgb(43 184 240 / 0.11), transparent 70%),
    var(--paper);
  ```

  The site has nine of these (`.wash-hero`, `.wash-a` … `.wash-h`) in `src/styles/v2.css`. Each uses one to three accent colours at the side or bottom, never at the top.
- **Glow behind the product:** an element behind the main card with `background: var(--grad); filter: blur(70px); opacity: 0.38; border-radius: 50%`.
- **Glass header:** `rgb(247 246 252 / 0.78)` with `backdrop-filter: blur(16px) saturate(160%)`. Once the page scrolls it becomes `rgb(255 255 255 / 0.82)` with a 1 px `--line` bottom border.
- **Soft panels:** `linear-gradient(120deg, #f1edff, #e6f7fe 55%, #fdeef4)` (lilac to sky to pink) for a feature band; `linear-gradient(160deg, #e6f7fe, #f1edff)` for device previews.
- **Decorative rings on gradient surfaces:** large circles with only a thick translucent white border (`border: 2–3.5rem solid rgb(255 255 255 / 0.08–0.12)`), partly off the edge.

**For a dashboard:** keep the flat `--paper` background on working screens. Use one wash at most, on a welcome or empty screen.

---

## 7. Components

### 7.1 Buttons

All buttons are pills: `min-height: 3.1rem` (at least 44 px), `padding: 0 1.5rem`, `border-radius: 999px`, 15.5 px, weight 700, `gap: 0.6rem` between text and icon.

| Type | Look | Hover |
|---|---|---|
| **Primary** (`.btn-air`) | `--grad-solid`, white text, main button shadow | Gradient slides, lifts 2 px, shadow grows |
| **Secondary** (`.btn-line`) | White, ink text, `--line` border, `--shadow` | Lifts 2 px, border `rgb(109 74 255 / 0.35)` |
| **Soft** (e.g. Pause) | `rgb(109 74 255 / 0.08)`, `--violet-deep` text, 44 px tall | Background `0.14` |
| **On a gradient surface** | White fill and ink text (primary); or a `rgb(255 255 255 / 0.6)` border with white text (secondary) | Lift 2 px; outline button gets `rgb(255 255 255 / 0.14)` fill |
| **Text link with arrow** | 14.5 px, 700, ink, arrow icon | Arrow moves 4 px right |

- Arrow icons inside buttons are 16 px and move 3 px right on hover.
- When pressed, the button drops back to its place.

### 7.2 Header and navigation

- The links sit inside a white pill: `padding: 0.3rem`, `--line` border, `--shadow`.
- Each link: 40 px tall, `padding: 0 1rem`, 14.5 px, 600, `--ink-2`.
  - Hover: violet 7% fill.
  - **Current: filled `--ink` with white text.**
- Under 1024 px: a round 46 px menu button opens a white panel that drops down (rounded bottom corners 1.5rem, darkened page behind it).
- A 3 px `--grad` bar along the header's bottom edge shows how far you've scrolled.

### 7.3 Cards

- **Standard card** (`.panel`): white, 1 px `--line`, radius 1.5rem, `--shadow`.
- **Feature card:**
  - A 4 px colour bar across the top in the card's colour.
  - Hover: lifts 4 px and gets `--shadow-lg`.
  - On mouse hover, a soft circle of the card's colour (20%) follows the pointer (`.lit`).
- **Tinted topic card:** white fading to 16% of the topic colour towards the bottom-right, with a numbered icon square ("01") in the topic colour. Hover: lifts 5 px with a coloured glow.
- **Statement card:** `--grad-solid`, white 800-weight text, a decorative ring in the corner.
- **Featured card:** 2 px gradient border, its tag filled with `--grad-solid`.

### 7.4 Pills, tags and chips

- **Pill label:**
  - White, `--line` border, `--shadow`.
  - 13 px, 600, `--ink-2`, `padding: 0.35rem 0.8rem`.
  - Optional 8 px gradient dot.
- **Tag:** `padding: 0.25rem 0.7rem`, radius 999px, `#f1edff` background, `--violet-deep` text, 12.5 px, 700.
- **"Example" tag:** `rgb(109 74 255 / 0.09)` background, 11 px, 700.
- **Floating chip:**
  - White 92% with 10 px blur, 1 px `--line`, radius 1rem, `--shadow-lg`.
  - A 2.1rem icon square on the left (success gradient or `--grad`).
  - Bold title and a grey line under it.
  - Bobs 8 px up and down over 6 s.
- **Filter chip / topic link:** white pill, `--line` border, 14 px, 600, `padding: 0.55rem 1rem`, a 10 px dot in the topic colour. Hover: violet 40% border.

### 7.5 Lists and rows

- **Playlist row:**
  - 0.9rem radius, a 2.4–2.8rem rounded thumbnail ringed in its topic colour (`0 0 0 2px #fff, 0 0 0 3.5px <topic>`).
  - Title 12.5–13.5 px, 700; topic 12 px, `--ink-3`.
  - Hover: violet 5% fill.
  - **Selected:** white fill, coloured ring and soft coloured shadow, plus a 3 px progress line along the bottom.
- **Comparison row:**
  - White, `--line`, radius 1.1rem, `--shadow`, padding 1rem 1.2rem.
  - Columns `1fr 1.6rem 1.3fr`: a red ✕ badge with the problem (700), a violet →, then a green ✓ badge with the answer (`--ink-2`).
  - Hover: slides 4 px right.
- **Check list:** 15 px, 600, each item led by a 1.35rem round badge (`#dff7ee` background, `#0d8a63` tick), with a `--line` divider above the list.
- **Numbered points:** white rows, radius 0.8rem, `--line`, each with a 1.4rem round number filled in the topic colour.

### 7.6 Interactive pieces

- **Answer options (quiz):**
  - Full-width rows, at least 44 px tall, radius 0.8rem, white, `--line`, 600.
  - Hover: violet 45% border.
  - Right: green fill, border and text from 2.6, ✓ on the right, a small pop.
  - Wrong: red fill, border and text from 2.6, ✕, a small side-to-side shake.
  - A grey status line below says "Pick an answer", "Correct…" or "Not quite. Have another go."
- **Chat:**
  - User bubble on the right: `--grad-solid`, white, 600.
  - Assistant bubble on the left: `#f3f1fb`, with its source underneath in 12 px `--ink-3`.
  - Example questions sit in a row of equal pill buttons; the chosen one is filled `--ink`.
- **Segmented tabs:**
  - A white pill holder (`padding: 0.3rem`, `--line` border) with equal pill tabs inside, 44 px, 14 px, 700, `--ink-2`.
  - The selected tab is filled with its colour, with white text.
- **Colour swatches:**
  - 44 px tap area around a 1.75rem circle.
  - Hover grows it 10%.
  - Selected: `0 0 0 3px #fff, 0 0 0 5px <colour>`.
  - A "Your colour" pill holds a round colour picker.

### 7.7 Progress and data

- **Progress bar:** 0.5rem tall, radius 999px, track `#ecebf5`, fill in the brand or topic colour (or `--grad`).
- **Progress ring:**
  - 5.2rem circle: `conic-gradient(<colour> <p>%, #ecebf5 0)` with a white inner circle (inset 0.55rem).
  - Centre number 19 px, 800.
  - A label beside it in 13.5 px `--ink-3`.
- **Pathway steps:** a row of rounded boxes (0.7rem radius, 12 px, 600).
  - Not started: `#f3f1fb` and `--ink-3`.
  - Done: 18% of the colour.
  - **Current: filled with the colour, white text and a coloured shadow.**
- **Leaderboard:**
  - Rows on a grid `1.6rem 1fr auto auto`, radius 0.7rem.
  - Number badge is a 1.5rem circle (`#ecebf5`; first place gold gradient with white text).
  - Name 600, team 500 in `--ink-3`, points 800 in tabular figures.
  - First row has the gold row background.
- **Bar chart (preview):** bars with rounded tops (`0.3rem 0.3rem 0 0`), success gradient (`#19c39a → #2bb8f0`), big number beside it in `#0d9a73`, 800.
- **Step numbers:** 2.1rem circles in `--grad-solid` with white 14 px, 800 numbers, joined by a 3 px line that fills with the progress gradient.

### 7.8 Media

- Video and images: `object-fit: cover`, faces positioned at `50% 20%`, radius 1.1rem inside cards and 1.75rem for the hero frame.
- A dark fade on the lower half (`linear-gradient(180deg, transparent, rgb(15 10 40 / 0.6))`) keeps white captions readable.
- **Overlays on media:**
  - Live badge: white 88% pill with blur.
  - Topic label: pill in the topic colour.
  - Timer: `rgb(15 10 40 / 0.5)` pill.
  - Captions: white 92% with blur, radius 0.8rem.

### 7.9 Icons

- Simple line icons drawn inline as SVG on a 16 × 16 (or 24 × 24) box.
- `stroke="currentColor"`, `stroke-width` 1.6–2, round caps and joins, no fill (except solid play triangles).
- Usually 16 px inside buttons and 18 px on round icon buttons.
- **Icon squares** (letters or symbols in a coloured rounded square, like "AI", "?", "▶", "01"): 1.7–2.7rem, radius 0.5–0.9rem, weight 800, white or `on` text.

### 7.10 Logo and mascot

- **Logo** (`src/components/Logo.astro`, `tone="light"`):
  - Left sail `#6b4cf0 → #4a33d6`.
  - Right sail `#0fb8d8 → #3a62e8`.
  - Wordmark "Vela" in `#3b4fd8`, Poppins 500.
  - 32 px tall on phones, 36 px from 640 px.
  - Show the brand as "Vela" alone.
- **Vee the mascot:**
  - Hull white to `#c6bbff`.
  - Sails `#9178ff`/`#4a33d6` and `#1fd3ea`/`#3a62e8`.
  - Eyes and outline `#1c1446`, cheeks `#ff8fb8`, tongue `#ff7aa8`.
  - In version 2 it wears a headset with a red "on air" light (`#ff5a4e`).
  - Its speech bubble uses `#15132b` text with `#6a54f2` accents.

---

## 8. Motion

| Item | Value |
|---|---|
| Main easing | `cubic-bezier(0.22, 1, 0.36, 1)` (quick start, gentle stop) |
| Colour and border changes | 0.2s |
| Hover lift | 0.3–0.35s; buttons 2 px, cards 4–5 px, rows 4 px sideways |
| Appearing on scroll | Fade in and rise 1.2rem: opacity 0.7s, movement 0.8s. Stagger with `--d` (e.g. 80 ms). |
| Content swap | Rise 10 px and fade in, 0.4–0.6s |
| Colour theme change | 0.4–0.5s |
| Small loops | Floating chips bob 6 s; live dot blinks 1.6 s; the "Built for" strip crawls 50 s and pauses on hover |

- **Reduced motion:** with `prefers-reduced-motion: reduce`, all loops, lifts and entrances are switched off and content shows straight away.
- **No animated backgrounds.**
- **For a dashboard:** keep only the hover lifts, colour transitions and content swaps. Skip the floating and looping effects on working screens.

---

## 9. Accessibility

- **Focus:** `outline: 2px solid var(--violet); outline-offset: 3px; border-radius: 0.5rem` on `:focus-visible`.
- **Selected text:** violet background, white text.
- **Tap targets:** at least 44 × 44 px (buttons, tabs, swatches, menu items, footer links on phones).
- **Text size:** never below 11 px.
- **Contrast:** follow 2.7. Status is never shown by colour alone: there is always a word ("Ready") or a symbol (✓ / ✕).
- **Skip link:** a "Skip to content" link appears at the top when you press Tab (ink pill, white text).
- **Live regions:** quiz feedback and assistant replies are `role="status"` so screen readers announce them.
- **Language:** `lang="en-GB"`.

---

## 10. New for the dashboard

None of the items in this section are on the landing page. They are suggestions built from the values above, so the dashboard matches the site.

### 10.1 App frame

- **Page:** `--paper`.
- **Sidebar:**
  - White, 16–17rem wide, 1 px `--line` on its right edge, logo at the top.
  - Links: 44 px tall, radius 999px (or 0.8rem if they have icons), 14.5 px, 600, `--ink-2`.
  - Hover: violet 7% fill.
  - **Current page: filled `--ink` with white text**, the same as the site's header.
- **Top bar:** the glass header style from 6, 4–4.5rem tall, with the page title (20 px, 800, -0.02em) and the user's initials in a round badge.
- **Content:** max 82rem, padding 2rem, card gaps 1rem.

### 10.2 KPI cards

- A standard card (7.3), optionally with the 4 px colour bar on top.
- Label: 12.5 px, 700, `--ink-3`.
- Number: 28–36 px, 800, -0.03em, tabular figures, `--ink`.
- Change chip:
  - Rising: `#dff7ee` background, `#0b6b4c` text.
  - Falling: `#ffe9ec` background, `#b02a41` text.
  - 12 px, 700, pill.

### 10.3 Tables

- Inside a standard card, with no outer padding on the table itself.
- Header row: 12.5 px, 700, `--ink-3`, no fill, 1 px `--line` underneath.
- Rows:
  - At least 48 px tall, 14.5 px text, 1 px `--line` between rows.
  - Hover: `rgb(109 74 255 / 0.05)`.
  - Selected: white with `0 0 0 1.5px var(--violet)` inset ring.
- Numbers right-aligned with tabular figures.
- Status column uses the status dot (2.6).

### 10.4 Form fields

| State | Style |
|---|---|
| Normal | White, 1 px `--line`, radius 0.8rem, min height 44 px, `padding: 0 0.9rem`, 15 px text, placeholder `--ink-3` |
| Hover | Border `rgb(109 74 255 / 0.35)` |
| Focus | Border `--violet`, plus the 2 px violet focus outline |
| Error | Border `#f3a5b0`, message 13 px in `#b02a41` underneath |
| Disabled | `#f6f5fb` fill, `--ink-3` text |

- Labels: 13.5 px, 700, `--ink`, 0.4rem above the field.
- Checkboxes and radios: tick or dot in `--violet`.
- Switches: track `#ecebf5`, on = `--violet`.

### 10.5 Messages and alerts

Each message is a rounded box (radius 1rem) with a tinted background, strong text and an icon.

| Kind | Background | Text and icon | Notes |
|---|---|---|---|
| Success | `#e5faf2` | `#0b6b4c` | From the quiz "right" state |
| Error | `#ffeef0` | `#b02a41` | From the quiz "wrong" state |
| Info | `#e6f7fe` | `#0a6d93` | Both colours appear on the site; text contrast 5.3:1 |
| Warning | `#fff4d6` | **`#8a5300` (new colour)** | Background from the gold row. The site's amber `#d98a04` is too light for text (2.8:1); `#8a5300` gives 5.8:1. |

### 10.6 Charts

Use these for lines and bars. They're all colours already on the site, and each has at least 3:1 contrast on white:

1. `#6d4aff` violet
2. `#1769e0` blue
3. `#097a6c` teal
4. `#d1236f` pink
5. `#e85d1f` orange
6. Other / remaining: `#6b6987` (`--ink-3`)

- Violet, blue, teal and pink have similar brightness. Tell them apart with labels on the lines or a clear legend, not colour alone.
- Bright accents (`#2bb8f0`, `#19c39a`, `#ffc23d`) are fine for large filled areas and backgrounds at low strength, not for thin lines.
- Grid lines: `--line`.
- Axis text: 12 px `--ink-3`.
- Tooltips: white card, `--shadow-lg`, radius 0.8rem.
- Progress and completion: use the ring or bar from 7.7.

### 10.7 Empty and loading states

- Empty: a soft `#f6f5fb` area, radius 1rem, a short line in `--ink-2` and one button. Vee can appear here.
- Loading: placeholder bars in `#dcdae8`, radius 999px, a gentle fade if motion is allowed.

---

## 11. Tokens to copy

### 11.1 CSS variables

```css
:root {
  /* Base */
  --paper: #f7f6fc;
  --card: #ffffff;
  --ink: #15132b;
  --ink-2: #474562;
  --ink-3: #6b6987;
  --line: rgb(21 19 43 / 0.09);
  --hair: rgb(21 19 43 / 0.08);
  --fill-1: #faf8ff;
  --fill-2: #f6f5fb;
  --fill-3: #f3f1fb;
  --fill-4: #ecebf5;
  --tint-violet: #f1edff;

  /* Brand */
  --violet: #6d4aff;
  --violet-deep: #5434e8;
  --pink: #e8479b;
  --orange: #ff7d45;
  --sky: #2bb8f0;
  --mint: #19c39a;
  --sun: #ffc23d;

  /* Gradients */
  --grad: linear-gradient(115deg, #6d4aff 0%, #b84cf6 42%, #ff6a7a 74%, #ff9a3d 100%);
  --grad-solid: linear-gradient(115deg, #5b37f0 0%, #a033dc 52%, #d42f74 100%);
  --grad-cool: linear-gradient(120deg, #6d4aff 0%, #2bb8f0 100%);
  --grad-success: linear-gradient(135deg, #19c39a, #2bb8f0);

  /* Status */
  --live: #f0445a;
  --info: #0b84b5;      --info-strong: #0a6d93;   --info-bg: #e6f7fe;
  --success: #0d8a63;   --success-strong: #0b6b4c; --success-bg: #e5faf2; --success-badge: #dff7ee; --success-border: #5fcfa8;
  --danger: #d23a50;    --danger-strong: #b02a41;  --danger-bg: #ffeef0;  --danger-badge: #ffe9ec;  --danger-border: #f3a5b0;
  --warning-bg: #fff4d6; --warning-strong: #8a5300; /* new for the dashboard */

  /* Topics */
  --topic-onboarding: #ff7a1a;
  --topic-compliance: #4326e0;
  --topic-operations: #097a6c;
  --topic-product: #d1236f;
  --topic-customers: #1769e0;
  --topic-development: #ffc83d;

  /* Charts (new for the dashboard) */
  --chart-1: #6d4aff;
  --chart-2: #1769e0;
  --chart-3: #097a6c;
  --chart-4: #d1236f;
  --chart-5: #e85d1f;
  --chart-other: #6b6987;

  /* Shape */
  --r-pill: 999px;
  --r-xl: 1.75rem;
  --r-lg: 1.5rem;
  --r-md: 1.1rem;
  --r-sm: 0.8rem;
  --r-xs: 0.5rem;

  /* Shadows */
  --shadow: 0 1px 2px rgb(21 19 43 / 0.04), 0 18px 44px -18px rgb(76 48 190 / 0.28);
  --shadow-lg: 0 2px 4px rgb(21 19 43 / 0.04), 0 40px 80px -30px rgb(76 48 190 / 0.42);
  --shadow-btn: 0 12px 28px -10px rgb(140 60 230 / 0.6), inset 0 1px 0 rgb(255 255 255 / 0.3);

  /* Motion */
  --ease: cubic-bezier(0.22, 1, 0.36, 1);

  /* Type */
  --font: 'Plus Jakarta Sans Variable', 'Plus Jakarta Sans', system-ui, sans-serif;
}
```

### 11.2 Tailwind CSS 4 theme

```css
@import "tailwindcss";

@theme {
  --font-sans: "Plus Jakarta Sans Variable", "Plus Jakarta Sans", system-ui, sans-serif;

  --color-paper: #f7f6fc;
  --color-ink: #15132b;
  --color-ink-2: #474562;
  --color-ink-3: #6b6987;
  --color-violet: #6d4aff;
  --color-violet-deep: #5434e8;
  --color-pink: #e8479b;
  --color-orange: #ff7d45;
  --color-sky: #2bb8f0;
  --color-mint: #19c39a;
  --color-sun: #ffc23d;
  --color-success: #0b6b4c;
  --color-danger: #b02a41;
  --color-info: #0a6d93;
  --color-warning: #8a5300;

  --radius-card: 1.5rem;
  --radius-frame: 1.75rem;
  --radius-field: 0.8rem;

  --shadow-card: 0 1px 2px rgb(21 19 43 / 0.04), 0 18px 44px -18px rgb(76 48 190 / 0.28);
  --shadow-raised: 0 2px 4px rgb(21 19 43 / 0.04), 0 40px 80px -30px rgb(76 48 190 / 0.42);

  --ease-vela: cubic-bezier(0.22, 1, 0.36, 1);
}
```

Install the font with `npm install @fontsource-variable/plus-jakarta-sans` and import it once: `import '@fontsource-variable/plus-jakarta-sans';`.

---

## 12. Quick checklist for a new screen

- [ ] Page on `--paper`, content in white `1.5rem` cards with a `--line` border and `--shadow`.
- [ ] Headings 800 with negative letter spacing; body in `--ink-2`; meta in `--ink-3`.
- [ ] One primary (gradient) button per screen; everything else white or soft.
- [ ] Colour comes from topics, statuses or one accent, not decoration.
- [ ] Bright accents only as fills and dots; text uses ink, violet or the strong status colours.
- [ ] Pills for controls, 44 px tap targets, 11 px minimum text.
- [ ] Status shown with a word or symbol as well as colour.
- [ ] Hover lifts and colour changes only; respects reduced motion.
- [ ] UK English.
