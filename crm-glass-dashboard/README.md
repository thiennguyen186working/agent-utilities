# CRM glass dashboard

A dummy sales CRM dashboard in a dark smoked-glass style, built after a short Facebook reel ("Glassy Dashboard V43" by Code XR). All data, names and companies are made up.

Open `index.html` in a browser. No build step. It loads the Inter font from Google Fonts and the motion kit from `motion/`.

## What is in it

- **Shell:** one big smoked-glass window over a painted, out-of-focus warm room; floating icon rail with tooltips; search pill whose placeholder follows the page; pill tabs (Overview, Leads, Pipeline, Contacts, Companies, More) with a highlight that slides, and grows into the page name when the page lives under More; bell with a pinging dot; profile chip.
- **Overview:** 6 KPI tiles with sparklines, Hot deals, a "Hot this week" hero with a glow that changes colour per deal and a 1/3 pager, "Pick up where you left off", Accounts to watch.
- **Companies:** 3 stat tiles, filter chips (All, Growing, Steady, At risk) that re-count the stats, 8 gradient account cards with gauges, rings, bars and lines, an Add company dialog.
- **Reports:** 6M/12M switch, export chips, 4 KPIs, revenue vs target with dashed forecast bars, win-rate area chart, pipeline by stage, deals by owner, revenue by industry.
- **Support:** 4 KPIs, Board/List switch, a ticket board you can drag cards across, a New ticket dialog, by channel, satisfaction gauge, new tickets per day.
- **Also:** Leads table, Pipeline board (drag and drop), Contacts cards, and empty-state pages for Products, Quotes & invoices, Campaigns, Inbox, Calendar, Tasks and Settings.
- **Motion panel** (wave icon, top right): replay the page, slow the motion down 2.5× or 6× to study it, or switch it off.

## Motion

Everything that moves comes from the reusable kit in `motion/`. See `motion/README.md` for the tokens, attributes, JS API and how to drop it into the Soft UI and Glassy templates.

## Design tokens

At the top of the `<style>` block in `index.html`: ink colours, three glass layers, eight accent colours for account cards, shadows, radii and type sizes.
