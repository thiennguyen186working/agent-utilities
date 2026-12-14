# Glass Motion kit (v1.2, light)

A small motion layer for dashboards, taken from the CRM glass template in this repo.
Two files, no dependencies: `motion.css` (about 12 KB) and `motion.js` (about 15 KB, half of it comments).

**Light by default.** Entrances move only `opacity` and `transform`, which phones and app webviews draw cheaply. Nothing in the kit uses blur unless you turn on rich mode, and each page cascades in on its first visit only. v1.1 blurred every card in and lagged inside mobile webviews; v1.2 fixes that.

What it does, in the order you see it when a page opens:

1. **Plates land first.** Each panel scales up from 97.5%. Its content follows a beat later, rising 5 px.
2. **Cards cascade.** Cards rise 12 px (8 px on phones), 40 ms apart, capped at 16 steps so late cards never wait long.
3. **Numbers count up.** Any number in an element is counted from 0 with an expo ease. Prefixes and suffixes like `$`, `M`, `%`, `/ 5` and thousands commas are kept.
4. **Charts draw.** Bars grow from the bottom one by one (or from the left for horizontal bars), lines draw along their path, area fills wipe in from the left, rings and gauges sweep to their value.
5. **Page changes fade out.** The old view fades away together in 200 ms, then the new one cascades in. A page you have already seen shows at once.

Plus the small things: a pill that slides between tabs and grows with its label, hover lift on cards, press scale on buttons, tooltips, dialogs that spring in over a scrim, toasts, a pinging status dot, skeleton shimmer, content swaps for carousels and filtered grids, a pointer glow and a light sweep on hover. Hover effects (lift, glow, sweep, tooltips) only run where there is a real mouse.

## Modes

Set on `<html>`:

| Mode | How | What you get |
|---|---|---|
| Light | nothing (default) | Opacity and transform only, no blur anywhere. Smooth on phones and inside app webviews. |
| Rich | `<html data-motion="rich">` | Adds blur to entrances, exits, tooltips, swaps, and a blurred scrim and toast. Only applies on a large screen (1024 px and up) with a mouse; phones and tablets stay light even when it is set. `M.rich()` tells you whether it is active. |
| Off | `<html data-motion="off">`, or the OS "reduce motion" setting | No motion. Numbers show their final value at once. |

## Drop it into a template in 3 steps

```html
<link rel="stylesheet" href="motion/motion.css">
<script src="motion/motion.js"></script>
```

1. Copy the `motion/` folder next to your `index.html` and add the two tags above (the script before your own script).
2. Tag what should move, either with attributes in your HTML (table below) or in one call with `M.auto({...})`.
3. Call `M.transition(oldPage, newPage, { once: pageKey })` when you switch pages, or `M.play(pageElement, { once: pageKey })` when one is shown.

Keep your own glass light too. Live `backdrop-filter` blur is what costs most on phones: keep it on one or two big panels, drop it from cards, and turn it off under `@media (max-width:760px),(pointer:coarse)` with a more solid background instead. The three templates in this repo show how.

## Tokens (all in `:root` in motion.css)

| Token | Default | What it sets |
|---|---|---|
| `--m-speed` | `1` (`.85` on phones) | Multiplies every duration. `2` is twice as slow. motion.js reads it too. |
| `--m-d1` / `--m-d2` / `--m-d3` | 200 / 480 / 820 ms | Small things and exits / card entrances / charts |
| `--m-stagger` | 40 ms | Gap between cards in a cascade |
| `--m-content-delay` | 120 ms | How long a plate waits before its content follows |
| `--m-bar-stagger` | 34 ms | Gap between bars |
| `--m-ease` / `--m-ease-in` / `--m-spring` | curves | Soft landing / exits / small overshoot for pills, bars and pops |
| `--m-rise` / `--m-scale` | 12px / .975 | How far and how small things start |
| `--m-blur` | 12px | Rich mode only: how blurred cards start |
| `--m-lift` / `--m-lift-shadow` | -4px / shadow | Hover lift |

Keep the timing tokens in the form `calc(<n>ms * var(--m-speed))`: motion.js reads the `<n>` from them so JS and CSS stay in step.

## Attributes and classes

| Put this on an element | It does |
|---|---|
| `data-m="plate"` | Panel lands small, its children follow |
| `data-m="rise"` / `"pop"` / `"left"` / `"fade"` | Card entrances: up, scale, from the left, opacity only |
| `data-m-i="3"` | Fixes the element's place in the cascade |
| `style="--m-delay:200ms"` | Adds a delay to one element |
| `data-m-count` | Counts its text up. Or give the final text: `data-m-count="$9.25M"`. Optional `data-m-from`, `data-m-dur` (ms) |
| `data-m-bars` / `data-m-bars="x"` | Its children grow from the bottom / from the left, staggered. Works for SVG `<g>` of bars and for HTML progress bars |
| `data-m-draw` | An SVG path draws itself |
| `data-m-wipe` | Reveals from left to right (good for area fills) |
| `data-m-ring="72"` | An SVG circle or arc sweeps to 72% (works for donuts and gauges) |
| `data-m-dot` | An SVG dot pops in after the line has drawn |
| `class="m-lift"` | Lifts 4 px on hover. Works together with `data-m` |
| `class="m-press"` | Scales to 96% while pressed. If the element has its own `transition`, add `scale var(--m-d1) var(--m-spring)` to it |
| `class="m-glow"` | Soft light follows the pointer (call `M.glow()` once; does nothing on touch screens) |
| `class="m-shine"` | A light sweep crosses the card on hover |
| `data-tip="Reports"` (+ `data-tip-side="bottom"`) | Tooltip on hover or keyboard focus |
| `class="m-ping"` | Status dot with a repeating ping |
| `class="m-skel"` | Skeleton shimmer |

## JS API (`window.M`)

| Call | Use it for |
|---|---|
| `M.play(scope, { once, fromViewport })` | Play every entrance, count and chart inside `scope`. With `once: 'key'` it plays the first time only and shows the end state after that. Cards far below the fold wait until they scroll in (`fromViewport: false` turns that off). |
| `M.transition(oldEl, newEl, { show, hide, once })` | Fade the old view out, then show and play the new one. By default it toggles `hidden`. With `once`, a view already seen swaps at once with no fade or cascade. |
| `M.seen(key)` / `M.forget(key)` | Whether a page key has played / let it play again (for a Replay button). `M.forget()` clears all. |
| `M.settle(scope)` | Put everything in its end state at once, no animation (after a re-render, a search or a theme switch). |
| `M.draw(scope)` | Replay only the charts and numbers inside `scope`, right away (after a data or period change). |
| `M.leave(el)` | Only the fade-out. Returns a promise. |
| `M.slider(nav, itemSelector, activeSelector, { key })` | Adds the sliding pill. Returns `{ move(el) }`; call `move(newActive)` when the selection changes. Pass `key` when the nav is rebuilt on every render, so the pill still slides from where it was. |
| `M.swap(el, el => { el.innerHTML = ... })` | Fades the content out, re-renders it and plays the new content in. Use for carousels and filtered grids. |
| `M.count(el)` / `M.countTo(el, '$335K')` | Count up from 0 / roll from the current number to a new one |
| `M.open(scrim)` / `M.close(scrim)` | Dialog in and out. The scrim gets `m-scrim`; its first child is the dialog. Focus goes in and comes back. |
| `M.toast('Saved')` | Toast at the bottom, gone after 2.6 s |
| `M.auto(map, scope)` | Tag an existing template by selectors, then play it |
| `M.reduced()` / `M.rich()` | Whether motion is off / rich mode is active |

Cards that have landed get the class `m-done`, which removes their cascade delay so hover and later changes react at once.

## Where it is used in this repo

- **crm-glass-dashboard**: the source. Its Motion menu (top bar) switches Light, Rich and Off, slows everything down and replays a page.
- **soft-ui-dashboard**: `tagMotion()` tags each page after it renders; `playMotion(mode)` plays it once per page, draws charts again on a period change and replays only the table on a filter or page change.
- **glassy-dashboard**: `tagView()` turns its `.rise` cards into kit entrances; `go()` switches views with `M.transition(..., { once })`; the SVG charts are built at their final size and tagged (`data-m-bars`, `data-m-draw`, `data-m-wipe`, `data-m-ring`).

## Notes

- Elements tagged with `data-m` start invisible until `M.play` or `M.settle` runs on them. If a page never calls either, nothing shows.
- The kit animates `opacity`, `transform`, `translate` and `scale` (plus `filter` in rich mode). Avoid putting your own `transition` shorthand on the same elements, because it replaces the kit's.
- Browser support: anything current (Chrome, Edge, Safari 16+, Firefox).
