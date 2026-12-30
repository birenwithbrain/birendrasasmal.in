# Certifications Digital Vault — Implementation Plan

**Branch:** `feature/certifications-digital-vault`  
**Design direction:** Orbital environment · Balanced interaction  
**Status:** Stage 1 orbital environment prototype committed; awaiting local build and visual review.

## Objective

Replace the current flat credential-dashboard treatment with a genuinely spatial, scroll-guided orbital archive. The environment, camera, orbital objects and credential interface must work as one designed experience. A decorative CSS sphere beside ordinary card grids does not meet this objective.

Preserve the existing Next.js App Router architecture, typed credential data, routes, metadata, and all real verification destinations. Do not modify completed Home, About, or Projects pages.

## Reference principles

- **The Drop / PeachWeb:** continuous 3D environment, spatial depth, camera and object movement coordinated with scroll, and content integrated into the scene.
- **Xevrion UI Lab:** selectively adapt useful interaction patterns such as orbiting galleries, scroll-linked transitions, tilt/depth and focused reveals. Do not copy an effect without a clear role.
- Build an original credential experience. Do not reproduce the reference websites or add effects as decoration.

## Implementation sequence

### Step 0 — Repository and architecture audit
**Status: Complete**

Verified:
- Existing stack: Next.js App Router, React, TypeScript, Tailwind CSS, Framer Motion and Lucide.
- `@react-three/fiber`, `three`, and `@types/three` are declared in `package.json`.
- Existing credential groups contain 12 records and real verification links.
- Current implementation is a flat layout and does not contain an actual 3D scene.
- Three.js dependencies are declared in `package.json` and installed locally at the declared versions. The lockfile was synchronized and committed. Do not upgrade Next.js or unrelated packages as part of this work.

### Step 1 — Orbital environment prototype
**Status:** Implemented in the branch; local build and visual review pending.

**Scope:** environment only. Do not build all credential sections yet.

Build a real React Three Fiber scene with:
- A deep orbital space environment and restrained star field.
- One primary celestial object with layered material/lighting.
- A small number of orbit paths and secondary objects to establish scale and depth.
- Perspective camera with a stable, intentional composition.
- Gentle object rotation and orbital motion, with reduced-motion support.
- A responsive scene container that does not interfere with the existing site navigation.

**Acceptance criteria:**
- Clearly reads as a 3D environment, not concentric CSS circles.
- Objects have distinct depth, scale, lighting and perspective.
- No distracting constant motion.
- Scene remains stable at desktop and mobile viewport sizes.
- No credential card grid is added in this step.

### Step 2 — Scroll and camera choreography
Connect page scroll progress to a deliberate camera/object timeline:
- The visitor begins at the orbital entry point.
- Scroll gradually travels through the scene.
- Orbital objects move relative to the camera rather than merely translating with the page.
- Motion has controlled easing and no scroll hijacking.
- The normal page scrollbar and keyboard navigation remain usable.

**Acceptance criteria:** scrolling changes the spatial composition in a visible, coherent way; no abrupt camera jumps or motion sickness-inducing acceleration.

### Step 3 — One interactive credential exhibit
Integrate only the Oracle professional certification first:
- A spatial object that can be selected by pointer, keyboard and touch.
- Selection brings the exhibit into focus.
- Credential information appears in a readable HTML panel, not as text baked into a 3D texture.
- The panel includes the exact existing title, issuer, date, credential ID, description and verification destination.
- A clear close/back action returns to the scene.

**Acceptance criteria:** one complete, accessible credential journey works end-to-end before adding the remaining records.

### Step 4 — Full credential constellation
Expand the approved interaction pattern to all 12 existing credentials:
- Oracle professional certification as the principal exhibit.
- Two Google specializations as a paired orbit.
- Four course-completion credentials as a constellation.
- Four training/digital badges as a separate cluster.
- AWS Student Builder Group Leader as a distinct leadership exhibit.

Keep the existing TypeScript credential data as the source of truth. Do not duplicate or fabricate content.

### Step 5 — Responsive and performance pass
- Desktop: full spatial scene and scroll-guided camera choreography.
- Tablet: fewer visible secondary objects and gentler camera movement.
- Mobile: touch-first selection, reduced object count and DPR, simplified effects, no hover dependency.
- Reduced-motion: stop continuous rotation and replace scroll choreography with restrained transitions or a static navigable arrangement.
- Provide a readable HTML fallback if WebGL is unavailable.
- Avoid heavy post-processing, large video backgrounds and unbounded particles.

### Step 6 — Validation and review
- Run lint and production build.
- Check all 12 credential records and external links.
- Test keyboard, touch, reduced motion and WebGL fallback.
- Inspect desktop and mobile screenshots before calling the design complete.
- Record performance observations and any remaining limitations.
- Do not merge until the user reviews and explicitly approves.

## Working rules

- One meaningful implementation step at a time.
- Keep each commit focused and reviewable.
- Do not touch completed pages.
- Do not introduce another 3D framework or unrelated dependencies.
- Do not claim a visual or build check passed unless it was actually run.
- Stop after each visual milestone for review before expanding scope.

## Immediate engineering prerequisite

Before Step 1, reconcile `package.json` and `package-lock.json`: the former declares React Three Fiber, Three.js and Three.js types, while the lockfile root dependency map currently omits them. Preserve the declared versions and avoid unrelated upgrades.
