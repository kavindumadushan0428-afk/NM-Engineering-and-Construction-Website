# N&M Engineering Services | Redesign handoff

The previous homepage is preserved at commit `a06f5a8` on `codex/complete-redesign`. The earlier site and uncommitted VR work were checkpointed at `9dc54ba`, tagged `pre-redesign-2026`. Work on `codex/flagship-engineering` is local.

## Audit of the starting point

- The existing Next.js 16.3.8 App Router, React 19.2.8, TypeScript, Tailwind 4 and CSS Modules support server-rendered content and isolated interactive sections. GSAP, Three.js, React Three Fiber, Drei and Framer Motion were already installed. The redesign uses the existing dependency set.
- The homepage already combined a villa image, a service strip, a house viewer and an inquiry form. The single hero crop and the old service categories were a poor fit for the mobile composition and current service list. Separate hard-coded service routes duplicated the shared template. The new structure keeps the business information in one place and preserves access through the old URLs.
- The original public directory contained 32 files, including the logo variants, home, project and service imagery, social icons and card, 3D and VR teasers and the GLB house. There was no public video or staged construction sequence. The previous project records included completion labels and locations that could not be independently confirmed from the assets.
- Existing metadata helpers, sitemap, robots rules, inquiry validation, email provider integration, consultation and future-interest forms were reusable. The release configuration still controls indexing and actual email delivery. The construction viewer and gallery need keyboard and touch alternatives, and large assets need to load separately from the first view.

## Design and content decisions

The supplied V5.1 image guided the full-width garden hero, service strip, 1040px grid and red accents. The mobile hero uses an existing closer view, avoiding an extreme crop of the panoramic asset. Libre Baskerville and Manrope are served by Next Font. The logo artwork is unchanged.

The homepage and Projects page separate Completed Projects and Ongoing Projects from design illustrations. Confirmed client photographs, permissions, project locations, before/after pairs, signed testimonials and verified credentials were unavailable. No invented project status, statistics or endorsements are shown. The model is illustrative and does not provide engineering specifications. VR remains a future interest form only. The public phone, WhatsApp, address and six services follow the updated brief. Confirm the existing email address, social accounts, delivery scope and image rights before release.

## Adding project photos and progress updates

1. Add a photo approved for publication under `public/Image/Projects/` with a new filename.
2. Copy the commented example in `src/lib/projects.ts` into the list and fill in the project name, unique ID, image path, alternative text, summary and service slug. Location is optional. Use `Ongoing` or `Completed` for status.
3. Keep the newest entries first. The homepage previews the first three entries for the selected status. The Projects page shows every entry in that group. Change the status on the same record at completion.
4. Rebuild to update production. Illustrations remain in a separately labelled gallery on the Projects page. They disappear from the homepage preview once the first real project is added.

Research informed specific design choices. [BIG](https://big.dk/) uses discipline filters that translate well to a small concept gallery. [Arup](https://www.arup.com/en-us/services/) describes service scope alongside the service name. [Foster + Partners](https://www.fosterandpartners.com/projects/millennium-bridge/) pairs project narrative with an optional interactive view, and [Zaha Hadid Architects](https://www.zaha-hadid.com/wp-content/uploads/2019/12/hoenheimnord.pdf) separates project facts and design context. [Apple](https://www.apple.com/iphone/) keeps next actions close to product imagery, while [Concolabs](https://www.concolabs.com/) connects technical steps to deliverables. The [Awwwards mobile guidance](https://www.awwwards.com/mobile-excellence-guidelines.pdf) and [FWA archive](https://thefwa.com/) informed the emphasis on clear paths through interactive content. This was a review of accessible pages and published content, not an inspection of every live animation.

## Where to make changes

- Company contact and metadata — `src/lib/site.ts`, `src/app/layout.tsx`.
- Current service pages, concepts, values and process — `src/lib/data.ts`. One `/services/[slug]` template supplies metadata, the service, breadcrumb schema and consultation links. Five legacy paths redirect via `next.config.ts`. Landscaping retains its URL.
- Homepage — `src/app/page.tsx` and `home.module.css`. Tokens and shared components use `src/app/globals.css`.
- Motion — `CinematicScroll.tsx` dynamically enhances the homepage. The story uses native sticky positioning and a short, damped animation frame loop. The site has no scroll interception. The slider and previous/next controls work independently of scroll. Reduced motion and short screens use manual steps.
- 3D — `src/components/three/buildScene.ts` exports a renderer with `render(progress)` and `dispose()`. Its geometry uses metres, Y up. `BuildStory.tsx` manages proximity loading, UI and fallbacks. The separate original GLB floor-plan viewer is accessible from the concepts page.
- Gallery — `PortfolioCatalog.tsx` and `gallery.module.css` provide filtering, native modal focus, Escape, arrow keys and touch swipes.
- Inquiries — `InquiryForm.tsx`, `src/lib/inquiry.ts` and `src/app/api/inquiry/route.ts`. Only verified provider acceptance is reported. A draft requires the visitor to send it. Consultation requests do not reserve a time.

## Local verification

The production preview runs at [127.0.0.1:3000](http://127.0.0.1:3000/). Run `npm start -- --hostname 127.0.0.1` after building if it has stopped. Set `QA_ORIGIN` to this URL for `npm run check-site`. Automated visual tests used isolated headless Microsoft Edge, including emulated touch and software WebGL. Desktop, tablet and mobile screenshots were inspected across multiple passes. Local reports and captures are in the ignored `artifacts` directory.

The production build, lint, type checks and seven automated tests passed. The site check found 35 internal URLs including resource hints. It also covered 16 rendered image URLs, five legacy redirects, two missing routes and the sitemap, robots, social card, icons and original model.

Open the [construction sequence](http://127.0.0.1:3000/#process) to scroll, drag the timeline or step through the house with the arrow keys. Local review captures include [desktop](artifacts/flag-1440.png), [tablet](artifacts/flag-768.png), [phone](artifacts/phone.png), [frame and slabs](artifacts/live50.png) and [completed concept](artifacts/live100.png).

All 15 public pages were checked at 1920, 1440, 1366, 1024, 768, 430, 390 and 360 CSS pixels with reduced motion. Each had one H1, no detected horizontal overflow and no reported page or console errors. axe checks at 360px found no violations in the tested A/AA rules. Separate interaction checks used normal motion and verified forward and reverse building, keyboard stage selection, gallery keys and swiping, phone menu navigation, the hero inquiry anchor, draft preparation, the prefilled service, original GLB controls and no-JavaScript contact links. The verified mobile inquiry offset was 67.83px below the viewport top for a 68px header.

Mobile Lighthouse on the production build at `127.0.0.1:3000` before the project status filters were added produced the following lab results. Each row represents one run. The raw reports are in `artifacts/lighthouse-verified-*.json`.

| Page | Performance | Accessibility | Best practices | SEO | LCP | CLS | TBT |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| Home | 86 | 100 | 81 | 66 | 4.10s | 0 | 57ms |
| Concepts | 88 | 100 | 81 | 66 | 3.82s | 0 | 27ms |
| Contact | 92 | 100 | 81 | 66 | 3.18s | 0 | 121ms |

The initial homepage run recorded 4.51s LCP and 646,830 transferred bytes. The final run transferred 590,796 bytes. Motion loads on scroll, prefetches are limited and the phone fetched only its selected hero crop before the page scripts. Moving the image hint into the document head improved request order. The preceding run recorded 3.96s LCP, so there was no measurable speed gain from that last change.

The homepage and concepts page missed the 90 performance target. All three pages missed the 2.5s LCP, 95 best practices and 95 SEO targets. The preview intentionally blocks indexing and has no public canonical origin. Lighthouse flagged a render-blocking HTTP script from local Kaspersky software that is absent from the project. Repeat the test on the authorised HTTPS host with compression and caching verified. No production INP, device FPS, real-user Core Web Vitals, physical phone, Safari, Firefox, or screen-reader certification is claimed.

## Deployment

1. Use Node 22+ and a Next.js-compatible server. Install locked dependencies with `npm ci`. The build needs Google Fonts access. Keep secrets in the hosting environment.
2. Set `NEXT_PUBLIC_SITE_URL` to the real HTTPS origin before building. Optionally set `RESEND_API_KEY` and a verified `INQUIRY_FROM_EMAIL` together. `INQUIRY_TO_EMAIL` overrides the existing company address. Leave both sender variables unset for draft mode.
3. Run `npm run lint`, `npm run typecheck`, `npm test`, `npm run preflight`, then `npm run build`. Preflight deliberately rejects a preview without a real HTTPS origin.
4. Start with `npm start` behind HTTPS or use the managed Next.js runtime. Configure one canonical host, trusted forwarded-IP handling and a shared rate limit for multi-instance deployments.
5. With release approval, verify the HTTPS redirects, legacy paths, 404s, sitemap, robots, canonical URLs, structured data and sharing card. Confirm actual inbox delivery with an authorised test. Repeat Lighthouse on the final host and monitor field metrics.

## Asset provenance

No original logo, photograph, model or social graphic was overwritten. The built-in imagegen tool created two original conceptual illustrations. WebP copies live in `public/Image/Concepts/`. The new `social-villa.jpg` is a 1200×630 capture of the site branding and garden concept. The eleven transparent `stage-0.webp` through `stage-10.webp` frames are rendered from the procedural Three.js scene at 1100×780 and increments of 0.1. Regenerate the frames if the scene changes.

**villa.webp** (2032×774). Prompt used

> Ultrawide panoramic 2688x1024 editorial architectural photograph for website hero. An original tropical modernist two-storey courtyard villa in the lush green foothills of Rambukkana, Sri Lanka, seen from the garden at late golden hour. On the RIGHT 55 percent of frame, a striking angular corner with deep cantilevered eaves, horizontal white plaster planes, slim graphite pillars, teak louvre screens and tall glazed openings, warm interiors lit from within, veranda steps down to a sweep of natural lawn. The left 45 percent must be quiet shadowy deep green garden and palm silhouettes for negative space. A few tall coconut palms against subtle peach and blue sky. House fits vertically in middle 75% of photo. Photorealistic straight architectural verticals, tactile surface detail, natural colours, rich shadows, canopy framing edges, elegant editorial composition. No people, water, lettering, logos, or text.

**living.webp** (1536×1024). Prompt used

> Landscape 1536x1024 fine editorial interior architectural photo. Original tropical modernist Sri Lankan courtyard house living room, honey teak slatted ceiling and deep teak mullions, linen lounge sofa, low natural wood coffee table, polished light grey cement floor, a woven chair. Garden courtyard with luminous palms visible through full-height open doors on right. Raking warm afternoon sunlight through louvers, rich natural materials, tactile, precise straight verticals, quiet uncluttered composition, no people, no text or logo.
