# Glassy dashboard

A single-file dummy personal finance dashboard in a glassmorphism style (frosted glass panels over a soft, blurred room). Open `index.html` in a browser; no build step.

Built from a short screen recording of a glass style finance dashboard. The code and dummy data are original.

## What is inside

- Screens: Overview, Activity, Savings and goals, Reports, Components (live style guide).
- Dialogs: Send money (people picker, quick amounts, success state), Add money to a goal, New goal.
- Notifications popover, toasts, a prompt bar that routes simple requests (for example "send $40 to Sam" opens Send money with Sam picked).
- Light and dark mode (moon button in the left icon rail).

## Reusing the style

All design tokens sit in one `:root` block at the top of the `<style>` tag:

- **Colour:** `--ink`, `--ink-2`, `--muted`, `--accent` (coral), `--teal`, status colours and `--cat-1` to `--cat-5` for charts.
- **Glass:** three layers by opacity, `--glass-shell` (floating chrome), `--glass-card` (cards) and `--glass-tile` (tiles inside cards), plus `--glass-line` (the light rim) and `--glass-hi` (the top inner highlight). Blur is `--blur-shell` (big panels) and `--blur-card` (cards, rich mode only); `--glass-solid` replaces the blur on phones.
- **Elevation:** `--shadow-shell`, `--shadow-card`, `--shadow-pop`.
- **Radius, spacing, type, motion:** `--r-*`, `--s*`, `--t-*`, `--ease`.

The dark palette overrides the same variables under `[data-theme=dark]`.

Rules that make the style work:

1. There must be something behind the glass. The backdrop is a painted, blurred room; flat backgrounds kill the effect.
2. Each layer is a little more opaque than the one under it, and every glass surface has a 1px light rim and a top highlight.
3. Text stays near black on glass. Colour comes from one coral accent and one teal, used for numbers and small marks, while main buttons are dark pills.
4. Navigation floats: a left icon rail, a bottom tab dock with a sliding pill, and a top bar, all detached from the page edges.

## Motion

The page uses the light Glass Motion kit in `motion/` (same files as `crm-glass-dashboard/motion`). Pages cascade in on their first visit, numbers count up, charts draw, goal rings sweep and progress bars grow. Live blur stays on the big glass panels only; cards get it back in rich mode. Phones and app webviews get no live blur. Add `data-motion="rich"` to `<html>` for blurred entrances on desktop, or `data-motion="off"` to switch motion off. See `motion/README.md`.
