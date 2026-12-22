# Branden Morgan

A Svelte and Vite site for three interests: software engineering, writing, and tabletop gaming.

## Run locally

```sh
npm ci
npm run dev
```

Open the local URL printed by Vite. Use `npm run build` to generate the production site in `dist/`, and `npm run preview` to preview that build locally.

## Update page content

- **Chapter titles and descriptions:** Edit [src/content.ts](src/content.ts). The descriptions appear both on the homepage chapter list and on the individual chapter pages.
- **Homepage or About:** Edit [src/App.svelte](src/App.svelte). The homepage has its own markup; About shares the layout used by the chapters.
- **Content for one chapter:** Add it inside the shared chapter layout in [src/App.svelte](src/App.svelte), guarded by that chapter’s route. For example, to add a section only to Writing:

  ```svelte
  {#if chapter?.href === '#/writing'}
    <section aria-labelledby="journal-title">
      <h2 id="journal-title">Author’s journal</h2>
      <p>Replace this with your first journal entry.</p>
    </section>
  {/if}
  ```

The current lorem ipsum is shared by the homepage, About, and all three chapters. To replace it on only one page, change that page’s markup or give it a separate content field instead of editing the shared `placeholder` constant.

## Page links

The site uses hash routes: `#/` (Home), `#/engineering`, `#/writing`, `#/tabletop`, and `#/about`. You can share any of these by copying the full page URL.
