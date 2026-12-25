# visionix-ai

Landing page and docs for Visionix, a college project that splits a camera frame into zones and marks each zone occupied or empty. The detection pipeline lives in [VisionixAI/visionix](https://github.com/VisionixAI/visionix).

Live site: [visionix.sreecharandesu.in](https://visionix.sreecharandesu.in)

## Deployment

Production is served by the Vercel project `visionix-ai` in `sreecharan-desus-projects`.

| URL | Role |
| --- | --- |
| [https://visionix.sreecharandesu.in](https://visionix.sreecharandesu.in) | Production custom domain. Returns HTTP 200. |
| [https://visionix-ai.vercel.app](https://visionix-ai.vercel.app) | Vercel production alias. Redirects to the custom domain. |
| [https://visionix-nmo5eyy6q-sreecharan-desus-projects.vercel.app](https://visionix-nmo5eyy6q-sreecharan-desus-projects.vercel.app) | Preview of `cursor/vercel-ready-landing-aa68`. Serves this landing app. Unsigned visits require Vercel Authentication. |

No database is required. The custom domain is public. The preview URL requires Vercel Authentication.

## Run

```bash
npm install
npm run dev
```

Production build:

```bash
npm run build
npm start
```

## Vercel

This is a standard Next.js App Router project. No `vercel.json` is required.

| Setting | Value |
| --- | --- |
| Framework | Next.js |
| Install command | `npm install` |
| Build command | `npm run build` |
| Output | Next.js default |
| Node.js | 20.9 or newer |

### Environment variables

None are required to build or run the site.

| Name | Required | Purpose |
| --- | --- | --- |
| `NEXT_PUBLIC_SITE_URL` | No | Public origin for metadata, Open Graph, sitemap, and robots. Defaults to `https://visionix.sreecharandesu.in`. |

Do not commit `.env` files. Copy `.env.example` if you need a local override.

## Layout

- `app/` — pages, error and not-found views, sitemap
- `components/` — landing, docs, and diagram UI
- `lib/` — site constants and documentation markdown
- `public/` — images and favicons

## License

MIT. See [LICENSE](LICENSE).
