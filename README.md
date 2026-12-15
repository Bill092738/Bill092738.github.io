# bill092738.github.io

Haoran (Bill) Zhao's homepage: TypeScript, Vite and the Carbon Design System.

```bash
npm install
npm run dev      # http://localhost:5173, Chinese at /zh/
npm run build    # writes dist/
```

| File | What it holds |
|---|---|
| `src/content.ts` | All the text, in English and Chinese. New projects and papers go here |
| `src/figures.ts` | The research figures and their data |
| `src/render.ts` | The page's HTML, written out at build time |
| `src/main.ts` | Carbon's components and the chart's hover readout |
| `src/styles.scss` | Layout and theme |

## License

- **Code:** [MIT](LICENSE). Reuse it for your own site if you like.
- **Content:** © 2026 Haoran Zhao, all rights reserved. This covers the text in `src/content.ts`, the research
  figures, and any CV or photo in `public/`. The MIT License does not apply to it, so please replace it with your own.
- **Third-party:** the built site includes the Carbon Design System (Apache-2.0), Lit (BSD-3-Clause) and IBM Plex Sans
  (OFL-1.1). Their license texts are written to `dist/licenses.txt` on every build and linked from the footer.

The projects described on the page have licenses of their own, in their repositories.
