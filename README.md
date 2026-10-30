# vishalbanwari.tech

My portfolio, built as a walk by a lake in a pine forest: night by default, day on request, with a trail that draws itself down the page as you scroll.

Plain HTML, CSS and JavaScript. No framework, no build step, no animation library.

- **The scene** (pines, lake shimmer, stars, fireflies, grass) is generated in `script.js` from a seeded random number generator, so it is the same forest on every visit.
- **The cairn** by the lake is clickable. Stack seven stones and the eighth topples it.
- **Motion** respects `prefers-reduced-motion`, and the page works without JavaScript for reading.
- **Analytics** are cookieless (Cloudflare Web Analytics), so there is no consent banner.

Run it locally:

```bash
python3 -m http.server 8000
```

Then open http://localhost:8000.

Selected work, research and contact details are on the site itself: https://vishalbanwari.tech
