import { defineConfig } from 'astro/config';
export default defineConfig({
  site: process.env.SITE_URL ?? 'https://salatsign.rockytauhid.dev',
  output: 'static',
  trailingSlash: 'always',
});
