# SCAPE° — Das Streben nach Gleichgewicht

A browser-only simulation in three stages, each showing the same principle at
a larger scale: everything strives for balance – nature always evens out
differences. Stage 1 has a difference meter; in stage 3 the visitor measures
the wind with their own station. Stage headers are slim: title only (stage 1
adds one short line).

- **Stage 1 – Ausgleichsströme** (`#stufe-1`): two experiments.
  **Warm & kalt** (first): a warm and a cold block joined by a channel with a
  gate, like the classic "Hot → heat flow → Cold" picture. Block colours show
  their (model) temperature, 60 °C and 10 °C at the start, plus the (model)
  pressure per block (particles × kinetic energy; 1013 hPa when balanced –
  it evens out much faster than the temperature); when the gate is
  open, fast particles carry heat across and an arrow "Wärmestrom" points
  from warm to cold until both are "lauwarm". **Tinte in Wasser**: a drop of
  ink spreads through the glass (tap the water for a new drop).
  The "Wärmestrom" arrow disappears for good once the blocks are balanced
  (no flicker from the random wobble). Below: the info text "Immer
  dasselbe" and topics, among them "Wenige Arten – viele Arten" (4 particles
  in 2 halves, all 16 ways: 1 – 4 – 6 – 4 – 1) and entropy. Square stage.
- **Stage 2 – Land-See-Wind** (`#stufe-2`): a cross-section through sea,
  coast and air in a tall picture (900 × 690). The visitor decides only the
  **time of day**: drag the sun (at night the moon) across the sky, or use
  the day bar (night | morning | midday | evening | night, with a sun/moon
  knob); the "Zeit läuft" switch lets the day run by itself (off by
  default). Everything else follows on its own: land and sea warm up at
  different speeds, the air circulates, smoke, flag and boat react. A banner
  names the wind and its cause in plain words ("SEEWIND →" / "Das Land ist
  wärmer als das Meer"); thermometers compare land and sea.
- **Stage 3 – Hoch und Tief** (`#stufe-3`): one map surface with the coastlines
  of Europe and the North Atlantic as a backdrop (synoptic scale); it starts
  with an Iceland low and an Azores high. Tools: **H** and **T** paint highs
  and lows (each with its own size, H larger by default; pressure rises
  gently while the finger is held down). The **wind vane** places a
  small measuring station (wind arrow, "7,6 m/s aus SO") that stays and
  keeps measuring while new highs and lows are painted; drag it to move it,
  tap it to remove it. There is no automatic readout – visitors measure
  themselves. Below the map in one row: a two-icon toggle for the view (circles =
  from above, layers = from the side, with a slider for where to cut) and
  on/off switches for Earth's rotation and for the pressure balance
  ("Ausgleich"; off = frozen).
  The side view is a west–east cross-section (x–z) along one latitude:
  surfaces of equal pressure bulge up over highs and dip over lows; air flows
  from high to low at the ground and back aloft, sinks in the high (sun) and
  rises in the low (clouds, rain when deep). Square stage; "H" blue, "T" red.

Each stage has an "Anleitung" button (how-to popup with all explanations)
and an "Aufgaben" button (tasks popup, with a progress count; the button
flashes when a task is solved). There are no Merke boxes.

| Stage | Tasks (success condition) |
|---|---|
| 1 | Warm & kalt: open the gate and close it again while the difference shows 1 % or less. Ink: wait until the difference is 5 % or less. |
| 2 | Start the task and bring the sailing boat to the shore within 30 s (time stands still during the task; the visitor drags the sun or the day bar); observe land breeze at night (after 21:00, land at least 2 °C cooler than the sea). |
| 3 | Wind force 8 measured with the visitor's own station; wind circling a strong low (rotation on, a low below −10 hPa); paint a strong high or low and wait until it has evened out (difference below 5 %). |

Longer explanations and one sentence on what each model simplifies sit in
collapsible topics below each stage.

## Run

Open `index.html` (double-click works, no build, no server, works offline),
or serve the folder with any static file server / GitHub Pages. Each part can
be opened directly via its hash (e.g. `index.html#stufe-2`).

URL switches for staff:

- `?kiosk` – exhibit mode: back to the start page after 3 minutes without touch.
- `?dev`, Shift+D or the small "Dev-Modus" button in the footer – dev mode:
  stage 2 gets switches for the sun, arrows, isobars, smoke and air particles;
  stage 3 for the sun (keeps creating new highs and lows), the arrows and
  the speed of the pressure balance (0.1× – 4×).
  Leaving dev mode restores the visitor defaults.

## Files

```
index.html          structure only (data-t placeholders for every text)
css/kit.css         shared SCAPE° components (same in every app)
css/app.css         layout of this app
js/view.js          phone/desktop layout switch (loaded in <head>)
js/texts.js         fills the texts from content/
js/brand.js         fills logo and footer line from the theme
js/kit.js           fullscreen button, hint badge, info notes, tasks/Merke, kiosk mode, dev mode
js/common.js        shared helpers: canvas views, difference meter, canvas text
js/stage1.js        particle box
js/stage2.js        sea breeze cross-section
js/stage3.js        weather map
js/app.js           navigation, task popups, dev button, animation loop
content/texts.de.js every visible text (edit or translate here)
theme/              the design: font, palette, logo, colours (see theme/README.md)
```

## Controls (same shape as the other SCAPE° exhibits, e.g. the Chaos-Pendel)

Under every picture: a control row – the big yellow main button
(Ausgleichsströme: open/close the gate or a new drop; Land-See-Wind and
Hoch und Tief: ▶/❚❚), a "Tempo" select (langsam/normal/schnell), ↻ to start
again, and (i), which opens the explanations right under the row. Settings
with a value sit in a boxed slider panel (time of day; size of H/T in km
with the Earth's rotation switch and the view toggle, picture plus word).
In Hoch und Tief the tools Hoch / Tief / Messen are chips inside the
picture. Tasks: a full-width "Aufgaben" button with the progress; on the
desktop the numbered list unfolds under it, on phones it opens as a pop-up.
The stages are cream; on the desktop they fill the left column and the
screen height.

## Style rule: numbers never move the layout

Changing values use **tabular figures** (every digit the same width,
CSS `font-variant-numeric: tabular-nums`, set in `css/kit.css`) and sit in
boxes of fixed minimum width; changing labels are left-aligned or in boxes
that only grow in large steps. Otherwise the text around a value jumps
whenever the number of digits changes (a "layout shift").

## Layout

Sticky header with the numbered stage buttons (1 Ausgleichsströme · 2 Land-See-Wind ·
3 Hoch und Tief) and the view toggle; every part ends with a
"Weiter zu … →" button. Phone: selection, the simulation with its
meter at full width, controls, "Anleitung" and "Aufgaben" buttons, topics. Desktop
(automatic from 1000 px, or via the "Desktop-/Handy-Ansicht" toggle,
remembered for this app only): the simulation on the left, sized to fit the
screen; selection, controls, "Anleitung"/"Aufgaben" buttons on the right. Every
simulation has a fullscreen button; in fullscreen the drawing keeps its shape
and is centred.

## Adapting

Design: `theme/` only – each part has its own colour combination
(`[data-stage="…"]` block at the end of `theme.css`), canvas colours are in
`THEME.streben` (`theme.js`). Texts: `content/texts.de.js` only. Founders
Grotesk is used when installed, otherwise the system fallback.
