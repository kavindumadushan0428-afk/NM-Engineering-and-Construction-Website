# N&M Engineering Services

Next.js 16.3 App Router website for N&M in Rambukkana, Sri Lanka. The [flagship handoff](FLAGSHIP.md) describes the current release candidate, visual assets and testing. Older QA and launch notes document earlier versions.

## Run locally

Use Node.js 22 or newer (Node 22 or 24 LTS recommended for hosting).

```sh
npm ci
npm run dev
```

## Validate and run production

```sh
npm run lint
npm run typecheck
npm test
npm run build
npm start
```

`npm run check-site` checks a running production server at `http://localhost:3001`. Start it with `npm start -- --port 3001`, or set `QA_ORIGIN` to another local origin. It verifies route status, headings, landmarks, metadata, internal links, rendered image URLs, security headers, assets and real 404 responses. Local QA reports are written to the ignored `artifacts` folder.

`npm run format` formats source, scripts, tests and this document. The build includes TypeScript validation; lint rules are not disabled. Existing source images remain in `public/Image`; the website serves optimized WebP derivatives with Next image optimization.

## Configure a public release

Copy `.env.example` to `.env.local` for local configuration, or set the same variables in your hosting dashboard. Never commit credentials.

| Variable               | Purpose                                                                                                                                          |
| ---------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------ |
| `NEXT_PUBLIC_SITE_URL` | Real HTTPS origin, such as the company’s owned domain. Set before building. Used for canonical links, social cards, sitemap and structured data. |
| `RESEND_API_KEY`       | Optional server-only email API key.                                                                                                              |
| `INQUIRY_FROM_EMAIL`   | Verified sender address for the email provider; required with the API key.                                                                       |
| `INQUIRY_TO_EMAIL`     | Optional recipient override. Defaults to the existing public company email.                                                                      |

```sh
npm run preflight
npm run build
```

Preflight deliberately fails without a real HTTPS origin. Local previews without a configured domain use `noindex` and a disallowing robots file rather than publishing fabricated URLs. Rebuild after setting or changing the public domain. Preview deployments should omit the public domain and email credentials unless intentionally testing the configured release.

Company details live in `src/lib/site.ts`. The map opens an address search. Add approved completed and ongoing work in `src/lib/projects.ts` using the [project instructions](FLAGSHIP.md#adding-project-photos-and-progress-updates). The six services and separate design illustrations live in `src/lib/data.ts`. Keep future VR features separate from available services. Check permissions for the supplied imagery before publishing.

## Inquiry forms

The same validated form handles homepage and contact inquiries, consultation requests and VR-interest inquiries.

- Without email credentials, the form explicitly prepares a `mailto:` draft. The visitor must review and send it from their email app. The page never says the inquiry was sent.
- With both email variables present, `/api/inquiry` validates the request on the server and sends it through [Resend’s email API](https://resend.com/docs/api-reference/emails/send-email). Success is displayed only after provider acceptance. This does not guarantee final inbox delivery.
- Consultation dates are preferences, not reserved appointments. The team confirms the meeting separately.
- Validation, consent, a honeypot, request-size limits, same-origin checks, timeout handling, per-process rate limits and provider idempotency are included.
- Rate limiting is bounded and local to each server process. For multi-instance or serverless deployments, apply the host’s shared firewall/rate-limit rule to `POST /api/inquiry` as well. On custom Node hosting, have the trusted reverse proxy replace incoming forwarded-IP headers.
- Tests mock provider acceptance, failure and timeout; they never send live email. Verify one legitimate inquiry and inbox delivery after setting your own provider credentials.

No secret is exposed to the browser. Server errors do not return provider responses or log inquiry contents. The site adds no analytics or advertising cookies.

## Hosting

This site needs a Next.js-compatible Node runtime because it uses route handlers, server rendering for forms and image optimization. Do not upload it as a static HTML export.

**Managed Next.js hosting:** use the Next.js preset, repository root as project root, `npm ci` for install and `npm run build` for build. Set environment variables before the release build. No custom rewrite rules are required.

**Node hosting:** install with `npm ci`, build with `npm run build`, then run `npm start` behind an HTTPS reverse proxy. Preserve `.next`, `public`, `package.json`, `package-lock.json` and production dependencies. Set the port with `npm start -- --port 3000`. Configure process restart, HTTPS, logs and edge request limits at the host.

Builds download Manrope and Libre Baskerville through `next/font/google`; the resulting font is self-hosted at runtime. The build environment needs access to Google Fonts. There are no remote photography or HDR dependencies at runtime. The procedural construction module loads as its section approaches. The separate floor-plan viewer downloads its GLB only after activation.

## Design and accessibility

The site uses restrained frosted navigation, image-backed glass panels, architectural typography, warm neutral surfaces and the original brand red. Native scrolling is retained. Reveal effects animate once; reduced-motion preferences disable reveals and hero depth. The house model renders on demand with no continuous auto-rotation and offers rotation, floor-plan and reset controls.

The mobile menu uses a native modal dialog for focus containment and Escape handling. Forms have visible labels, native required-field checks, explicit error/status messages and focused feedback. All pages have a main landmark, one primary heading and a shared footer. Service links work with keyboard disclosure as well as pointer interaction.

## Verification and remaining launch inputs

See [FLAGSHIP.md](FLAGSHIP.md) for test results and launch requirements. For public deployment, configure the actual HTTPS origin, run the release preflight and rebuild. Direct email sending also needs a verified sender and API key.
