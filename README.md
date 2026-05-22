# rodolfoocampo.com

Personal site of Rodolfo Ocampo — applied human–AI interaction researcher and creative technologist.

Built with [Astro](https://astro.build/) + MDX, modelled on [Maggie Appleton's site](https://maggieappleton.com/).

## Local development

```bash
npm install
npm run dev      # http://localhost:4321
npm run build    # static build into ./dist
npm run preview  # preview the production build
```

## Structure

```
src/
├── components/   # Header, Footer, PortraitSVG
├── content/      # papers, projects, talks (typed via content collections)
├── layouts/      # BaseLayout
├── pages/        # / and /research/
└── styles/       # global.css
```

Content lives in `src/content/{papers,projects,talks}/` as `.mdx` files with typed frontmatter. To add a new paper, drop a new MDX file in `src/content/papers/` and it will appear on `/research/`.
