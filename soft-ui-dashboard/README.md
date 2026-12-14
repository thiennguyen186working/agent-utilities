# Soft UI dashboard

A single-file dummy admin dashboard in the neumorphism (soft UI) style. Open `index.html` in a browser; no build step.

Built from a reference screenshot and a short screen recording of a soft UI dashboard. The code and dummy data are original.

## What is inside

- Screens: Store overview, Sales performance, Product performance, Activity, Orders, To pack, Product catalog, Low stock, Store team, Roles and permissions, Invitations, Notifications, Store settings, Components (live style guide), Sign in.
- Dialogs: Quick edit product, Choose images, command palette (Cmd/Ctrl + K).
- Light and dark mode (sun button in the icon rail).

## Reusing the style

All design tokens sit in one `:root` block at the top of the `<style>` tag:

- **Colour:** `--bg`, `--panel`, `--well`, `--ink`, `--ink-2`, `--muted`, `--accent`, `--accent-2`, status colours.
- **Elevation:** `--out-sm`, `--out`, `--out-lg` (raised) and `--in-sm`, `--in` (sunken). Each is a light shadow top left plus a dark shadow bottom right, built from `--hl` and `--sd`.
- **Radius, spacing, type:** `--r-*`, `--s*`, `--t-*`.

The dark palette overrides the same variables under `:root[data-theme=dark]`.

Rules that make the style work:

1. Surfaces share the ground colour. Depth comes only from the shadow pair.
2. Navigation and charts sit in sunken wells; cards and buttons are raised.
3. Low contrast, near-black text, one dark slate accent used sparingly.
