# Portfolio Roadmap

**Project:** [birendrasasmal.in](https://birendrasasmal.in)  
**Repository:** `birenwithbrain/birendrasasmal.in`  
**Roadmap version:** 1.0  
**Last updated:** 2026-12-29  
**Status:** Active

## 1. Project principles

The portfolio will be developed in this order:

1. **Build the complete website structure.**
2. **Make the core functionality work.**
3. **Prepare and apply the creative visual design.**
4. **Polish, validate, and release the production experience.**

The engineering foundation and visual design are separate concerns. The existing application architecture, routes, content model, and deployment approach should remain stable while the presentation layer evolves.

### Non-negotiable principles

- Evidence over claims: skills and experience should be supported by real projects, labs, articles, or credentials.
- Keep content and business logic independent of visual presentation wherever practical.
- Prefer reusable, replaceable presentation components and centralized design tokens.
- Do not add dependencies or complex effects without a clear need.
- Accessibility, semantic HTML, and responsive behaviour are foundations, not last-minute decorations.
- Do not fabricate statistics, certifications, project status, or achievements.
- Preserve working functionality during visual redesign.
- Do not mix this repository with the archived `temp-portfolio` project.

## 2. Locked technical foundation

The visual redesign does not authorize an architecture change.

| Area | Current direction |
|---|---|
| Framework | Next.js App Router |
| Language | TypeScript |
| UI | React |
| Styling | Tailwind CSS |
| Components | shadcn/ui |
| Icons | Lucide React |
| Content | MDX |
| Animation | Use the existing animation capability where appropriate; evaluate additions deliberately |
| Hosting | Cloudflare Pages |
| DNS | Cloudflare DNS |
| Repository | GitHub |
| Deployment | GitHub to Cloudflare Pages |
| Analytics | Cloudflare Web Analytics |

Existing dependencies and conventions should be inspected before introducing alternatives. In particular, do not re-enable the previously disabled Geist font setup without intentionally resolving its hydration issue.

## 3. Master roadmap

The project has one master roadmap. Phases describe outcomes; milestones and sprints break those outcomes into manageable work.

### Phase 0 — Baseline audit

**Purpose:** Establish the actual state of the repository before planning more implementation work.

**Work:**
- Inspect the latest `develop` branch and working project state.
- Run the production build and lint checks.
- Record existing errors, warnings, and technical debt.
- Compare implemented routes and features against the agreed scope.
- Identify incomplete, placeholder, broken, or unverified functionality.
- Produce a prioritized gap list and assign each item to Phase 1 or Phase 2.

**Exit criteria:**
- The baseline is documented.
- Build and lint results are recorded accurately.
- Remaining work is prioritized and mapped to the next phases.

**Rule:** Audit first. Do not make unrelated feature or visual changes during this phase.

### Phase 1 — Complete website structure

**Purpose:** Ensure the complete website exists end to end.

**Required primary routes:**
- `/` — Home
- `/about` — About
- `/projects` — Projects
- `/projects/[slug]` — Project case studies
- `/labs` — DevOps Labs
- `/labs/[slug]` — Lab details
- `/blog` — Blog
- `/blog/[slug]` — Article details
- `/certifications` — Certifications
- `/resume` — Resume
- `/contact` — Contact

**Work:**
- Complete the page and section structure for every required route.
- Complete shared site layout, navigation, and footer.
- Establish reusable page and content presentation boundaries.
- Ensure MDX content types and detail-page templates have the required structure.
- Add appropriate loading, empty, and not-found page structures where needed.
- Keep the existing route and content architecture unless a verified requirement demands a change.

**Exit criteria:**
- Every required route exists.
- Navigation connects the intended destinations.
- Page structures are complete enough to receive real content.
- No required page is represented only by an unexplained placeholder.

### Phase 2 — Complete core functionality

**Purpose:** Make the website work correctly before the visual transformation.

**Work:**
- Verify MDX retrieval, metadata, listing, and detail rendering for projects, labs, and blog posts.
- Make homepage previews derive from the content sources.
- Make Command Center metrics data-driven and evidence-based.
- Complete certification data and certificate links where available.
- Verify resume viewing and downloading using the real resume asset.
- Verify contact methods and social links.
- Complete navigation behaviour, including mobile navigation.
- Implement only the agreed search and filtering functionality.
- Handle missing content, invalid slugs, empty collections, and other expected error states.
- Verify external links and internal navigation.

**Exit criteria:**
- All core user journeys work.
- Content shown in lists and previews matches the underlying content.
- No placeholder values are presented as real achievements.
- Dynamic routes and expected error states behave correctly.
- Build, lint, and relevant tests pass, or any accepted exceptions are documented.

### Phase 3 — Creative design preparation (parallel track)

**Purpose:** Prepare the visual system while Phases 1 and 2 are being implemented. This phase must not interrupt or destabilize core engineering work.

**Selected creative direction:** **Hybrid — Creative Dashboard + Immersive Experience.**

**Design character:**
- Creative, distinctive, technical, and professional.
- Immersive visual storytelling with a clear engineering identity.
- Rich, purposeful animation rather than constant motion.
- Editorial and asymmetric compositions where they improve storytelling.
- Strong readability and clear navigation.
- Colour palette remains deliberately flexible until explored and approved.

**Inspiration library and intended use:**

| Resource | Research focus |
|---|---|
| [Supahero](https://supahero.io/) | Hero concepts and visual composition |
| [Pafolios](https://pafolios.com/) | Portfolio layouts and case-study presentation |
| [Recent Design](https://recent.design/) | Contemporary website references |
| [Aceternity UI](https://ui.aceternity.com/) | Visual effects and component ideas |
| [Magic UI](https://magicui.design/) | Animated sections and interface components |
| [React Bits](https://reactbits.dev/) | Creative React interactions and effects |
| [21st.dev](https://21st.dev/) | Component patterns and inspiration |
| [Animate UI](https://animate-ui.com/) | Animated interface components |
| [SmoothUI](https://smoothui.dev/) | Animated UI patterns |
| [Motion](https://motion.dev/) | Animation orchestration and interaction |
| [Jitter](https://jitter.video/) | Motion-graphics direction |
| [Best Free Fonts](https://bestfreefonts.com/) | Typography exploration |
| [LogoSystem](https://logosystem.co/) | Branding and identity references |

**Work:**
- Collect and annotate relevant references, not just links.
- Explore multiple typography pairings and colour palettes.
- Identify specific components or effects worth adapting.
- Check component source, dependencies, responsiveness, accessibility, and license before adoption.
- Define design tokens for colour, typography, spacing, radius, borders, and shadows.
- Define motion principles, timing, interaction states, and reduced-motion behaviour.
- Prepare desktop and mobile visual references for the homepage and inner-page templates.
- Maintain a record of design decisions and rejected alternatives.

**Exit criteria:**
- A coherent visual design specification is approved.
- Homepage and inner-page compositions are documented.
- Typography and colour choices are approved, while remaining tokenized and changeable.
- Component and animation choices are documented with implementation considerations.
- Mobile and reduced-motion behaviour are accounted for.

### Phase 4 — Complete visual transformation

**Prerequisite:** Phase 1 and Phase 2 exit criteria are met, and the Phase 3 design specification is approved.

**Purpose:** Transform the presentation without unnecessarily rebuilding the application.

**Work:**
- Redesign the homepage around the approved hybrid direction.
- Redesign About, Projects, Labs, Blog, Certifications, Resume, and Contact.
- Replace generic layouts and cards where the design calls for more distinctive compositions.
- Integrate selected inspiration components and custom visuals.
- Apply the approved design tokens and typography.
- Introduce rich, purposeful transitions, scroll effects, and interactive details.
- Create responsive desktop, tablet, and mobile compositions.
- Preserve routes, content, metadata, and existing functionality.
- Keep effects performant and provide reduced-motion alternatives.

**Exit criteria:**
- All required pages follow one coherent visual language.
- The desktop and mobile experiences are complete.
- Existing functionality continues to work.
- No unverified metrics or misleading visual content is introduced.
- Motion and interactive elements are usable with keyboard and assistive technologies.

### Phase 5 — Quality engineering and production release

**Purpose:** Validate the complete experience and prepare it for production.

**Work:**
- Test responsive behaviour across representative viewport sizes.
- Audit semantic HTML, keyboard access, focus states, contrast, and screen-reader usability.
- Verify reduced-motion behaviour.
- Review metadata, titles, descriptions, canonical URLs, sitemap, robots, Open Graph, and structured data as appropriate.
- Optimize images, fonts, JavaScript, animation, and rendering.
- Run production build, lint, and relevant automated checks.
- Run Lighthouse audits and address meaningful issues.
- Verify Cloudflare Pages deployment, custom domain, DNS, and analytics.
- Test production routes and key user journeys.

**Exit criteria:**
- Production build and required checks pass.
- No critical accessibility, navigation, or functionality issues remain.
- SEO and metadata are verified.
- Production deployment and custom domain work correctly.
- Final verification results are documented.

## 4. Sprint execution model

Sprints are not additional phases. Each sprint is a small, reviewable batch of work inside a phase.

Every sprint must have:
1. A parent phase and milestone.
2. A clear scope and explicit exclusions.
3. Acceptance criteria.
4. A feature branch where appropriate.
5. Implementation and relevant tests.
6. A review of the changes.
7. A recorded outcome and next step.

Do not start a dependent milestone until its prerequisites are verified. If an audit reveals that work is already complete, verify it and mark it complete rather than repeating it.

## 5. Parallel work policy

Only Phase 3 design preparation runs alongside Phases 1 and 2.

| Engineering track | Design track |
|---|---|
| Complete structure | Collect visual references |
| Complete functionality | Explore typography and palettes |
| Verify content and routes | Evaluate components and effects |
| Test the application | Define motion and responsive design rules |

The design track may produce research, references, and documentation during this period. It must not trigger premature visual implementation or disrupt the engineering milestones.

## 6. Git and change-management workflow

- `main`: production-ready code.
- `develop`: integration branch.
- `feature/*`: scoped implementation branches.
- Use focused commits such as `feat:`, `fix:`, `docs:`, `refactor:`, `style:`, and `chore:`.
- Review changes before merging.
- Do not merge work that has not met its stated verification requirements.
- Keep this roadmap updated when milestones are completed or scope changes are explicitly approved.

## 7. Current checkpoint — 2026-12-29

The following repository progress has been observed:

- PR #1 — DevOps Labs made MDX-driven: merged.
- PR #2 — Projects made MDX-driven: merged.
- PR #3 — Homepage lab and article previews made MDX-driven: merged.
- The project uses Next.js App Router, TypeScript, Tailwind CSS, shadcn/ui, MDX, and the existing Cloudflare Pages deployment direction.

These merged changes are progress, not proof that the whole site is complete.

**Current phase:** Phase 0 — Baseline audit.

**Next sprint:** Inspect the latest `develop` branch, run build and lint, verify all required routes and core user journeys, and produce a prioritized gap analysis. No unrelated code changes during this audit.

The Phase 0 audit results must update this checkpoint before Phase 1 sprint scope is finalized.

## 8. Scope guardrails

- This roadmap does not authorize a framework, hosting, routing, or content-architecture migration.
- Visual design can change substantially; the underlying application architecture should not change without an explicit, evidence-based decision.
- The palette is not permanently locked by the reference concepts.
- Use inspiration resources extensively but selectively; adapt components to the portfolio rather than assembling a disconnected effects showcase.
- Do not add speculative Version 2 or Version 3 features to the Version 1 scope without an explicit scope decision.

---

**Guiding sequence: Build the complete website. Make it work. Prepare the design. Transform the experience. Perfect and release it.**
