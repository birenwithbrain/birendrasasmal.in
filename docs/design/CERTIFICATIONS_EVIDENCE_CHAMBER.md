# Certifications — Evidence Chamber

**Design direction:** A. Evidence Chamber  
**Visual interpretation:** A1. Architectural Archive  
**Lighting:** Restrained blue illumination with neutral document surfaces  
**Implementation branch:** `feature/certifications-evidence-chamber`  
**Status:** First implementation pass; visual and production verification pending

## Design intent

Present credentials as an intentionally curated archive of evidence rather than a conventional grid of certificate cards. The page should feel architectural, quiet, precise, and credible. It has its own visual identity while remaining within the portfolio's dark-first design language.

The page's core message is:

> Credentials, earned.

The experience should make the record itself easy to understand and verify. Visual treatment must never imply a credential, issuer, badge, or verification status that the source data does not support.

## Composition

### 1. Entrance

- Editorial headline: “Credentials, earned.”
- Short supporting copy explaining that each entry links to its source or verification record.
- Credential count derived from the typed credential data. Do not hardcode the count.
- Restrained blue radial illumination, dark architectural background, and generous spacing.
- No decorative eyebrow/satellite label above the main heading.

### 2. Principal exhibit

- The professional certification is the principal record, using the first existing credential group as the source.
- A larger, framed exhibit surface creates hierarchy without pretending to display an original certificate image.
- Show the exact existing title, issuer, issue date, credential ID, description, and verification destination when available.
- Keep the visual frame and ambient rings abstract and subdued.

### 3. Archive catalogue

- Remaining credential groups are presented as editorial sections, not a uniform card grid.
- Each record has a sequence number, category, issue date where available, title, issuer, verification action, and expandable inspection details.
- Use the existing `data/credentials.ts` source of truth. Do not duplicate or rewrite credential content in the page.
- Do not invent certificate artwork, logos, dates, IDs, or verification claims.

### 4. Closing

- A short statement connects learning to practical work.
- Link to the Projects page as the next evidence destination.

## Interaction

- Native `details/summary` disclosure for inspecting record metadata. This provides keyboard and touch support without custom client-side state.
- Direct verification links open in a new tab with safe `rel` attributes.
- Hover and focus states use restrained colour changes, not large movement.
- No scroll hijacking, continuous 3D, rotating credentials, or mandatory hover interactions.

## Responsive behaviour

- Desktop: asymmetric principal exhibit, followed by a two-column editorial section layout with record rows.
- Tablet: preserve the featured record and simplify spacing as columns narrow.
- Mobile: stack the principal exhibit and catalogue sections; keep all actions visible and touch-friendly. Do not force desktop columns into narrow viewports.
- Long credential titles and IDs must wrap without causing horizontal overflow.

## Accessibility

- Semantic main, header, section, article, heading, and footer structure.
- Group sections have labelled headings.
- Native disclosure controls support keyboard interaction.
- Verification links include credential-specific accessible names.
- Decorative rings and gradients are hidden from assistive technology.
- Focus-visible indicators remain visible against the dark background.
- The page uses no motion that requires a reduced-motion override.

## Performance and architecture

- Keep the page as a server component.
- Use the existing Next.js App Router, typed TypeScript data, Tailwind CSS, and installed Lucide icons.
- No new dependencies, canvas, WebGL, video, or external image requests.
- Keep the existing credential data and route metadata.
- Do not change other completed pages as part of this implementation.

## Verification still required

- Run lint and production build in the actual project environment.
- Inspect desktop, tablet, and mobile layouts in a browser.
- Test disclosure controls and external links with keyboard and touch.
- Confirm all 12 existing records render and the displayed count is data-derived.
- Review contrast, long text wrapping, and navigation integration.
- Do not mark this design complete or merge the branch until these checks and owner review are complete.
