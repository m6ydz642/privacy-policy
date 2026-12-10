<script lang="ts">
  import '$lib/styles/landing.css';
  import type { IntroContent } from '$lib/content/intro';
  import { introPath, privacyPath, screenshot, type Locale } from '$lib/routes';

  let { content }: { content: IntroContent } = $props();

  const privacyHref = $derived(privacyPath(content.locale));
  const otherLocale = $derived<Locale>(content.locale === 'ko' ? 'en' : 'ko');
  const langHref = $derived(introPath(otherLocale));
  const img = screenshot;
</script>

<svelte:head>
  <title>{content.title}</title>
  <meta name="description" content={content.description} />
  <meta name="color-scheme" content="dark" />
</svelte:head>

<div class="landing" lang={content.htmlLang}>
  <header class="site-header">
    <div class="header-inner">
      <a class="logo" href="#top">N<span>-BACK</span> / TRAINING</a>
      <nav aria-label={content.navAria}>
        <a href="#home">{content.nav.home}</a>
        <a href="#game">{content.nav.game}</a>
        <a href="#guide">{content.nav.guide}</a>
        <a href={privacyHref}>{content.nav.privacy}</a>
        <a class="lang" href={langHref}>{content.nav.langSwitch}</a>
      </nav>
    </div>
  </header>

  <main id="top">
    <section class="hero" aria-labelledby="hero-title">
      <p class="eyebrow">{content.hero.eyebrow}</p>
      <h1 id="hero-title">
        {content.hero.titleBefore}<br />
        <span class="gradient">{content.hero.titleHighlight}</span>
      </h1>
      <p class="hero-lead">{content.hero.lead}</p>
      <div class="hero-cta">
        <a class="btn btn-primary" href="#game">{content.hero.ctaExplore}</a>
        <a class="btn btn-ghost" href={privacyHref}>{content.hero.ctaPrivacy}</a>
      </div>
      <div class="pill-row" aria-label={content.hero.pillsAria}>
        {#each content.hero.pills as pill}
          <span class="pill">{pill}</span>
        {/each}
      </div>
    </section>

    <section class="section" aria-label={content.featuresAria}>
      {#each content.features as feature}
        <article id={feature.id} class="feature" class:reverse={feature.reverse}>
          <div class="feature-copy">
            <span class="feature-tag">{feature.tag}</span>
            <h2>
              {feature.titleBefore}<em class:pink={feature.highlightPink}>{feature.titleHighlight}</em>
            </h2>
            <p>{feature.body}</p>
            <ul>
              {#each feature.bullets as item}
                <li>{item}</li>
              {/each}
            </ul>
          </div>
          <figure class="feature-visual">
            <div class="visual-frame">
              <img
                src={img(feature.image)}
                width="786"
                height="1704"
                alt={feature.imageAlt}
              />
            </div>
          </figure>
        </article>
      {/each}
    </section>

    <section class="highlights" aria-label={content.highlightsAria}>
      <div class="highlights-grid">
        {#each content.highlights as card}
          <div class="card">
            <h3>{card.title}</h3>
            <p>{card.body}</p>
          </div>
        {/each}
      </div>
    </section>
  </main>

  <footer class="site-footer">
    <p><strong>{content.footer.appName}</strong></p>
    <p><a href={privacyHref}>{content.footer.privacy}</a></p>
    <p>{content.footer.copyright}</p>
  </footer>
</div>

<style>
  :global(.landing nav a.lang) {
    color: var(--cyan);
    font-weight: 600;
  }
</style>