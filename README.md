# Product Listing Page

This is a mock e-commerce Product Listing Page (PLP) for a front-end take-home.
It uses Next.js 16 (App Router), React 19, TypeScript, Tailwind CSS v4, and TanStack Query.
Product data comes from the [Fake Store API](https://fakestoreapi.com).
The API has 20 products in 4 categories.
The API has no pagination: it ignores `offset` and `page` params, and only `limit` works.

## Run locally

1. Run `npm install`.
2. Run `npm run dev`.
3. Open http://localhost:3000.

## Features

- **Responsive grid.** The grid shows 2, 3, or 4 columns, based on the screen width.
- **Product tile.** Each tile shows the image, title, price, and rating.
- **Add to Cart.** The button shows brief feedback. There is no cart.
- **Category filter.** The filter is stored in the URL as `?category=`. You can apply or clear it without a page refresh.
- **Infinite scroll.** An IntersectionObserver watches a sentinel element at the end of the grid. It loads a page each time the sentinel enters the view, not again while it stays visible.
  - Each page loads 2 full rows: 8 products on desktop, 6 on tablet, 4 on mobile. After a resize, the next page also completes the partial row.
  - The client dedupes products by `id`.
  - Skeleton tiles show in the grid while a page loads.
  - A "Load more products" link is the fallback for screens so tall that the sentinel never leaves the view.
  - Loading stops when the last product arrives.
  - In dev only, the route handler waits 600ms, so the loading state is visible. The upstream data is cached, so pages otherwise return in milliseconds.
- **Rich content.** A config file controls the promo content in the grid. The banner is a `<section>` labelled by its heading, and its CTA is a link, because it navigates.
- **States.** The page has loading, empty, and error states. The error state has a retry button.

## Architecture

### Data

- `lib/api/fakestore.ts` holds typed fetchers. Each fetcher is cached with `"use cache"` and `cacheLife`.
- `lib/api/products.ts` is an adapter. It exposes offset pagination over an API that has none.
- `app/api/products/route.ts` serves the adapter as `GET /api/products?category=&offset=&limit=`.
- The response shape is `{ items, total, nextOffset }`. `nextOffset` is `null` at the end.
- One cached upstream call serves every filter and every page.
- If the upstream API gets real pagination, only `getProductsPage` changes.

### Rich content in the grid

The flow has four parts. Each part has one job.

1. `config/gridContent.ts` lists the content slots. Each slot has an `id`, a `type`, an `afterRow`, an optional `span`, and typed `props`.
2. `lib/grid/buildGridItems.ts` is a pure function. It merges products and slots into one ordered list.
   - It tracks grid cells, so partial-width items keep the row maths correct.
   - A slot goes in as soon as the rows before it are complete.
   - If all products are loaded and the row never fills, the slot goes at the end.
3. `components/ProductGrid.tsx` only renders the items. It holds no insertion logic.
4. `components/rich/registry.ts` maps each `type` to a component and a default span.

**Span model.** A span is a number of columns or `"full"`.
The span is clamped to the live column count.
The demo config has a full-width promo banner after row 2.
Only the banner ships. The span model lets a future type, such as a 1-column ad tile, set `span: 1` in its registry entry with no change to the grid or the layout function.

**Columns.** `lib/grid/columns.ts` is the single source of truth for breakpoints.
It holds the breakpoints as numbers for the JS row maths and page size, and as Tailwind classes for the CSS grid.
Tailwind needs literal class names, so the two forms sit side by side and must stay in step.
The CSS grid and the first-page skeleton are therefore correct before hydration, at every width.
`useColumnCount` uses `useSyncExternalStore` and `matchMedia`. It returns `null` until hydration ends, and the product query waits for a real value.

### Add a content type

1. Build the component in `components/rich/`.
2. Add an entry for its props to `ContentPropsMap` in `lib/grid/types.ts`.
3. Add an entry to `contentRegistry` in `components/rich/registry.ts`.
4. Add a slot to `config/gridContent.ts`.

TypeScript checks the config and the registry against `ContentPropsMap`.

## Decisions and trade-offs

- **TanStack Query.** It handles infinite pages, cache, retry, and reset on filter change. A hand-rolled hook would repeat this work.
- **Tailwind CSS.** It keeps styles next to the markup and is fast to iterate.
- **URL state for the filter.** A filtered view is shareable, and the back button works.
- **Banner fallback to the end.** A slot never disappears when its row cannot fill.
- **No automated tests.** The time box did not allow them. `buildGridItems` is pure, so it is the first test target.
- **`afterRow` counts rendered grid rows.** Content rows are included in the count.

## AI workflow

- I built the project with Claude Code as the agent.
- I set the scope, answered the architecture questions, and reviewed all output.
- Parallel subagents did two jobs:
  - An independent code review of the layout logic.
  - A draft of this README.
- The agent checked the API schema against the live server, not from memory. This check found that pagination is not supported.

### Issues found and fixed during review

My own testing in the browser found most of these. A review subagent found the last one.

- **Infinite scroll did not fire.** The first `useInView` used a ref object. Its effect ran while the skeleton showed, before the sentinel existed, and never ran again. A browser check caught it ("Showing 6 of 20" after scrolling). The fix is a callback ref, so the observer attaches when the sentinel mounts.
- **Pages chain-loaded on a tall screen.** The trigger fired each time a fetch ended while the sentinel was still visible, so 3 pages loaded at once. The fix fires only when the sentinel enters the view.
- **Partial rows and a non-responsive skeleton.** A fixed page size of 6 left gaps in a 4-column grid. The skeleton used inline JS columns, so it showed 4 columns on mobile. The fix sizes pages in rows and moves the grid columns to CSS.
- **Scope creep.** The agent shipped a demo 1-column ad to show partial-width support. The brief asks only to *support* other types, so I deleted the ad and kept the span model.
- **Banner CTA was not semantic.** It was a `<span>` styled as a button. It is now a link, because it navigates.
- **Possible hole in the grid.** An independent review subagent found that a partial-width slot listed before a full-width slot on the same row left empty cells. The fix sorts same-row slots by width, widest first.

## Known gaps and next steps

- Add unit tests for `buildGridItems`.
- Server-render the first page.
- Add a sort by price.
- Add virtualisation for large catalogues.
