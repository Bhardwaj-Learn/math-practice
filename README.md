# Math Practice PWA

A mobile-first, offline-capable math practice app. It combines generated questions, subtopic-level mastery tracking, adaptive recommendations, baseline assessment, mistake review, concept lessons, printable worksheets, and a dedicated tutor-challenge mode. All learner data stays in IndexedDB on the current device.

The Lessons section includes complete first-pass **Grade 1 and Grade 2 study modules** across all six Ontario strands. Every lesson provides learning goals, vocabulary, a visual model, worked and guided examples, an interactive knowledge check, misconception support, and a link to aligned practice when its reviewed generator is ready. Practice now has a clear **Base (Grades 1–5)** and **Advanced (Grades 6–8)** grade selector. The first reviewed Advanced families cover Grade 6 triangle angles and two-step equations; Grade 7 exponents, perfect squares, square roots, circle circumference and area, and prism volume; and Grade 8 exponent and square-root practice. Cube roots remain enrichment and are not presented as a regular Grade 8 Ontario expectation. See [the curriculum roadmap](docs/CURRICULUM_ROADMAP.md) for the staged expansion plan and [the Base curriculum audit](docs/BASE_CURRICULUM_AUDIT.md) for the current Ontario Grades 1–5 gaps.

## Printable worksheets

Choose the grade first, select from the reviewed skills shown for that grade, then open **Set up session** to choose the question count and practice style. Select **Create printable worksheet** to open a preview with a custom title, optional answer key, visual questions such as bar graphs, and the browser's **Print / Save PDF** command. The answer key starts on a separate printed page.

## Run locally

```bash
npm install
npm run dev
```

Open the address shown by Vite. For production verification:

```bash
npm test
npm run build
npm run preview
```

The service worker is registered only in a production build. Use `npm run preview` to test installation and offline behavior.

## Data and privacy

- IndexedDB stores profiles, mastery, answers, sessions, mistakes, and baselines.
- Data Management can export/import a versioned JSON backup.
- Reset Learning Progress preserves the profile and preferences.
- Clear All Data and Reset App affect only storage owned by Math Practice.
- No login, API key, analytics service, or backend is used.

## GitHub Pages

The repository includes `.github/workflows/deploy-pages.yml`. It tests and builds every push to `main`, then publishes `dist/` to GitHub Pages.

After pushing the repository to GitHub:

1. Open the repository’s **Settings → Pages**.
2. Under **Build and deployment**, select **GitHub Actions** as the source.
3. Open the **Actions** tab and watch the deployment complete.
4. Share the generated `https://<account>.github.io/<repository>/` address.

The Vite base is relative (`./`), and the manifest/service-worker paths are subdirectory-safe. Because navigation stays in a single-page view without URL routes, no special `404.html` fallback is required.

## Architecture

- `src/engine` — pure generators, math validation, mastery and adaptive selection
- `src/storage` — centralized, versioned IndexedDB repository and backup validation
- `src/data` — topic catalog, Ontario curriculum audit, and structured skill metadata
- `src/tests` — generator, adaptive, mastery, backup, and reset tests
- `public` — manifest, icon, and cache-first service worker

Every newly generated question carries curriculum, grade, strand, generator-version, reproducible-seed, and duplicate-fingerprint metadata. The learning engine depends on TypeScript interfaces rather than browser persistence, so another repository or backend can replace IndexedDB later.
