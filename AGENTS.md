# The Workshop: rules for adding projects

This repo is a personal project portfolio, published with GitHub Pages at https://rseaver06-ui.github.io/.
More than one AI coding tool edits it (Claude, Grok and others). Follow these rules exactly so every entry looks and reads the same.

## The one rule that matters most
**All project content lives in `projects.json`.** To add, update, move or archive a project, edit `projects.json` (and add an image in `img/` if there is one). Do **not** edit `index.html` to add content. The page builds every card from the JSON automatically.

Only change `index.html` (design/layout) when the owner explicitly asks for a design change.

## Adding a project, step by step
1. Gather facts from the project itself (its README, code and git history). Don't invent features.
2. If the project has a git repo, estimate time spent:
   `node tools/estimate-hours.mjs /path/to/that/repo`
   It prints `hours`, `hours_basis`, `started` and `updated`; copy them in. (Fetch real history first if the clone is shallow: `git -C /path fetch --depth=1000`.)
3. Add a screenshot as `img/<id>.jpg` (rules below), or set `"image": null`.
4. Add the entry to `projects.json`. Copy the template below; keep **every** field, using `null` when empty.
5. Run `node tools/check.mjs`. It must print `✓`. Fix anything it reports.
6. Preview: `python3 -m http.server` in this folder, then open http://localhost:8000.
7. Commit with a message like `Add <Title>` or `Move <Title> to Archived`, then push to `main`. The site updates in 1–2 minutes.

## Entry template
```json
{
  "id": "kebab-case-name",
  "title": "Project Title",
  "status": "deployed",
  "kind": "game",
  "tagline": "One fun sentence, 80 characters max.",
  "about": "One or two sentences on what it does and what makes it fun. 240 characters max.",
  "use_case": "Who it's for and when they'd use it. 120 characters max.",
  "ai_tools": ["Claude Opus 5.5"],
  "stack": ["HTML", "JavaScript"],
  "hours": 3.5,
  "hours_basis": "commits",
  "color": "blue",
  "image": "img/kebab-case-name.jpg",
  "links": [
    { "label": "Play", "url": "https://..." },
    { "label": "Code", "url": "https://github.com/..." }
  ],
  "started": "2026-11",
  "updated": "2026-11",
  "note": null
}
```

## Field rules
| Field | Rule |
|---|---|
| `id` | kebab-case, unique, never changes. Matches the image file name. Usually the repo name. |
| `title` | The project's real name, max 40 chars. |
| `status` | `deployed` = people can use it now. `in-progress` = actively being built. `archived` = stopped or replaced. |
| `kind` | One of: `game`, `tool`, `app`, `plugin`, `experiment`, `art`. |
| `tagline` | Max 80 chars. Casual and fun, like telling a friend. No buzzwords ("revolutionary", "seamless", "leverage"). |
| `about` | Max 240 chars, 1–2 sentences. Concrete features over adjectives. |
| `use_case` | Max 120 chars. Who uses it and for what. |
| `ai_tools` | 1–4 items. The AI coding tools that wrote the code, using exact model/product names from commit trailers (`Co-Authored-By:`) or the owner. Examples: `Claude Opus 5.5`, `Claude Fable 5.1`, `Claude`, `Grok`. If only art came from a tool, still list it and say so in `note`. If unknown, ask the owner; don't guess. |
| `stack` | 1–4 items: languages or frameworks (`Python`, `pygame`, `HTML`, `JavaScript`). |
| `hours` | Number or `null`. Round to one decimal. |
| `hours_basis` | `commits` (from tools/estimate-hours.mjs), `tracked` (owner tracked it), or `estimate` (owner's rough guess). `null` only when `hours` is `null`. |
| `color` | One of: `red`, `orange`, `yellow`, `green`, `teal`, `blue`, `purple`, `pink`. Pick one that suits the project's own look; avoid repeating a neighbor's color in the same section when possible. |
| `image` | `null` or `img/<id>.jpg` (`.png`/`.webp` allowed). |
| `links` | 0–3 items. `label` is one of `Play`, `Code`, `Install`, `Watch`, `Read`. URLs must be `https://`. Put the most fun link first (it becomes the colored button). Only link `Code` for **public** repos. |
| `started` / `updated` | `YYYY-MM`. Bump `updated` whenever the project changes. |
| `note` | `null` or max 100 chars. A handwritten-style aside: why it was archived, what's next, a fun fact. |

## Images
- 16:10 landscape, exactly **800×500**, JPG, under 250 KB (aim for ~100 KB).
- A real screenshot of the project in use (title screen or gameplay). No mockups of things that don't exist.
- No faces, names, emails or anything personal visible in the image.

## Moving projects between sections
Change only `status` (and `updated`, and usually `note`). Archiving: set `"status": "archived"` and a `note` saying why, e.g. `"Retired in favor of Arch Breaker 2."` Never delete an entry unless the owner asks.

## Voice
This is a fun hobby shelf, not a résumé. Write like the builder is showing a friend around the garage: short, specific, a little playful. No corporate language, no exaggerated claims, no emoji.

## Privacy (this repo is public)
- No real names, home location, employer, job plans, family members, emails or phone numbers. Not in JSON, images, commit messages or code comments.
- Describe projects only. Don't explain *why* the owner personally built something beyond the fun of it.
- Never put private repo URLs in `links`.

## Don'ts
- Don't add fields that aren't in the template (the checker will fail).
- Don't reorder the JSON by hand to change the page order. The page sorts each section by `updated` (newest first).
- Don't add libraries, build steps or frameworks. The site is plain HTML + one JSON file.
