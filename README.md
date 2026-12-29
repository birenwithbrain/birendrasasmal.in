# Birendra Sasmal | Portfolio

Personal portfolio showcasing projects, engineering work, and technical growth.

## Tech stack

- Next.js App Router
- React and TypeScript
- Tailwind CSS
- shadcn/ui and Lucide React
- GitHub for source control and review
- Cloudflare Pages as the selected hosting platform

## Project content

Project information lives in `data/projects.ts` and is typed through
`types/project.ts`. Each project separates its overview information
(problem, solution, contribution, technologies, and status) from its
case-study details.

The content model is independent of the presentation components, so the
project pages can be redesigned without rewriting project information.

DevOps Labs and the external-publication Blog are intentionally deferred
until the final content phase. They are not currently part of the active
site routes.

## Local development

Install dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

Run lint and production build checks:

```bash
npm run lint
npm run build
```

Open [http://localhost:3000](http://localhost:3000) to view the site.
