# SalatSign website

Static English and Indonesian marketing site for the SalatSign Android TV app. Built with Astro, TypeScript and self-hosted Readex Pro fonts. No analytics, tracking cookies, third-party runtime scripts or client-side framework.

## Develop

Requires Node.js 24 and npm.

```sh
npm ci
npm run dev
```

Run `npm run check` and `npm run build` before deployment. Routes are `/`, `/id/`, `/privacy/`, `/id/privacy/`, `/support/`, and `/id/support/`.

The canonical, alternate-language and Open Graph URLs default to `https://salatsign.rockytauhid.dev`. Set `SITE_URL` at build time only if deploying to a different HTTPS origin.

## Run with Docker

```sh
docker compose up --build -d
```

The container joins the existing external `proxy-net` Docker network and is reachable there as `salatsign-site` on port 8080. Create `proxy-net` before starting the stack. Configure the reverse proxy to target `salatsign-site:8080` and manage HTTPS and the public domain there. The container health check uses `/healthz`. The container does not request or manage certificates.

## Product content and screenshots

Copy is maintained in `src/content.ts`. Product screenshots under `public/images/salatsign/` come from the SalatSign Android repository and are included here so this repository can build and deploy independently. The donation QR text screen is intentionally not used. Review localized Indonesian wording before publication.

The Google Play link remains disabled until a listing is available. Support: `salatsign@rockytauhid.dev`. Source: [rockytauhid/salat-sign-schedule](https://github.com/rockytauhid/salat-sign-schedule). App license: GPL-3.0-or-later.
