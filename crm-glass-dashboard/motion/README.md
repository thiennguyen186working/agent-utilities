# Glass Motion kit

A small motion layer for dashboards, taken from the CRM glass template in this folder.
Two files, no dependencies: `motion.css` (about 9 KB) and `motion.js` (about 7 KB).

What it does, in the order you see it when a page opens:

1. **Plates land first.** Each glass panel scales up from 96.5% and un-blurs. Its content follows a beat later, rising 6 px out of a blur.
2. **Cards cascade.** Cards rise 14 px out of a 14 px blur, one after another, 45 ms apart, capped at 16 steps so late cards never wait long.
3. **Numbers count up.** Any number in an element is counted from 0 with an expo ease. Prefixes and suffixes like `$`, `M`, `%`, `/ 5` and thousands commas are kept.
4. **Charts draw.** Bars grow from the bottom one by one (or from the left for horizontal bars), lines draw along their path, area fills wipe in from the left, rings and gauges sweep to their value.
5. **Page changes blur out.** The old view fades and blurs away together in 220 ms, then the new one cascades in.

Plus the small things: a pill that slides between tabs and grows with its label, hover lift on cards, press scale on buttons, tooltips that pop out of a blur, dialogs that spring in over a blurred scrim, toasts, a pinging status dot, skeleton shimmer, content swaps for carousels and filtered grids, and two extras not seen in the source video: a pointer glow and a light sweep on hover.

`prefers-reduced-motion` turns all of it off, and so does `<html data-motion="off">`. Numbers then show their final value at once.

## Drop it into a template in 3 steps

```html
<link rel="stylesheet" href="motion/motion.css">
<script src="motion/motion.js"></script>
```

1. Copy the `motion/` folder next to your `index.html` and add the two tags above (the script at the end of `<body>`).
2. Tag what should move, either with attributes in your HTML (table below) or in one call with `M.auto({...})`.
3. Call `M.play(pageElement)` when a page is shown, or `M.transition(oldPage, newPage)` when you switch pages.

## Tokens (all in `:root` in motion.css)

| Token | Default | What it sets |
|---|---|---|
| `--m-speed` | `1` | Multiplies every duration. `2` is twice as slow. motion.js reads it too. |
| `--m-d1` / `--m-d2` / `--m-d3` | 220 / 560 / 900 ms | Small things and exits / card entrances / charts |
| `--m-stagger` | 45 ms | Gap between cards in a cascade |
| `--m-content-delay` | 160 ms | How long a plate waits before its content follows |
| `--m-bar-stagger` | 38 ms | Gap between bars |
| `--m-ease` / `--m-ease-in` / `--m-spring` | curves | Soft landing / exits / small overshoot for pills, bars and pops |
| `--m-rise` / `--m-blur` / `--m-scale` | 14px / 14px / .965 | How far, how blurred and how small things start |
| `--m-lift` / `--m-lift-shadow` | -5px / shadow | Hover lift |

Keep the timing tokens in the form `calc(<n>ms * var(--m-speed))`: motion.js reads the `<n>` from them so JS and CSS stay in step.

## Attributes and classes

| Put this on an element | It does |
|---|---|
| `data-m="plate"` | Glass panel lands blurred and small, its children follow |
| `data-m="rise"` / `"pop"` / `"left"` / `"fade"` | Card entrances: up, scale, from the left, blur only |
| `data-m-i="3"` | Fixes the element's place in the cascade |
| `style="--m-delay:200ms"` | Adds a delay to one element |
| `data-m-count` | Counts its text up. Or give the final text: `data-m-count="$9.25M"`. Optional `data-m-from`, `data-m-dur` (ms) |
| `data-m-bars` / `data-m-bars="x"` | Its children grow from the bottom / from the left, staggered |
| `data-m-draw` | An SVG path draws itself |
| `data-m-wipe` | Reveals from left to right (good for area fills) |
| `data-m-ring="72"` | An SVG circle or arc sweeps to 72% (works for donuts and gauges) |
| `data-m-dot` | An SVG dot pops in after the line has drawn |
| `class="m-lift"` | Lifts 5 px on hover. Works together with `data-m` |
| `class="m-press"` | Scales to 96% while pressed. If the element has its own `transition`, add `scale var(--m-d1) var(--m-spring)` to it |
| `class="m-glow"` | Soft light follows the pointer (call `M.glow()` once) |
| `class="m-shine"` | A light sweep crosses the card on hover |
| `data-tip="Reports"` (+ `data-tip-side="bottom"`) | Tooltip that pops out of a blur |
| `class="m-ping"` | Status dot with a repeating ping |
| `class="m-skel"` | Skeleton shimmer |

## JS API (`window.M`)

| Call | Use it for |
|---|---|
| `M.play(scope)` | Play every entrance, count and chart inside `scope`. Cards far below the fold wait until they scroll in. Safe to call again to replay. |
| `M.transition(oldEl, newEl, {show, hide})` | Blur the old view out, then show and play the new one. By default it toggles `hidden`. |
| `M.leave(el)` | Only the blur-out. Returns a promise. |
| `M.slider(nav, itemSelector, activeSelector)` | Adds the sliding pill. Returns `{ move(el) }`; call `move(newActive)` when the selection changes. |
| `M.swap(el, el => { el.innerHTML = ... })` | Fades the content out, re-renders it and plays the new content in. Use for carousels and filtered grids. |
| `M.count(el)` / `M.countTo(el, '$335K')` | Count up from 0 / roll from the current number to a new one |
| `M.open(scrim)` / `M.close(scrim)` | Dialog in and out. The scrim gets `m-scrim`; its first child is the dialog. Focus goes in and comes back. |
| `M.toast('Saved')` | Toast at the bottom, gone after 2.6 s |
| `M.auto(map, scope)` | Tag an existing template by selectors, then play it |
| `M.reduced()` | `true` when motion is off |

## Applying it to the other two templates in this repo

Both templates already have a small count-up of their own that reads `data-count`. Turn that off when you use the kit, or the numbers will be animated twice: remove the call to their `countUp()` and use `data-m-count` (or `M.auto({ count: ... })`) instead.

**Soft UI dashboard** (`soft-ui-dashboard/index.html`): after the page renders, and again in the hash router after each page change:

```js
M.auto({
  plate: '.card',
  count: '.card.kpi .val',
  lift: '.card.kpi',
  press: '.btn, .chip',
}, document.querySelector('.view:not([hidden])') || document.body);
```

**Glassy dashboard** (`glassy-dashboard/index.html`): its pages are `.view` elements shown with the class `on`, and its cards already have a `.rise` keyframe of their own. Inside `go(id)`, drop the `.rise` animation and switch views through the kit:

```js
const oldV = document.querySelector('.view.on'), newV = document.getElementById('v-' + id);
M.transition(oldV, newV, { show: v => v.classList.add('on'), hide: v => v.classList.remove('on') });
M.auto({
  rise: '.page-h',
  plate: '.card, .stat',
  count: '.stat .v',
  barsX: '.bar',            // progress bars: their one child grows from the left
  press: '.btn',
}, newV);
```

The Glassy line and bar charts are SVGs drawn by script, so tag their paths (`data-m-draw`, `data-m-wipe`) where the script creates them. Soft UI's cards already use a `.fade` class of their own; remove it where the kit takes over. Anything not tagged simply stays still.

## Notes

- Elements tagged with `data-m` start invisible until `M.play` runs on them. If a page never calls it, nothing shows. Call `M.play(document.body)` once at the end as a safety net.
- The kit animates `opacity`, `transform`, `filter`, `translate` and `scale`. Avoid putting your own `transition` shorthand on the same elements, because it replaces the kit's.
- Browser support: anything current (Chrome, Edge, Safari 16+, Firefox). `@property` is used only by the template's hero glow, not by the kit.
