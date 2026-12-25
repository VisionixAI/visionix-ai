# visionix-ai

Landing page and docs for Visionix, a concept for zone-based presence detection: split a room into grid zones, detect people per zone from a camera, and switch devices off in empty zones. The detection pipeline isn't in this repo.

## Run

```bash
npm install
npm run dev
```

## Layout

- `app/` — Next.js pages and global styles
- `components/` — landing page UI
- `lib/` — documentation markdown
- `public/` — images and favicons
- `next.config.ts`, `postcss.config.mjs`, `tsconfig.json` — project config

## License

MIT. See [LICENSE](LICENSE).
