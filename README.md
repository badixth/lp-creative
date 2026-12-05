# lp-creative

Loyal Primus creative concepts, published as static previews.

| Path | Concept | Source of truth |
| --- | --- | --- |
| `login/` | Glass sign-in concept (day/dark video themes, Glisse fields). Static mockup with no real authentication; form entries never leave the page. | `login-concept-v2` |
| `email/` | Personal-message email, v27: blue header logo, continuous gift ribbon, three promotional cards, location-free footer. | `email-layout-v27` |
| `not-found/` | Underwater 404 page concept: draggable silver digits and globe, fluid water, sound and pause controls. | `Codex/2026-12-05/https-living-ui-dev-404-https/outputs/loyal-primus-404` |
| (external) | Christmas campaign homepage concept, hosted as its own Vercel project at `loyal-primus-christmas-campaign.vercel.app`. | `loyal-primus-site-sync-v1/christmas-homepage-preview-v1` |

- `login/`: edit `src/portal.jsx`, then run `npm ci && npm run build` inside `login/` to regenerate `login.js`. Run it locally with `python3 serve.py --port 8934`.
- `email/`: `preview.html` shows desktop and mobile views. `email.html` is the sending template. `source/` holds the editable Blender scenes and build scripts, and `assets/*.png` holds the high-resolution render masters. Source files and masters are kept in git but excluded from the Vercel upload (`.vercelignore`).

Deployed as Vercel **preview** deployments only.
