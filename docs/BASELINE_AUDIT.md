# Portfolio Baseline Audit

**Project:** [birendrasasmal.in](https://birendrasasmal.in)  
**Repository:** `birenwithbrain/birendrasasmal.in`  
**Branch audited:** `develop`  
**Audited commit:** `69fa05316a272f6f3725930e6c3a04a5b232ac39`  
**Audit date:** 2026-12-30  
**Scope:** Phase 0 baseline audit, repository/code inspection only

## 1. Executive summary

The core portfolio foundation is present in the repository. All seven required core route files exist, the project content has been migrated to typed TypeScript data, the MDX pipeline and deferred Labs/Blog remnants are absent, the resume PDF asset exists, and page-specific metadata is now defined.

The repository is not yet production-verified. The user reports that `npm run lint` and `npm run build` passed after PR #7, but this audit did not execute those commands independently. Browser journeys, production deployment, Cloudflare settings, analytics, and DNS were not independently verified.

**Overall assessment:** Core structure is present. Phase 2 functionality is partially verified. Do not start Phase 4 visual implementation yet.

## 2. Repository and Git baseline

- Audited `develop` at `69fa05316a272f6f3725930e6c3a04a5b232ac39`.
- PR #4 merged the core-site foundation.
- PR #5 and #6 completed the typed TypeScript content migration and MDX cleanup.
- PR #7 added page-specific metadata and removed the unused placeholder MDX article.
- `package.json` confirms Next.js, React, TypeScript, Tailwind CSS, shadcn-related dependencies, Lucide React, and Framer Motion remain in the project.
- `next.config.ts` is currently empty.
- No Wrangler/OpenNext deployment configuration is visible in the repository tree. Cloudflare may still be configured in the dashboard, so this is an external verification item rather than a confirmed deployment defect.
- No `test` script, test files, or GitHub Actions workflow files are present in the audited tree.

## 3. Phase 1: Core website structure

| Requirement | Repository evidence | Status |
|---|---|---|
| Home route | `app/page.tsx` | Present |
| About route | `app/about/page.tsx` | Present |
| Projects listing | `app/projects/page.tsx` | Present |
| Project detail route | `app/projects/[slug]/page.tsx` | Present |
| Certifications route | `app/certifications/page.tsx` | Present |
| Resume route | `app/resume/page.tsx` | Present |
| Contact route | `app/contact/page.tsx` | Present |
| Shared layout | `app/layout.tsx` | Present |
| Navigation and footer | `components/layout/navbar.tsx`, `components/layout/footer.tsx` | Present |
| Typed project content | `data/projects.ts`, `types/project.ts` | Present |
| Deferred Labs and Blog | No active route files in the audited tree | Correctly deferred |

**Assessment:** The required core route and shared-layout structure is present. The Certifications empty state is explicit rather than an unexplained placeholder. A custom `not-found.tsx` page is not present; invalid project slugs call Next.js `notFound()`, so the framework fallback is used.

## 4. Phase 2: Core functionality

### Confirmed in source

- The Projects listing reads from the shared typed `projects` data.
- The homepage Featured Projects section reads from `getFeaturedProjects()`.
- Project detail routes generate static params from the project data and call `notFound()` for unknown slugs.
- Project detail metadata is generated from the matching project record.
- The Command Center project count derives from `projects.length`; its other snapshot values are descriptive text rather than fabricated metrics.
- The resume page links to `/resume.pdf` for viewing and downloading, and the PDF asset exists at `public/resume.pdf`.
- Contact methods include GitHub, LinkedIn, and email.
- Desktop and native `details/summary` mobile navigation are implemented.
- External project and social links use safe new-tab attributes where applicable.
- Certification content is not fabricated; the page currently shows an empty state.

### Needs browser or owner verification

- Navigate through every route at desktop and mobile widths.
- Open and close the mobile navigation using both pointer and keyboard.
- Open a valid project case study and visit an invalid project slug to verify the rendered 404 experience.
- Open and download the resume PDF and confirm it is the intended, current document.
- Test GitHub, LinkedIn, email, and project external links.
- Confirm the production site reflects the current `develop` deployment.
- Confirm the contact email and all profile destinations are still correct.

### Content coverage gaps

- The typed project data currently contains three projects: Magic Arrow, Dynamic Island for Windows, and Personal Portfolio Website.
- Review other completed, evidence-backed work before treating the Projects content as complete. The public LinkedIn profile lists additional project work, but each candidate should be checked for accuracy, ownership, and whether it belongs in Projects rather than the deliberately deferred Labs section: [LinkedIn profile](https://www.linkedin.com/in/birendra-sasmal/).
- The Certifications page is empty. The public LinkedIn profile lists several credentials, so reconcile the actual certificates and their issuer/credential URLs with the portfolio before marking certification content complete. Do not copy profile claims without verification.

## 5. SEO and metadata baseline

### Present
- Root metadata exists in `app/layout.tsx`.
- Page-specific titles and descriptions exist for Home, About, Projects, Certifications, Resume, and Contact.
- Project detail metadata is generated from the typed project data.
- The app has a favicon at `app/favicon.ico`.

### Not present in the audited repository tree
- `metadataBase` and canonical URL definitions.
- Explicit Open Graph and Twitter card metadata.
- A generated sitemap route.
- A robots route or robots.txt file.
- A dedicated social preview image.

These are primarily Phase 6 SEO/release tasks. They should be completed before production sign-off, not used as a reason to redesign pages now.

## 6. Accessibility, responsive design, and presentation notes

- The shared layout uses a semantic header, main region, footer, and labelled navigation landmarks.
- The mobile menu uses native `details/summary`, which provides built-in keyboard interaction. Actual device/browser testing is still required.
- A skip-to-content link is not present.
- Explicit focus-visible styling for the custom navigation links is not evident; audit keyboard focus and contrast during the accessibility pass.
- The current design is a simple foundational layout, not the approved hybrid visual transformation.
- The CSS defines both light and dark token sets, but the root layout does not apply a `.dark` class. The current rendered default is therefore light.
- The mono font token references `--font-geist-mono`, while the Geist font imports and setup are commented out. Geist should remain disabled unless its hydration issue is intentionally addressed; the token should instead receive a valid fallback when design tokens are next revised.
- No project preview imagery is currently part of the typed project cards. Handle imagery as part of the visual-design/content decisions rather than adding decorative assets during this audit.

## 7. Build, tests, and deployment evidence

| Check | Audit result |
|---|---|
| `npm run lint` | User reports successful after PR #7; not independently rerun here |
| `npm run build` | User reports successful after PR #7; not independently rerun here |
| Automated unit/integration tests | No test script or test suite found |
| GitHub Actions CI | No workflow files found in audited tree; no automated checks observed on recent PRs |
| Cloudflare Pages deployment | Not independently verified |
| Custom domain and DNS | Not independently verified |
| Cloudflare Web Analytics | No analytics snippet visible in app source; dashboard injection/configuration not verified |
| Live production route testing | Browser access to the domain was unavailable during this audit |

A successful build and lint run are useful evidence, but they do not prove that production routing, the resume asset, analytics, domain configuration, or interactive browser behaviour works.

## 8. Prioritized gap list

### P1 — Complete before calling the core site functionally verified
1. Run the browser verification checklist for all core routes, mobile navigation, project details/404, resume PDF, and contact/external links.
2. Confirm the deployed Cloudflare Pages build is current and that the custom domain and DNS resolve correctly.
3. Confirm Cloudflare Web Analytics is enabled and receiving data, whether configured in the dashboard or injected through the application.

### P2 — Complete during Phase 2 or before production SEO sign-off
4. Reconcile and publish verified certifications where the owner has the actual certificate details and credential URLs.
5. Review completed project work and select additional high-value, evidence-backed projects for the Projects section. Keep Labs deferred.
6. Add automated tests only where they provide meaningful coverage; first define the critical journeys and choose a minimal approach rather than adding dependencies speculatively.
7. Complete SEO metadata foundations: metadataBase/canonical, Open Graph/Twitter previews, sitemap, and robots directives.

### P3 — Schedule with accessibility and visual transformation work
8. Add a skip-to-content link and complete keyboard/focus/contrast checks.
9. Correct the mono font token fallback without re-enabling Geist by default.
10. Apply the approved dark-mode-first presentation and hybrid design direction during the planned visual transformation, not as an isolated audit fix.
11. Design project preview imagery and custom 404 presentation as part of the approved visual system.

## 9. Recommended next sprint

**Phase 2 — Core content and journey verification**

Scope:
- Reconcile certification records and credential links.
- Review the project backlog and select the next real project to document.
- Complete the manual browser checklist.
- Verify Cloudflare deployment, domain, DNS, and analytics configuration.

Exclusions:
- No Labs or Blog routes or previews.
- No visual redesign.
- No framework, hosting, routing, or content-architecture changes.
- No new dependencies unless a specific verified requirement justifies them.

**Acceptance criteria:**
- Every core route and primary user journey has a recorded result.
- Resume and external links are verified.
- Certification and project content is accurate and evidence-backed.
- Deployment and analytics status are confirmed.
- Remaining issues are documented and mapped to Phase 2 or Phase 6.

---

**Audit conclusion:** The core site has a sound structural foundation. The next work should close content and real-world verification gaps before the visual transformation begins.


## 10. Verification addendum — 2026-12-30

This addendum records later implementation and owner verification. It does not rewrite the historical repository baseline above, which was audited at commit `69fa05316a272f6f3725930e6c3a04a5b232ac39`.

### Changes since the baseline commit

- PR #9 added centralized typed certification data and credential links.
- PR #10 added two evidence-backed projects: AWS Path-Based Routing with Application Load Balancer, and Automated, Cost-Optimized AWS Logging Pipeline.
- PR #11 added mobile bottom navigation.
- PR #12 added metadataBase, canonical URLs, Open Graph/Twitter metadata, sitemap, and robots routes.
- PR #13 added Resume links to About and Contact, refined responsive placement, removed redundant eyebrow labels, and removed the “My Contribution” section from project cards.

### Owner-reported verification

The owner confirmed that projects and certifications are present, resume viewing and downloading work, contact links work, and mobile navigation works. The owner also completed the final mobile smoke check and reported no visible layout or navigation issues. Lint and production build were reported successful after the latest implementation changes.

These are owner-reported checks, not independently executed tests. They do not constitute a comprehensive accessibility or cross-browser audit.

### Deployment boundary

The live custom domain remains on the temporary Cloudflare Pages project by deliberate decision. The main repository is not to be connected to Cloudflare Pages or assigned the production custom domain until Phase 6. The current temporary deployment must remain untouched in the meantime.
