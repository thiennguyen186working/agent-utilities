# Catalog

Everything in this repo, one entry per item, so a person or an agent can scan it once and pick what fits a request.

**For agents:** read the Quick index first. Match the request against each item's *Use it when* and *Tags*, then open only the folder you picked. Every entry has the same fields, in the same order. When you add something to the repo, add an entry here (template at the end).

Last updated: 2026-12-14.

## Quick index

| ID | Type | What it is | Tags |
| --- | --- | --- | --- |
| [soft-ui-dashboard](#soft-ui-dashboard) | UI template | Store admin dashboard, neumorphism (soft UI), light and dark, 15 screens | admin, e-commerce, neumorphism, soft-ui, light-theme, dark-mode, tables, forms |
| [glassy-dashboard](#glassy-dashboard) | UI template | Personal finance dashboard, frosted glass, light and dark, 5 screens and 3 dialogs | finance, fintech, banking, glassmorphism, savings, transfers, charts |
| [crm-glass-dashboard](#crm-glass-dashboard) | UI template | Sales CRM dashboard, dark smoked glass, 14 pages, motion settings panel | crm, sales, pipeline, kanban, dark-theme, glassmorphism, reports |
| [glass-motion-kit](#glass-motion-kit) | Code library (CSS + JS) | Drop-in animation layer for dashboards: cascades, count-ups, chart draws, page transitions, sliding pills | animation, motion, transitions, micro-interactions, charts, vanilla-js, no-dependencies |

## Pick by request

- "Make my admin or back-office UI look less generic / less AI-made" → **soft-ui-dashboard** (calm, low contrast) or **crm-glass-dashboard** (dark, premium).
- "A finance, banking, wallet or budgeting app screen" → **glassy-dashboard**.
- "A CRM, sales pipeline, deals board or reports page" → **crm-glass-dashboard**.
- "Add animations / make the dashboard feel alive / page transitions" → **glass-motion-kit**, on any HTML page.
- "Design tokens to copy into my own CSS" → any template: tokens sit in one `:root` block at the top of its `<style>`.
- "Something that must run smoothly on phones" → all four are tuned for it: no live blur on small screens, light motion by default.

---

## soft-ui-dashboard

- **Type:** UI template (single HTML file, no build)
- **Path:** [`soft-ui-dashboard/`](soft-ui-dashboard/)
- **What it is:** A dummy store admin dashboard in the neumorphism (soft UI) style. Raised cards and sunken wells share one ground colour; depth comes only from paired light and dark shadows.
- **Use it when:** you need a reference or starting point for an admin, e-commerce back office or internal tool, or want to restyle a flat generic admin into something softer and more designed.
- **Contents:** 15 screens (store overview, sales and product performance, activity, orders, to pack, catalog, low stock, team, roles, invitations, notifications, settings, live style guide, sign in); quick edit and image picker dialogs; command palette (Cmd/Ctrl + K); light and dark mode.
- **How to use:** open `index.html` in a browser. To reuse the style, copy the `:root` token block (`--bg`, `--panel`, `--well`, `--out-*`, `--in-*` shadows, radius, spacing, type) and follow the three rules in its README.
- **Motion:** uses the glass-motion-kit (`soft-ui-dashboard/motion/`). See `tagMotion()` and `playMotion()` in the script.
- **Key files:** `index.html`, `README.md`, `motion/`
- **Tags:** admin, dashboard, e-commerce, store, neumorphism, soft-ui, light-theme, dark-mode, tables, forms, command-palette, vanilla-js

## glassy-dashboard

- **Type:** UI template (single HTML file, no build)
- **Path:** [`glassy-dashboard/`](glassy-dashboard/)
- **What it is:** A dummy personal finance dashboard in a glassmorphism style: frosted panels over a painted, blurred room, floating rail, bottom dock and top bar.
- **Use it when:** you need a consumer-facing finance, banking, wallet, budgeting or savings screen, or a light, airy glass look.
- **Contents:** Overview, Activity, Savings and goals, Reports, Components (style guide); Send money, Add money and New goal dialogs; notifications popover; a prompt bar that routes simple requests ("send $40 to Sam"); currency switch; light and dark mode.
- **How to use:** open `index.html`. Copy the `:root` tokens: three glass layers (`--glass-shell`, `--glass-card`, `--glass-tile`), rim and highlight, `--blur-shell`, `--glass-solid` for phones. The style needs something behind the glass; keep the painted room or use a photo.
- **Motion:** uses the glass-motion-kit (`glassy-dashboard/motion/`). See `tagView()` and `go()` in the script.
- **Key files:** `index.html`, `README.md`, `motion/`
- **Tags:** finance, fintech, banking, wallet, budgeting, savings, transfers, glassmorphism, frosted-glass, light-theme, dark-mode, charts, svg-charts, vanilla-js

## crm-glass-dashboard

- **Type:** UI template (HTML file plus the motion kit, no build)
- **Path:** [`crm-glass-dashboard/`](crm-glass-dashboard/)
- **What it is:** A dummy sales CRM dashboard in a dark smoked-glass style, built to show off motion: one glass window over a warm blurred room, icon rail with tooltips, pill tabs with a sliding highlight.
- **Use it when:** you need a CRM, sales pipeline, deals board, accounts list or reports page, a dark premium look, or a live demo of what the motion kit can do.
- **Contents:** 14 pages (Overview, Leads, Pipeline, Contacts, Companies, Reports, Support and more); KPI tiles with sparklines; hero carousel; filter chips that re-count stats; drag-and-drop pipeline and support boards; Add dialogs; a Motion panel to replay pages, slow motion down and switch Light, Rich and Off.
- **How to use:** open `index.html`. Tokens are in `:root` at the top. Page bodies are built by the `V` functions in the script, one per page, so a page is easy to copy out.
- **Motion:** the source of the glass-motion-kit; every animation is the kit's.
- **Key files:** `index.html`, `README.md`, `motion/`
- **Tags:** crm, sales, pipeline, kanban, drag-and-drop, accounts, reports, dark-theme, glassmorphism, smoked-glass, carousel, vanilla-js

## glass-motion-kit

- **Type:** Code library (one CSS file, one JS file, no dependencies)
- **Path:** [`crm-glass-dashboard/motion/`](crm-glass-dashboard/motion/) (the same files are copied into `soft-ui-dashboard/motion/` and `glassy-dashboard/motion/`)
- **What it is:** A drop-in motion layer for dashboards, version 1.2 (light). Panels land and their content follows, cards cascade, numbers count up, bars grow, lines draw, rings sweep, pages fade between each other, pills slide between tabs, plus hover lift, press scale, tooltips, dialogs, toasts, skeletons.
- **Use it when:** a page feels static or cheap and should feel smooth and premium; you want consistent page transitions; or you want charts and numbers to animate without a chart library.
- **Light by default:** entrances move only opacity and transform, nothing is blurred, each page cascades in on its first visit only, and hover effects run only with a real mouse. This keeps it smooth on phones and inside app webviews.
- **Heavier effects (opt in):** add `data-motion="rich"` to `<html>` for blurred entrances, exits, tooltips, swaps and a blurred dialog scrim. It only applies on screens 1024 px and wider with a mouse; phones stay light. `data-motion="off"` (or the OS reduce-motion setting) turns all motion off.
- **How to use:** copy the `motion/` folder next to your page, add `<link rel="stylesheet" href="motion/motion.css">` and `<script src="motion/motion.js"></script>`, tag elements with `data-m="plate|rise|pop|left|fade"`, `data-m-count`, `data-m-bars`, `data-m-draw`, `data-m-ring`, `data-m-wipe`, then call `M.transition(oldPage, newPage, { once: key })` on page changes. Or tag a finished page in one call with `M.auto({ plate: '.card', count: '.kpi .value', ... })`. Full reference in its README.
- **Key files:** `motion.css`, `motion.js`, `README.md`
- **Tags:** animation, motion, transitions, page-transitions, micro-interactions, count-up, chart-animation, svg, tabs, toasts, dialogs, reduced-motion, mobile-friendly, vanilla-js, no-dependencies

---

## Adding an entry

Copy this block, keep the field order, and add a row to the Quick index (and a line under Pick by request if it answers a common ask).

```markdown
## <id: the folder name>

- **Type:** UI template | Code library | Prompt | Tool | Agent | Experiment
- **Path:** [`<folder>/`](<folder>/)
- **What it is:** one or two sentences, plain words.
- **Use it when:** the requests or situations it fits.
- **Contents:** what is inside (screens, functions, prompts, commands).
- **How to use:** the fastest way to run it or drop it into something else.
- **Key files:** the files that matter.
- **Tags:** lowercase, comma-separated keywords an agent would search for.
```
