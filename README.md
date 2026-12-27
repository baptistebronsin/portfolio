# baptiste@bronsin:~$

Source of my personal portfolio, [baptistebronsin.be](https://baptistebronsin.be): who I am, my projects, articles, open source contributions and talks.

Built with [Astro](https://astro.build), MDX and Tailwind CSS. The site is static, available in English and French, with a light and a dark theme.

## Getting started

Requires [Node.js](https://nodejs.org) (LTS) and [pnpm](https://pnpm.io).

```sh
pnpm install
pnpm dev        # http://localhost:4321
```

| Command                    | Action                                                       |
| :------------------------- | :----------------------------------------------------------- |
| `pnpm install`             | Install the dependencies                                     |
| `pnpm dev`                 | Start the dev server at `localhost:4321` (drafts included)   |
| `pnpm build`               | Build the production site into `./dist/`                     |
| `pnpm preview`             | Serve the production build locally                           |
| `pnpm astro build --force` | Build after clearing the content cache (see below)           |
| `node src/lib/i18n.test.ts`| Run the i18n tests                                           |

## Project structure

```text
/
├── portfolio.config.ts     # site meta, links (GitHub, LinkedIn, Credly), authors
├── public/                 # favicon, images (images/projects/<lang>/<project>/…)
├── src/
│   ├── content/            # the content, one folder per language
│   │   ├── projects/{en,fr}/
│   │   ├── articles/{en,fr}/
│   │   ├── open-source/{en,fr}/
│   │   └── talks/{en,fr}/
│   ├── content.config.ts   # frontmatter schema of each collection
│   ├── lib/
│   │   ├── i18n.ts         # locales, interface texts, language fallback
│   │   ├── content.ts      # published entries, one per permalink and language
│   │   ├── components/     # header, footer, lists, search, entry page…
│   │   └── layouts/
│   └── pages/[...lang]/    # English at the root, French under /fr
├── Dockerfile, nginx.conf  # production image
└── helm/, infra/           # Kubernetes deployment (Helm chart, Argo CD)
```

## Writing content

Each entry is an MDX file in `src/content/<collection>/<lang>/`. Its language comes from the folder.

- **Translations**: give the versions of the same entry the same `permalink`, e.g. `projects/en/plannify.mdx` and `projects/fr/plannify.mdx`.
- **Missing translation**: the page is shown in the other language, with a notice in the interface.
- **Drafts**: `isAvailable: false`, or a `publishedAt` date in the future, keeps an entry out of the production build. It still shows in `pnpm dev`, marked `[draft]`.
- **Homepage**: `isDisplayedOnHomepage: false` keeps an entry off the homepage, but not off its list page.
- **Heading style**: sections are separated by a rule. In a project, `headingMarkers: true` shows Markdown markers (`##`, `###`) before the headings instead. Set it in each language version.
- **Images**: use WebP in the text, at most 1800 px wide. Lazy loading and dimensions are added at build time. Keep `logo` and `thumbnail` in PNG or JPEG, for social network previews.
- **Technologies**: write `<Tech>Rust</Tech>` to set a technology name in monospace. No import needed.

The fields of each collection are defined in `src/content.config.ts`. The open source and talks sections, and their links in the navigation, only appear once they have at least one entry.

After deleting a content file, run `pnpm astro build --force` once if the build still refers to it: Astro keeps a content cache.

## Deployment

Each push to `main` runs the GitHub Actions workflow (`.github/workflows/main.yaml`):

1. it builds the Docker image (the site served by nginx) and pushes it to `ghcr.io`;
2. it writes the new image tag into `helm/values.yaml` and commits it;
3. Argo CD (`infra/argocd.yaml`) deploys that version to the Kubernetes cluster.
