<script lang="ts">
  import { tick } from 'svelte';
  import { chapters, placeholder } from './content';
  type ColorMode = 'light' | 'dark';
  type ThemeMode = ColorMode | 'both';

  const themes: { name: string; label: string; mode: ThemeMode }[] = [
    { name: 'editorial', label: 'Editorial', mode: 'both' },
    { name: 'catppuccin', label: 'Catppuccin', mode: 'both' },
    { name: 'cerberus', label: 'Cerberus', mode: 'both' },
    { name: 'concord', label: 'Concord', mode: 'both' },
    { name: 'crimson', label: 'Crimson', mode: 'both' },
    { name: 'dracula', label: 'Dracula', mode: 'both' },
    { name: 'fennec', label: 'Fennec', mode: 'both' },
    { name: 'hamlindigo', label: 'Hamlindigo', mode: 'both' },
    { name: 'legacy', label: 'Legacy', mode: 'both' },
    { name: 'mint', label: 'Mint', mode: 'both' },
    { name: 'modern', label: 'Modern', mode: 'both' },
    { name: 'mona', label: 'Mona', mode: 'both' },
    { name: 'nosh', label: 'Nosh', mode: 'both' },
    { name: 'nouveau', label: 'Nouveau', mode: 'both' },
    { name: 'pine', label: 'Pine', mode: 'both' },
    { name: 'reign', label: 'Reign', mode: 'both' },
    { name: 'rocket', label: 'Rocket', mode: 'both' },
    { name: 'rose', label: 'Rose', mode: 'both' },
    { name: 'rosepine', label: 'Rosepine', mode: 'both' },
    { name: 'sahara', label: 'Sahara', mode: 'both' },
    { name: 'seafoam', label: 'Seafoam', mode: 'both' },
    { name: 'terminus', label: 'Terminus', mode: 'both' },
    { name: 'vintage', label: 'Vintage', mode: 'both' },
    { name: 'vox', label: 'Vox', mode: 'both' },
    { name: 'wintry', label: 'Wintry', mode: 'both' }
  ];

  let colorMode = $state<ColorMode>('light');
  let selectedTheme = $state('editorial');

  function setColorMode(mode: ColorMode) {
    colorMode = mode;
    document.documentElement.classList.toggle('dark', mode === 'dark');
    document.documentElement.style.colorScheme = mode;
    localStorage.setItem('color-mode', mode);
  }

  function setTheme(event: Event) {
    selectedTheme = (event.currentTarget as HTMLSelectElement).value;
    document.documentElement.dataset.theme = selectedTheme;
    localStorage.setItem('theme', selectedTheme);
  }

  function initializeAppearance() {
    const savedMode = localStorage.getItem('color-mode') as ColorMode | null;
    const savedTheme = localStorage.getItem('theme');
    selectedTheme = themes.find((theme) => theme.name === savedTheme)?.name ?? 'editorial';
    document.documentElement.dataset.theme = selectedTheme;
    setColorMode(savedMode === 'dark' ? 'dark' : 'light');
  }

  initializeAppearance();

  function themesForCurrentMode() {
    return themes.filter((theme) => theme.mode === 'both' || theme.mode === colorMode);
  }

  let route = $state(location.hash);
  let chapter = $derived(chapters.find((item) => route === item.href));
  let about = $derived(route === '#/about');
  let title = $derived(chapter?.title ?? (about ? 'About' : ''));
  let description = $derived(chapter?.description ?? 'Branden Morgan — software engineer, aspiring author, and tabletop enthusiast.');

  async function navigate() {
    route = location.hash;
    await tick();
    if (route === '#chapters') {
      document.getElementById('chapters')?.scrollIntoView();
    } else {
      window.scrollTo(0, 0);
      document.getElementById('page-title')?.focus({ preventScroll: true });
    }
  }
</script>

<svelte:window onhashchange={navigate} />
<svelte:head>
  <title>{title ? `${title} | Branden Morgan` : 'Branden Morgan'}</title>
  <meta name="description" content={description} />
</svelte:head>

<header class="site-header shell">
  <a class="wordmark" href="#/">Branden Morgan</a>
  <div class="header-tools">
    <nav aria-label="Main navigation">
      {#each chapters as item (item.href)}
        <a href={item.href} aria-current={chapter === item ? 'page' : undefined}>{item.title}</a>
      {/each}
      <a href="#/about" aria-current={about ? 'page' : undefined}>About</a>
    </nav>
    <label class="theme-picker">
      <span class="sr-only">Choose a theme</span>
      <select value={selectedTheme} onchange={setTheme} aria-label="Choose a theme">
        <optgroup label="Works in both modes">
          {#each themesForCurrentMode().filter((theme) => theme.mode === 'both') as theme}
            <option value={theme.name}>{theme.label}</option>
          {/each}
        </optgroup>
        {#if themesForCurrentMode().some((theme) => theme.mode === 'light')}
          <optgroup label="Light mode only">
            {#each themesForCurrentMode().filter((theme) => theme.mode === 'light') as theme}
              <option value={theme.name}>{theme.label}</option>
            {/each}
          </optgroup>
        {/if}
        {#if themesForCurrentMode().some((theme) => theme.mode === 'dark')}
          <optgroup label="Dark mode only">
            {#each themesForCurrentMode().filter((theme) => theme.mode === 'dark') as theme}
              <option value={theme.name}>{theme.label}</option>
            {/each}
          </optgroup>
        {/if}
      </select>
    </label>
    <button class="mode-toggle" type="button" onclick={() => setColorMode(colorMode === 'dark' ? 'light' : 'dark')} aria-label={`Switch to ${colorMode === 'dark' ? 'light' : 'dark'} mode`} title={`Switch to ${colorMode === 'dark' ? 'light' : 'dark'} mode`}>
      {#if colorMode === 'light'}
        <svg class="mode-icon" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
          <path d="M21 12.8A8.5 8.5 0 1 1 11.2 3 6.7 6.7 0 0 0 21 12.8Z" />
        </svg>
      {:else}
        <svg class="mode-icon" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round">
          <circle cx="12" cy="12" r="4" />
          <path d="M12 2v2M12 20v2M4.93 4.93l1.42 1.42M17.65 17.65l1.42 1.42M2 12h2M20 12h2M4.93 19.07l1.42-1.42M17.65 6.35l1.42-1.42" />
        </svg>
      {/if}
      <span class="sr-only">{colorMode === 'dark' ? 'Light mode' : 'Dark mode'}</span>
    </button>
  </div>
</header>

<main id="top" class="shell">
  {#if chapter || about}
  <section class="intro">
    {#if chapter}<p class="kicker">Chapter {chapter.number}</p>{/if}
    <h1 id="page-title" tabindex="-1">{title}</h1>
    {#if chapter}<p class="subtitle">{chapter.description}</p>{/if}
    <p class="intro-copy">{placeholder}</p>
    <a class="text-link" href="#chapters">Back to the chapters</a>
  </section>
  {:else}
  <section class="intro">
    <h1 id="page-title" tabindex="-1">Branden Morgan</h1>
    <p class="subtitle">Software Engineer. Aspiring Author. Tabletop Enthusiast.</p>
    <p class="intro-copy">{placeholder}</p>
    <a class="text-link" href="#/about">About me <span aria-hidden="true">↗</span></a>
  </section>
  <section class="collections" id="chapters" aria-labelledby="collections-title">
    <div class="section-heading">
      <h2 id="collections-title">Chapters</h2>
    </div>
    <div class="collection-list">
      {#each chapters as item (item.href)}
        <a class="collection" href={item.href}>
          <span class="collection-number" aria-hidden="true">{item.number}.</span>
          <span class="collection-body"><strong>{item.title}</strong><span>{item.description}</span></span>
          <span class="chapter-arrow" aria-hidden="true">↗</span>
        </a>
      {/each}
    </div>
  </section>

  {/if}
</main>

<footer class="site-footer shell">
  <span>© {new Date().getFullYear()} Branden Morgan</span>
  <a href="#/" onclick={() => window.scrollTo(0, 0)}>Home</a>
</footer>
