# Hosting N&M Engineering Services

Use a Next.js host or a Node.js server with HTTPS. A static file host cannot run the inquiry API. Extract the source archive into a clean directory with package.json at its root.

## Production settings

Set `NEXT_PUBLIC_SITE_URL` to the public HTTPS origin before building. For the existing Vercel address use `https://nm-engineering-and-construction-web.vercel.app`. Use the final domain instead when switching to a custom domain, redirect other hostnames to it and rebuild. This setting controls canonical URLs, robots, sitemap, structured data and the allowed origin for form requests. Leave it unset in local and preview builds to disable indexing.

Forms work in draft mode without mail credentials. Visitors send the prepared text through their WhatsApp or email app. To enable server delivery, configure both `RESEND_API_KEY` and `INQUIRY_FROM_EMAIL` as server secrets, using a verified sender. Never place secrets in this archive. The default recipient is the business email in src/lib/site.ts.

## Release checks

Use Node.js 22 LTS with npm. Run these commands with production settings in the environment.

```sh
npm ci
npm run preflight
npm run lint
npm test
npm run build
npm start
```

On a managed Next.js host use its Next.js preset and default output directory. Use npm run build as the build command. For self-hosting keep the Node process running behind an HTTPS reverse proxy and configure rate limits for POST /api/inquiry.

After deployment set `QA_ORIGIN` and `NEXT_PUBLIC_SITE_URL` to the same public origin without a trailing slash and run `npm run check-site`. This checks routes, redirects, assets, canonical links, sitemap and robots. Check phone and WhatsApp destinations and confirm a test inquiry reaches the intended inbox if server delivery is enabled.

## Content to verify

The gallery uses labeled sample designs in both project filters. Replace them with approved work in src/lib/projects.ts. The TikTok link appears when a profile URL is added in src/lib/site.ts. The VR page is a coming-soon registration page.
