<script lang="ts">
  import '$lib/styles/privacy.css';
  import type { PrivacyContent } from '$lib/content/privacy';
  import { introPath, privacyPath, type Locale } from '$lib/routes';

  let { content }: { content: PrivacyContent } = $props();

  const introHref = $derived(introPath(content.locale));
  const otherLocale = $derived<Locale>(content.locale === 'ko' ? 'en' : 'ko');
  const langHref = $derived(privacyPath(otherLocale));

  function boxLineParts(line: string): { label?: string; value: string; href?: string } {
    const url = line.match(/https:\/\/\S+/)?.[0];
    if (url) {
      const label = line.slice(0, line.indexOf(url)).replace(/:\s*$/, '').trim();
      return { label: label || undefined, value: url, href: url };
    }
    if (line.includes('rokadol53@gmail.com')) {
      const [label, email] = line.split(':').map((s) => s.trim());
      return { label, value: email ?? line, href: `mailto:${email ?? 'rokadol53@gmail.com'}` };
    }
    const colon = line.indexOf(':');
    if (colon > 0) {
      return {
        label: line.slice(0, colon).trim(),
        value: line.slice(colon + 1).trim(),
      };
    }
    return { value: line };
  }
</script>

<svelte:head>
  <title>{content.title}</title>
  <meta name="color-scheme" content="light dark" />
</svelte:head>

<div class="privacy" lang={content.htmlLang}>
  <p class="top-bar">
    <a href={introHref}>{content.backToIntro}</a>
    <span class="sep">·</span>
    <a class="lang" href={langHref}>{content.langSwitch}</a>
  </p>

  <header>
    <h1>{content.heading}</h1>
    <p class="effective-date">{content.effectiveDate}</p>
  </header>

  <main>
    {#each content.sections as section}
      <section>
        <h2>{section.title}</h2>
        {#each section.blocks as block}
          {#if block.type === 'p'}
            <p>{block.text}</p>
          {:else if block.type === 'ul'}
            <ul>
              {#each block.items as item}
                <li>{item}</li>
              {/each}
            </ul>
          {:else if block.type === 'box'}
            <div class="info-box">
              {#each block.lines as line}
                {@const parts = boxLineParts(line)}
                <p>
                  {#if parts.label}
                    <strong>{parts.label}:</strong>
                  {/if}
                  {#if parts.href}
                    <a href={parts.href} target="_blank" rel="noopener noreferrer">{parts.value}</a>
                  {:else}
                    {parts.value}
                  {/if}
                </p>
              {/each}
            </div>
          {/if}
        {/each}
      </section>
    {/each}
  </main>

  <footer>
    <p>{content.footer}</p>
  </footer>
</div>

<style>
  .top-bar .sep {
    margin: 0 0.35em;
    color: #999;
  }

  .top-bar a.lang {
    font-weight: 600;
  }
</style>