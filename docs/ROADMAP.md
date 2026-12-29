# Portfolio Roadmap

**Project:** [birendrasasmal.in](https://birendrasasmal.in)  
**Repository:** `birenwithbrain/birendrasasmal.in`  
**Roadmap version:** 1.3  
**Last updated:** 2026-12-30  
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
| Content | Typed TypeScript data modules |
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
- Produce a prioritized gap list and assign each item to the appropriate remaining phase, respecting the deferred final-stage work for DevOps Labs and Blog.

**Exit criteria:**
- The baseline is documented.
- Build and lint results are recorded accurately.
- Remaining work is prioritized and mapped to the next phases.

**Rule:** Audit first. Do not make unrelated feature or visual changes during this phase.

### Phase 1 — Complete website structure

**Purpose:** Ensure the complete website exists end to end.

**Required primary routes for the core website:**
- `/` — Home
- `/about` — About
- `/projects` — Projects
- `/projects/[slug]` — Project case studies
- `/certifications` — Certifications
- `/resume` — Resume
- `/contact` — Contact

**Deferred routes:** DevOps Labs (`/labs`, `/labs/[slug]`) and Blog (`/blog`) are intentionally excluded from this phase. They will be completed together in Phase 5, after the core website is complete. Do not create an internal `/blog/[slug]` article route.

**Work:**
- Complete the page and section structure for every core website route listed above.
- Complete shared site layout, navigation, and footer for the core website.
- Establish reusable page and content presentation boundaries.
- Define typed TypeScript project data and ensure project case-study templates present the agreed overview and technical details.
- Add appropriate loading, empty, and not-found page structures where needed for the core website.
- Keep the existing route and content architecture unless a verified requirement demands a change.
- Do not expand or implement the Labs and Blog sections during this phase. Their routes and placeholder content are intentionally absent until Phase 5.

**Exit criteria:**
- Every required route exists.
- Navigation connects the intended destinations.
- Page structures are complete enough to receive real content.
- No required page is represented only by an unexplained placeholder.

### Phase 2 — Complete core functionality

**Purpose:** Make the website work correctly before the visual transformation.

**Work:**
- Verify typed project data, metadata, listing, and detail rendering for projects.
- Make core homepage previews derive from their actual content sources. Labs and Blog previews are deferred until Phase 5.
- Make Command Center metrics data-driven and evidence-based; do not display Labs or article counts as completed achievements before those sections are implemented and populated.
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
- Redesign About, Projects, Certifications, Resume, and Contact, along with the shared navigation, footer, and homepage.
- Do not include DevOps Labs or Blog in this visual transformation; they are added and designed in Phase 5.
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

### Phase 5 — Add the deferred DevOps Labs and Blog sections

**Prerequisite:** The core website has completed Phases 1–4: its structure and functionality work, and its approved visual transformation is complete.

**Purpose:** Add DevOps Labs and Blog as the final website sections, without delaying or complicating completion of the core portfolio.

**DevOps Labs requirements:**
- Add `/labs` as the Labs listing page and `/labs/[slug]` for individual lab details.
- Store structured lab content in typed TypeScript data modules; do not introduce an MDX pipeline.
- Present each lab using the agreed knowledge-base structure: theory, architecture diagram, AWS services used, implementation steps, commands, troubleshooting, lessons learned, and references.
- Use real, completed lab work and supporting evidence. Do not present planned or incomplete experiments as completed labs.
- Add Labs navigation and homepage previews only at this stage.

**Blog requirements:**
- Keep `/blog` as a simple external-publication showcase. Do not create internal `/blog/[slug]` article pages or an internal publishing system for Blog.
- Display articles as simple cards containing a preview image from the corresponding Medium or Substack article, the article title, an optional short description, and a clear Medium/Substack platform label.
- Each card links directly to the original Medium or Substack article and opens it in a new tab using safe link attributes (`target="_blank"` and `rel="noopener noreferrer"`).
- Do not add reading time, table of contents, tags, related-article systems, share buttons, or other blog-platform complexity.
- Add Blog navigation and homepage article previews only at this stage, following the same simple external-link behaviour.

**Exit criteria:**
- Labs listing and detail pages present real lab work using the agreed structure.
- Blog cards show the correct article preview and metadata and open the original publication in a new tab.
- Navigation and homepage previews for both sections work correctly.
- No internal Blog article routes or unnecessary publishing features are introduced.

### Phase 6 — Quality engineering and production release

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
- Test all production routes and key user journeys, including the Labs and external Blog sections added in Phase 5.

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

## 7. Current checkpoint — 2026-12-30

**Phase 2 — Core functionality: accepted.** The core website structure and agreed functionality are implemented, and the owner has completed the remaining user-facing smoke checks with no visible mobile layout or navigation issues.

**Merged implementation:**
- PR #1–#3: early MDX-based Labs, Projects, and homepage previews were merged during development; the later migration removed MDX and deferred Labs/Blog remnants.
- PR #4: core portfolio foundation, including the seven core routes, shared layout, navigation, truthful Command Center content, certification empty state, social links, and resume PDF actions.
- PR #5 and #6: migrated project content to typed TypeScript data and removed the MDX pipeline and deferred Labs/Blog remnants.
- PR #7: initial page-specific metadata and cleanup.
- PR #9: centralized typed certification data and certification links.
- PR #10: added the AWS Path-Based Routing with Application Load Balancer and Automated, Cost-Optimized AWS Logging Pipeline projects.
- PR #11: added and verified the mobile bottom navigation.
- PR #12: added metadataBase, Open Graph/Twitter metadata, canonical URLs, sitemap, and robots routes.
- PR #13: added Resume links on About and Contact, refined mobile placement, removed redundant eyebrow labels, and removed the “My Contribution” section from project cards while preserving their other content.

**Owner-verified checks:**
- Projects and certifications are present on their respective pages.
- Resume viewing and downloading work.
- Contact links work.
- Mobile bottom navigation works, and the Resume is reachable through About and Contact.
- The owner reports the final mobile layout/navigation check is flawless, with no visible horizontal overflow or navigation problems.
- Lint and production build were reported successful after the latest implementation changes.
- The current temporary Cloudflare Pages site and its Web Analytics configuration were reviewed. The temporary deployment remains live by design; the main repository must not be connected or migrated until Phase 6.

**Remaining limitations and deferred verification:**
- The mobile check is an owner-reported smoke test, not a comprehensive cross-device/browser or accessibility audit.
- Keyboard focus, screen-reader behaviour, contrast, and reduced-motion behaviour still require the planned Phase 6 audit.
- No automated test suite or GitHub Actions CI checks have been established as part of this phase.
- Production deployment of the main repository, custom-domain migration, DNS cutover, and final analytics verification remain Phase 6 work. Do not alter the current temporary deployment.
- A complete multi-browser route/invalid-slug matrix has not been independently executed in this checkpoint.

**Phase status:**
- Phase 0 — Baseline audit: completed as a repository/code baseline; see the dated addendum in [docs/BASELINE_AUDIT.md](./BASELINE_AUDIT.md).
- Phase 1 — Core website structure: complete.
- Phase 2 — Core functionality: accepted based on repository implementation, reported successful lint/build, and owner-verified user journeys. The remaining comprehensive accessibility and production checks are explicitly deferred to Phase 6.
- Phase 3 — Creative design preparation: approved hybrid direction; proceed with design research/specification only, without visual implementation until the design is approved.
- Phase 4 — Visual transformation: gated by the approved Phase 3 design specification.
- Phase 5 — DevOps Labs and Blog: remain deferred until after Phase 4.
- Phase 6 — Quality engineering and production release: outstanding.

**Next checkpoint:** Begin Phase 3 design preparation. Keep the core architecture stable, avoid premature visual implementation, and continue to defer Labs and Blog until Phase 5.
  
## 8. Scope guardrails

- The approved content architecture uses typed TypeScript data modules. Do not reintroduce MDX or a content-processing pipeline. Other framework, hosting, and routing migrations still require an explicit, evidence-based decision.
- Visual design can change substantially; the underlying application architecture should not change without an explicit, evidence-based decision.
- The palette is not permanently locked by the reference concepts.
- DevOps Labs and Blog are deliberately deferred until Phase 5. Do not prioritize their implementation, redesign, or homepage previews while completing the core website.
- Blog is an external-publication showcase, not an internal publishing platform. Its cards link to Medium or Substack articles in a new tab.
- Labs and Blog routes and their placeholder MDX content are removed from the active application until Phase 5. Reintroduce Labs using typed TypeScript data and Blog as external Medium/Substack links when that phase begins.
- Use inspiration resources extensively but selectively; adapt components to the portfolio rather than assembling a disconnected effects showcase.
- Do not add speculative Version 2 or Version 3 features to the Version 1 scope without an explicit scope decision.

---

**Guiding sequence: Build the complete website. Make it work. Prepare the design. Transform the experience. Perfect and release it.**
