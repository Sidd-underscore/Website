---
name: SIDD.STUDIO
description: An early-web homepage on a black screen, navigated by page number, for a developer, filmmaker and theatrical lighting technician.
colors:
  ink: "#000000"
  paper: "#ffffff"
  mute: "#a4a9b5"
  edge: "#686d79"
  line: "#262930"
  red: "#ff3b30"
  green: "#45e52c"
  yellow: "#ffe121"
  blue: "#1f2bff"
  magenta: "#ff59f2"
  cyan: "#00d7ff"
  win: "#c0c0c0"
  win-light: "#dfdfdf"
  win-shade: "#808080"
  win-tip: "#ffffe1"
  pink: "#ff80f2"
  shade: "#14161b"
  well: "#0b0c0f"
typography:
  display:
    fontFamily: "Iosevka Charon, Iosevka, ui-sans-serif, system-ui, sans-serif"
    fontSize: "min(8rem, fitted to the title's longest word, at least 2.5rem)"
    fontWeight: 700
    lineHeight: 0.92
    letterSpacing: "-0.01em"
  headline:
    fontFamily: "Iosevka Charon, Iosevka, ui-sans-serif, system-ui, sans-serif"
    fontSize: "clamp(1.6rem, 1.1rem + 1.8vw, 2.8rem)"
    fontWeight: 700
    lineHeight: 1.05
    letterSpacing: "-0.005em"
  title:
    fontFamily: "Iosevka Charon, Iosevka, ui-sans-serif, system-ui, sans-serif"
    fontSize: "1.3rem"
    fontWeight: 700
    lineHeight: 1.25
  lede:
    fontFamily: "Iosevka Charon, Iosevka, ui-sans-serif, system-ui, sans-serif"
    fontSize: "1.4rem"
    fontWeight: 500
    lineHeight: 1.375
  body:
    fontFamily: "Iosevka Charon, Iosevka, ui-sans-serif, system-ui, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.55
  small:
    fontFamily: "Iosevka Charon, Iosevka, ui-sans-serif, system-ui, sans-serif"
    fontSize: "0.875rem"
    fontWeight: 600
    lineHeight: 1.45
  poster:
    fontFamily: "Jacquard 24, UnifrakturCook, serif"
    fontSize: "clamp(4.5rem, 2.5rem + 8vw, 10.5rem)"
    fontWeight: 400
    lineHeight: 0.82
    letterSpacing: "0"
  label:
    fontFamily: "VT323, ui-monospace, Cascadia Mono, Consolas, monospace"
    fontSize: "1.25rem"
    fontWeight: 400
    lineHeight: 1.2
    letterSpacing: "0"
    fontFeature: "\"tnum\""
rounded:
  none: "0"
spacing:
  gutter-sm: "16px"
  gutter-md: "28px"
  gutter-lg: "40px"
  key-x: "1ch"
  tight: "0.75rem"
  block: "1.25rem"
  column-gap: "3rem"
  section: "5rem"
components:
  button-solid:
    backgroundColor: "{colors.yellow}"
    textColor: "{colors.ink}"
    typography: "{typography.label}"
    rounded: "{rounded.none}"
    padding: "0 1ch"
  button-solid-hover:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
  button-outline:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.paper}"
    typography: "{typography.label}"
    rounded: "{rounded.none}"
    padding: "0 1ch"
  button-outline-hover:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
  filter-key:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.paper}"
    typography: "{typography.label}"
    rounded: "{rounded.none}"
    padding: "0 0.8ch"
  filter-key-on:
    backgroundColor: "{colors.cyan}"
    textColor: "{colors.ink}"
  page-key:
    backgroundColor: "{colors.green}"
    textColor: "{colors.ink}"
    typography: "{typography.label}"
    rounded: "{rounded.none}"
    padding: "0 0.6ch"
  page-row:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.paper}"
    typography: "{typography.label}"
    padding: "0 0.5ch"
  page-box:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.yellow}"
    typography: "{typography.label}"
    rounded: "{rounded.none}"
    padding: "0 0.6ch"
  tab:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.mute}"
    typography: "{typography.label}"
    padding: "0 1ch"
  tab-active:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.paper}"
  select-trigger:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.paper}"
    typography: "{typography.label}"
    rounded: "{rounded.none}"
    padding: "0 1ch"
  select-item-highlighted:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
  link-inline:
    textColor: "{colors.cyan}"
  link-inline-hover:
    backgroundColor: "{colors.cyan}"
    textColor: "{colors.ink}"
  badge:
    width: "88px"
    height: "31px"
    backgroundColor: "{colors.red}"
    textColor: "{colors.ink}"
  win-button:
    backgroundColor: "{colors.win}"
    textColor: "{colors.ink}"
    typography: "{typography.label}"
  filter-panel:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.mute}"
    rounded: "{rounded.none}"
    padding: "16px"
---

# Design System: SIDD.STUDIO

## Overview

**Creative North Star: "The 2002 Homepage"**

The site is an early-web homepage on a pure black screen. Every page has a three-digit number, and typing one goes there. A sticky header row carries the SIDD.STUDIO name and the page box (type three digits and the page comes up) on the left, and on the right the 88x31 badges, like the ones lined up on every 2002 homepage, for ABOUT 101, CODE 200, LIGHTS 300 and FILM 400, then a REMOTE button that drops down remote.exe, a little Windows 98 program with a keypad, every page and the keyboard-shortcut switch. There's no clock, no page-name hint and no INDEX badge: SIDD.STUDIO goes to the index.

The look leans to the early web and the Y2K tour poster, not to broadcast TV: of the ten references, eight (ISOxo's HARDCOREDIVA, Ninajirachi's photos and Dark Crystal posters, Dom Dolla's posters) are holographic stars, blackletter, spot-colour grounds and checker borders; only the CTRL ESCAPE screens are terminals. Page numbers stay as the way round the site. Everything decorative now comes from the posters.

The frame is a homepage; the reading is ordinary. Words are set in Iosevka Charon, a quasi-proportional cut of Iosevka: its slab-ish terminals and narrow, even letters keep a little of the machine in plain reading, and it goes bold and uppercase for page and section titles. VT323 is the site's small-print voice and stays small: page numbers, keys, buttons, labels, tags, code. The seven teletext colours are accents and section keys at full strength, never tints; three cool greys carry secondary text, control borders and hairlines. Photographs and screenshots appear as themselves, sharp and in colour. The Y2K marks appear as themselves: vector stars and the globe, filled with the iridescent gradient or chrome. The sidd wordmark is drawn on a pixel grid in its own pink, yellow and green gradient, and stands on its own with nothing stuck round it. About has the one poster moment: a Dark Crystal blue ground with Jacquard 24, a blackletter drawn on a pixel grid.

Density is an old homepage's directory, not a portfolio grid: titles as wide as the screen, dotted-leader rows ending in page numbers, ruled listings, and asymmetric splits. Motion is what an old homepage and a carousel do: the page box rolling toward a requested page, the Lights renders flipping behind a filling progress bar with PAUSE. Small things move too, always in two or three hard frames, never a smooth tween: keys lift on hover and go down on press, pixel icons nudge (arrows step forward, the external arrow steps up and out, the envelope hops, the close X turns, ticks draw in, play and pause pop as they swap), and the REMOTE key's keypad taps twice now and then until it's opened. All of it stops under reduced motion.

**Key Characteristics:**
- Pure black screen; seven full-strength teletext colours as accents, three cool greys for the quiet parts.
- Three typefaces: Iosevka Charon for words (bold and uppercase for titles), VT323 for page numbers and labels, Jacquard 24 for Say hi and the Lights page's titles.
- Square corners and no soft shadows. Two gradients, iris and chrome, for marks only; separation by hairlines, borders and colour fields.
- Every destination has a page number; directory rows end in it after a dotted leader.
- Photos are photos; mosaic blocks are for marks only.
- Anything that flips on its own is visible and controllable: a progress bar, PAUSE, PREV and NEXT.

## Colors

Early-web colour on black: seven saturated colours used at full strength, each either as text on black or as a field behind black text, plus three cool neutrals for everything that should recede.

### Primary
- **Poster Yellow** (yellow): the main action and the active state. Solid buttons (Email me), the focus outline, text selection, the caret, the digits in the page box, a pressed PAUSE, and the LIGHTS section.
- **Link Cyan** (cyan): links. Inline links, READ MORE rows, the "Type" filter when on, and the page box placeholder while the counter rolls.

### Secondary
- **Code Green** (green): the CODE section and the Projects page (P200, P500), code in write-ups, and the keyboard-shortcuts ON key.
- **Film Magenta** (magenta): the FILM section (P400) and the 403 page.

### Tertiary
- **Alarm Red** (red): the 500 fault page.
- **Field Blue** (blue): the Windows 98 title-bar blue, as fields only: the About section (P101), its badge and section tabs, every window's title bar and selection, the test card's last bar and default checker, and an award band in a write-up. Blue text can't be read on black, so text on blue is paper and blue text is drawn white.
- **Tooltip Yellow** (win-tip): the pale yellow of a Windows tooltip, only for the About helper's balloon, with ink text.

### Neutral
- **Screen Black** (ink): the screen, every panel and menu, and the text colour on every coloured field except blue.
- **Paper White** (paper): titles and running text, and the hover field for neutral buttons.
- **Mute Grey** (mute): secondary text at 8.8:1 on black. Ledes under titles, descriptions, meta lines, filter labels, the "Showing X of Y" line, page numbers in rows.
- **Edge Grey** (edge): control borders at 3.9:1 (outline buttons, filter keys, the page box) and the dotted leaders.
- **Iris Pink** (pink): the wordmark's own pink, which opens and closes the iris gradient A gradient stop, never a text or field colour on its own.
- **Shade** (shade) and **Well** (well): the two darks under the ink. Shade is the dark square of the photo checker; well is the sunken ground of code blocks in write-ups.
- **Line Grey** (line): hairlines and dark checkers. Section rules, list dividers, the header and badge-row borders, the filter bar's rules, the empty progress track, and the checkerboard behind icons and missing photos.

### Named Rules
**The Blue Is a Field Rule.** Blue fills bars, bands and checkers; it is never readable text on black. The colour maps enforce it: a "blue" text colour resolves to white, and white text sits on a blue field.

**The Ink On Colour Rule.** Every coloured field except blue carries black text: page keys, pressed filters, solid buttons, the red, yellow and cyan badges. Solid buttons hover to a white field (a white button hovers to yellow).

**The Marks Wear Gradients Rule.** Two gradient tokens exist, and only marks wear them: `--gradient-iris` (the wordmark's pink, yellow and green, run out to cyan) and `--gradient-chrome` (white, steel and highlight bands). Iris marks share one repeating field fixed to the screen (`.y2k-iris`), so each star shows a different slice and the colours slide as the page scrolls. Never as text you need to read, never as a page or card background.

**The One Poster Ground Rule.** One section sits on a flat spot-colour ground, like a tour poster: Say hi on `.ground-blue` (paper type, chrome marks), which closes the index and About. It's one shared component (`components/site/say-hi.jsx`) and never appears twice on a page. Marks on a ground are chrome, never iris, which washes out on colour.

**The Section Colour Rule.** Each section owns a colour and keeps it in its title strip, page key, badge and section squares: About blue, CODE and Projects green, LIGHTS yellow, FILM magenta, Index and Work white. Cyan belongs to links and the 401 screen. Service pages take 401 cyan, 403 magenta, 404 yellow, 500 red.

## Typography

**Display Font:** Iosevka Charon (with Iosevka, ui-sans-serif, system-ui, sans-serif), static 400, 500 and 700, upright and italic
**Body Font:** Iosevka Charon
**Label/Mono Font:** VT323 (with ui-monospace, Cascadia Mono, Consolas, monospace), single weight
**Poster Font:** Jacquard 24 (with UnifrakturCook, serif), single weight, a blackletter on a pixel grid

**Character:** A narrow, even reading face from a programmer's font family, quasi-proportional so prose sets naturally, that turns poster-loud in bold uppercase at large sizes, paired with a bitmap terminal face that only ever speaks in short uppercase labels and numbers. The root size steps with the screen (17px, 18px from 48rem, 19px from 96rem); every rem follows it.

### Hierarchy
- **Display** (700, uppercase, line-height 0.92, -0.01em): page titles. Sized from the title itself (bold capitals run about 0.54em each) so its longest word always fits the screen, capped at 8rem and never below 2.5rem; a checker strip in the page's colour runs under it to the page key.
- **Headline** (700, uppercase, clamp(1.6rem, 1.1rem + 1.8vw, 2.8rem), line-height 1.05): section titles, led by a square of the section's colour and ruled underneath, with room on the right for a count or meta in VT323. Write-up h2 uses the same voice at 1.5rem.
- **Title** (700, `text-title` 1.3rem, tight leading): entry names in listings, award names, cards.
- **Lede** (500, `text-lede` 1.4rem, snug): the one-line statement beside or under a title; About's story titles take the same size in 700.
- **Body** (400, 1rem, line-height 1.55; write-ups 1.65): running text, kept to 60ch to 72ch. Secondary paragraphs are mute.
- **Small** (600, 0.875rem): filter labels, definition terms, the count line.
- **Poster** (Jacquard 24 400, mixed case, line-height 0.82, the `poster` utility): Say hi on the poster ground, and the Lights page's titles.
- **Label** (VT323 400, 1.25rem, line-height 1.2, tabular numerals, no smoothing, uppercase): page numbers, keys, buttons, tabs, tags, meta lines, the header row, code. Inside remote.exe it's mixed case.

**The text scale.** Page and section titles are fluid (above); everything else takes a step from the fixed scale in `@theme`, never an arbitrary `text-[…rem]`: `text-badge` 0.75rem (words on the badges), `text-chip` 0.95rem (their page numbers), `text-caption` 1.05rem (pixel captions), `text-base` 1rem (body), `text-body-lg` 1.15rem (notices, a section's opening paragraph), `text-title` 1.3rem, `text-lede` 1.4rem, `text-head` 1.6rem (column heads, the remote's readout). Fluid display sizes (the poster heading, Y2K marks) stay as clamps on their element.

### Named Rules
**The Two Voices Rule.** Iosevka Charon carries the words; VT323 carries the page numbers and small print. Never set a paragraph in VT323, and never set a page number, key or tag in Iosevka Charon.

**The Blackletter Rule.** Jacquard 24 is a display face for a few words at poster size, at least 4.5rem. Always mixed case (blackletter capitals in a row can't be read), never a paragraph, a label or a button, and once per page.

**The Copy Rule.** Write like a person with a homepage, not a TV station: say pages, sections, columns and stories, never channels, services, tuning or broadcasts. "Remote" is the name of one program, remote.exe. A little tour-poster camp is allowed in small print, at most once per page and never where it could hide what something does: BEST VIEWED AT 800×600 in the footer, SIDD.STUDIO IS NOT RESPONDING on the fault page.

**The Real Weights Rule.** Iosevka Charon loads 400, 500 and 700 only: use those (bold and strong are 700; there is no 600, 800 or 900). Bold is never synthesized, and VT323 is never bolded. Italic is Iosevka Charon's own italic, loaded beside the upright; only a VT323 italic is slanted from the upright (`font-synthesis: style`).

## Layout

One frame, full width up to 1480px and centred, with gutters of 16px, 28px from 48rem and 40px from 96rem. The header row is sticky at the top; the badge row is fixed at the bottom; scroll padding keeps 4rem clear at both ends, and the footer leaves room under the last row.

Pages open 2rem below the header with their title. Sections stack 5rem apart; blocks inside a section sit 1.25rem to 2rem apart; columns are 3rem apart. Composition is asymmetric two-column splits (7fr/5fr) from lg, About's Explorer (5fr/7fr), and a two-column awards list. Horizontal padding inside keys and rows is counted in characters (0.5ch to 1ch).

List pages (Projects, Work, Awards) lead with the large title and a lede, then the one-line filter bar, then the list. On Projects, a sticky preview beside the list shows whichever entry is under the pointer or focus.

The Lights monitor stacks its renders in one grid cell so the tallest sets the height and a flip never moves the page. Photos sit in fixed-ratio boxes (16:9 on About and Lights, 16:10 or 4:3 previews) for the same reason. On narrow screens columns stack, row details drop or wrap onto their own line, and the badges share the row evenly and drop their page numbers; INDEX steps out below md, since the SIDD.STUDIO key in the header goes to the index too.

## Elevation & Depth

The screen is flat. Separation comes from 1px hairlines in line grey, 2px borders in edge grey, coloured fields, and inversion. Hover on rows is a faint white wash (paper at 8 to 10%), and a row's label steps half a character right. Keys (buttons, filter keys, toggles, the badges) lift 2px on hover onto a hard 2px shadow in their own colour (yellow for outline keys) and drop flat when pressed. The one exception is the remote's window: Windows 98 bevels, four inset hairlines (paper and light grey on the top left, ink and shade grey on the bottom right), swapped when a button is pressed and its face drops a pixel. It draws in from the bottom row up. No blur anywhere.

### Shadow Vocabulary
All hard, all tokens in `@theme`; no blur anywhere.
- **Key lift** (`2px 2px 0` in the key's colour, `.key-lift`): buttons, filter keys and badges on hover.
- **Windows bevels** (`--shadow-win-raised`, `--shadow-win-sunken`, `--shadow-win-pressed`): remote.exe and the REMOTE badge.

### Motion Tokens
Motion moves in frames. `--ease-step` (steps(2), the `ease-step` utility) for anything that travels; `--ease-cut` (steps(1)) for blinks and character swaps; longer reveals use steps(4). Durations: `--motion-snap` 100ms (hover nudges, the row pointer, key lifts), `--motion-lift` 120ms (turning icons), `--motion-in` 160ms (the remote drawing in, ticks, play/pause pops). Loops (blinks, twinkles, the spinner and equaliser) keep their own long timings. Every one of them is off under reduced motion.

### Named Rules
**The Flat Screen Rule.** Beyond the key lift and the Windows bevels, nothing casts a shadow. If an element needs to stand out, it gets a border, a field or a colour, not depth.

## Shapes

Every corner is square: all radius tokens are zero and the base layer forces `border-radius: 0` on every element, pseudo-element and backdrop. Borders are 1px hairlines for structure (rules, dividers, the filter bar) and 2px for controls (buttons, filter keys, the page box) and for every photograph: a 2px paper frame lifts each picture off the black page, and turns yellow while a link or button holding it is pointed at, as the picture eases in 3.5%. Lights thumbnails take their frame from their button instead (edge, paper on hover, yellow when showing). Gradients belong to marks only (see the Marks Wear Gradients Rule); otherwise the only `conic-gradient`s are hard-stop checkerboards: the checker strip under page titles in the page's colour, the dark checker behind mosaic icons and the Film page's missing photos, and a darker photo ground (#14161b) that shows while a picture loads. Icons are drawn on a pixel grid with crisp edges and inherit the text colour; mosaic marks render pixelated.

## Components

### Buttons
Keys on the page: VT323, uppercase, a 2px edge, square. Keys inside remote.exe are bevelled silver Windows buttons instead.
- **Shape:** square (0), 2px border, 1ch horizontal padding, an optional pixel icon before or after the label.
- **Solid:** a full field in a colour with black text, yellow for the main action (Email me). One solid button per group.
- **Outline:** edge-grey border, white text (Resume, PAUSE when running).
- **Hover / Focus:** solid hovers to a white field; outline hovers to a white field with black text (PAUSE and filter keys only brighten their border). Focus is the 2px yellow outline at 2px offset everywhere.
- **Pressed / On:** the key fills in its colour with black text (PAUSE becomes PLAY on yellow; ON is green).

### Chips (Filter Keys and Tags)
- **Style:** filter keys are VT323 labels in a 2px edge-grey border; tags in listings are plain VT323, types in mute, tools in the page's accent.
- **State:** a pressed filter key fills with the page's accent and gains a tick; an unpressed key's border brightens to the accent on hover. A tool tag in a listing is itself a button that filters to that tool.

### Cards / Containers
- **Corner Style:** square (0).
- **Background:** black; panels are framed, not filled.
- **Shadow Strategy:** none (see Elevation & Depth).
- **Border:** 1px line grey for the filter bar; Windows 98 bevels for remote.exe and the filter menus.
- **Internal Padding:** 0.75rem to 1rem.

### Inputs / Fields
- **Page box:** a small P-prefixed box in the header with a 2px edge border, yellow digits and the current page as placeholder (cyan while the counter rolls); the border turns yellow on focus. The caret is yellow everywhere.
- **Disabled:** text and border drop to edge and line grey; the pointer becomes the arrow.

### Navigation
- **Header row:** SIDD.STUDIO (white, yellow on hover) and the page box on the left; the badges and the REMOTE key on the right. Below md the badges take a second row of their own, sharing it equally and dropping their numbers, and REMOTE stays on the first row at the right.
- **Badges (signature):** 88x31 badges, each keeping its key colour but set in its own type, like the city tiles on the HCD poster. ABOUT: blue field, bold Iosevka Charon in paper, the number in a paper box with blue digits. CODE: ink field with a green border, CODE and a blinking cursor in VT323, then the number on a green block. LIGHTS: yellow, the word in Jacquard. FILM: magenta, a play mark and the word in wide-spaced bold capitals. They lift onto a hard 2px shadow on hover; the page you're on wears a dashed paper ring, like a selected file. Below md they share their row and drop their numbers.
- **remote.exe (signature):** the REMOTE key is a silver Windows 98 button that stays pressed while the window is open. The window docks above the badge row, right-aligned, max 30rem wide and at most 27rem tall (it scrolls inside itself on a short screen), so the page stays in view. A blue title bar ("remote.exe - key a page number") with one bevelled close box; a sunken white P___ readout whose next slot blinks over a 3x4 grid of bevelled keys; a sunken white list box of pages with blue numbers that highlight blue, like a Windows selection; a Keyboard shortcuts checkbox; a status bar of two sunken cells for the shortcuts (0-9 page, Esc close). Inside the window type is VT323 in mixed case, as Windows sets it, and focus is a dotted ink rectangle, because yellow can't be seen on silver. Phones drop the checkbox and status bar. Closes on Escape or a click outside and returns focus.
- **Inline links:** cyan with a 2px underline at 0.2em offset, inverting to a cyan field with black text on hover and focus. Links inside write-ups take a 1px underline and turn white on hover.

### Page Titles and Section Titles (signature)
A page opens with its name in the Display voice, then a two-row checker strip in the page's colour running into a page key (P101, P500) on that colour. Section titles carry a square of the section colour, the Headline voice, a hairline underneath, and an optional VT323 meta on the right for a count or a span of years (12 VIDEOS, 2019 - NOW), never a page number: page numbers live on page titles, page rows and the badges. Neither has a label above it.

### Page Rows (signature)
The directory line in VT323: label, optional mute detail, a dotted leader in edge grey that fills the remaining width without widening the line, and a page number (or OPEN and SEND for outside targets). The whole row is the link; it washes faintly white and underlines its label on hover.

### Filter Bar (signature)
One line between two line-grey hairlines, so a list opens on its entries, not its controls: "Filter" in mute, then a key per filter (TYPE ▾, BUILT WITH ▾; 2px edge-grey outline, VT323 capitals, the page accent and a filled count once any of its values are on). A key drops a Windows 98 menu (`FilterBar` in components/site/filters.jsx): a raised silver box listing every value with a tick column on the left and how many entries carry it in shade grey on the right, white on blue under the pointer or focus, and a "Clear type" item under an etched line once something is on. Picking a value toggles it and leaves the menu open so several can be picked; arrows, Home and End move, Escape closes and returns focus to the key, Tab or a click elsewhere closes. After a hairline, each value that's on is a filled accent tag with × (press it to take that value off); a filter with more than two on collapses to one tag ("BUILT WITH: 5 ×"). "Clear all" appears with two or more tags. "Showing X of Y projects" sits at the right in mute, announced politely. Pages that start with filters on (Code, Film) show them as tags from the first paint. A menu that would run off a phone's right edge opens leftwards. An empty result says so and offers the same clear.

### Badge Faces (signature)
The four section pages open like their badge in the header, drawn as big as the screen allows, and their section titles take the same voice, so a page and its badge read as one thing. Every badge and face reads label first, then number.
- **About (P101):** a Windows-blue field, ABOUT in bold uppercase Iosevka Charon in paper, the number in a paper box with blue digits. Section titles sit on a blue tab in paper.
- **Code (P200):** an ink box with a 2px green border, CODE in green VT323 with a blinking block cursor, then the number on a green block at the right. Section titles in green VT323.
- **Lights (P300):** a yellow field, Lights in Jacquard 24, the number in ink VT323. Section titles in yellow Jacquard, mixed case.
- **Film (P400):** a magenta field, a pixel play mark and FILM in bold Iosevka Charon capitals spaced wide (0.16em), the number in ink VT323. Section titles in magenta, spaced wide.
`PageTitle` takes `face` for the title; the page's `Frame` carries `data-face` so its section titles follow. Every other page keeps the plain title and checker strip.

### What I Do (About)
An Explorer window, Windows 98 with "View as Web Page" on (`Explorer`, components/about/explorer.jsx, in a `WinFrame`). The title bar reads C:\SIDD\CODE with a folder icon in the band's colour. The toolbar holds three folder keys (CODE 200, LIGHTS 300, FILM 400; a tab list, the open one pressed in) and a white sunken Address field (C:\Sidd\Code\). On the black screen, the web view on the left (5fr) describes the folder with nothing selected: a big folder icon and the name, a rule fading out from the band's colour, the band's 16:9 photo, its tools as pixel tags, an ALL OF row, and "Select an item to view its description." The files on the right (7fr) are the band's most important projects, roles and awards as Thumbnails view: a sunken silver 4:3 box with the entry's picture, or a 16-pixel file icon drawn three times over when it has none (a briefcase for a job, a trophy for an award, a camera for livestreaming and film, a stage light for lighting, a page otherwise), and its name under it in two lines at most. Click selects (the box gets a 2px ring in the band's colour, the name goes white on blue); double-click or Enter opens; arrow keys, Home and End move; Escape or a click on empty space goes back to the folder. Selected, the web view shows "◂ UP TO CODE", the name, the rule, the picture, the meta line in the band's colour, the description in mute and a solid Open button (Open P502, or Open UOREGON.EDU ↗), so touch never needs a double-click. The status bar counts objects (or "1 object(s) selected") and names where the selection opens. Side by side, the folder view keeps its cell while a file is shown so the window never changes height. Below lg the web view stacks above the files, and picking a file scrolls it back into view.

**The helper.** In the corner under the files sits Sidd's office assistant (`Helper`, components/about/helper.jsx): the site icon's pixel S (app/icon.svg) drawn at two cells per icon pixel, three layers of the icon sheet stacked so the eyes and brows can move on their own, white strokes with light grey undersides, standing on the icon's red, green, yellow and cyan bar, after the paperclip that used to sit in the corner of every document. Its square pixel eyes, edged in win-shade grey, glance left at the balloon; one light grey brow is raised. It is built like the file icons: one path per colour, crisp edges, site colour variables. Its balloon is a square Windows tooltip (win-tip yellow, 1px ink edge, a hard 3px ink shadow, a tail pointing at the S): "I love to code, work as a theatrical lighting technician, and make films. Explore my projects and work experience here!" with two Windows keys, PROJECTS and WORK EXPERIENCE. The × closes the balloon; pressing the S brings it back. It blinks every few seconds, lifts its brows now and then, bobs a pixel and pops its balloon in three steps; all of it is still for reduced motion.

### Flipping Renders and the Player (signature)
Watch the shows uses the shared media player (below): Shows and Shorts as two list boxes side by side, each video on its own YouTube poster, with a lede and Everything on YouTube to its right.

The Lights renders show one at a time. Above them: prev arrow, an n/n count, next arrow, and a PAUSE key; under that, a 2px progress track in line grey that fills in yellow and flips to the next render when full. Flipping pauses on pointer or focus inside, with its own PAUSE key, and off screen. Under reduced motion the bar stays empty and nothing flips.

### The Icon Sheet
Every icon on the site comes from one sheet: the "Icons" frame in Figma, a 12-column grid of 42-unit cells exported as `/icons.svg` (504 x 252). Nothing draws an icon inline. `lib/sprite.js` says where each one sits, and `Sprite` (components/ui/sprite.jsx) cuts a cell out by position at any size, either as a picture in its own colours or as a stencil (mask) filled by the text colour or a gradient.

- **Rows 1-2:** the 18 Y2K stars (`Star`, `GlobeMark`, `MosaicIcon`), as stencils.
- **Rows 3-4:** the 21 pixel icons (`PixelIcon`: pause, stop, play, prev, next, arrow, external, close, keypad, check, down, download, move, search, calendar, pin, camera, crop, component, cursor, mail), three units to a pixel, black, cut as stencils so they take the text colour. Then the four Windows scrollbar arrows, which globals.css shows at half size on the scrollbar keys.
- **Row 5:** the Explorer's file icons (`FileIcon`: page, briefcase, trophy, camera, light) and a folder in each spot colour (red, green, yellow, blue, magenta, cyan), two units to a pixel, in their own colours.
- **Row 6:** the helper's body, eyes and brows (one unit to a pixel, shown at 4x), and the site icon.

Pixel art sits on even offsets in its cell, so it lands on whole screen pixels at 0.5x, 1x, 1.5x and 4x. A new icon goes into the Figma frame first; export the frame over `/icons.svg` and add its cell to `lib/sprite.js`. The favicon (app/icon.svg) stays its own file because the browser asks for it by name; the sheet keeps a copy.

### Y2K Marks (signature)
`Star` and `GlobeMark` (components/ui/y2k-mark.jsx) cut the 18 marks from the icon sheet (the globe is its Star Globe) as CSS masks, so the fill can be `iris`, `chrome` or any flat colour. They're sized with font-size: a square mark is 1em, a wide one 2em. They sit on the Say hi ground and stand in for missing story photos on Film; never round the wordmark. `twinkle` gives one a quick two-step twinkle every few seconds (off under reduced motion). Pick solid marks (Sun, StarShadow, CircleStarFill, Bloom, StarStroke, ShootingStar_2) over the hairline ones (StarGroup2/3, StarTrail) wherever they sit on colour.

### Glyphs (signature)
A small vocabulary of Unicode symbols, each with one job, all drawn by Iosevka Charon (it covers dingbats, arrows, block elements, box drawing and Symbols for Legacy Computing; the pixel font falls through to it for anything VT323 lacks). Never decoration for its own sake: a glyph appears only where its job happens. Animated glyphs swap characters in steps through CSS `content` keyframes, never ease, and freeze on one frame under reduced motion.

| Glyph | Job | Where | Motion |
|---|---|---|---|
| ☞ | "This goes somewhere" | Every page row: the label makes room and the hand steps in on hover or focus | width in two steps |
| ▖▘▝▗ | "Still looking" | The header page box while the number rolls; the 404 counter | a quadrant turning, 480ms |
| ▌ | "You could type here" | The CODE badge | blinks |
| ░▒▓ and sextants (U+1FB00) | A locked page | The 401 and 403 noise, rows drifting sideways in jumps, alternate rows the other way | 12 steps over 6s |
| ✦ | Small-print bullet | Write-up lists | none |
| ↗ | "Leaves the site" | After outbound links in write-ups | none |
| × | Dimensions | BEST VIEWED AT 800×600 | none |

Don't add a glyph without a job from this table, don't use emoji, and keep each glyph to its row: one pointer, one spinner, one cursor.

### Mosaic Marks (signature)
Service numerals are drawn on a canvas as teletext graphics cells (two sixels by three), waiting until near the viewport, in one screen colour. Photographs never pass through the mosaic.

The wordmark is drawn, not sampled: the sticker's letters snapped to a 97 by 25 cell grid, with an iris plate (one corner-to-corner gradient, green top right, yellow, pink bottom left) three cells wide round the letters, a hard one-cell ink shadow down and right, and paper letters. No dither. It lives in Figma as the `Wordmark/Pixel` component (with `Wordmark/Pixel Mono`, a paper plate with the letters cut out, and `Mark/Pixel s` for square avatars) and ships as `/images/sidd-wordmark.svg`, shown by one `Wordmark` component (components/site/wordmark.jsx) wherever it appears: index, About and footer. The share images (app/opengraph-image.png and app/twitter-image.png, the same picture) show it inside the index's Welcome window, its bevels drawn twice as thick so they read at card size: the blue SIDD.STUDIO title bar, the wordmark, the lede and the four section badges on the black screen, and the 7 object(s) / P100 status bar.

### Poster Grounds (signature)
A section printed like a tour poster on a spot-colour field. Just one: "Say hi", in blue, at the end of the index and About: the Jacquard heading beside a chrome globe, paper text, the yellow email key and page rows.

### The Film Page (P400)
Opens on its badge face, then Hole in the Sock Films (films.sidd.studio, made with Sammy): the Chicago player beside a lede, a line on Chicago and rows to the Chicago page, the free download (46.41 GB) and the studio's site. Then a 7fr/5fr split: the "Thin Air" loop from Amélie as a silent looping video (a still with controls under reduced motion) in a Media Player window, beside a lede, the technologies Amélie used and a HOW AMÉLIE WAS MADE row. Then "What I've made": four stories (Chicago, Amélie, Livestreams, Renders), two columns from md, each one link with a 16:9 picture (or its iridescent Y2K mark on a line-grey checker), the name with its page number or the outside site (FILMS.SIDD.STUDIO ↗, YOUTUBE ↗), the meta line in magenta and two mute lines. Then video projects and film work, filtered. About's Film band ends in ALL OF FILM, 400.

### Scrollbars
Every scrollbar, the page's included, is a Windows 98 one, and the page's vertical bar is always there (`overflow-y: scroll` on `html`), even with nothing to scroll: 16px, a dithered gray-on-black track (darker than Windows' white-on-silver, so the thumb stands out), a raised silver thumb, and bevelled arrow keys with black triangles that press in. Chrome, Edge and Safari draw it in full from `::-webkit-scrollbar`. Firefox won't, and its own bar fades away, so on a mouse there the bar is drawn in HTML by `ScrollBar` (components/ui/win-scrollbar.jsx) from the same parts: a head script in the root layout marks `<html>` with `.drawn-scrollbars`, the native bars hide, and each scrolling box (the page, the filter menus, the remote, the photo strips) gets a drawn bar. A new scrolling box needs a `ScrollBar` beside it too. To see the drawn bars in Chrome, set `localStorage["win98-scrollbars"] = "draw"` and reload. Never set `scrollbar-color` where Chrome can see it: it switches the drawn bar off.

### The Code Page (P200)
Experience comes straight after the title, weighted by what matters: the PayLynxs internship as the lead, in a 2px green box with a NOW tag, a big title and its results in `body-lg`; freelance work (RESOLVED) and the Rebound research role side by side under green rules; then "Where I learned" (Replit Rep, Replit Bounties, the Congressional App Challenge) as plain ruled rows. Then coding projects and awards. There's no separate work listing on Code: the experience links to each role.

### The Page Accent Rule
The shared sections (Projects, Work and Awards listings, with their filters) take the colour of the page they sit on, through `--color-accent` and `--color-accent-hover` (the `text-accent`, `bg-accent` and `border-accent` utilities, and `color="accent"` on `SectionTitle` and `FilterKeys`). A badge face sets both: blue on About (with paper hovers, as blue text can't be read), green on Code, yellow on Lights, magenta on Film; `data-accent` does the same for a page without a face (the Projects page is green). Everywhere else, the index and the Work page, the accent is white and hovers go yellow. The accent colours the section marker, pressed filter keys, tool tags, award labels, scores and links, and an entry's title on hover. Never hard-code a colour in a shared section.

### Page Numbers
100 Index, 101 About, 200 Code, 300 Lights, 400 Film, 500 Projects (each project 501 up, in data order), 600 Work (each role 601 up). 401, 403 and 404 are the status screens; the 500 screen has no number of its own (500 is Projects), and /500 redirects to Projects because Next keeps that path.

### Work Pages (P601+)
The title, then two columns: where, when and type on the left (4fr, sticky on wide screens), what was done and any write-up on the right (8fr), then other work.

### Windows 98 Windows (signature)
Pictures that stand on their own open as little Windows 98 programs (`WinFrame`, components/ui/win-frame.jsx): a silver bevelled window, a blue title bar naming the file, without Next's hash ("prep-map.png"; videos add the program, "chicago.mp4 - Media Player") with three drawn, not live, title boxes, the picture sunk into the face, and a status bar of sunken cells. Used for the index's Welcome window, the project preview on listings (status: name and page number), a project page's main picture, and the Film page's two players. Photos inside a window drop their paper frame. Only remote.exe's close box works; the frames are a reference, not fake controls you can click. Inside, type is VT323 in mixed case, as Windows sets it.

### The Welcome Window (signature)
The index opens on Windows 98's Welcome screen (`Welcome`, components/home/welcome.jsx): a `WinFrame` titled SIDD.STUDIO with the site icon, roomy inside (48px from lg). On its black screen, the wordmark and the lede (7fr) sit beside the Index (5fr), a section title over page rows for every page. The status bar counts the pages as Explorer counts objects (7 object(s)) beside P100. On phones the Index stacks under the lede.

**Media player** (`VideoPlayer`, components/ui/video-player.jsx). One Windows 98 player for every YouTube set: Chicago on Film and P507, and Watch the shows on Lights. The screen waits on a poster (one for the set, or each video's own) with a silver Play key and loads YouTube only when played. Under it, the videos come in groups: `keys`, a row of wide silver keys (Chicago's Full movie and Trailer), or `list`, a sunken white list box numbered in blue and highlighted blue like a Windows selection (Chicago's 16 songs in two columns; Lights' Shows and Shorts side by side). A labelled group sits in a group box (`.win-group`). Lists show every video at once and never scroll. A key stays pressed, or a row highlighted, only while its video plays; Stop lets it all go. The bottom row has previous and next keys with a count (01/18), "Playing:" and the title, and Stop while something plays.

### Status Screens
401, 403, 404 and 500 share one layout: the page title in the page's colour, the number as a mosaic numeral, what happened in plain words, and an "Every page" directory. 404 keeps a counter searching through page numbers, with a STOP key (LOOK AGAIN once stopped) beside it; 500 shows seven colour bars over a checker strip, captioned "SIDD.STUDIO IS NOT RESPONDING" like a hung Windows program.

## Code

- **Tokens** live in `app/globals.css` under `@theme` (colours, gradients, the text scale, shadows, easing) and `:root` (gutters, the measure, motion durations). `lib/palette.js` mirrors the colours for code that can't read CSS variables (the mosaic canvas); change both together.
- **The site's own parts** are in `components/site/`: the shell (header, badges, remote.exe), text primitives (`Frame`, `PageTitle`, `SectionTitle`, `PageRow`), the mosaic renderer, flipping renders (`live.jsx`: `useAutoFlip`, `FlipControls`, `FlipProgress`), filters, the status screens and shared state (`useSite`). `components/ui/` holds generic pieces (Y2K marks, pixel icons, photos, links).
- **Content lives in `data/`, one home per fact.** Edit it there and every page follows:
  - `site.mjs`: name, email, city, GitHub, YouTube, résumé and the footer's socials. Imports nothing, so the Edge proxy and the agent files load it too.
  - `pages.js`: the fixed pages (number, path, title and colour), the status screens and the header badges. Safe for client code.
  - `projects.js`, `work.js`, `achievements.js`: the entries behind P501+, P601+ and the awards.
  - `technologies.js`: every tool the site names, some with an icon. Projects' "Built with" and About's tool lists both read it, so a tool is spelled one way.
  - `films.js`: Hole in the Sock Films and Chicago (blurb, poster, download, films and clips). `shows.js`: the lightshow videos.
  - `about.js`: About's three folders (their pictures, tools and which projects, roles and awards they hold; `summarizeEntry` in `lib/pages.js` writes each file from its entry: name, meta line, text, picture and icon) and the timeline.
- **Links in data name what they point at** (`{ project: "prep" }`, `{ work: "swe-paylynxs" }`, `{ page: 300 }` or `{ url, label }`), never a hard-coded address or page number. `resolveLink` in `lib/pages.js` turns each into an address and a number, and the build fails on an id that doesn't exist, so renumbering or renaming never leaves a stale link.
- **Pages and numbers:** `lib/pages.js` is the full directory with a number for every project and work entry (server only).
- **Technology logos** are image files under `public/images/projects/`, never inline SVG components.
- **Class names** describe what a thing does (`key-lift`, `page-frame`, `write-up`, `leader`), not the old teletext vocabulary.

## Do's and Don'ts

### Do:
- **Do** set every surface on pure black (#000000) and use the seven colours at full strength; reach for mute, edge and line greys for anything secondary.
- **Do** set words in Iosevka Charon and the site's small parts (page numbers, keys, buttons, labels, tags, code) in VT323 at 1.25rem.
- **Do** open every page with its title in the Display voice (700, uppercase) and the checker strip ending in its page key; the four section pages open in their badge's face instead.
- **Do** put black text on every coloured field, and white text on blue.
- **Do** give every destination a page number and list it as a page row with a dotted leader.
- **Do** lead list pages with the large title, then the one-line filter bar: a menu per filter, tags for what's on, and "Showing X of Y".
- **Do** show photographs and screenshots as themselves in fixed-ratio boxes; keep mosaic blocks for the wordmark and service numerals, and draw the stars and globe as vector marks.
- **Do** pair anything that moves on its own with a progress bar, PAUSE, PREV and NEXT, and stop it under reduced motion.
- **Do** keep the 2px yellow focus outline at 2px offset on every interactive element.

### Don't:
- **Don't** set blue text on black.
- **Don't** round a corner, blur, or cast a soft shadow; don't use a gradient anywhere but a mark (never text, never a background). Hard offset shadows belong to keys and the badges; bevels belong to Windows 98 windows (remote.exe and `WinFrame`) and the scrollbars alone.
- **Don't** set paragraphs in VT323, fake a bold, or bold VT323.
- **Don't** put a small label above a heading as an eyebrow or kicker; the page key and section square already say where you are.
- **Don't** structure a page as a grid of identical cards; use titles, directory rows, ruled listings and About's bands.
- **Don't** scatter symbols as ornament; every glyph has one job (see Glyphs), and emoji never appear.
- **Don't** stick stars or stickers round the wordmark, add a site-wide game, or link llms.txt from the pages; it's for agents, who find it through the Markdown versions of each page.
- **Don't** auto-advance reading content; only the Lights renders flip on their own. Stories sit still and are all visible at once.
- **Don't** label a technology list (no "Kit:" or "Stack:"); list only what the work really used.
- **Don't** add a site-wide pause, a pause shortcut or a pause in the header or remote. Anything that moves on its own carries its own pause key right beside it: PAUSE on the Lights renders, STOP on the 404 search.
- **Don't** add controls without words: every key says what it does, or carries an accessible label.
