# Pilot: Start page

Isolated Astro static build (`base: /ranga`) for measuring design-board fidelity. Does not share code with other portfolio branches.

## Quick start

```bash
cd pilot-start
npm install
npm run sync-board    # copy uploads/ → reference/board/
npm run build         # fails until start.html exists
npm run build:stub    # infrastructure-only build (no locked copy)
npm run preview
```

See `docs/start-design-spec.md` for tokens, motion rules, and the fidelity checklist.