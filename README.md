# sqatester

A React and Vite portfolio site focused on AI engineering, agentic systems, quality engineering, test automation, and DevOps. The project cards link to public repositories and distinguish active development, implemented components, research prototypes, and architecture scaffolds.

## Preview

GitHub Pages is configured to publish this site at [jenr8ed.github.io/sqatester](https://jenr8ed.github.io/sqatester/). The repository's Pages configuration reports a built site, but the URL could not be independently reached from this environment. The link is provided as the configured preview, not as a guarantee of current availability.

The GitHub Pages workflow deploys pushes to `main`. Pull requests do not deploy automatically.

## Technology

- React 18
- Vite
- Tailwind CSS
- Lucide React
- Vitest and React Testing Library

## Run locally

Requires Node.js 18 or newer.

```bash
npm ci
npm run dev
```

## Verify and preview a production build

```bash
npm test
npm run build
npm run preview
```

## Browser smoke test

`tests/test_app.py` is a separate Playwright smoke test; it is not run by `npm test`. It starts the Vite development server and checks the rendered portfolio. To use it, install Python Playwright and its Chromium browser, then run:

```bash
python -m pip install playwright
python -m playwright install chromium
python tests/test_app.py
```

## License

This repository does not include a `LICENSE` file. No license to reuse or redistribute the code is granted by the repository's public visibility.
