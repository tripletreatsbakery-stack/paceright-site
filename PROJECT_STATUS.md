# PaceRight Project Status

## Architecture
- Next.js 16 with the App Router.
- Tailwind CSS for styling via `src/app/globals.css` and `@tailwindcss/postcss`.
- MDX article system with content stored as individual files under `content/`.

## Article discovery and rendering
- Articles are discovered by scanning `content/*.mdx` in `src/lib/content.ts`.
- Each MDX file is parsed with `gray-matter` for frontmatter and `reading-time` for metadata.
- The dynamic article route is `src/app/[category]/[slug]/page.tsx`.
- Articles are looked up by slug using `getArticleBySlug()` and validated against the category.
- MDX content is rendered server-side using `@mdx-js/mdx` by evaluating the article source.
- Missing articles or category mismatches use Next.js `notFound()`.

## Routing
- Home page: `/`
- Health page: `/health`
- Equipment page: `/equipment`
- Article routes: `/${category}/${slug}`

## How to add a new article
1. Create a new `.mdx` file in `content/`.
2. Add valid frontmatter including `title`, `slug`, `category`, and `published: true`.
3. Write the article body in MDX.
4. No application code changes are required.

## Current categories/routes
- `equipment` (placeholder landing page at `/equipment`)
- `health` (placeholder landing page at `/health`)
- Existing article routes are generated from `content/*.mdx` files.

## Status
- Production build is confirmed to succeed.
- Dynamic article rendering has been tested successfully in the browser.

## Remaining planned work
- Mobile-first design and improved navigation.
- Content expansion for shoes, sleep, nutrition, hydration, training, injury prevention, and race preparation.
- Eventually evaluate athlete/parent app consolidation with the separate `athlete.paceright.run` and `parent.paceright.run` applications.
